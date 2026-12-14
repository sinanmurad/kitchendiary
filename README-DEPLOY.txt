KITCHEN DIARY WEBSITE — CLEAN FINAL PACKAGE

PACKAGE CONTENTS
- index.html — default English landing page
- uk/index.html — United Kingdom landing page
- australia/index.html — Australia landing page
- new-zealand/index.html — New Zealand landing page
- es/index.html, pt/index.html, tr/index.html — localized landing pages
- styles.css — shared responsive styles
- sitemap.xml — seven public landing pages plus support and privacy pages
- robots.txt — crawler guidance and sitemap location
- support.html and privacy.html — retained original pages
- allergens.html and allergens.js — retained customer-facing allergen tool; noindex and excluded from sitemap
- Google Search Console verification HTML — retained unchanged
- favicon assets and og-image.svg — retained unchanged

DEPLOYMENT
1. Extract this ZIP. Open the kitchendiary-main folder.
2. Upload the CONTENTS of that folder to the ROOT of the existing GitHub repository sinanmurad/kitchendiary. Do not upload the outer kitchendiary-main folder as an extra nested directory.
3. Replace files when GitHub asks. Keep the directory structure (uk, australia, new-zealand, es, pt, tr).
4. Commit to the branch used by GitHub Pages. Wait for the Pages deployment to finish.
5. Check the URLs listed in INSTALLATION-AND-QA.txt.
6. In Google Search Console, submit https://sinanmurad.github.io/kitchendiary/sitemap.xml. Use URL Inspection to request indexing for the homepage and the six localized/market pages.

SEO CONSISTENCY
All seven landing pages now use the same reciprocal hreflang cluster: en-GB, en-AU, en-NZ, es, pt, tr and x-default. en-GB points to /uk/, not the generic homepage. Each page has a self-referencing canonical URL. The sitemap carries the same alternate cluster for every landing-page URL.

CONTENT / COMPLIANCE
The site does not claim government endorsement or guarantee legal compliance. Country guidance is presented as context, not as a substitute for local regulatory obligations. Existing product functionality, pricing and App Store configuration have not been changed.

LIMITATION
This is a source-package validation, not proof of live deployment, Google indexing, rankings, or App Store storefront availability. Those require post-deployment checks.
