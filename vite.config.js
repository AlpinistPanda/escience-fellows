import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// On GitHub Pages a project site lives at https://<user>.github.io/<repo>/,
// so the deploy workflow sets BASE_PATH=/<repo>. Locally it is empty.
const base = process.env.BASE_PATH ?? '';

export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapter({ fallback: '404.html' }),
			paths: { base }
		})
	]
});
