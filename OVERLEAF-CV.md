# CV workflow
The website displays `cv/main.pdf`; the LaTeX source is `cv/main.tex`.
The existing Build CV from LaTeX workflow compiles and commits the PDF on pushes affecting cv/ or on manual dispatch.
Overleaf Git/GitHub integration requires an eligible account. Keep the Overleaf project rooted in the CV directory; sync via a local clone of the Overleaf project and copy its sources into the website repository's cv/ directory, then commit and push. Do not overwrite the website repository with the Overleaf project.
GitHub Pages branch-based publishing may not run after a commit made with GITHUB_TOKEN. If the PDF is not updated online, push the compiled PDF yourself or configure a Pages deployment workflow / authorized token. Never commit tokens.
