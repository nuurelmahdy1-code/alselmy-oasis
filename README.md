# AlSelmy Oasis · واحة السلمي

The website for AlSelmy Oasis, hosted with GitHub Pages.

## Editing the menu and contact details

Everything you are likely to change lives in **`content.js`**:

- **Contact details** (`window.SITE`): WhatsApp number, phone, email, address, Google Maps link, opening hours and social media links. Leave a value as `""` and the site shows "coming soon".
- **Menu** (`window.MENU`): one block per section, each item in Arabic and English. Put a number in `price` (for example `price: 180`) when it is ready; `price: null` shows "soon".
- **Menu photos:** upload the photo to the `img/menu/` folder (on GitHub: open the folder, **Add file → Upload files**), then write its file name in the item's `img` field in `content.js`, for example `img: "feteer.webp"`. Leave `img: ""` for no photo. Square photos around 400 × 400 pixels work best.

To edit on GitHub: open `content.js`, click the pencil icon, make your change and click **Commit changes**. The live site updates within a minute or two.

## Files

- `index.html` — the page itself (design and layout)
- `content.js` — menu and contact details
- `img/` — photos and logo

## SEO

- `index.html` has the page title, description, link-preview tags for WhatsApp/Facebook/X (image: `img/share.jpg`) and a canonical address.
- Google business data (schema.org "Restaurant") is built automatically from `content.js`: as soon as you fill in the phone, address, hours, social links, menu prices or photos, Google sees them too.
- `sitemap.xml` and `robots.txt` tell search engines what to index.

**When you connect your own domain**, replace `https://nuurelmahdy1-code.github.io/alselmy-oasis/` with your new address (for example `https://yourdomain.com/`) in three files: `index.html` (the SEO block near the top), `sitemap.xml` and `robots.txt`.

**Google Search Console:** add the site at https://search.google.com/search-console, verify it (the "HTML tag" method gives you a `<meta>` line to paste into the `<head>` of `index.html`), then submit `sitemap.xml` under **Sitemaps**.
