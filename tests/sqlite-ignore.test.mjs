import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

test('ignores SQLite files and sidecars at custom paths', () => {
	const paths = [
		'data/nested/patwary-telecom.sqlite',
		'data/nested/patwary-telecom.sqlite-wal',
		'data/nested/patwary-telecom.sqlite-shm',
		'var/lib/custom.sqlite',
		'var/lib/custom.sqlite-wal',
		'var/lib/custom.sqlite-shm',
	];
	const result = spawnSync('git', ['check-ignore', '--no-index', ...paths], {
		cwd: repositoryRoot,
		encoding: 'utf8',
	});

	assert.equal(result.status, 0, result.stderr);
	assert.deepEqual(result.stdout.trim().split('\n'), paths);
});
