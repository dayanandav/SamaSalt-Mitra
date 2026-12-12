// The brand database, kept in this repository as data/raw/samesalt.db.gz (from SameSalt's
// assets/samesalt.db, github.com/darshanrajagoli/samesalt commit 328b76c, MIT; data from the Kaggle
// "A-Z Medicine Dataset of India", Shudhanshu Singh, CC BY-SA 4.0, Nov 2022). Unpacked once to
// data/build/samesalt.db (gitignored). Python twin: data/brand_db.py.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const BRAND_DB_GZ = join(ROOT, 'data', 'raw', 'samesalt.db.gz');
export const BRAND_DB = join(ROOT, 'data', 'build', 'samesalt.db');

/** Path to the unpacked brand database (unpacks it the first time). */
export function brandDb() {
  if (!existsSync(BRAND_DB)) {
    mkdirSync(dirname(BRAND_DB), { recursive: true });
    writeFileSync(BRAND_DB, gunzipSync(readFileSync(BRAND_DB_GZ)));
  }
  return BRAND_DB;
}
