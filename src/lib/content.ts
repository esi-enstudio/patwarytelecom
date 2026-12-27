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

export type Contact = {
	id: number;
	phone: string;
	alt_phone: string;
	email: string;
	address: string;
	hours: string;
	facebook: string;
};

export const DDL_STATEMENTS = [
	`CREATE TABLE IF NOT EXISTS offers (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		title TEXT NOT NULL,
		description TEXT NOT NULL,
		price TEXT NOT NULL,
		validity TEXT NOT NULL,
		category TEXT NOT NULL,
		badge TEXT NOT NULL DEFAULT '',
		sort_order INTEGER NOT NULL DEFAULT 0,
		active INTEGER NOT NULL DEFAULT 1
	)`,
	`CREATE TABLE IF NOT EXISTS operations (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		title TEXT NOT NULL,
		description TEXT NOT NULL,
		icon TEXT NOT NULL,
		sort_order INTEGER NOT NULL DEFAULT 0
	)`,
	`CREATE TABLE IF NOT EXISTS contacts (
		id INTEGER PRIMARY KEY CHECK (id = 1),
		phone TEXT NOT NULL,
		alt_phone TEXT NOT NULL,
		email TEXT NOT NULL,
		address TEXT NOT NULL,
		hours TEXT NOT NULL,
		facebook TEXT NOT NULL
	)`,
];

export const OFFER_SEED: Array<[string, string, string, string, string, string, number]> = [
	['স্টার্টার সিম অফার', 'নতুন Banglalink SIM-এ আকর্ষণীয় welcome bonus, কম কলরেট ও ডাটা সুবিধা।', 'ফ্রি বোনাস', '৭ দিন', 'SIM', 'জনপ্রিয়', 1],
	['মাসিক ইন্টারনেট প্যাক', 'নিয়মিত ইন্টারনেট ব্যবহারকারীদের জন্য সাশ্রয়ী মাসিক ডাটা প্যাক।', '৳২৯৯', '৩০ দিন', 'Internet', 'সেরা মূল্য', 2],
	['টকটাইম বান্ডেল', 'যেকোনো লোকাল নম্বরে বেশি মিনিট, সাশ্রয়ী দামে।', '৳৯৯', '৩০ দিন', 'Voice', 'নতুন', 3],
	['রিটেইলার স্পেশাল কমিশন', 'নির্ধারিত রিচার্জ ও অ্যাক্টিভেশনে রিটেইলারদের জন্য বিশেষ কমিশন সুবিধা।', 'কমিশন', 'চলমান', 'Retailer', 'রিটেইলার', 4],
	['ডাটা + মিনিট কম্বো', 'ইন্টারনেট ও মিনিট একসাথে—এক প্যাকেই সব সুবিধা।', '৳১৯৯', '৩০ দিন', 'Combo', 'হট', 5],
	['মিনিট অফার', 'নির্দিষ্ট পরিমাণ মিনিট কেনাকাটায় অতিরিক্ত বোনাস মিনিট।', '৳৫৪', '৭ দিন', 'Voice', 'অফার', 6],
];

export const OPERATION_SEED: Array<[string, string, string, number]> = [
	['SIM ও কানেকশন বিতরণ', 'নতুন Banglalink SIM, রিপ্লেসমেন্ট ও প্রয়োজনীয় ডকুমেন্টেশন সহ দ্রুত কানেকশন সেবা প্রদান করি।', 'sim', 1],
	['রিটেইলার ও RSO সাপোর্ট', 'আমাদের অধীনে কাজ করা রিটেইলার ও RSO-দের অনবোর্ডিং, ট্রেনিং এবং দৈনন্দিন সহায়তা দেওয়া হয়।', 'people', 2],
	['রিচার্জ ও লোড সাপ্লাই', 'নির্ভরযোগ্য iTop-up রিচার্জ ব্যালেন্স সাপ্লাই, যাতে রিটেইলাররা সবসময় সার্ভিস চালু রাখতে পারে।', 'recharge', 3],
	['অফার ও ক্যাম্পেইন বাস্তবায়ন', 'Banglalink-এর চলমান অফার ও ক্যাম্পেইন সঠিকভাবে রিটেইলার ও গ্রাহকের কাছে পৌঁছে দেই।', 'offer', 4],
	['গ্রাহক সেবা সহায়তা', 'SIM সংক্রান্ত সমস্যা, অফার তথ্য ও সাধারণ জিজ্ঞাসায় আমরা সহায়তা করে থাকি।', 'support', 5],
	['স্টক ও রিপোর্টিং', 'নিয়মিত স্টক ম্যানেজমেন্ট, বিক্রয় রিপোর্টিং ও স্বচ্ছ হিসাব ব্যবস্থাপনা নিশ্চিত করি।', 'report', 6],
];

export const CONTACT_SEED = {
	phone: '০১৯১৮-৫৩৭১১১',
	alt_phone: '০১৯১৮-৫৩৭১১১',
	email: 'patwarytelecom@gmail.com',
	address: '“কিছুক্ষণ” পাটোয়ারি কমপ্লেক্স, ২য় তলা, বঙ্গবন্ধু রোড, ভৈরব-২৩৫০, কিশোরগঞ্জ।',
	hours: 'শনি – বৃহস্পতি: সকাল ৮টা – রাত ৯টা (শুক্রবার বন্ধ)',
	facebook: '',
};

// One-time normalization for databases already seeded with older wording.
export const NORMALIZE_OPERATIONS_SQL = `UPDATE operations
	SET title = replace(replace(title, 'DSR', 'RSO'), 'easyload/রিচার্জ', 'iTop-up রিচার্জ'),
		description = replace(replace(description, 'DSR', 'RSO'), 'easyload/রিচার্জ', 'iTop-up রিচার্জ')
	WHERE title LIKE '%DSR%' OR description LIKE '%DSR%' OR title LIKE '%easyload/%' OR description LIKE '%easyload/%'`;

export const INSERT_OFFER_SQL = `INSERT INTO offers (title, description, price, validity, category, badge, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)`;
export const INSERT_OPERATION_SQL = `INSERT INTO operations (title, description, icon, sort_order) VALUES (?, ?, ?, ?)`;
export const INSERT_CONTACT_SQL = `INSERT INTO contacts (id, phone, alt_phone, email, address, hours, facebook) VALUES (1, ?, ?, ?, ?, ?, ?)`;

// Replace placeholder contact details in databases seeded before the real info was provided.
export const UPDATE_PLACEHOLDER_CONTACT_SQL = `UPDATE contacts SET phone = ?, alt_phone = ?, email = ?, address = ?, hours = ?, facebook = ''
	WHERE id = 1 AND (phone LIKE '%XXXX%' OR email = 'info@patwarytelecom.com' OR address LIKE '%আপনার এলাকা%' OR hours LIKE '%শুক্রবার বন্ধ%' OR facebook = 'https://facebook.com/')`;

// Upgrade the opening-hours wording without touching any other manually edited contact fields.
export const UPDATE_HOURS_SQL = `UPDATE contacts SET hours = ?
	WHERE id = 1 AND hours IN ('শনি – বৃহস্পতি: সকাল ১০টা – সন্ধ্যা ৭টা (শুক্রবার বন্ধ)', 'সকাল ৮টা – রাত ৯টা')`;

// Convert previously stored English phone/address to the Bangla display format.
export const UPDATE_CONTACT_BANGLA_SQL = `UPDATE contacts SET phone = ?, alt_phone = ?, address = ?
	WHERE id = 1 AND (phone IN ('01918537111', '+8801918537111') OR address LIKE '%Kichukhon%' OR address LIKE '%কিচুখন%' OR address LIKE '%আপনার এলাকা%')`;
