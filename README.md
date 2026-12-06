# Saravana Painting Service — Website

A simple, fast website (plain HTML, CSS and JavaScript — no build step), published by GitHub Pages from the main branch to www.saravanapaintingservice.in.

## Pages
| File | Page |
|---|---|
| index.html | Home: hero, services, why choose us, how it works, recent work, FAQ |
| services.html | All six services in detail, each with Call / WhatsApp buttons |
| gallery.html | Our Work photo gallery (tap a photo to enlarge) |
| about.html | About the business and its values |
| contact.html | WhatsApp quote form, contact details, FAQ |
| pricing.html | Old link only — forwards visitors to the Contact page (prices are by quote) |

## Contact details (do not change unless the owner asks)
Phone 99628 02596 · WhatsApp 099628 02596 · saravanapaintingservice@gmail.com · Kandhanchavadi, chennai-96 · Monday - Sunday, 8:00 AM - 6:00 PM

These appear in several places in every page. If they ever change, search-and-replace across all the .html files, and also change `WHATSAPP_NUMBER` at the top of `js/main.js` and `telephone` in the JSON-LD block in `index.html`.

## Preview on your computer
Double-click `index.html` to open it in your browser.

## Change things
- **Colours:** top of `css/styles.css` (`--ink`, `--paint`, `--cream`).
- **Photos:** put new photos in `assets/images/` (crop out watermarks first) and add a `<figure>` block in `gallery.html` (copy an existing one). Use real job photos only.
- **Logo:** replace `assets/images/logo.svg` (and logo.png, favicon.png, apple-touch-icon.png) with the real logo.

## Put it online
This repository is published by GitHub Pages straight from the **main** branch (repository root). The `CNAME` file holds the domain www.saravanapaintingservice.in — do not delete it.
To update the site, upload/commit changed files to main. The live site updates within a couple of minutes.

## Google
- **Search Console:** paste the verification code in place of `[SEARCH_CONSOLE_CODE]` in the `<head>` of each page and remove the comment marks; submit `sitemap.xml`.
- **Analytics (GA4):** replace `G-XXXXXXXXXX` and remove the comment marks. Call clicks, WhatsApp clicks and quote-form use are then tracked automatically.

## Rules
- No fake reviews or invented testimonials. Add a reviews section only with real Google reviews.
- Prices: always "Call / WhatsApp for a quote".
- Real photos only.
