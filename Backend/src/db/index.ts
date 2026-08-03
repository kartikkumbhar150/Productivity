import pg from 'pg';
import dotenv from 'dotenv';

// Fix Postgres DATE parsing timezone issue (OID 1082 is DATE)
pg.types.setTypeParser(1082, (stringValue) => stringValue);

dotenv.config();

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

pool.on('connect', () => {
  console.log('✅ Connected to Neon PostgreSQL');
});

pool.on('error', (err) => {
  console.error('❌ Database pool error:', err.message);
});

export default pool;
