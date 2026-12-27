import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

test('SQLite content seeds operations and contact, and reads them back', async (t) => {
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

	const { getOperations, getContact, getSiteStore } = await import('../src/lib/site.ts');
	const { BANGLALINK_INTERNET_OFFERS_URL } = await import('../src/lib/content.ts');

	assert.equal(BANGLALINK_INTERNET_OFFERS_URL, 'https://banglalink.net/prepaid/internet');

	const operations = await getOperations();
	assert.ok(operations.length >= 6);

	const contact = await getContact();
	assert.equal(contact.id, 1);
	assert.equal(contact.phone, '০১৯১৮-৫৩৭১১১');
	assert.equal(contact.email, 'patwarytelecom@gmail.com');
	assert.match(contact.address, /“কিছুক্ষণ”.*ভৈরব-২৩৫০, কিশোরগঞ্জ/);
	assert.equal(contact.hours, 'শনি – বৃহস্পতি: সকাল ৮টা – রাত ৯টা (শুক্রবার বন্ধ)');

	assert.equal((await getSiteStore()).backend, 'node-sqlite');

	// Seeding again must not duplicate rows.
	assert.equal((await getOperations()).length, operations.length);
});
