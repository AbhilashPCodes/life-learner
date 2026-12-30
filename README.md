# LifeLearner

Ideas on AI, leadership, technology and growth. This repository holds the LifeLearner website.

## Project structure

```
static-site/          Plain HTML, CSS and JavaScript version of the site
  index.html          Home page
  articles.html       Articles page (placeholder)
  about.html          About page (placeholder)
  css/styles.css      Styles
  js/main.js          Small scripts (footer year, navbar on scroll)
  images/             Images used by the site
app/                  Next.js version of the site
```

## Running the static site

No install or build step is needed.

```bash
cd static-site
python3 -m http.server 8080
```

Then open http://localhost:8080 in your browser.

## Running the Next.js site

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Google Tag Manager

Both versions use the container `GTM-W9JZR9KV`. The snippet appears in the `<head>` and, as a `<noscript>` fallback, right after `<body>`.
