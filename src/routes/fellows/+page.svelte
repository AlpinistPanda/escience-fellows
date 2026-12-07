<script>
	import { resolve } from '$app/paths';
	import { fellows } from '#lib/fellows.js';
	import { site } from '#lib/config.js';
	let q = $state('');
	const list = $derived(
		fellows.filter((f) =>
			[f.name, f.github, f.institution, f.field, f.location, f.project].join(' ').toLowerCase().includes(q.toLowerCase())
		)
	);
	const template = `---\nname: Your Name\ninstitution: \nlocation: \nfield: \nwebsite: \norcid: \nlinkedin: \nproject: Your fellowship project title\n---\n## About\n\nA few lines about you.\n\n## Fellowship project\n\nWhat you're working on.\n`;
	const addUrl = `https://github.com/${site.repo}/new/${site.branch}/src/content/fellows?filename=YOUR-GITHUB-USERNAME.md&value=${encodeURIComponent(template)}`;
</script>

<svelte:head><title>Fellows · {site.name}</title></svelte:head>

<div class="top">
	<div><h2>Fellows</h2><p>{fellows.length} {fellows.length === 1 ? 'person' : 'people'} in this cohort</p></div>
	<input type="search" placeholder="Search by name, field, institution" bind:value={q} />
</div>

<div class="grid">
	{#each list as f (f.github)}
		<a class="card" href={resolve('/fellows/[github]', { github: f.github })}>
			<img class="avatar" src="https://github.com/{f.github}.png?size=96" alt="" />
			<div>
				<strong>{f.name}</strong>
				<div class="gh">@{f.github}</div>
				<div class="meta">{[f.institution, f.field].filter(Boolean).join(' · ')}</div>
				{#if f.project}<p>{f.project}</p>{/if}
			</div>
		</a>
	{/each}
</div>
<p class="add">
	Not listed? <a href={addUrl} target="_blank" rel="noopener">Create your page on GitHub</a> — name the file
	after your GitHub username, e.g. <code>src/content/fellows/your-username.md</code>.
</p>

<style>
	.top { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 10px 20px; border-bottom: 1px solid var(--line); }
	h2 { margin: 0; font-size: 18px; }
	.top p { margin: 0; color: var(--muted); font-size: 13px; }
	input { width: min(300px, 45vw); padding: 6px 10px; border-radius: 6px; border: 1px solid var(--line); background: var(--hover); color: var(--fg); font: inherit; font-size: 14px; }
	.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 14px; padding: 20px; }
	.card { display: flex; gap: 12px; border: 1px solid var(--line); border-radius: 10px; padding: 14px; color: var(--fg); }
	.card:hover { text-decoration: none; border-color: var(--side-active); background: var(--hover); }
	.avatar { flex: none; width: 52px; height: 52px; border-radius: 10px; object-fit: cover; background: var(--code-bg); }
	.gh { color: #2e7d32; font-weight: 800; font-size: 13px; }
	.meta { font-size: 13px; color: var(--muted); }
	.card p { margin: 6px 0 0; font-size: 14px; }
	.add { padding: 0 20px; color: var(--muted); font-size: 14px; }
	@media (max-width: 760px) { .top { padding-left: 46px; } }
</style>
