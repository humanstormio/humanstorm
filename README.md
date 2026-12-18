# Human Storm LLC — Website Repository

Official static web application for **Human Storm LLC** (`https://humanstorm.io`), built with zero external framework dependencies (raw HTML, CSS, and vanilla JavaScript) and hosted via GitHub Pages.

---

## 1. Critical Files to Keep

Do **not** delete or rename the following files—each serves a specific functional, deployment, or search-indexing role:

| File / Path | Purpose & Why It Must Stay |
| :--- | :--- |
| `web/index.html` | Core single-page application housing both the **Company Overview** and **Founder Dossier**, inline styles, and Schema.org `JSON-LD` structured metadata. |
| `web/src/main.js` | Zero-dependency vanilla JavaScript controlling view toggling (`Company` / `Founder`), hash routing, the Web Audio API voice oscilloscope, modals, and structured brief intake. |
| `web/robots.txt` | Grants search engine and AI crawlers permission to index the site and directs them to `sitemap.xml`. |
| `web/sitemap.xml` | Declares `https://humanstorm.io/` as the canonical URL so search engines index the custom domain rather than the underlying `github.io` URL. |
| `web/google*.html` | **Google Search Console verification file.** Removing this file will revoke domain ownership verification in Google Search Console. |
| `CNAME` | Binds the custom domain `humanstorm.io` to GitHub Pages on every push to `main`. |
| `web/founder.png` | Founder portrait (falls back to an inline SVG monogram if absent). |
| `web/mantra.mp3` | Audio recording for the interactive Method voice oscilloscope. |
| `web/aro24-demo.mp4` | Self-hosted bench demo video for the ARO24 power monitor. |
| `web/Emmanuel_Cephas_Jr_Resume.pdf` | Downloadable formal executive résumé PDF. |

---

## 2. Deployment & Search Indexing Log

Summary of infrastructure and search-discovery configurations completed for `humanstorm.io`:

1. **Custom Domain & Canonical Alignment (`humanstorm.io`)**
   * **What:** Configured GitHub Pages to serve `https://humanstorm.io` with HTTPS enforced, and aligned `JSON-LD` entity `@id` and `url` fields to `https://humanstorm.io/`.
   * **Why:** Prevents split search rankings between `humanstormio.github.io` and `humanstorm.io`, establishing a single canonical entity graph for search and AI crawlers.

2. **Crawler Directives (`robots.txt`) & Sitemap (`sitemap.xml`)**
   * **What:** Created `robots.txt` allowing full crawling (`Allow: /`) and added `sitemap.xml` using the W3C Sitemaps 0.90 namespace (`http://www.sitemaps.org/schemas/sitemap/0.9`).
   * **Why:** Accelerates discovery of a new domain and ensures crawlers immediately locate the primary entry point.

3. **Google Search Console Verification & Sitemap Submission**
   * **What:** Verified ownership of `https://humanstorm.io` using Google's static HTML verification file and submitted `sitemap.xml`.
   * **Why:** Avoids multi-week crawler discovery delays without adding third-party tracking scripts or extra `<meta>` tags to `index.html`.

4. **Bing Webmaster Tools Import**
   * **What:** Imported the verified `https://humanstorm.io` property and `sitemap.xml` directly from Google Search Console into Bing Webmaster Tools.
   * **Why:** Extends indexing coverage to Bing, DuckDuckGo, and AI search assistants powered by Bing's index.

---

## 3. Search & Indexing Management Tools

Use these dashboards to monitor search visibility and trigger re-indexing after major site updates:

* **[Google Search Console](https://search.google.com/search-console)**
  * **How to use:** Open the `https://humanstorm.io` property to view search queries, click-through performance, and crawl health. After publishing major copy or metadata updates, paste `https://humanstorm.io/` into the top **URL Inspection** bar and click **Request Indexing**.
* **[Bing Webmaster Tools](https://www.bing.com/webmasters)**
  * **How to use:** Monitor Bing and AI search impressions, verify sitemap health, or submit updated URLs via **URL Submission** whenever new pages or assets are added.
