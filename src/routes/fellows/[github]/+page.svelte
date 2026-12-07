<script>
	import { resolve } from '$app/paths';
	import { site, channels } from '#lib/config.js';
	import { posts } from '#lib/posts.js';
	import { initials, hue } from '#lib/util.js';

	let { data } = $props();
	const f = $derived(data.fellow);
	const theirPosts = $derived(posts.filter((p) => p.who.verified && p.who.login?.toLowerCase() === f.github.toLowerCase()));
	const editUrl = $derived(`https://github.com/${site.repo}/edit/${site.branch}/src/content/fellows/${f.github}.md`);
	const chan = (id) => channels.find((c) => c.id === id)?.name ?? id;
	const isPlaceholder = (s) => !s || /edit me/i.test(s);
	let avatarFailed = $state(false);
</script>

<svelte:head><title>{f.name} · {site.name}</title></svelte:head>

<div class="top">
	<a href={resolve('/fellows')}>← Fellows</a>
	<a class="edit" href={editUrl} target="_blank" rel="noopener">✎ Edit this page</a>
</div>

<div class="page">
	<header class="hero">
		{#if !avatarFailed}
			<img class="avatar" src="https://github.com/{f.github}.png?size=200" alt="" onerror={() => (avatarFailed = true)} />
		{:else}
			<div class="avatar" style:background={hue(f.name)}>{initials(f.name)}</div>
		{/if}
		<div class="id">
			<h1>{f.name}</h1>
			<div class="handle">
				<a class="gh" href="https://github.com/{f.github}" target="_blank" rel="noopener">@{f.github}</a>
				<span class="role">{f.role}</span>
			</div>
			<div class="meta">
				{#if f.institution}<span>🏛 {f.institution}</span>{/if}
				{#if f.location}<span>📍 {f.location}</span>{/if}
			</div>
			{#if f.field}<div class="field">{f.field}</div>{/if}
			<div class="links">
				{#if f.website}<a href={f.website} target="_blank" rel="noopener">🌐 {f.website.replace(/^https?:\/\//, '')}</a>{/if}
				<a href="https://github.com/{f.github}" target="_blank" rel="noopener">GitHub</a>
				{#if f.orcid}<a href="https://orcid.org/{f.orcid}" target="_blank" rel="noopener">ORCID</a>{/if}
				{#if f.linkedin}<a href={f.linkedin} target="_blank" rel="noopener">LinkedIn</a>{/if}
			</div>
		</div>
	</header>

	{#if f.project}
		<div class="project" class:todo={isPlaceholder(f.project)}>
			<div class="label">Fellowship project</div>
			<div class="ptitle">{f.project}</div>
		</div>
	{/if}

	<div class="prose body">{@html f.html}</div>

	<section>
		<h2>Posts by {f.name.split(' ')[0]}</h2>
		{#each theirPosts as p (p.slug)}
			<a class="post" href={resolve('/p/[slug]', { slug: p.slug })}>
				<span class="ptitle2">{p.title}</span>
				<span class="pmeta">#{chan(p.channel)} · {p.date}</span>
			</a>
		{:else}
			<p class="none">No posts yet.</p>
		{/each}
	</section>
</div>

<style>
	.top { display: flex; gap: 14px; padding: 14px 20px; border-bottom: 1px solid var(--line); font-size: 14px; }
	.edit { margin-left: auto; }
	.page { max-width: 820px; padding: 24px 24px 60px; }
	.hero { display: flex; gap: 22px; align-items: flex-start; }
	.avatar {
		width: 120px; height: 120px; border-radius: 20px; flex: none; object-fit: cover;
		display: grid; place-items: center; color: #fff; font-size: 40px; font-weight: 700;
	}
	h1 { margin: 0; font-size: 30px; line-height: 1.2; }
	.handle { display: flex; align-items: center; gap: 10px; margin: 4px 0 8px; }
	.gh { color: #2e7d32; font-weight: 800; font-size: 16px; }
	.role { font-size: 12px; background: var(--code-bg); border: 1px solid var(--line); border-radius: 4px; padding: 0 6px; color: var(--muted); }
	.meta { display: flex; gap: 16px; flex-wrap: wrap; color: var(--muted); font-size: 14px; }
	.field { margin-top: 6px; font-size: 15px; }
	.links { display: flex; gap: 14px; flex-wrap: wrap; margin-top: 10px; font-size: 14px; }
	.project { margin: 26px 0 6px; padding: 14px 16px; border-left: 4px solid var(--accent); background: var(--hover); border-radius: 0 8px 8px 0; }
	.project.todo { border-left-style: dashed; opacity: 0.8; }
	.label { font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted); font-weight: 700; }
	.ptitle { font-size: 18px; font-weight: 700; margin-top: 2px; }
	.body :global(h2) { font-size: 18px; margin: 26px 0 6px; }
	section h2 { font-size: 18px; margin: 30px 0 8px; border-top: 1px solid var(--line); padding-top: 20px; }
	.post { display: flex; justify-content: space-between; gap: 12px; padding: 8px 10px; border-radius: 6px; color: var(--fg); }
	.post:hover { background: var(--hover); text-decoration: none; }
	.ptitle2 { font-weight: 600; }
	.pmeta { color: var(--muted); font-size: 13px; white-space: nowrap; }
	.none { color: var(--muted); }
	@media (max-width: 760px) {
		.top { padding-left: 46px; }
		.hero { flex-direction: column; }
		.avatar { width: 88px; height: 88px; }
	}
</style>
