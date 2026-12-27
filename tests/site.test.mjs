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

	const { getOffers, getOperations, getContact, getOfferCategories, getSiteStore } = await import('../src/lib/site.ts');

	const offers = await getOffers();
	assert.ok(offers.length >= 6);
	assert.ok(offers.every((o) => typeof o.title === 'string' && typeof o.price === 'string'));

	const operations = await getOperations();
	assert.ok(operations.length >= 6);

	const contact = await getContact();
	assert.equal(contact.id, 1);
	assert.equal(contact.phone, '০১৯১৮-৫৩৭১১১');
	assert.equal(contact.email, 'patwarytelecom@gmail.com');
	assert.match(contact.address, /“কিছুক্ষণ”.*ভৈরব-২৩৫০, কিশোরগঞ্জ/);
	assert.equal(contact.hours, 'শনি – বৃহস্পতি: সকাল ৮টা – রাত ৯টা (শুক্রবার বন্ধ)');

	const categories = await getOfferCategories();
	assert.equal(categories[0], 'সব');
	assert.ok(categories.length > 1);

	assert.equal((await getSiteStore()).backend, 'node-sqlite');

	// Seeding again must not duplicate rows.
	assert.equal((await getOffers()).length, offers.length);
	assert.equal((await getOperations()).length, operations.length);
});
