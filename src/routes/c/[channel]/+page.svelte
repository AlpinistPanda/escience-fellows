<script>
	import Feed from '#lib/components/Feed.svelte';
	import { byChannel } from '#lib/posts.js';

	let { data } = $props();
</script>

{#key data.channel.id}
	<Feed title={data.channel.name} description={data.channel.description} posts={byChannel(data.channel.id)} />
{/key}
