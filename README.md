# reslys personal site

Static site: terminal-style profile, blog (`/blog`), and Mom & Son Arduino Lab (`/arduino`).
No build step. Open `index.html` in a browser to preview.

- New blog post: copy `blog/posts/hello-world.html`, edit, and add a link in `blog/index.html`.
- New Arduino build: copy an `<li class="tl-item">` block in `arduino/index.html`.
- Styles: `assets/style.css` (teal colors are the `:root` variables at the top).
- SEO: when you add a page, also add it to `sitemap.xml` and copy the icon/`og:` meta tags from another page's `<head>`.
- `404.html` uses absolute paths (`/assets/...`) because GitHub Pages serves it for any missing URL.
