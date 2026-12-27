import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'patwarytelecom',
		compatibilityDate: '2026-12-27',
		env: {
			// Cloudflare D1 is SQLite. `cf deploy` provisions the database automatically
			// when no id is set; the site creates tables and seeds sample data on first request.
			DB: bindings.d1({ name: 'patwary-telecom-db' }),
		},
	},
});
