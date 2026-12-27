import assert from 'node:assert/strict';
import { mkdtempSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { DatabaseSync } from 'node:sqlite';

test('SQLite database creates its configured path, serves health, and persists values', async (t) => {
	const temporaryDirectory = mkdtempSync(join(tmpdir(), 'patwary-telecom-'));
	const previousDatabasePath = process.env.DATABASE_PATH;
	const databasePath = join(temporaryDirectory, 'nested', 'app.sqlite');
	process.env.DATABASE_PATH = databasePath;

	let database;
	t.after(() => {
		if (database) database.close();
		if (previousDatabasePath === undefined) {
			delete process.env.DATABASE_PATH;
		} else {
			process.env.DATABASE_PATH = previousDatabasePath;
		}
		rmSync(temporaryDirectory, { recursive: true, force: true });
	});

	const { getDatabase } = await import('../src/lib/db.ts');
	const { GET } = await import('../src/pages/api/health.ts');
	database = getDatabase();

	await t.test('creates the configured nested database file', () => {
		assert.equal(existsSync(databasePath), true);
	});

	await t.test('returns the SQLite version from the health endpoint', async () => {
		const response = await GET();
		const body = await response.json();

		assert.equal(response.status, 200);
		assert.equal(body.ok, true);
		assert.match(body.sqliteVersion, /^\d+\.\d+\.\d+$/);
	});

	await t.test('persists values after closing and reopening the database', () => {
		database.exec('CREATE TABLE checks (value TEXT NOT NULL)');
		database.prepare('INSERT INTO checks (value) VALUES (?)').run('persisted');
		database.close();
		database = undefined;

		const reopenedDatabase = new DatabaseSync(databasePath);
		assert.equal(
			reopenedDatabase.prepare('SELECT value FROM checks').get().value,
			'persisted',
		);
		reopenedDatabase.close();
	});
});
