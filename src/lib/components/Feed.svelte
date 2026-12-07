<script>
	import Message from './Message.svelte';
	import { dayLabel } from '#lib/util.js';

	/** @type {{ title: string, description?: string, posts: import('#lib/posts.js').Post[], showChannel?: boolean, hash?: boolean }} */
	let { title, description = '', posts, showChannel = false, hash = true } = $props();
	let q = $state('');

	const filtered = $derived.by(() => {
		const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
		if (!terms.length) return posts;
		return posts.filter((p) =>
			terms.every((t) => p.text.includes(t) || p.title.toLowerCase().includes(t) || p.author.toLowerCase().includes(t) || (p.who.login ?? '').toLowerCase().includes(t) || p.tags.includes(t))
		);
	});
	const pinned = $derived(posts.filter((p) => p.pinned));
	// oldest at top, newest at bottom — like chat
	const days = $derived.by(() => {
		/** @type {Map<string, typeof posts>} */
		const m = new Map();
		for (const p of [...filtered].reverse()) m.set(p.date, [...(m.get(p.date) ?? []), p]);
		return [...m];
	});

	let scroller = $state();
	$effect(() => {
		days; // re-run when content changes
		if (scroller) scroller.scrollTop = scroller.scrollHeight;
	});
</script>

<svelte:head><title>{hash ? '#' : ''}{title}</title></svelte:head>

<div class="top">
	<div>
		<h2>{hash ? '#' : ''}{title}</h2>
		{#if description}<p>{description}</p>{/if}
	</div>
	<input type="search" placeholder="Search {hash ? '#' + title : title}" bind:value={q} />
</div>

{#if pinned.length && !q}
	<div class="pinned">📌 Pinned: {#each pinned as p, i (p.slug)}{i ? ', ' : ''}<a href="#{p.slug}">{p.title}</a>{/each}</div>
{/if}

<div class="feed" bind:this={scroller}>
	{#each days as [day, items] (day)}
		<div class="divider"><span>{dayLabel(day)}</span></div>
		{#each items as post (post.slug)}
			<div id={post.slug}><Message {post} {showChannel} /></div>
		{/each}
	{:else}
		<p class="empty">{q ? 'No posts match your search.' : 'Nothing here yet — be the first to post!'}</p>
	{/each}
</div>

<style>
	.top {
		display: flex; justify-content: space-between; align-items: center; gap: 12px;
		padding: 10px 20px 10px 20px; border-bottom: 1px solid var(--line); background: var(--bg);
	}
	h2 { margin: 0; font-size: 18px; }
	p { margin: 0; color: var(--muted); font-size: 13px; }
	input {
		width: min(280px, 45vw); padding: 6px 10px; border-radius: 6px; border: 1px solid var(--line);
		background: var(--hover); color: var(--fg); font: inherit; font-size: 14px;
	}
	.pinned { padding: 6px 20px; font-size: 13px; background: var(--hover); border-bottom: 1px solid var(--line); }
	.feed { flex: 1; overflow-y: auto; padding-bottom: 20px; }
	.divider { display: flex; align-items: center; margin: 14px 0 4px; }
	.divider::before, .divider::after { content: ''; flex: 1; border-top: 1px solid var(--line); }
	.divider span {
		font-size: 12px; font-weight: 700; padding: 2px 12px; border: 1px solid var(--line); border-radius: 12px;
	}
	.empty { padding: 40px 20px; text-align: center; }
	@media (max-width: 760px) { .top { padding-left: 46px; } }
</style>
