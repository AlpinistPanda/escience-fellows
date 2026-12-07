<script>
	import { fellows } from '#lib/fellows.js';
	import { site } from '#lib/config.js';
	import { initials, hue } from '#lib/util.js';
	let q = $state('');
	const list = $derived(
		fellows.filter((f) => Object.values(f).join(' ').toLowerCase().includes(q.toLowerCase()))
	);
</script>

<svelte:head><title>Fellows · {site.name}</title></svelte:head>

<div class="top">
	<div><h2>Fellows</h2><p>{fellows.length} people in this cohort</p></div>
	<input type="search" placeholder="Search by name, field, institution" bind:value={q} />
</div>

<div class="grid">
	{#each list as f (f.name)}
		<div class="card">
			<div class="avatar" style:background={hue(f.name)}>{initials(f.name)}</div>
			<div>
				<strong>{f.name}</strong>
				<div class="meta">{f.institution} · {f.field}</div>
				<p>{f.project}</p>
				<div class="links">
					{#if f.github}<a href="https://github.com/{f.github}" target="_blank" rel="noopener">GitHub</a>{/if}
					{#if f.website}<a href={f.website} target="_blank" rel="noopener">Website</a>{/if}
				</div>
			</div>
		</div>
	{/each}
</div>
<p class="add">
	Not listed? <a href="https://github.com/{site.repo}/edit/{site.branch}/src/lib/fellows.js" target="_blank" rel="noopener">Add yourself on GitHub</a>.
</p>

<style>
	.top { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 10px 20px; border-bottom: 1px solid var(--line); }
	h2 { margin: 0; font-size: 18px; }
	.top p { margin: 0; color: var(--muted); font-size: 13px; }
	input { width: min(300px, 45vw); padding: 6px 10px; border-radius: 6px; border: 1px solid var(--line); background: var(--hover); color: var(--fg); font: inherit; font-size: 14px; }
	.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 14px; padding: 20px; }
	.card { display: flex; gap: 12px; border: 1px solid var(--line); border-radius: 10px; padding: 14px; }
	.avatar { flex: none; width: 48px; height: 48px; border-radius: 10px; color: #fff; display: grid; place-items: center; font-weight: 700; }
	.meta { font-size: 13px; color: var(--muted); }
	.card p { margin: 6px 0; font-size: 14px; }
	.links { display: flex; gap: 10px; font-size: 13px; }
	.add { padding: 0 20px; color: var(--muted); font-size: 14px; }
	@media (max-width: 760px) { .top { padding-left: 46px; } }
</style>
