import { getDatabase } from './db.ts';

export type Offer = {
	id: number;
	title: string;
	description: string;
	price: string;
	validity: string;
	category: string;
	badge: string;
	sort_order: number;
};

export type Operation = {
	id: number;
	title: string;
	description: string;
	icon: string;
	sort_order: number;
};

function seed() {
	const db = getDatabase();
	db.exec(`
		CREATE TABLE IF NOT EXISTS offers (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			title TEXT NOT NULL,
			description TEXT NOT NULL,
			price TEXT NOT NULL,
			validity TEXT NOT NULL,
			category TEXT NOT NULL,
			badge TEXT NOT NULL DEFAULT '',
			sort_order INTEGER NOT NULL DEFAULT 0,
			active INTEGER NOT NULL DEFAULT 1
		);

		CREATE TABLE IF NOT EXISTS operations (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			title TEXT NOT NULL,
			description TEXT NOT NULL,
			icon TEXT NOT NULL,
			sort_order INTEGER NOT NULL DEFAULT 0
		);

		CREATE TABLE IF NOT EXISTS contacts (
			id INTEGER PRIMARY KEY CHECK (id = 1),
			phone TEXT NOT NULL,
			alt_phone TEXT NOT NULL,
			email TEXT NOT NULL,
			address TEXT NOT NULL,
			hours TEXT NOT NULL,
			facebook TEXT NOT NULL
		);
	`);

	const offerCount = db.prepare('SELECT COUNT(*) AS count FROM offers').get() as { count: number };
	if (offerCount.count === 0) {
		const insert = db.prepare(`
			INSERT INTO offers (title, description, price, validity, category, badge, sort_order)
			VALUES (?, ?, ?, ?, ?, ?, ?)
		`);
		const offers = [
			['স্টার্টার সিম অফার', 'নতুন Banglalink SIM-এ আকর্ষণীয় welcome bonus, কম কলরেট ও ডাটা সুবিধা।', 'ফ্রি বোনাস', '৭ দিন', 'SIM', 'জনপ্রিয়', 1],
			['মাসিক ইন্টারনেট প্যাক', 'নিয়মিত ইন্টারনেট ব্যবহারকারীদের জন্য সাশ্রয়ী মাসিক ডাটা প্যাক।', '৳২৯৯', '৩০ দিন', 'Internet', 'সেরা মূল্য', 2],
			['টকটাইম বান্ডেল', 'যেকোনো লোকাল নম্বরে বেশি মিনিট, সাশ্রয়ী দামে।', '৳৯৯', '৩০ দিন', 'Voice', 'নতুন', 3],
			['রিটেইলার স্পেশাল কমিশন', 'নির্ধারিত রিচার্জ ও অ্যাক্টিভেশনে রিটেইলারদের জন্য বিশেষ কমিশন সুবিধা।', 'কমিশন', 'চলমান', 'Retailer', 'রিটেইলার', 4],
			['ডাটা + মিনিট কম্বো', 'ইন্টারনেট ও মিনিট একসাথে—এক প্যাকেই সব সুবিধা।', '৳১৯৯', '৩০ দিন', 'Combo', 'হট', 5],
			['মিনিট অফার', 'নির্দিষ্ট পরিমাণ মিনিট কেনাকাটায় অতিরিক্ত বোনাস মিনিট।', '৳৫৪', '৭ দিন', 'Voice', 'অফার', 6],
		];
		for (const o of offers) insert.run(...o);
	}

	const opCount = db.prepare('SELECT COUNT(*) AS count FROM operations').get() as { count: number };
	if (opCount.count === 0) {
		const insert = db.prepare(`
			INSERT INTO operations (title, description, icon, sort_order)
			VALUES (?, ?, ?, ?)
		`);
		const ops = [
			['SIM ও কানেকশন বিতরণ', 'নতুন Banglalink SIM, রিপ্লেসমেন্ট ও প্রয়োজনীয় ডকুমেন্টেশন সহ দ্রুত কানেকশন সেবা প্রদান করি।', 'sim', 1],
			['রিটেইলার ও DSR সাপোর্ট', 'আমাদের অধীনে কাজ করা রিটেইলার ও DSR-দের অনবোর্ডিং, ট্রেনিং এবং দৈনন্দিন সহায়তা দেওয়া হয়।', 'people', 2],
			['রিচার্জ ও লোড সাপ্লাই', 'নির্ভরযোগ্য easyload/রিচার্জ ব্যালেন্স সাপ্লাই, যাতে রিটেইলাররা সবসময় সার্ভিস চালু রাখতে পারে।', 'recharge', 3],
			['অফার ও ক্যাম্পেইন বাস্তবায়ন', 'Banglalink-এর চলমান অফার ও ক্যাম্পেইন সঠিকভাবে রিটেইলার ও গ্রাহকের কাছে পৌঁছে দেই।', 'offer', 4],
			['গ্রাহক সেবা সহায়তা', 'SIM সংক্রান্ত সমস্যা, অফার তথ্য ও সাধারণ জিজ্ঞাসায় আমরা সহায়তা করে থাকি।', 'support', 5],
			['স্টক ও রিপোর্টিং', 'নিয়মিত স্টক ম্যানেজমেন্ট, বিক্রয় রিপোর্টিং ও স্বচ্ছ হিসাব ব্যবস্থাপনা নিশ্চিত করি।', 'report', 6],
		];
		for (const o of ops) insert.run(...o);
	}

	const contactCount = db.prepare('SELECT COUNT(*) AS count FROM contacts').get() as { count: number };
	if (contactCount.count === 0) {
		db.prepare(`
			INSERT INTO contacts (id, phone, alt_phone, email, address, hours, facebook)
			VALUES (1, ?, ?, ?, ?, ?, ?)
		`).run(
			'+880 1XXX-XXXXXX',
			'+880 1XXX-XXXXXX',
			'info@patwarytelecom.com',
			'আপনার এলাকা, জেলা, বাংলাদেশ',
			'শনি – বৃহস্পতি: সকাল ১০টা – সন্ধ্যা ৭টা (শুক্রবার বন্ধ)',
			'https://facebook.com/'
		);
	}
}

export function getOffers(category?: string): Offer[] {
	seed();
	const db = getDatabase();
	if (category && category !== 'সব') {
		return db.prepare('SELECT * FROM offers WHERE active = 1 AND category = ? ORDER BY sort_order, id').all(category) as unknown as Offer[];
	}
	return db.prepare('SELECT * FROM offers WHERE active = 1 ORDER BY sort_order, id').all() as unknown as Offer[];
}

export function getOfferCategories(): string[] {
	seed();
	const db = getDatabase();
	const rows = db.prepare('SELECT DISTINCT category FROM offers WHERE active = 1 ORDER BY category').all() as { category: string }[];
	return ['সব', ...rows.map((r) => r.category)];
}

export function getOperations(): Operation[] {
	seed();
	const db = getDatabase();
	return db.prepare('SELECT * FROM operations ORDER BY sort_order, id').all() as unknown as Operation[];
}

export function getContact() {
	seed();
	const db = getDatabase();
	return db.prepare('SELECT * FROM contacts WHERE id = 1').get() as {
		phone: string; alt_phone: string; email: string; address: string; hours: string; facebook: string;
	};
}
