/** Tiny front-matter parser: `key: value` lines, `[a, b]` lists, true/false. */
export function parse(raw) {
	const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
	if (!match) return { data: {}, body: raw };
	/** @type {Record<string, any>} */
	const data = {};
	for (const line of match[1].split(/\r?\n/)) {
		const m = /^([\w-]+):\s*(.*?)\s*$/.exec(line);
		if (!m) continue;
		const v = m[2].replace(/^["'](.*)["']$/, '$1');
		if (/^\[.*\]$/.test(v)) data[m[1]] = v.slice(1, -1).split(',').map((s) => s.trim()).filter(Boolean);
		else if (v === 'true' || v === 'false') data[m[1]] = v === 'true';
		else data[m[1]] = v;
	}
	return { data, body: match[2] };
}
