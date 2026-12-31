# Gianluca Monturano — academic website V6

Static GitHub Pages site in English. No application server, framework, dependencies or build step are needed to view the committed site.

## Preview
From the extracted repository folder:
```bash
python -m http.server 8000
```
Open http://localhost:8000. The V6 can also be opened locally via index.html; the local HTTP server is recommended for all features.

## Publications & computational lab
- Research contains 29 selected records: 11 A-class articles, two working papers, three chapters and 13 submitted/ongoing papers. Three records were explicitly removed from the website in V5; the full supplied scientific CV is retained.
- All 11 A-class article cards have at least one genuine source figure URL. The original FEEM working-paper figure is retained in the assets, but working papers are now displayed as a plain list as requested. Remote figures are loaded asynchronously as cards approach the viewport; known URLs are tried sequentially, with verified local fallback for each A-class article. Publisher failures are shown explicitly. No synthetic charts.
- Computational Lab contains all eight original repositories, their associated publications, methods, descriptions and repository links. Metadata from the public GitHub API is shown when accessible; currently six repositories respond publicly, while two return 404 (possibly private or renamed). No invented metrics.
- `data/publications.json` is the canonical publication/repository catalog. Edit it, preserving a unique stable id for each paper, and run `python scripts/render_catalog.py` to update the static Home statistics, Research and Lab HTML. No browser build process is needed.
- `python scripts/refresh_metadata.py` refreshes public GitHub snapshots and discovers figure URLs from publisher DOI pages. It retains previous metadata upon failures; it does not invent new publications or figures. The optional GitHub Actions workflow runs weekly on the default branch and can be dispatched manually on a branch. If publishing from a non-default branch, run it manually there. Review commits and verify Pages has deployed them.
- See FIGURE-SOURCES.md for source details and rights checks.

## URLs and preservation
All original HTML page URLs remain, including software.html (now Computational Lab), dissemination.html (Outreach), and the course URL. Old Research section fragments link to their new Projects / Service pages. CV PDF, LaTeX source, existing build-cv.yml workflow, teaching PDFs, R scripts, and original assets are retained unchanged. Existing dates and academic information are retained rather than guessed. Map filters remain available even if Leaflet fails to load.

## Deploy safely
Use your existing redesign branch, or a new branch if you need a separate preview. Extract this ZIP and copy its contents into the repository root, not the containing folder. Include hidden .github and data, assets, scripts directories. Commit all files, verify the preview, then switch Settings → Pages to that branch / (root) only when satisfied. Keep the existing branch as rollback. Nothing has been published by ChatGPT.

## V3 refinement
The home page combines the full biography, profile photograph, contact details and academic links without the featured-paper cards or oversized headline. Research uses chronological year groups and a one-paper-per-row layout; the previously separate scientific-journal article is included under Journal articles. Book chapters and submitted/ongoing work are compact citation lists. Each publication title with a DOI or verified source is clickable. Computational Lab groups the original repository records by publication year, with a year selector, Repository/Paper links and the research toolkit in the header. Teaching uses light panels for current and previous courses. Existing URLs, figure fallbacks, data and workflow are preserved.

## V4 refinement
Compact heading typography and home statistics; unframed profile logos. Journal figures have larger display panels. Research and Lab year groups are expandable and have year filters; working papers, edited volumes and ongoing research are compact lists. Projects, teaching and service have consistent section panels. CV roles sit beside the PDF viewer and include the user-provided CAPP affiliation (no start date assumed). The pre-existing PDF and LaTeX source are unchanged.

## V5 refinement
Shared branding includes PhD. Home contact information sits below the navigation band. Journal citations use a prominent journal name; the public research selection follows the requested order and exclusions. Computational Lab features an abstract animated network (not research data), a compact toolkit and the MUR-FRES Micro dashboard, with FEEM and dashboard links. Projects panels are expandable; teaching courses are integrated into the Courses section. The CV page matches the four career categories requested and uses the supplied LaTeX source, with the original build workflow retained. The source and rebuilt PDF are both in cv/.

## V6 refinement
Email addresses and academic profile icons are beneath the portrait, with the department address beneath the home footer. The black shortcuts bar contains only three navigation links. Publication titles use blue and journal names wine red. The dashboard archive has a separate expandable 2026 group based on the documented data-access year. A shared reading-progress indicator and optional interactive career chronology on the CV page add navigational detail while preserving the original files and content.
