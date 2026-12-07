<script>
	import { resolve } from '$app/paths';
	import { channels } from '#lib/config.js';
	import { fellowByLogin } from '#lib/fellows.js';
	import { initials, hue } from '#lib/util.js';

	/** @type {{ post: import('#lib/posts.js').Post, full?: boolean, showChannel?: boolean }} */
	let { post, full = false, showChannel = false } = $props();
	const channel = $derived(channels.find((c) => c.id === post.channel));
	const who = $derived(post.who);
	const fellow = $derived(who.verified ? fellowByLogin(who.login) : undefined);
	let avatarFailed = $state(false);
</script>

<article class="msg" class:full>
	{#if who.verified && !avatarFailed}
		<img class="avatar" src="https://github.com/{who.login}.png?size=80" alt="" onerror={() => (avatarFailed = true)} />
	{:else}
		<div class="avatar" class:unverified={!who.verified} style:background={who.verified ? hue(post.author) : null}>
			{who.verified ? initials(post.author) : '?'}
		</div>
	{/if}
	<div class="body">
		<header>
			{#if fellow}
				<a class="name" href={resolve('/fellows/[github]', { github: fellow.github })}>{post.author}</a>
			{:else}
				<strong>{post.author}</strong>
			{/if}
			{#if post.role}<span class="role">{post.role}</span>{/if}
			{#if who.verified}
				<a
					class="verified"
					href={who.url ?? `https://github.com/${who.login}`}
					target="_blank"
					rel="noopener"
					title="GitHub confirms @{who.login} posted this (via {who.via})"
				>✓ @{who.login}</a>
			{:else}
				<span class="unverified-tag" title="Not confirmed by GitHub: {who.reason}. The name above was typed in the post and may not be true.">⚠ unverified</span>
			{/if}
			<time datetime={post.date}>{post.date}</time>
			{#if showChannel && channel}
				<a class="chan" href={resolve('/c/[channel]', { channel: channel.id })}>#{channel.name}</a>
			{/if}
			{#if post.pinned}<span class="pin" title="Pinned">📌</span>{/if}
		</header>
		{#if who.editors?.length}
			<div class="edited">edited by {who.editors.map((e) => (e.startsWith('(') ? e : '@' + e)).join(', ')}</div>
		{/if}
		{#if full}
			<h1>{post.title}</h1>
		{:else}
			<a class="title" href={resolve('/p/[slug]', { slug: post.slug })}>{post.title}</a>
		{/if}
		<div class="prose">{@html post.html}</div>
		{#if post.tags.length || !full}
			<footer>
				{#each post.tags as t (t)}<span class="tag">{t}</span>{/each}
				{#if !full}
					<a class="reply" href={resolve('/p/[slug]', { slug: post.slug })}>💬 View thread</a>
				{/if}
			</footer>
		{/if}
	</div>
</article>

<style>
	.msg { display: flex; gap: 10px; padding: 8px 20px; }
	.msg:not(.full):hover { background: var(--hover); }
	.avatar {
		flex: none; width: 38px; height: 38px; border-radius: 8px; color: #fff;
		display: grid; place-items: center; font-weight: 700; font-size: 14px; margin-top: 3px;
	}
	img.avatar { object-fit: cover; background: var(--code-bg); }
	.avatar.unverified { background: var(--code-bg); color: var(--muted); border: 1px dashed var(--muted); }
	.verified { font-size: 13px; color: #2e7d32; font-weight: 800; }
	.name { font-weight: 700; color: var(--fg); }
	.unverified-tag { font-size: 11px; color: #b26a00; border: 1px solid #b26a0055; border-radius: 4px; padding: 0 5px; cursor: help; }
	.edited { font-size: 12px; color: var(--muted); font-style: italic; }
	.body { min-width: 0; flex: 1; }
	header { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; }
	.role { font-size: 11px; background: var(--code-bg); border: 1px solid var(--line); border-radius: 4px; padding: 0 5px; color: var(--muted); }
	time, .chan { font-size: 12px; color: var(--muted); }
	.title { display: block; font-weight: 700; color: var(--fg); margin-top: 2px; }
	h1 { font-size: 22px; margin: 6px 0 4px; }
	footer { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; margin-top: 6px; }
	.tag { font-size: 12px; border: 1px solid var(--line); border-radius: 12px; padding: 0 8px; color: var(--muted); }
	.reply { font-size: 12px; font-weight: 600; }
</style>
