import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import db from "./db.config.js";

const schemaPath = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "schema.sql",
);

export async function initDatabase() {
  const schema = await readFile(schemaPath, "utf8");
  await db.query(schema);
}
