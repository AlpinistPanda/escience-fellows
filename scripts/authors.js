#!/usr/bin/env node
/**
 * Works out who really posted (and edited) each update, and writes
 * src/lib/generated/authors.json for the site to display.
 *
 * The `author:` line in a post, and the author name stored in a Git commit, are
 * both self-reported, so neither is trusted. Instead we ask GitHub, which knows
 * which logged-in account did what:
 *   1. the pull request being checked right now (CI on pull_request) → its author
 *   2. the pull request that brought the commit in                → its author
 *   3. the push that brought the commit in                        → the pusher
 * Anything else counts as unverified.
 *
 * With --check (automatic in CI) it exits 1 if a post or an edit is unverified,
 * or if a post's `author:` line names someone other than who actually posted it.
 *
 * It also guards fellow profiles (src/content/fellows/<username>.md): every change
 * to one must come from that GitHub user or a team member, so nobody can change
 * someone else's name, details or page.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { site, team } from '../src/lib/config.js';
import { parse } from '../src/lib/frontmatter.js';

const POSTS_DIR = 'src/content/posts';
const FELLOWS_DIR = 'src/content/fellows';
const OUT = 'src/lib/generated/authors.json';
const ZERO = /^0+$/;

const git = (...args) =>
	execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
const lines = (s) => s.split('\n').filter(Boolean);
export const revList = (range) => lines(git('rev-list', range));

/** GET helper for /repos/<repo>/…; follows pagination, returns null on 404. */
export function makeApi(repo, token) {
	const headers = {
		accept: 'application/vnd.github+json',
		'x-github-api-version': '2022-11-28',
		'user-agent': 'fellows-hub-build'
	};
	if (token) headers.authorization = `Bearer ${token}`;
	return async function api(endpoint) {
		let url = `https://api.github.com/repos/${repo}${endpoint}`;
		let all = null;
		while (url) {
			const res = await fetch(url, { headers });
			if (res.status === 404) return all;
			if (!res.ok) throw new Error(`GitHub API ${res.status} on ${endpoint}`);
			const body = await res.json();
			if (!Array.isArray(body)) return body;
			all = [...(all ?? []), ...body];
			url = /<([^>]+)>;\s*rel="next"/.exec(res.headers.get('link') ?? '')?.[1];
		}
		return all;
	};
}

/** Commit sha → the account that first pushed it, from the repository activity log. */
export async function buildPushMap(api, list = revList) {
	const map = new Map();
	const acts = ((await api('/activity?per_page=100')) ?? [])
		.filter((a) => ['push', 'force_push', 'branch_creation'].includes(a.activity_type))
		.sort((a, b) => String(a.timestamp).localeCompare(String(b.timestamp)));
	for (const a of acts) {
		if (!a.after || ZERO.test(a.after) || !a.actor?.login) continue;
		let shas;
		try {
			shas = !a.before || ZERO.test(a.before) ? list(a.after) : list(`${a.before}..${a.after}`);
		} catch {
			continue; // commits no longer in history (e.g. force-pushed away)
		}
		for (const sha of shas) if (!map.has(sha)) map.set(sha, { login: a.actor.login, via: 'push', url: null });
	}
	return map;
}

/** The pull request this CI run is checking, if any. */
export function readPrEvent(env = process.env, list = revList) {
	if (!env.GITHUB_EVENT_PATH || !env.GITHUB_EVENT_NAME?.startsWith('pull_request')) return null;
	const pr = JSON.parse(fs.readFileSync(env.GITHUB_EVENT_PATH, 'utf8')).pull_request;
	if (!pr) return null;
	return {
		login: pr.user.login,
		number: pr.number,
		url: pr.html_url,
		shas: new Set(list(`${pr.base.sha}..${pr.head.sha}`))
	};
}

/** Who can GitHub vouch for as the source of this commit? null = nobody. */
export async function attributeCommit(sha, ctx) {
	if (ctx.cache.has(sha)) return ctx.cache.get(sha);
	let who = null;
	if (ctx.prEvent?.shas.has(sha)) {
		who = { login: ctx.prEvent.login, via: `pull request #${ctx.prEvent.number}`, url: ctx.prEvent.url };
	}
	if (!who) {
		try {
			const pr = ((await ctx.api(`/commits/${sha}/pulls`)) ?? []).sort((a, b) => a.number - b.number)[0];
			if (pr) who = { login: pr.user.login, via: `pull request #${pr.number}`, url: pr.html_url };
		} catch {
			/* fall through to the push log */
		}
	}
	if (!who && ctx.pushMap.has(sha)) who = ctx.pushMap.get(sha);
	ctx.cache.set(sha, who);
	return who;
}

/** Commits that touched a file, oldest first. */
export function commitsTouching(file) {
	try {
		return lines(git('log', '--format=%H', '--', file)).reverse();
	} catch {
		return [];
	}
}

export async function resolveAll(files, ctx, people, touching = commitsTouching) {
	/** @type {Record<string, any>} */
	const out = {};
	const problems = [];
	const err = (file, msg) => problems.push({ level: 'error', file, msg });
	const warn = (file, msg) => problems.push({ level: 'warn', file, msg });

	for (const file of files) {
		const slug = path.basename(file, '.md');
		const { data } = parse(fs.readFileSync(file, 'utf8'));
		const shas = touching(file);

		if (!shas.length) {
			out[slug] = { verified: false, reason: 'not committed yet' };
			err(file, 'not committed yet, so nobody can be credited');
			continue;
		}
		const first = await attributeCommit(shas[0], ctx);
		if (!first) {
			out[slug] = { verified: false, reason: 'GitHub could not confirm who posted this' };
			err(file, `could not confirm who pushed commit ${shas[0].slice(0, 7)}`);
			continue;
		}

		const login = first.login;
		const person = people.get(login.toLowerCase());
		const editors = new Set();
		for (const sha of shas.slice(1)) {
			const w = await attributeCommit(sha, ctx);
			if (!w) {
				editors.add('(unverified)');
				err(file, `edited in commit ${sha.slice(0, 7)} by an account GitHub could not confirm`);
			} else if (w.login.toLowerCase() !== login.toLowerCase()) editors.add(w.login);
		}

		out[slug] = {
			verified: true,
			login,
			name: person?.name ?? null,
			role: person?.role ?? null,
			via: first.via,
			url: first.url,
			editors: [...editors]
		};

		if (data.author) {
			const allowed = [person?.name, login, `@${login}`].filter(Boolean).map((s) => s.toLowerCase());
			if (!allowed.includes(String(data.author).toLowerCase())) {
				err(file, `says "author: ${data.author}" but was posted by @${login}${person ? ` (${person.name})` : ''}`);
			}
		}
		if (!person) warn(file, `@${login} has no profile in src/content/fellows/ (or team in config.js), so the post shows their GitHub username`);
	}
	return { out, problems };
}

const mdFiles = (dir) =>
	fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => path.join(dir, f)) : [];

/** Fellows from their profile files (file name = GitHub username), plus the team. */
export function peopleIndex(dir = FELLOWS_DIR) {
	const fellows = mdFiles(dir).map((file) => {
		const { data } = parse(fs.readFileSync(file, 'utf8'));
		const github = path.basename(file, '.md');
		return { role: 'Fellow', ...data, github, name: data.name || github };
	});
	return new Map(
		[...team, ...fellows]
			.filter((p) => p.github)
			.map((p) => [p.github.replace(/^@/, '').toLowerCase(), p])
	);
}

/** Every commit touching a profile must come from its owner or a team member. */
export async function checkProfiles(files, ctx, touching = commitsTouching) {
	const problems = [];
	const allowedExtra = new Set(team.filter((t) => t.github).map((t) => t.github.replace(/^@/, '').toLowerCase()));
	for (const file of files) {
		const owner = path.basename(file, '.md');
		const shas = touching(file);
		if (!shas.length) problems.push({ level: 'error', file, msg: 'profile not committed yet' });
		for (const sha of shas) {
			const w = await attributeCommit(sha, ctx);
			if (!w) {
				problems.push({ level: 'error', file, msg: `changed in commit ${sha.slice(0, 7)} by an account GitHub could not confirm` });
			} else if (w.login.toLowerCase() !== owner.toLowerCase() && !allowedExtra.has(w.login.toLowerCase())) {
				problems.push({ level: 'error', file, msg: `@${w.login} changed @${owner}'s profile (commit ${sha.slice(0, 7)}); only the owner or the team may` });
			}
		}
	}
	return problems;
}

async function main() {
	const strict = process.argv.includes('--check') || process.env.CI === 'true';
	const repo = process.env.GITHUB_REPOSITORY ?? site.repo;
	const files = fs
		.readdirSync(POSTS_DIR)
		.filter((f) => f.endsWith('.md'))
		.map((f) => path.join(POSTS_DIR, f));

	const ctx = { api: makeApi(repo, process.env.GITHUB_TOKEN), cache: new Map(), pushMap: new Map(), prEvent: null };
	let inGit = true;
	try {
		git('rev-parse', 'HEAD');
	} catch {
		inGit = false;
	}
	if (inGit) {
		if (git('rev-parse', '--is-shallow-repository') === 'true') {
			console.error('authors: shallow clone — use `fetch-depth: 0` in actions/checkout so history is available.');
			if (strict) process.exit(1);
		}
		try {
			ctx.pushMap = await buildPushMap(ctx.api);
		} catch (e) {
			console.warn(`authors: could not read the push log of ${repo}: ${e.message}`);
		}
		ctx.prEvent = readPrEvent();
	}

	const { out, problems } = await resolveAll(files, ctx, peopleIndex());
	problems.push(...(await checkProfiles(mdFiles(FELLOWS_DIR), ctx)));
	fs.mkdirSync(path.dirname(OUT), { recursive: true });
	fs.writeFileSync(OUT, JSON.stringify(out, null, '\t') + '\n');

	const verified = Object.values(out).filter((a) => a.verified).length;
	console.log(`authors: ${verified}/${files.length} posts verified against ${repo}${inGit ? '' : ' (not a git repo yet)'}`);
	for (const p of problems) {
		const tag = p.level === 'error' && strict ? 'ERROR' : 'warning';
		console[tag === 'ERROR' ? 'error' : 'warn'](`  ${tag}: ${p.file}: ${p.msg}`);
	}
	if (strict && problems.some((p) => p.level === 'error')) {
		console.error('authors: refusing to publish posts whose author cannot be confirmed (see above).');
		process.exit(1);
	}
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
