# Kirana Shop App: clickable demo

A static, front-end-only demo of an ordering app for a neighbourhood kirana shop. Customers order from nearby housing societies, the owner packs and adjusts the bill, and delivery staff collect cash or UPI at the door.

Everything runs in the browser with sample data. There is no backend, no real SMS, and no real payment.

## Try it

- Open `index.html` in Chrome or Edge. It works offline.
- To install it as an app on a phone, host this folder on https (for example GitHub Pages). Then open the link and tap **⬇ Install app**.

Use the top bar to switch between **Customer / Owner / Delivery**, toggle **English / मराठी**, and **Reset** the demo.

## Demo walkthrough

1. **Customer:** log in (OTP is prefilled), pick the society, wing and flat, add items, and place a Cash or UPI-at-door order.
2. **Owner:** the new order rings. Accept it, tick items, change a loose item's weight (the bill recalculates), pack it, and send it with a delivery person.
3. **Delivery:** open the order under its society/wing, show the UPI QR (demo only), mark the money received, and mark it delivered.
4. **Customer:** the tracking screen shows each step and the updated final bill.

## Files

| File | What it holds |
|---|---|
| `index.html` | Page shell (Bootstrap navbar) |
| `styles.css` | Theme and components |
| `data.js` | Sample categories, products, societies and staff |
| `art.js` | Drawn product pictures; real photos can be listed in `PHOTOS` |
| `core.js` | State, navigation and helpers |
| `customer.js`, `owner.js`, `delivery.js` | Screens for each role |
| `pwa.js`, `sw.js`, `manifest.webmanifest`, `icons/` | Install-as-app support |
| `vendor/` | Bootstrap 5.3.3 and the Baloo 2 / Mukta fonts, bundled for offline use |

When you change any file, bump `VERSION` in `sw.js` so installed copies update.

Product names and prices are examples only. The product pictures are drawings, not brand images.
