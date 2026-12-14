"""The brand database, kept in this repository as data/raw/brands.db.gz (see data/brand_db.mjs).
Unpacked once to data/build/brands.db (gitignored)."""
import gzip
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BRAND_DB_GZ = ROOT / "data" / "raw" / "brands.db.gz"
BRAND_DB = ROOT / "data" / "build" / "brands.db"


def brand_db() -> str:
    """Path to the unpacked brand database (unpacks it the first time)."""
    if not BRAND_DB.exists():
        BRAND_DB.parent.mkdir(parents=True, exist_ok=True)
        with gzip.open(BRAND_DB_GZ, "rb") as src, open(BRAND_DB, "wb") as dst:
            shutil.copyfileobj(src, dst)
    return str(BRAND_DB)
