# Resume instructions (survive interruptions)

This project is built with the Ink Explainer Kit. Everything is idempotent, so after a
power cut, network drop or new session, just run the steps below in order.

Current state: **scenes are written and checked** (`scenes/ch01.js`, 13 scenes, no
errors or warnings), preview reviewed, master render started. Output goes to `out/`.

## 1. Re-run the render (resumes, does not restart)
```bash
cd /home/humphrey/Downloads/Projects/video-kit
python3 tools/kit.py render projects/copyright-not-holy --workers 1 --small
```
Finished chapters are skipped; only `work/seg/ch01.mp4` remaining work is redone.
A finished render ends with `DONE:` and writes:
- `out/copyright-not-holy.mp4` (1080p master)
- `out/copyright-not-holy-small.mp4` (720p copy)
- `out/copyright-not-holy-thumbnail.png`

Check for a finished master first: `ls -l projects/copyright-not-holy/out/`.

## 2. Player page and verification
```bash
python3 tools/kit.py build projects/copyright-not-holy
python3 tools/kit.py verify projects/copyright-not-holy
```
`build` writes `out/copyright-not-holy-player.html`; `verify` probes codecs, duration
and loudness and fails loudly if the MP4 is broken.

## 3. Captions (already generated, regenerate only if timing changes)
```bash
python3 projects/copyright-not-holy/make_srt.py
```
Writes `out/copyright-not-holy.srt` from `work/timing.json` (word-level times).

## Notes
- Do not edit `engine/` or `tools/`.
- If Playwright/Chromium is missing after a reinstall:
  `python3 -m playwright install chromium`.
- The article text (`article.md`) and the voiceover (`voiceover.wav`) are fixed inputs;
  `prep` output (`work/timing.json`, `work/outline.md`) must not be regenerated unless
  the audio changes, or all cue timings move.
