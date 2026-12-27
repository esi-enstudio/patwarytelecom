import { getSiteStore } from '../../lib/site.ts';

export const prerender = false;

export async function GET(): Promise<Response> {
	const store = await getSiteStore();
	const sqliteVersion = await store.sqliteVersion();

	if (typeof sqliteVersion !== 'string') {
		throw new Error('SQLite version query returned no version');
	}

	return Response.json({ ok: true, sqliteVersion, backend: store.backend });
}
