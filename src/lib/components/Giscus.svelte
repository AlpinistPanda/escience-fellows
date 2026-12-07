<script>
	import { giscus, site } from '#lib/config.js';

	/** @type {{ term: string }} */
	let { term } = $props();
	let el = $state();

	$effect(() => {
		if (!giscus.repoId || !el) return;
		el.innerHTML = '';
		const s = document.createElement('script');
		s.src = 'https://giscus.app/client.js';
		s.async = true;
		s.crossOrigin = 'anonymous';
		const attrs = {
			repo: giscus.repo, 'repo-id': giscus.repoId, category: giscus.category, 'category-id': giscus.categoryId,
			mapping: 'specific', term, strict: '1', 'reactions-enabled': '1', 'emit-metadata': '0',
			'input-position': 'top', theme: 'preferred_color_scheme', lang: 'en', loading: 'lazy'
		};
		for (const [k, v] of Object.entries(attrs)) s.setAttribute(`data-${k}`, v);
		el.appendChild(s);
	});
</script>

{#if giscus.repoId}
	<div bind:this={el}></div>
{:else}
	<div class="off">
		Threads are off. Enable GitHub Discussions on <code>{site.repo}</code>, then fill in
		<code>giscus</code> in <code>src/lib/config.js</code> (values from giscus.app).
	</div>
{/if}

<style>
	.off { padding: 14px; border: 1px dashed var(--line); border-radius: 8px; color: var(--muted); font-size: 14px; }
</style>
