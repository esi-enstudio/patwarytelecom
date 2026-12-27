import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

let database: DatabaseSync | undefined;

export function getDatabase(): DatabaseSync {
	if (database) return database;

	const databasePath = resolve(
		process.env.DATABASE_PATH || 'data/patwary-telecom.sqlite',
	);
	mkdirSync(dirname(databasePath), { recursive: true });
	database = new DatabaseSync(databasePath);

	return database;
}
