"""The brand database, kept in this repository as data/raw/samesalt.db.gz (see data/brand_db.mjs).
Unpacked once to data/build/samesalt.db (gitignored)."""
import gzip
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BRAND_DB_GZ = ROOT / "data" / "raw" / "samesalt.db.gz"
BRAND_DB = ROOT / "data" / "build" / "samesalt.db"


def brand_db() -> str:
    """Path to the unpacked brand database (unpacks it the first time)."""
    if not BRAND_DB.exists():
        BRAND_DB.parent.mkdir(parents=True, exist_ok=True)
        with gzip.open(BRAND_DB_GZ, "rb") as src, open(BRAND_DB, "wb") as dst:
            shutil.copyfileobj(src, dst)
    return str(BRAND_DB)
