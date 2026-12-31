# Verification — V2
- Chromium 151 headless / Playwright rendered all nine public content pages at 1440 × 900 and 390 × 900. Screenshots inspected; headline spacing and dark mobile menu contrast corrected, then rerendered. No horizontal overflow or JavaScript page errors in the automated checks.
- Local HTTP route emulation served the actual site files to Chromium. Remote publisher images were fetched independently from their real URLs and used as test fixtures; the offline variant blocked every external request and verified 11/11 Class A fallback images plus the FEEM working paper figure.
- Research filter: all 32 records; with code 8; search “Protected Areas” 1. Lab search “healthcare” 1. Mobile navigation opens correctly.
- Outreach: 45 events total, 9 events for 2026; the Leaflet map markers and list work. Basemap tiles were blocked in the test, not verified live, and a visible fallback message was added.
- All local URLs and fragments resolved in an HTML parser. JavaScript syntax checked. Original CV assets, course assets, original media and build-cv.yml compared byte for byte with uploaded original archive.
- GitHub metadata fetched publicly for six of eight repos; two original repository URLs return HTTP 404. Retained all eight.
- Before deployment, verify reuse permissions for cached figures, check current academic affiliation and teaching year against original CV/course records, and review the new maintenance workflow. No GitHub deployment was performed.

# Verification — V3
- Repeated Chromium desktop (1440 × 900) and mobile (390 × 900) checks on all nine content pages: no horizontal overflow, broken displayed images or JavaScript page errors.
- Research: all 32 records, 8 with code, Protected Areas search 1; repository year selector: 2026 = 6, 2025 = 2; healthcare search = 1. Mobile navigation and outreach filters passed.
- Browser tests used local route emulation and genuine publisher image fixtures as in V2; this is not a live GitHub Pages deployment.
- No changes to the original CV/course assets, figure files or workflows.

# Verification — V4
- All nine content pages rendered at desktop 1440 × 900 and mobile 390 × 900; no overflow or JavaScript errors. Research category, code, year and text filtering; Lab year and text filtering; both year accordions; mobile navigation and outreach filters passed.
- Link and fragment audit passed; 32 paper records, 11 journal figure panels and 8 repositories. Working papers have no figure panel, per request.
- The PDF and LaTeX source, original assets, data and workflow files are preserved. Browser preview used local routes, not a live publication.

# Verification — V5
- All nine content pages rendered at 1440 × 900 and 390 × 900; no overflow or JavaScript errors. Research and Lab search, filters and year accordions, mobile navigation, and outreach filters passed.
- Link and fragment audit passed. Public research list contains 29 selected records, 11 authentic journal figure panels and 8 replication repositories. The supplied CV source is separate from the selected website bibliography.
- A decorative network animation is disabled by the prefers-reduced-motion setting and pauses offscreen.
- The original GitHub Actions LaTeX workflow remains unchanged.
- Verified Project accordion toggling, dashboard and course links; confirmed the network animates in normal mode and remains static with reduced-motion enabled.
- All 11 journal figures loaded from authentic local fallbacks with external network blocked.
- Compiled the full supplied LaTeX CV using Tectonic, corrected legacy font encoding and long DOI link typesetting, and visually inspected the 15-page PDF. New source and PDF are installed together in cv/.

# Verification — V6
- Nine content pages rendered at desktop 1440 × 900 and mobile 390 × 900 without overflow, broken displayed images or JavaScript errors. Existing publication, repository and outreach filtering tests passed.
- Checked all local links and fragments, three home shortcuts, contact placement, 29 selected research records, 11 authentic figure panels, 8 repositories and unchanged CV LaTeX/PDF.
- Verified independent dashboard accordion, career year and keyboard selection, role links and page reading-progress behavior.
