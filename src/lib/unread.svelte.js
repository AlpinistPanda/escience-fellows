// "Unread" badges per channel, remembered in localStorage (per browser, no backend).
import { channels } from './config.js';

const KEY = 'esc-hub-seen';
export const unread = $state({ counts: /** @type {Record<string, number>} */ ({}) });

function load() {
	try { return JSON.parse(localStorage.getItem(KEY) ?? '{}'); } catch { return {}; }
}

/** @param {string} id @param {import('./posts.js').Post[]} posts */
export function markSeen(id, posts) {
	if (typeof localStorage === 'undefined') return;
	const seen = load();
	const latest = posts[0]?.date ?? '';
	for (const c of channels) seen[c.id] ??= latest; // first visit: start with nothing unread
	if (id === 'all') for (const c of channels) seen[c.id] = latest;
	else seen[id] = latest;
	localStorage.setItem(KEY, JSON.stringify(seen));
	for (const c of channels) {
		unread.counts[c.id] = posts.filter((p) => p.channel === c.id && p.date > seen[c.id]).length;
	}
}
