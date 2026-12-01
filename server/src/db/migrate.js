import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { pool } from "./pool.js";

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "migrations");

await pool.query(`CREATE TABLE IF NOT EXISTS _migrations (
  name TEXT PRIMARY KEY, applied_at TIMESTAMPTZ DEFAULT now())`);

const done = new Set((await pool.query("SELECT name FROM _migrations")).rows.map(r => r.name));

for (const file of fs.readdirSync(dir).filter(f => f.endsWith(".sql")).sort()) {
  if (done.has(file)) continue;
  console.log("Applying", file);
  await pool.query(fs.readFileSync(path.join(dir, file), "utf8"));
  await pool.query("INSERT INTO _migrations(name) VALUES ($1)", [file]);
}
console.log("Migrations complete");
await pool.end();