# Audio — Beautiful Chaos

[MP3 soundtrack](Beautiful_Chaos_HipHop.mp3) is immediately usable. To restore the original uncompressed WAV (48 kHz stereo, 150 seconds), clone/download the episode folder and run:

```sh
python assets/audio/restore_wav.py
```

Run from the episode folder. The script concatenates the three files in [wav_parts/](wav_parts/) and verifies byte length (28,800,044) and SHA-256 `f7fdf3d6880cb71d255b71a6e0cb17aa392bfb182e0c2b466f7e80cadba37d12` before writing the final WAV. No re-encoding or quality change. The single uncompressed WAV exceeded one-upload connector size; original bits are all present in the parts.
