# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A static marketing website for the book "The Church & Kiss of Death" by Equipping Hands Ministries. Plain HTML/CSS/JS with no build step, no package manager, and no framework — files are served/opened as-is.

## Commands

There is no build, lint, or test tooling in this repo (no `package.json`). To preview changes, open `index.html` directly in a browser or serve the directory with any static file server, e.g.:

```
python3 -m http.server 8000
```

then visit `http://localhost:8000`.

## Structure

- `index.html` — the home page (hero, about preview, blog preview, exploits teaser, testimonials, get-the-book, newsletter, footer).
- `pages/` — secondary pages: `about.html`, `blog.html`, `exploits.html`, `other-books.html`, `upcoming-books.html`. These reference shared assets via `../css/style.css` and `../js/main.js` (note the relative path prefix, since they live one directory below root).
- `css/style.css` — single global stylesheet shared by every page, organized in banner-commented sections (Variables & Reset, Typography, Layout Utilities, Buttons, Navigation, Hero, per-section styles, Responsive breakpoints at the bottom).
- `js/main.js` — single global script shared by every page, also organized in banner-commented sections: nav scroll/hamburger toggle, active-nav-link detection, scroll-triggered fade-in via `IntersectionObserver`, newsletter form fake-submit handler, smooth-scroll for hash links, hero parallax, book-cover tilt-on-mouse, and animated stat counters.

## Conventions

- **Design tokens**: all colors, spacing radii, transitions, and shadows are defined as CSS custom properties in `:root` at the top of `css/style.css` (`--accent`, `--crimson`, `--bg-dark`, `--text-secondary`, etc.). Reuse these variables rather than hardcoding new color/spacing values.
- **Fonts**: 'Playfair Display' (serif) for headings, 'Lato' (sans) for body text — loaded via Google Fonts `<link>` tags in each page's `<head>`.
- **Page-specific CSS**: one-off styles for a single page go in an inline `<style>` block in that page's `<head>` (see `index.html`'s `.hero-scroll-hint`), not in the shared stylesheet.
- **Scroll animations**: elements that should fade in on scroll get the `fade-in` class, optionally paired with a `fade-in-delay-{1..4}` class to stagger the animation; `js/main.js`'s `IntersectionObserver` adds `.visible` when the element enters the viewport.
- **Navigation links**: every page repeats the same `<nav>` and `.mobile-menu` markup with links to `index.html` and each file in `pages/`; when adding a new page, update the nav and mobile-menu blocks (and the footer's `.footer-links` lists) across index and every page in `pages/`.
- **Relative paths**: from `index.html` assets are referenced as `css/style.css` / `js/main.js` / `pages/*.html`; from files inside `pages/`, the same assets are referenced with a `../` prefix.
- **Icons**: no icon library is used — icons throughout are HTML numeric character entities (e.g. `&#128213;` book emoji, `&#9733;` star), not SVGs or icon fonts.
- **No JS framework/bundler**: `js/main.js` is loaded as a plain `<script>` tag at the end of `<body>` on every page; keep new interactivity framework-free and appended to this same file, following its existing banner-comment section style.
