import {
	CONTACT_SEED,
	DDL_STATEMENTS,
	INSERT_CONTACT_SQL,
	INSERT_OFFER_SQL,
	INSERT_OPERATION_SQL,
	OFFER_SEED,
	NORMALIZE_OPERATIONS_SQL,
	OPERATION_SEED,
	UPDATE_CONTACT_BANGLA_SQL,
	UPDATE_HOURS_SQL,
	UPDATE_PLACEHOLDER_CONTACT_SQL,
	type Contact,
	type Offer,
	type Operation,
} from './content.ts';

export type { Contact, Offer, Operation };

type Statement = {
	bind(...values: unknown[]): Statement;
	all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
	first<T = Record<string, unknown>>(): Promise<T | null>;
	run(): Promise<unknown>;
};

type D1Like = {
	prepare(sql: string): Statement;
	batch(statements: Statement[]): Promise<unknown[]>;
	exec(sql: string): Promise<{ count: number; duration: number }>;
};

export type SiteStore = {
	backend: 'd1' | 'node-sqlite';
	getOffers(category?: string): Promise<Offer[]>;
	getOfferCategories(): Promise<string[]>;
	getOperations(): Promise<Operation[]>;
	getContact(): Promise<Contact>;
	sqliteVersion(): Promise<string | undefined>;
};

function createD1Store(db: D1Like): SiteStore {
	let initialized: Promise<void> | undefined;

	function init() {
		if (initialized) return initialized;
		initialized = (async () => {
			for (const ddl of DDL_STATEMENTS) {
				await db.prepare(ddl).run();
			}
			await db.prepare(NORMALIZE_OPERATIONS_SQL).run();
			{
				const c = CONTACT_SEED;
				await db.prepare(UPDATE_PLACEHOLDER_CONTACT_SQL).bind(c.phone, c.alt_phone, c.email, c.address, c.hours).run();
				await db.prepare(UPDATE_HOURS_SQL).bind(c.hours).run();
				await db.prepare(UPDATE_CONTACT_BANGLA_SQL).bind(c.phone, c.alt_phone, c.address).run();
			}
			const offerCount = (await db.prepare('SELECT COUNT(*) AS count FROM offers').first<{ count: number }>())?.count ?? 0;
			const opCount = (await db.prepare('SELECT COUNT(*) AS count FROM operations').first<{ count: number }>())?.count ?? 0;
			const contactCount = (await db.prepare('SELECT COUNT(*) AS count FROM contacts').first<{ count: number }>())?.count ?? 0;

			const statements: Statement[] = [];
			if (offerCount === 0) {
				for (const row of OFFER_SEED) statements.push(db.prepare(INSERT_OFFER_SQL).bind(...row));
			}
			if (opCount === 0) {
				for (const row of OPERATION_SEED) statements.push(db.prepare(INSERT_OPERATION_SQL).bind(...row));
			}
			if (contactCount === 0) {
				const c = CONTACT_SEED;
				statements.push(db.prepare(INSERT_CONTACT_SQL).bind(c.phone, c.alt_phone, c.email, c.address, c.hours, c.facebook));
			}
			if (statements.length > 0) {
				await db.batch(statements);
			}
		})();
		return initialized;
	}

	return {
		backend: 'd1',
		async getOffers(category) {
			await init();
			const stmt = category && category !== 'সব'
				? db.prepare('SELECT * FROM offers WHERE active = 1 AND category = ? ORDER BY sort_order, id').bind(category)
				: db.prepare('SELECT * FROM offers WHERE active = 1 ORDER BY sort_order, id');
			return (await stmt.all<Offer>()).results;
		},
		async getOfferCategories() {
			await init();
			const rows = (await db.prepare('SELECT DISTINCT category FROM offers WHERE active = 1 ORDER BY category').all<{ category: string }>()).results;
			return ['সব', ...rows.map((r) => r.category)];
		},
		async getOperations() {
			await init();
			return (await db.prepare('SELECT * FROM operations ORDER BY sort_order, id').all<Operation>()).results;
		},
		async getContact() {
			await init();
			const row = await db.prepare('SELECT * FROM contacts WHERE id = 1').first<Contact>();
			if (!row) throw new Error('Contact row missing');
			return row;
		},
		async sqliteVersion() {
			// D1 does not allow sqlite_version(); confirm the SQLite connection instead.
			await db.prepare('SELECT 1 AS ok').first();
			return 'D1 SQLite';
		},
	};
}

function createNodeStore(getDatabase: () => {
	exec(sql: string): unknown;
	prepare(sql: string): {
		all(...args: unknown[]): unknown;
		get(...args: unknown[]): unknown;
		run(...args: unknown[]): unknown;
	};
}): SiteStore {
	let initialized = false;

	function init() {
		if (initialized) return;
		initialized = true;
		const db = getDatabase();
		for (const ddl of DDL_STATEMENTS) db.exec(ddl);
		db.prepare(NORMALIZE_OPERATIONS_SQL).run();
		{
			const c = CONTACT_SEED;
			db.prepare(UPDATE_PLACEHOLDER_CONTACT_SQL).run(c.phone, c.alt_phone, c.email, c.address, c.hours);
			db.prepare(UPDATE_HOURS_SQL).run(c.hours);
			db.prepare(UPDATE_CONTACT_BANGLA_SQL).run(c.phone, c.alt_phone, c.address);
		}

		const offerCount = (db.prepare('SELECT COUNT(*) AS count FROM offers').get() as { count: number }).count;
		const opCount = (db.prepare('SELECT COUNT(*) AS count FROM operations').get() as { count: number }).count;
		const contactCount = (db.prepare('SELECT COUNT(*) AS count FROM contacts').get() as { count: number }).count;

		if (offerCount === 0) {
			const insert = db.prepare(INSERT_OFFER_SQL);
			for (const row of OFFER_SEED) insert.run(...row);
		}
		if (opCount === 0) {
			const insert = db.prepare(INSERT_OPERATION_SQL);
			for (const row of OPERATION_SEED) insert.run(...row);
		}
		if (contactCount === 0) {
			const c = CONTACT_SEED;
			db.prepare(INSERT_CONTACT_SQL).run(c.phone, c.alt_phone, c.email, c.address, c.hours, c.facebook);
		}
	}

	return {
		backend: 'node-sqlite',
		async getOffers(category) {
			init();
			const db = getDatabase();
			if (category && category !== 'সব') {
				return db.prepare('SELECT * FROM offers WHERE active = 1 AND category = ? ORDER BY sort_order, id').all(category) as Offer[];
			}
			return db.prepare('SELECT * FROM offers WHERE active = 1 ORDER BY sort_order, id').all() as Offer[];
		},
		async getOfferCategories() {
			init();
			const rows = getDatabase().prepare('SELECT DISTINCT category FROM offers WHERE active = 1 ORDER BY category').all() as { category: string }[];
			return ['সব', ...rows.map((r) => r.category)];
		},
		async getOperations() {
			init();
			return getDatabase().prepare('SELECT * FROM operations ORDER BY sort_order, id').all() as Operation[];
		},
		async getContact() {
			init();
			return getDatabase().prepare('SELECT * FROM contacts WHERE id = 1').get() as Contact;
		},
		async sqliteVersion() {
			return (getDatabase().prepare('SELECT sqlite_version() AS version').get() as { version: string } | undefined)?.version;
		},
	};
}

let storePromise: Promise<SiteStore> | undefined;

export function getSiteStore(): Promise<SiteStore> {
	if (storePromise) return storePromise;
	storePromise = (async () => {
		try {
			const { env } = await import('cloudflare:workers');
			if (env.DB) return createD1Store(env.DB as unknown as D1Like);
		} catch {
			// Running outside Cloudflare Workers (local dev / Node tests).
		}
		const { getDatabase } = await import(/* @vite-ignore */ './db.ts');
		return createNodeStore(getDatabase);
	})();
	return storePromise;
}

export async function getOffers(category?: string): Promise<Offer[]> {
	return (await getSiteStore()).getOffers(category);
}

export async function getOfferCategories(): Promise<string[]> {
	return (await getSiteStore()).getOfferCategories();
}

export async function getOperations(): Promise<Operation[]> {
	return (await getSiteStore()).getOperations();
}

export async function getContact(): Promise<Contact> {
	return (await getSiteStore()).getContact();
}
