# Saddlerock Vineyards & Safari website

- `site/` is the website: `index.html` (all pages), `site.css`, `site.js`, `img/`, `video/`. It needs no build step.
- `originals/` is the media archive copied from the Squarespace site: photos at the largest size Squarespace serves (up to 2500 px wide), both videos at 1080p without re-encoding, and the text of every page.

Each page is an `<article data-page="...">` in `index.html`, opened by its `#name` (for example `#tours`). The animal list is at the top of `site.js`.

Bookings, gift cards and vouchers link to Rezdy; the transport partner form links to LeadConnector. The contact form prepares an email for the visitor to send; it does not send anything itself.

Colours and type follow the "Saddlerock Wine & Safari Brand Board" PDF: `#FBF9F3`, `#C8B89F`, `#9D8D65`, `#474830`, and one font, Gilmer Medium. Gilmer needs a paid web licence, so the site uses Outfit, the closest free match. The browns, Oaxaca and Calling Code belong to the separate wine and beer brand. The colours are listed at the top of `site.css`.
