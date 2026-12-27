import pg from "pg";

const { Pool } = pg;

const config = process.env.DATABASE_URL
  ? { connectionString: process.env.DATABASE_URL }
  : {
      host: process.env.DB_HOST || "localhost",
      port: Number(process.env.DB_PORT) || 5432,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    };

if (process.env.DB_SSL === "true") {
  config.ssl = { rejectUnauthorized: false };
}

const db = new Pool({ ...config, max: 10 });

export default db;
