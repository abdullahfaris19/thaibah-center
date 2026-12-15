# Thaibah Center

This learning starter turns the homepage mockup into a responsive shop demo. The product filter includes all eight items from the catalog mockup.

## Open it

1. Extract the ZIP.
2. Open `index.html` in your browser. Keep the files and `images` folder together.
3. Open the folder in VS Code to edit it. No installation is needed.

## Learn the 3D tilt

Open `styles.css` and find `.hero-stage`. Its `perspective: 900px` gives the image depth when it rotates. In `store.js`, find `pointermove`. The function measures the pointer from the center of the image and writes the angles to CSS variables. CSS applies those angles using `rotateX()` and `rotateY()`.

Try changing both tilt multipliers from `12` to `6`. Save, refresh, and move the pointer across the gift box. The rotation should feel gentler. Touch devices and reduced-motion settings use a still image.

## Follow the shopping bag

The product list and sample USD prices are in `store.js`. Prices are stored in cents, so the subtotal uses integer arithmetic. Each Add to Bag button updates the quantity and browser storage. Close and reopen the page in the same browser to try persistence. Browser settings can restrict storage for local files.

This is a storefront prototype using WebP crops from the supplied mockups. It runs without third-party scripts, network fonts, accounts, or payment processing. Its sample prices and browser storage are for demonstration. A production checkout will need server-owned prices and stock, authenticated order access, and payments through a chosen provider.
