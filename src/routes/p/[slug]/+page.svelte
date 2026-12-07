<script>
	import { resolve } from '$app/paths';
	import Message from '#lib/components/Message.svelte';
	import Giscus from '#lib/components/Giscus.svelte';
	import { channels, site } from '#lib/config.js';

	let { data } = $props();
	const post = $derived(data.post);
	const channel = $derived(channels.find((c) => c.id === post.channel));
	const editUrl = $derived(`https://github.com/${site.repo}/edit/${site.branch}/src/content/posts/${post.slug}.md`);
</script>

<svelte:head><title>{post.title} · {site.name}</title></svelte:head>

<div class="top">
	<a href={resolve('/c/[channel]', { channel: post.channel })}>← #{channel?.name}</a>
	<span>Thread</span>
	<a class="edit" href={editUrl} target="_blank" rel="noopener">Edit on GitHub</a>
</div>

<div class="wrap">
	<Message {post} full />
	<section>
		<h3>Replies</h3>
		{#key post.slug}<Giscus term={post.slug} />{/key}
	</section>
</div>

<style>
	.top { display: flex; gap: 14px; align-items: center; padding: 14px 20px; border-bottom: 1px solid var(--line); font-size: 14px; }
	.top span { font-weight: 700; }
	.edit { margin-left: auto; }
	.wrap { max-width: 860px; padding: 10px 0 40px; }
	section { padding: 0 20px 0 68px; }
	h3 { font-size: 14px; color: var(--muted); border-top: 1px solid var(--line); padding-top: 14px; }
	@media (max-width: 760px) { .top { padding-left: 46px; } section { padding-left: 20px; } }
</style>
