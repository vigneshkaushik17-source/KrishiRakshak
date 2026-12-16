import os
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent.parent
IS_VERCEL = bool(os.getenv("VERCEL") or os.getenv("VERCEL_ENV"))

def _resolve_writable_dir(preferred: Path, tmp_fallback: Path) -> Path:
    if IS_VERCEL:
        tmp_fallback.mkdir(parents=True, exist_ok=True)
        return tmp_fallback
    try:
        preferred.mkdir(parents=True, exist_ok=True)
        return preferred
    except OSError:
        tmp_fallback.mkdir(parents=True, exist_ok=True)
        return tmp_fallback

DATA_DIR = _resolve_writable_dir(PROJECT_ROOT / "data", Path("/tmp/krishirakshak_data"))
UPLOADS_DIR = _resolve_writable_dir(PROJECT_ROOT / "uploads", Path("/tmp/krishirakshak_uploads"))

class Settings:
    PROJECT_NAME: str = "KrishiRakshak"
    TAGLINE: str = "Protecting Crops. Empowering Farmers. Preserving Nature."
    DATABASE_URL: str = os.getenv("DATABASE_URL", f"sqlite:///{DATA_DIR / 'krishirakshak.db'}")
    SECRET_KEY: str = os.getenv("SECRET_KEY", "krishirakshak-secret-key-2026-vignesh-ai-agriculture")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days
    UPLOADS_DIR: Path = UPLOADS_DIR
    DATA_DIR: Path = DATA_DIR
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")
    OPENWEATHER_API_KEY: str = os.getenv("OPENWEATHER_API_KEY", "")

settings = Settings()
