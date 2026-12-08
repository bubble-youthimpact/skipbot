# SkipBot website (skipbot.org)

Static build of the SkipBot marketing site, ready for GitHub Pages. Upload everything
in this folder to the repository root (keep `CNAME` and `.nojekyll`).

- Pages: `/` (home), `/about/`, `/download/`, `/report/`; old addresses `/my`, `/iphone`,
  `/contact`, `/community` forward to the new pages; `404.html` handles wrong addresses.
- Reports (제보) are emailed through FormSubmit (private alias code, no address in the page).
- Share thumbnail: `og-image.png`. Icons: `favicon.ico`, `favicon-32.png`, `icons/`.

This folder is generated from the Lovable project, so edit the design there and rebuild,
rather than editing these files by hand (file names in `assets/` change on each build).
