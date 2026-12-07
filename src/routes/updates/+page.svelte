<script>
	import Feed from '#lib/components/Feed.svelte';
	import { site } from '#lib/config.js';
	import { posts } from '#lib/posts.js';
</script>

<Feed title="All updates" description={site.tagline} {posts} showChannel hash={false} />
