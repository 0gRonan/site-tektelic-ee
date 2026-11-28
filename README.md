# tektelic.ee

TEKTELIC Eesti – website (main site + blog, Estonian) for [tektelic.ee](https://tektelic.ee), operated by 0g Baltics UAB (official TEKTELIC distributor in the Baltics). Static Jekyll site built natively by GitHub Pages (no workflow, no build step to maintain). Content language: `et`.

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
| `/kontakt/` | contact (mailto, no form backend) |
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

## TODO / unknown facts (before launch)

- Estonian legal entity: the footer, the about/contact pages and the privacy policy currently use **0g Baltics UAB** (Lithuania: Reg. Nr. 305206975, PVM LT100012567112, A. Goštauto g. 8-358, Vilnius) – same details as tektelic.lt. Replace in `_config.yml` if an Estonian entity / registration (e.g. e-Business Register number, KMKR) is to be shown.
- Estonian phone number / local address: none known – only `info@0gbaltics.com` is shown. Add to `_config.yml` + footer/contact if one exists.
- Privacy policy (`/privaatsuspoliitika/`): drafted for a site with **no form, no cookies, no analytics** (mailto only). Needs legal review before launch; update it if a form, analytics or newsletter is added.
- Product and solution copy is adapted from tektelic.lv / tektelic.lt (Estonian translation); no references, client names, prices or certifications were added. Have a native speaker proofread before launch.
- No contact form backend (no paid service): contact is `mailto:`.
- Blog articles are Estonian translations of the 6 LV articles (same dates and images).

## DNS

`A` (apex) → 185.199.108.153, .109.153, .110.153, .111.153; `AAAA` → 2606:50c0:8000::153, 8001::153, 8002::153, 8003::153 (optional); `CNAME www` → `0gronan.github.io`. The `CNAME` file holds the custom domain; do not delete it.
