// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	publicDir: './cdn',
	redirects: {
		'/terms': '/usage#terms',
		'/privacy': '/usage#privacy',
	},
});
