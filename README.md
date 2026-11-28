# tektelic.ee

TEKTELIC Eesti – website (main site + blog, Estonian) for [tektelic.ee](https://tektelic.ee), operated by E2Technologies OÜ (registry code 17321777, Tallinn). Static Jekyll site built natively by GitHub Pages (no workflow, no build step to maintain). Content language: `et`.

Same approach as the blogs `blog-tektelic-lv` / `blog-tektelic-lt`; built from the shared template (`/workspace/blogs/_template` on the box) plus the overlay in `site_ee_src/`.

## Structure

| URL | Source |
|---|---|
| `/` | `index.html` (hero, why TEKTELIC, solutions, products, latest articles, about, contact) |
| `/tooted/` | `tooted/index.html` – products overview, data in `_data/products.yml` |
| `/lahendused/` | `lahendused/index.html` – solutions / use-cases, data in `_data/solutions.yml` |
| `/blogi/` | `blogi/index.html` – blog index |
| `/blogi/<slug>/` | `_posts/YYYY-MM-DD-<slug>.md` |
| `/meist/` | about |
| `/kontakt/` | contact (form → Supabase, mailto fallback) |
| `/privaatsuspoliitika/` | privacy policy (draft, see TODO) |
| `/sitemap.xml`, `/feed.xml`, `/robots.txt`, `/404.html` | generated |

Menu, footer text, call-to-action and operator details are in `_config.yml`.

## Launch switch

`_config.yml` → `launched: false`

- `false` (current): every page has `<meta name="robots" content="noindex, nofollow">` and `robots.txt` says `Disallow: /`.
- `true`: pages become indexable, `robots.txt` allows crawling and advertises `sitemap.xml`.

Do this only once publication is approved by the Chairman.

## Add an article

Create `_posts/YYYY-MM-DD-your-slug.md` (front matter as in the existing posts: `layout: post`, `title`, `description`, `date`, `slug`, `lang: et`, `image`, `image_alt`, `category`). The slug becomes `https://tektelic.ee/blogi/your-slug/`. Images go in `assets/img/posts/`. A future `date` keeps the article unpublished until that date (rebuild needed).

## Legal entity

Operator: **E2Technologies OÜ** (official register name: E2TECHNOLOGIES OÜ).

- Registry code: 17321777
- Address: Lõõtsa tn 5, Lasnamäe linnaosa, 11415 Tallinn (Harju maakond)
- VAT (KMKR): the company is **not liable to VAT** (no KMKR number) according to the e-Business Register as of 28/11/2026.
- Public contact on the site: `info@0gbaltics.com` (no phone number is published on the site).
- Source: [e-Äriregister](https://ariregister.rik.ee/eng/company/17321777)

## TODO / unknown facts (before launch)

- Privacy policy (`/privaatsuspoliitika/`): covers the contact form (stored in Supabase) and mailto fallback, with E2Technologies OÜ as controller. **Needs legal review before launch.** Update it if a live form endpoint, analytics or newsletter is added, or if the company becomes VAT-registered.
- Product and solution copy is adapted from tektelic.lv / tektelic.lt (Estonian translation); no references, client names, prices or certifications were added. Have a native speaker proofread before launch.
- Contact form: posts JSON to Supabase PostgREST (`contact_form_endpoint` = Eric-OS `public.web_form_leads`, insert-only for role `anon` via RLS + column grants; no SELECT). `supabase_anon_key` in `_config.yml` is the PUBLIC publishable key (safe to publish). NEVER put the service_role key here. On any failure the UI offers a prefilled mailto to `info@0gbaltics.com`. Honeypot skips the insert. Table is separate from the `crm_*` tables (ADD_ONLY); promoting leads to the CRM is a manual/approved step. Notifications: none yet.
- Blog articles are Estonian translations of the 6 LV articles (same dates and images).

## DNS

`A` (apex) → 185.199.108.153, .109.153, .110.153, .111.153; `AAAA` → 2606:50c0:8000::153, 8001::153, 8002::153, 8003::153 (optional); `CNAME www` → `0gronan.github.io`. The `CNAME` file holds the custom domain; do not delete it.

## Product pages (fiche produit)

- One page per product: `/tooted/<slug>/` (layout `_layouts/product.html`, data `_data/product_specs.yml`). Cards on `/tooted/`, the home page, the solutions page and the blog 'Toode:' links point to them.
- Specs and official page URLs come ONLY from tektelic.com (official product pages + datasheets, checked 28/11/2026). Unverifiable specs are omitted. **Datasheet PDFs are not published or linked** on the site for now (Eric, 28/11/2026: no downloads yet). A link to the official tektelic.com product page is kept.
- Regenerate with `/workspace/blogs/.venv/bin/python /workspace/blogs/product_pages_src/gen_product_pages.py` (writes the overlays), then `build_site_ee.py`. `check_site.py` validates cards, pages, anchors, links and the absence of `.pdf` hrefs (local build or live).
- JSON-LD `Product` (no price/rating) + `BreadcrumbList`; product URLs are in `sitemap.xml`; `launched: false` still applies (noindex).
- Estonian copy for labels/units needs native proofreading before launch.

- On-page SEO (28/11/2026): 404 stays `noindex` even after launch; `hreflang` et↔fi on counterpart pages; titles use a short `| TEKTELIC` suffix; blog listing/home use `image_alt`; blog images are resized to ~1200px / 80–120 KB at build time; sitemap has `lastmod` on every URL. `launched: false` still applies (global noindex + robots Disallow).
