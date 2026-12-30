# Gianluca Monturano — academic website V2

Static GitHub Pages site in English. No application server, framework, dependencies or build step are needed to view the committed site.

## Preview
From the extracted repository folder:
```bash
python -m http.server 8000
```
Open http://localhost:8000. The V2 can also be opened locally via index.html; the local HTTP server is recommended for all features.

## Publication gallery & computational lab
- Research contains all 32 research records from the original Research page, including 11 A-class articles, one scientific-journal article, two working papers, five chapters and 13 submitted/ongoing papers.
- All 11 A-class article cards have at least one genuine source figure URL. One FEEM working paper also has an authentic extracted figure. Remote figures are loaded asynchronously as cards approach the viewport; known URLs are tried sequentially, with verified local fallback for each A-class article. Publisher failures are shown explicitly. No synthetic charts.
- Computational Lab contains all eight original repositories, their associated publications, methods, descriptions and documentation links. Metadata from the public GitHub API is shown when accessible; currently six repositories respond publicly, while two return 404 (possibly private or renamed). No invented metrics.
- `data/publications.json` is the canonical publication/repository catalog. Edit it, preserving a unique stable id for each paper, and run `python scripts/render_catalog.py` to update the static Home, Research and Lab HTML. No browser build process is needed.
- `python scripts/refresh_metadata.py` refreshes public GitHub snapshots and discovers figure URLs from publisher DOI pages. It retains previous metadata upon failures; it does not invent new publications or figures. The optional GitHub Actions workflow runs weekly on the default branch and can be dispatched manually on a branch. If publishing from a non-default branch, run it manually there. Review commits and verify Pages has deployed them.
- See FIGURE-SOURCES.md for source details and rights checks.

## URLs and preservation
All original HTML page URLs remain, including software.html (now Computational Lab), dissemination.html (Outreach), and the course URL. Old Research section fragments link to their new Projects / Service pages. CV PDF, LaTeX source, existing build-cv.yml workflow, teaching PDFs, R scripts, and original assets are retained unchanged. Existing dates and academic information are retained rather than guessed. Map filters remain available even if Leaflet fails to load.

## Deploy safely
Use a new branch, e.g. redesign-v2-final. Extract this ZIP and copy its contents into the repository root, not the containing folder. Include hidden .github and data, assets, scripts directories. Commit all files, verify the preview, then switch Settings → Pages to that branch / (root) only when satisfied. Keep the existing branch as rollback. Nothing has been published by ChatGPT.
