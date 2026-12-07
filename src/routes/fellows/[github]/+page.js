import { error } from '@sveltejs/kit';
import { fellows, fellowByLogin } from '#lib/fellows.js';

export const entries = () => fellows.map((f) => ({ github: f.github }));

export function load({ params }) {
	const fellow = fellowByLogin(params.github);
	if (!fellow) error(404, 'No such fellow');
	return { fellow };
}
