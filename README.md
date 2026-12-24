# Saddlerock Vineyards & Safari website

- `site/` is the website: `index.html` (all pages), `site.css`, `site.js`, `img/`, `video/`. It needs no build step.
- `originals/` is the media archive copied from the Squarespace site: photos at the largest size Squarespace serves (up to 2500 px wide), both videos at 1080p without re-encoding, and the text of every page.

Each page is an `<article data-page="...">` in `index.html`, opened by its `#name` (for example `#tours`). The animal list is at the top of `site.js`.

Bookings, gift cards and vouchers link to Rezdy; the transport partner form links to LeadConnector. The contact form prepares an email for the visitor to send; it does not send anything itself.

Colours and type follow the Saddlerock brand package in Canva. Oaxaca belongs to the wine and beer brand and is not used for the safari. Gilmer and Calling Code are licensed, so the site uses the closest free ones: Outfit for Gilmer and DM Mono for Calling Code. The colours are listed at the top of `site.css`.
