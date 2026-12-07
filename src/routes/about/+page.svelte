<script>
	import { site } from '#lib/config.js';
</script>

<svelte:head><title>How this works · {site.name}</title></svelte:head>

<div class="top"><h2>How this works</h2></div>
<div class="prose wrap">
	<p>This hub is a static website hosted on GitHub Pages — there is no server or database. That keeps it free and maintenance-free.</p>
	<h3>Posting an update</h3>
	<ol>
		<li>Click <b>Post an update</b> in the sidebar (you need a GitHub account with access to <code>{site.repo}</code>).</li>
		<li>Edit the title and <code>channel</code> at the top, and write the post in Markdown below. You don't type your name — see below.</li>
		<li>Commit (or open a pull request). The site rebuilds automatically in about a minute.</li>
	</ol>
	<h3>Who posted it?</h3>
	<p>
		Posts are credited to the GitHub account that actually submitted them — the author of the pull request,
		or the account that pushed the commit — as recorded by GitHub. A name typed into a post can't override that.
		A green <b>✓ @username</b> means GitHub confirmed it; <b>⚠ unverified</b> means it couldn't (the site normally
		refuses to publish those). If someone else later changes a post, it shows <i>edited by @them</i>.
	</p>
	<p>
		Your GitHub username is matched to your name through your own page in the Fellows list, so create one
		(<code>src/content/fellows/your-username.md</code>). Only you can edit your page: the site refuses changes
		to it from anyone else.
	</p>
	<h3>Replying</h3>
	<p>Every post has a thread, stored in the repository's GitHub Discussions. Sign in with GitHub to reply or react. Replies appear instantly — no rebuild needed.</p>
	<h3>Unread badges</h3>
	<p>The yellow numbers in the sidebar show posts added since you last opened that channel. They're remembered in your browser only.</p>
	{#if site.chatUrl}
		<h3>Real-time chat</h3>
		<p>For quick questions use the <a href={site.chatUrl} target="_blank" rel="noopener">live chat</a>.</p>
	{/if}
</div>

<style>
	.top { padding: 10px 20px; border-bottom: 1px solid var(--line); }
	h2 { margin: 0; font-size: 18px; }
	.wrap { max-width: 720px; padding: 10px 20px 40px; }
	h3 { margin: 20px 0 4px; font-size: 16px; }
	@media (max-width: 760px) { .top { padding-left: 46px; } }
</style>
