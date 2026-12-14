KITCHEN DIARY WEBSITE – DEPLOYMENT NOTES

Contents
- index.html: English landing page (default)
- es/index.html: Spanish landing page
- pt/index.html: Portuguese landing page
- tr/index.html: Turkish landing page
- styles.css: shared responsive styles
- sitemap.xml: public, indexable pages only
- robots.txt: crawler guidance
- privacy.html and support.html: existing app pages retained
- allergens.html and allergens.js: existing customer allergen page retained; it is intentionally excluded from sitemap and remains noindex
- google367c9fc509432eb3.html: Google Search Console verification file retained
- favicon.ico, favicon-16.png, favicon-32.png, favicon.png and apple-touch-icon.png: generated from the supplied Kitchen Diary app icon
- og-image.svg: social preview asset

DEPLOY
1. Download/extract this ZIP.
2. Open the existing GitHub repository: sinanmurad/kitchendiary.
3. Replace the existing website files with the contents of this package, preserving the folder structure. Upload the es, pt and tr folders as folders.
4. Commit the changes to the main branch.
5. Check these URLs after GitHub Pages finishes publishing:
   https://sinanmurad.github.io/kitchendiary/
   https://sinanmurad.github.io/kitchendiary/es/
   https://sinanmurad.github.io/kitchendiary/pt/
   https://sinanmurad.github.io/kitchendiary/tr/
   https://sinanmurad.github.io/kitchendiary/uk/
   https://sinanmurad.github.io/kitchendiary/australia/
   https://sinanmurad.github.io/kitchendiary/new-zealand/
   https://sinanmurad.github.io/kitchendiary/sitemap.xml
6. In Google Search Console, resubmit sitemap.xml. Then use URL Inspection to request indexing for the three new country pages and the updated homepage.

IMPORTANT CONTENT NOTES
- The site describes only the features supplied by the developer.
- It does not claim government approval or guarantee legal compliance. The UK SFBB wording is carefully qualified as a digital record-keeping option for businesses using the SFBB approach.
- UK App Store prices are displayed in GBP exactly as supplied. Local storefront prices may differ.
- The App Store URL supplied by the developer is used on all language pages. Confirm that the listing resolves in each storefront before promotion.
- privacy.html and support.html were retained from the supplied ZIP rather than rewritten or translated, to avoid silently changing operational or legal statements. They remain in English.
- The customer allergen page is noindex and intentionally not in the sitemap because it is token-based customer content, not a public marketing page.
- No analytics, tracking scripts, advertising scripts, external font dependencies, or AI widgets were added.


LOGO / FAVICON UPDATE
- The previous placeholder favicon.svg has been removed.
- The supplied Kitchen Diary app icon is now used in the site header and as the browser favicon / Apple touch icon.
