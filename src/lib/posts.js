import { marked } from 'marked';
import { channels } from './config.js';
import { parse } from './frontmatter.js';
// Written by scripts/authors.js before dev/build: who GitHub says posted each file.
import authors from './generated/authors.json';

/**
 * @typedef {{ verified: boolean, login?: string, name?: string | null, role?: string | null,
 *   via?: string, url?: string | null, editors?: string[], reason?: string }} Attribution
 * @typedef {{ slug: string, title: string, date: string, channel: string, author: string,
 *   role?: string, who: Attribution, pinned: boolean, tags: string[], html: string, text: string }} Post
 */

const files = import.meta.glob('/src/content/posts/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
});

const known = new Set(channels.map((c) => c.id));

/** @type {Post[]} */
export const posts = Object.entries(files)
	.map(([path, raw]) => {
		const { data, body } = parse(/** @type {string} */ (raw));
		const slug = path.split('/').pop().replace(/\.md$/, '');
		/** @type {Attribution} */
		const who = authors[slug] ?? { verified: false, reason: 'not checked' };
		return {
			slug,
			title: data.title ?? slug,
			date: data.date ?? slug.slice(0, 10),
			channel: known.has(data.channel) ? data.channel : 'general',
			// Verified posts use GitHub's answer; the typed `author:` is only a fallback label.
			author: who.verified ? (who.name ?? who.login) : (data.author ?? 'Unknown'),
			role: who.verified ? (who.role ?? undefined) : undefined,
			who,
			pinned: data.pinned ?? false,
			tags: data.tags ?? [],
			html: /** @type {string} */ (marked.parse(body)),
			text: body.toLowerCase()
		};
	})
	.sort((a, b) => b.date.localeCompare(a.date));

export const byChannel = (/** @type {string} */ id) => posts.filter((p) => p.channel === id);
