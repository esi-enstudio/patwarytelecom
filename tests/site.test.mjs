import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

test('SQLite content seeds offers, operations and contact, and reads them back', async (t) => {
	const temporaryDirectory = mkdtempSync(join(tmpdir(), 'patwary-content-'));
	const previousDatabasePath = process.env.DATABASE_PATH;
	process.env.DATABASE_PATH = join(temporaryDirectory, 'content.sqlite');

	t.after(() => {
		if (previousDatabasePath === undefined) {
			delete process.env.DATABASE_PATH;
		} else {
			process.env.DATABASE_PATH = previousDatabasePath;
		}
		rmSync(temporaryDirectory, { recursive: true, force: true });
	});

	const { getOffers, getOperations, getContact, getOfferCategories } = await import('../src/lib/site.ts');

	const offers = getOffers();
	assert.ok(offers.length >= 6);
	assert.ok(offers.every((o) => typeof o.title === 'string' && typeof o.price === 'string'));

	const operations = getOperations();
	assert.ok(operations.length >= 6);

	const contact = getContact();
	assert.equal(contact.id, 1);
	assert.ok(contact.phone.length > 0);

	const categories = getOfferCategories();
	assert.equal(categories[0], 'সব');
	assert.ok(categories.length > 1);

	// Seeding again must not duplicate rows.
	assert.equal(getOffers().length, offers.length);
	assert.equal(getOperations().length, operations.length);
});
