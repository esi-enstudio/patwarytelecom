import { getDatabase } from '../../lib/db.ts';

export const prerender = false;

export function GET(): Response {
	const result = getDatabase()
		.prepare('SELECT sqlite_version() AS version')
		.get();
	const sqliteVersion = result?.version;

	if (typeof sqliteVersion !== 'string') {
		throw new Error('SQLite version query returned no version');
	}

	return Response.json({ ok: true, sqliteVersion });
}
