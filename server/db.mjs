import { readdir, readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import pg from "pg";

const databaseUrl = process.env.DATABASE_URL?.trim() ?? "";
const published = (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
const cache = globalThis;

export async function sql(text, params = []) {
  if (databaseUrl !== "") {
    cache.muraDbPool ??= new pg.Pool({ connectionString: databaseUrl, max: 5 });
    return (await cache.muraDbPool.query(text, params)).rows;
  }

  const building =
    process.env.npm_lifecycle_event === "build" || process.env.NEXT_PHASE === "phase-production-build";
  if (published && !building) {
    throw new Error("DATABASE_URL is not set");
  }

  cache.muraDbLocal ??= startLocal().catch((error) => {
    cache.muraDbLocal = undefined;
    throw error;
  });
  return (await (await cache.muraDbLocal).query(text, params)).rows;
}

async function startLocal() {
  const db = new PGlite(process.env.NODE_ENV === "production" ? undefined : ".pglite");
  try {
    await db.exec("create table if not exists schema_migrations (name text primary key)");
    const done = new Set((await db.query("select name from schema_migrations")).rows.map((row) => row.name));
    const files = (await readdir("migrations").catch(() => [])).filter((file) => file.endsWith(".sql")).sort();
    for (const file of files.filter((name) => !done.has(name))) {
      const migration = await readFile(`migrations/${file}`, "utf8");
      await db.transaction(async (tx) => {
        await tx.exec(migration);
        await tx.query("insert into schema_migrations (name) values ($1)", [file]);
      });
    }
    return db;
  } catch (error) {
    await db.close().catch(() => undefined);
    throw error;
  }
}

export async function saveInvitation(email) {
  const rows = await sql(
    "insert into invitations (email) values ($1) on conflict (email) do nothing returning email, created_at",
    [email],
  );
  if (rows.length > 0) return { already: false, createdAt: rows[0].created_at };
  return { already: true };
}

export async function removeInvitation(email) {
  await sql("delete from invitations where email = $1", [email]);
}
