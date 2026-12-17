# Stanley Ke’s portfolio

Source for [stanleyke.us](https://www.stanleyke.us). A minimal portfolio with an interactive paper NYC neighborhood, light/dark mode, experience disclosures, selected projects, travel gallery, custom Spotify controls, and a direct-send email form.

## Local development

Use Node.js 20 or newer.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:5173. After editing source, rebuild and refresh. `npm run preview` serves an existing build.

## Build and verify

```sh
npm run build
npm run check
```

`site/` contains browser modules, styles, self-hosted dependencies, and assets. `content/` contains project data, the scene shell, and blog posts. `scripts/build-content.mjs` renders the homepage; WiNGHacks is expanded initially. `scripts/site-shell.mjs` owns the shared navigation, email dialog, and footer. Build output goes to ignored `dist/`.

## Blog

Add a Markdown file under `content/posts/` with `title`, `date`, `description`, and `draft` frontmatter. Only posts with `draft: false` publish. `scripts/build-blog.mjs` builds the index and each post.

## Deployment

Vercel uses the explicit static build in `vercel.json`: `npm run build`, output `dist/`. This overrides the previous React/Vite framework preset. Public output is indexable; the separate private design preview is unchanged. Previous site source is preserved in Git history.

## Contact and media

The form uses the existing public EmailJS browser configuration in `site/email-config.js`; these browser identifiers are not server secrets. Verification mocks message transport and sends no real email. The Spotify player uses the official embed API as its hidden playback engine. WebP photos and project previews retain origin sidecars, and Three.js carries its license under `site/vendor/`.

## Link previews
Open Graph and Twitter card metadata use the dedicated 1200×630 `site/assets/stanley-city-preview.jpg`, captured from the actual 3D city renderer. The homepage, blog index, and generated posts include their own canonical URL. Project screenshots are not the configured share image.

Project headings include a concise two- or three-word description beside the name, wrapping within the title on narrow screens. Pingtan fills the gallery width; portrait slides keep their full compositions. Travel captions include country/state. Footer reads Stanley Ke · 2026.
