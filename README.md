# getthisjustbrewed.com — rollback copy of the WordPress site, taken 2026-12-01 22:54 ET

Public-side archive of the live site before it is replaced by the new This Just Brewed site
(board stream `complimentary-report-getthisjustbrewed-c`). Taken from the public internet only:
no hosting login, no database.

What is here
- `site/` — all 11 pages from the site's own sitemap (home, coffee-machines, coffee-services,
  gourmet-coffee, environmentally-friendly-coffee, office-coffee-machine-faq, free-trial, contact,
  privacy-policy, policy-cookies, policy-terms-of-use), every same-host stylesheet, script, font
  and image they reference, every media-library original (48 items) and the 75 MB marketing video.
- `wp-json-pages.json` — the raw page content from the WordPress REST API (title, slug, rendered
  HTML) for all 11 pages; `wp-json-media.json` the media library index.
- `manifest.json` — every URL with its saved path, byte count and SHA-256. The 21 errors listed in it
  are the site's own broken links (404 on old 2022 images and a missing font) and duplicate URLs
  without a trailing slash; nothing that exists on the site is missing.
- `mirror.py`, `media.py` — the scripts that took the copy (Python standard library only).

How to roll back
1. Simplest: the old host is not touched by the switch. Point the Namecheap A record for
   getthisjustbrewed.com back to 165.245.228.157 (CyberPanel / LiteSpeed host) and the old site
   is back as it was.
2. If that host is gone: these files are a static copy. Pages link to the live hostname, so they
   serve correctly only under getthisjustbrewed.com (or after rewriting the hostname). The
   WordPress content in `wp-json-pages.json` can be re-imported into a fresh WordPress.

What this copy cannot do: it holds no WordPress database, theme settings, plugins or form
submissions. A full hosting-side backup (CyberPanel backup or an All-in-One WP Migration export)
needs the owner's hosting login.
