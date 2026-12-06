# Zhang Leyin — Portfolio 2026

Personal portfolio site for Zhang Leyin: game design, level design, real-time
narrative, illustration and the playable *Orpheus* web case study.

## Pages

- `/` — portfolio homepage (Chinese / English)
- `/orpheus/` — Orpheus case study
- `/orpheus/play/` — playable Orpheus prototype
- `assets/NTU-Portfolio.pdf` — downloadable portfolio PDF

## Local preview

```powershell
python -m http.server 4176 --bind 127.0.0.1
```

Then open <http://127.0.0.1:4176/>.

## Deployment

The site is a static build. Publish the repository root as-is to any static host
(GitHub Pages, Cloudflare Pages, Netlify, etc.). `.nojekyll` is included for
GitHub Pages.

## Notes

- All paths are relative, so the site also works from a subdirectory.
- The Orpheus prototype keeps its own `assets/` and `data/` folders under
  `orpheus/play/`.
