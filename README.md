# Grønn: online store template for a plant shop

A complete, fast online store for a small shop. Customers browse, filter, pick options, fill a cart and check out. No framework and no build step: it opens straight from GitHub Pages or any web host.

**Live demo:** open `index.html`, or the GitHub Pages link in the repo description.

![Grønn store](screenshot.jpg)

## What the shop owner gets

- **Catalog with filters**: category, search, care level, pet-safe, light, price slider and sorting
- **Product page** with options that change the picture and price live (pot colour, size, quantity)
- **Cart drawer** with a free-delivery progress bar, quantity controls and saved cart
- **Checkout** with delivery options, address only when needed, payment choice and promo codes
- **Order confirmation** page with an order number
- **Wishlist** (hearts) saved in the browser
- Works on phones, tablets and desktops, with light and dark mode

## Make it your store

All products, prices, delivery options and promo codes are in one file: `js/catalog.js`. Add a product by copying a block. The illustrations come from `js/art.js`; swap them for real photos when you have them.

Ready to connect a real payment provider (Stripe, Vipps, Klarna) and an order email: the checkout already collects everything they need.

## Files

```
index.html        page structure
css/style.css     all styles
js/catalog.js     products, prices, delivery, promo codes
js/art.js         product illustrations
js/app.js         catalog, cart, checkout logic
```

---
This is a demo with sample products. Want a store like this for your business? Built by **Nazar Naumov**, [github.com/un18716197159](https://github.com/un18716197159).
