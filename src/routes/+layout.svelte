<script>
	import '../app.css';
	import { page } from '$app/state';
	import { resolve, asset } from '$app/paths';
	import { site, channels } from '#lib/config.js';
	import { posts } from '#lib/posts.js';
	import { unread, markSeen } from '#lib/unread.svelte.js';

	let { children } = $props();
	let open = $state(false);

	const today = new Date().toISOString().slice(0, 10);
	const template = `---\ntitle: My update\ndate: ${today}\nchannel: general\ntags: []\n---\nWrite your update here in **Markdown**.\n`;
	const newPostUrl = `https://github.com/${site.repo}/new/${site.branch}/src/content/posts?filename=${today}-my-update.md&value=${encodeURIComponent(template)}`;

	const current = $derived(page.params.channel ?? (page.route.id === '/updates' ? 'all' : null));

	$effect(() => {
		if (current) markSeen(current, posts);
		open = false;
	});
</script>

<div class="app">
	<aside class:open>
		<a class="brand" href={resolve('/')}>
			<img src={asset('/favicon.svg')} alt="" />
			<span>{site.name}</span>
		</a>

		<nav>
			<a class="item" class:active={page.route.id === '/'} href={resolve('/')}>
				<span class="icon">⌂</span> Home
			</a>
			<a class="item" class:active={current === 'all'} href={resolve('/updates')}>
				<span class="icon">≡</span> All updates
			</a>
			<a class="item" class:active={page.route.id?.startsWith('/fellows')} href={resolve('/fellows')}>
				<span class="icon">👥</span> Fellows
			</a>
			<a class="item" class:active={page.route.id === '/about'} href={resolve('/about')}>
				<span class="icon">ⓘ</span> How this works
			</a>

			<div class="section">Channels</div>
			{#each channels as c (c.id)}
				{@const n = unread.counts[c.id] ?? 0}
				<a
					class="item"
					class:active={current === c.id}
					class:bold={n > 0}
					href={resolve('/c/[channel]', { channel: c.id })}
				>
					<span class="icon">#</span>
					{c.name}
					{#if n > 0}<span class="badge">{n}</span>{/if}
				</a>
			{/each}
		</nav>

		<div class="actions">
			<a class="btn primary" href={newPostUrl} target="_blank" rel="noopener">✎ Post an update</a>
			{#if site.chatUrl}
				<a class="btn" href={site.chatUrl} target="_blank" rel="noopener">💬 Open live chat</a>
			{/if}
		</div>
	</aside>

	{#if open}<button class="scrim" aria-label="Close menu" onclick={() => (open = false)}></button>{/if}

	<main>
		<button class="menu" aria-label="Open menu" onclick={() => (open = true)}>☰</button>
		{@render children()}
	</main>
</div>

<style>
	.app { display: grid; grid-template-columns: 260px 1fr; height: 100vh; }
	aside {
		background: var(--side-bg); color: var(--side-fg);
		display: flex; flex-direction: column; overflow-y: auto;
	}
	.brand {
		display: flex; align-items: center; gap: 10px; padding: 16px;
		color: #fff; font-weight: 800; font-size: 17px; border-bottom: 1px solid #ffffff1a;
	}
	.brand:hover { text-decoration: none; }
	.brand img { width: 28px; height: 28px; }
	nav { padding: 10px 8px; flex: 1; }
	.section { margin: 18px 8px 4px; font-size: 13px; color: var(--side-muted); font-weight: 600; }
	.item {
		display: flex; align-items: center; gap: 8px; padding: 4px 10px; border-radius: 6px;
		color: var(--side-fg); font-size: 15px;
	}
	.item:hover { background: var(--side-hover); text-decoration: none; }
	.item.active { background: var(--side-active); color: #fff; }
	.item.bold { color: #fff; font-weight: 700; }
	.icon { width: 18px; text-align: center; opacity: 0.8; }
	.badge {
		margin-left: auto; background: var(--accent); color: #2a2100; font-size: 11px; font-weight: 800;
		border-radius: 9px; padding: 0 7px; line-height: 18px;
	}
	.actions { padding: 12px; display: grid; gap: 8px; border-top: 1px solid #ffffff1a; }
	.btn {
		display: block; text-align: center; padding: 8px; border-radius: 6px;
		border: 1px solid #ffffff33; color: #fff; font-weight: 600; font-size: 14px;
	}
	.btn:hover { text-decoration: none; background: var(--side-hover); }
	.btn.primary { background: var(--accent); color: #2a2100; border-color: transparent; }
	.btn.primary:hover { filter: brightness(1.05); }
	main { overflow-y: auto; position: relative; display: flex; flex-direction: column; }
	.menu, .scrim { display: none; }

	@media (max-width: 760px) {
		.app { grid-template-columns: 1fr; }
		aside {
			position: fixed; inset: 0 auto 0 0; width: 270px; z-index: 20;
			transform: translateX(-100%); transition: transform 0.2s;
		}
		aside.open { transform: none; }
		.scrim { display: block; position: fixed; inset: 0; background: #0006; z-index: 10; border: 0; }
		.menu {
			display: block; position: fixed; top: 10px; left: 8px; z-index: 5;
			background: var(--bg); border: 1px solid var(--line); border-radius: 8px; width: 34px; height: 34px;
			font-size: 18px; color: var(--fg); cursor: pointer;
		}
	}
</style>
