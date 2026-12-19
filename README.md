# AlSelmy Oasis · واحة السلمي

The website for AlSelmy Oasis, hosted with GitHub Pages.

## Editing the menu and contact details

Everything you are likely to change lives in **`content.js`**:

- **Contact details** (`window.SITE`): WhatsApp number, phone, email, address, Google Maps link, opening hours and social media links. Leave a value as `""` and the site shows "coming soon".
- **Menu** (`window.MENU`): one block per section, each item in Arabic and English. Put a number in `price` (for example `price: 180`) when it is ready; `price: null` shows "soon".

To edit on GitHub: open `content.js`, click the pencil icon, make your change and click **Commit changes**. The live site updates within a minute or two.

## Files

- `index.html` — the page itself (design and layout)
- `content.js` — menu and contact details
- `img/` — photos and logo
