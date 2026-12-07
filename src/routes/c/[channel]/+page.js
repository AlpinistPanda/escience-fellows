import { error } from '@sveltejs/kit';
import { channels } from '#lib/config.js';

export const entries = () => channels.map((c) => ({ channel: c.id }));

export function load({ params }) {
	const channel = channels.find((c) => c.id === params.channel);
	if (!channel) error(404, 'No such channel');
	return { channel };
}
