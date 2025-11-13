import { readFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Pool } from 'pg';
import dns from 'dns';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const databaseUrl = process.env.DATABASE_URL || '';

function buildPgConfig() {
	if (!databaseUrl) {
		throw new Error(
			'PostgreSQL: DATABASE_URL manquant. Renseignez DATABASE_URL dans server/.env.'
		);
	}
	return {
		connectionString: databaseUrl,
		ssl: process.env.PGSSL === 'true' ? { rejectUnauthorized: false } : false
	};
}

export const pool = new Pool({
	...buildPgConfig(),
	lookup: (hostname, options, callback) => {
		return dns.lookup(
			hostname,
			{ ...options, family: 4, hints: dns.ADDRCONFIG | dns.V4MAPPED },
			callback
		);
	}
});

export async function query(sql, params = []) {
	const client = await pool.connect();
	try {
		const res = await client.query(sql, params);
		return res;
	} finally {
		client.release();
	}
}

export async function initDb() {
	const schemaPath = path.join(__dirname, 'schema.sql');
	const sql = readFileSync(schemaPath, 'utf-8');
	await query(sql);

	// Seed default rooms if none exist
	const existing = await query('SELECT COUNT(*)::int AS count FROM rooms');
	if (existing.rows[0].count === 0) {
		await query('INSERT INTO rooms (name) VALUES ($1), ($2), ($3)', [
			'Général',
			'Tech',
			'Détente'
		]);
	}
}


