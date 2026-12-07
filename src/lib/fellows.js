// Each fellow has their own profile file: src/content/fellows/<github-username>.md
// The file name *is* the GitHub username, and the build refuses edits to a profile
// by anyone other than its owner (or the team) — see scripts/authors.js.
import { marked } from 'marked';
import { parse } from './frontmatter.js';

/**
 * @typedef {{ github: string, name: string, role: string, institution?: string, location?: string,
 *   field?: string, website?: string, orcid?: string, linkedin?: string, project?: string, html: string }} Fellow
 */

const files = import.meta.glob('/src/content/fellows/*.md', { query: '?raw', import: 'default', eager: true });

/** @type {Fellow[]} */
export const fellows = Object.entries(files)
	.map(([path, raw]) => {
		const { data, body } = parse(/** @type {string} */ (raw));
		const github = path.split('/').pop().replace(/\.md$/, '');
		return { role: 'Fellow', ...data, github, name: data.name || github, html: /** @type {string} */ (marked.parse(body)) };
	})
	.sort((a, b) => a.name.localeCompare(b.name));

export const fellowByLogin = (/** @type {string | undefined} */ login) =>
	login ? fellows.find((f) => f.github.toLowerCase() === login.toLowerCase()) : undefined;
