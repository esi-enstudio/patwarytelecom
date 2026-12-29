import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('customer care page contains the Bhairab shop details and actions', async () => {
	const source = await readFile(new URL('../src/pages/customer-care.astro', import.meta.url), 'utf8');

	assert.match(source, /Islam Pharmacy And Telecom/);
	assert.match(source, /ভৈরব কাস্টমার কেয়ার/);
	assert.match(source, /বর্তমান Banglalink Customer Care/);
	assert.match(source, /01931672111/);
	assert.match(source, /tel:\+8801931672111/);
	assert.match(source, /https:\/\/maps\.app\.goo\.gl\/rP45qtgUwHdf6U2Q6/);
});

test('header and footer link to the customer care page', async () => {
	const [header, footer] = await Promise.all([
		readFile(new URL('../src/components/Header.astro', import.meta.url), 'utf8'),
		readFile(new URL('../src/components/Footer.astro', import.meta.url), 'utf8'),
	]);

	assert.match(header, /কাস্টমার কেয়ার/);
	assert.match(header, /href:\s*'\/customer-care'/);
	assert.match(footer, /কাস্টমার কেয়ার/);
	assert.match(footer, /href="\/customer-care"/);
});

test('shared navigation section links work from the customer care route', async () => {
	const [header, footer] = await Promise.all([
		readFile(new URL('../src/components/Header.astro', import.meta.url), 'utf8'),
		readFile(new URL('../src/components/Footer.astro', import.meta.url), 'utf8'),
	]);

	assert.match(header, /href:\s*'\/#operations'/);
	assert.match(header, /href:\s*'\/#about'/);
	assert.match(header, /href:\s*'\/#contact'/);
	assert.match(header, /href="\/#contact"/);
	assert.match(footer, /href="\/#operations"/);
	assert.match(footer, /href="\/#about"/);
	assert.match(footer, /href="\/#contact"/);
});

test('customer care page embeds the supplied Islam Pharmacy And Telecom location map', async () => {
	const source = await readFile(new URL('../src/pages/customer-care.astro', import.meta.url), 'utf8');

	assert.match(source, /<iframe\b/);
	assert.match(source, /https:\/\/www\.google\.com\/maps\/embed\?pb=/);
	assert.match(source, /37541c028bfcec11/);
	assert.match(source, /Islam%20Pharmacy%20And%20Telecom/);
	assert.match(source, /loading="lazy"/);
});

test('homepage shows the supplied map full-width after contact and outside Quick Support', async () => {
	const source = await readFile(new URL('../src/components/Contact.astro', import.meta.url), 'utf8');
	const contactSectionStart = source.indexOf('<section class="section section-alt" id="contact">');
	const contactSectionEnd = source.indexOf('</section>', contactSectionStart) + '</section>'.length;
	const mapSectionStart = source.indexOf('<section class="contact-map-section"');
	const contactSection = source.slice(contactSectionStart, contactSectionEnd);
	const mapSection = source.slice(mapSectionStart);

	assert.ok(mapSectionStart > contactSectionEnd, 'map section should follow the contact details section');
	assert.doesNotMatch(contactSection, /<iframe\b/, 'Quick Support must not contain a map');
	assert.match(mapSection, /37541d38cad4b42d/);
	assert.match(mapSection, /Banglalink%20Distribution%20House/);
	assert.match(mapSection, /1798528386677/);
	assert.match(mapSection, /<iframe\b/);
	assert.match(mapSection, /loading="lazy"/);
	assert.match(mapSection, /\.contact-map-frame[\s\S]*?width:\s*100%/);
	assert.match(mapSection, /height:\s*clamp\(/);
});
