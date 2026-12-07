export function initials(name = '') {
	return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
}

// Stable pastel-ish colour per name for avatars.
export function hue(name = '') {
	let h = 0;
	for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % 360;
	return `hsl(${h} 45% 42%)`;
}

export function dayLabel(iso) {
	const d = new Date(iso + 'T00:00:00');
	return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}
