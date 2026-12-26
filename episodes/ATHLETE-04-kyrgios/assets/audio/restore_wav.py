#!/usr/bin/env python3
"""Restore original 150s WAV bit-for-bit from GitHub file parts."""
from pathlib import Path
import hashlib
import shutil
HERE = Path(__file__).resolve().parent
OUT = HERE / "Beautiful_Chaos_HipHop.wav"
EXPECTED_SIZE = 28800044
EXPECTED_SHA256 = "f7fdf3d6880cb71d255b71a6e0cb17aa392bfb182e0c2b466f7e80cadba37d12"
PARTS = [
    HERE / "wav_parts" / "Beautiful_Chaos_HipHop.wav.part01",
    HERE / "wav_parts" / "Beautiful_Chaos_HipHop.wav.part02",
    HERE / "wav_parts" / "Beautiful_Chaos_HipHop.wav.part03",
]
def valid(p):
    if not p.is_file() or p.stat().st_size != EXPECTED_SIZE:
        return False
    with p.open("rb") as f:
        return hashlib.file_digest(f, "sha256").hexdigest() == EXPECTED_SHA256
if OUT.exists():
    if not valid(OUT):
        raise SystemExit(f"Refusing to overwrite unexpected file: {OUT}")
    print(f"Already verified: {OUT}")
else:
    tmp = OUT.with_suffix(".wav.tmp")
    with tmp.open("xb") as dest:
        for part in PARTS:
            with part.open("rb") as src:
                shutil.copyfileobj(src, dest)
    if not valid(tmp):
        tmp.unlink()
        raise SystemExit("WAV verification failed")
    tmp.rename(OUT)
    print(f"Restored and verified: {OUT}")
