// ─── Edit this file to configure the hub ───────────────────────────────

export const site = {
	name: 'eScience Fellows Hub',
	tagline: 'Updates for the Netherlands eScience Center Fellowship cohort',
	// Repo used for "Post an update" links (opens the GitHub editor).
	repo: 'AlpinistPanda/escience-fellows',
	branch: 'main',
	// Optional: link to a real-time chat (Slack / Mattermost / Teams). Leave '' to hide.
	chatUrl: ''
};

// Programme staff. Posts pushed by these GitHub accounts show this name and role.
// Fellows each have their own page file: src/content/fellows/<github-username>.md
export const team = [
	// { github: 'your-github-username', name: 'Your Name', role: 'Coordinator' }
];

// Channels shown in the sidebar. A post picks one with `channel:` in its front matter.
export const channels = [
	{ id: 'announcements', name: 'announcements', description: 'Official news from the programme team' },
	{ id: 'events', name: 'events', description: 'Meetups, workshops, deadlines' },
	{ id: 'resources', name: 'resources', description: 'Tools, tutorials, compute, funding calls' },
	{ id: 'showcase', name: 'showcase', description: 'Fellows sharing what they built' },
	{ id: 'general', name: 'general', description: 'Everything else' }
];

// Comment threads under each post, backed by GitHub Discussions (no server needed).
// Get these values from https://giscus.app after enabling Discussions on the repo.
// Leave repoId empty to hide threads.
export const giscus = {
	repo: 'AlpinistPanda/escience-fellows',
	repoId: 'R_kgDOWKHJ4g',
	category: 'Announcements',
	categoryId: 'DIC_kwDOWKHJ4s4DM4jk'
};

// Facts about the programme shown on the landing page (source: the official
// programme page, https://www.esciencecenter.nl/fellowship-programme/).
export const programme = {
	url: 'https://www.esciencecenter.nl/fellowship-programme/',
	round: '2026–2027',
	callName: 'Research Software Sustainability Fellows',
	fellows: 20,
	months: 12,
	since: 2022,
	cohorts: ['2022–2023', '2023–2024', '2024–2025', '2026–2027'],
	funder: 'Open Science NL',
	funderProgramme: 'Research Software Sustainability Programme'
};
