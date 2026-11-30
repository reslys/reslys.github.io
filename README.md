# reslys personal site

Static site: terminal-style profile, blog (`/blog`), and kids' games (`/games`).
The Mom & Son Arduino Lab page is parked on the `draft-arduino` branch until it has real builds.
No build step. Open `index.html` in a browser to preview.

- New blog post: publish on Medium, then copy an `<li class="post-item">` block in `blog/index.html` and point it at the article.
- Styles: `assets/style.css` (teal colors are the `:root` variables at the top).
- SEO: when you add a page, also add it to `sitemap.xml` and copy the icon/`og:` meta tags from another page's `<head>`.
- `404.html` uses absolute paths (`/assets/...`) because GitHub Pages serves it for any missing URL.
