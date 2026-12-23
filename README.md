# Demo Website

A redesign demo of [jumpaholics.co.za](https://jumpaholics.co.za/) for Jump-Aholics SA. It is a plain HTML, CSS and JavaScript site with no build step.

| File | What it holds |
| --- | --- |
| `index.html` | Page text and sections |
| `data.js` | Products, prices, studios, phone numbers and map links |
| `style.css` | Colours, type and layout |
| `app.js` | Shop, cart, studio search and contact form |

## Good to know

- Each `.page` in `index.html` is its own page with its own link, such as `#shop`. Moving between them flips in 3D. People who have reduced motion turned on get a plain switch.
- Photos and videos load from the current website. The `MEDIA` line at the top of `data.js` sets where they come from. If the current site goes down, they stop showing.
- Orders and enquiries open WhatsApp to 082 065 5738 with the message pre-typed. No payment is taken.
- The page asks search engines not to index it. Remove the `robots` line in `index.html` if it ever goes live.
