# GauravMart — Next-Generation All-Department Online Shopping Storefront

**Live Storefront:** https://gaurav-shopping-mart.vercel.app

A modern, zero-dependency multi-page e-commerce web application featuring **24 flagship products across 7 retail departments**, Crisp Studio (Light) & Midnight Luxe (Dark) theming, live flash deals, side-by-side product comparison, a slide-over shopping bag drawer, an interactive shopping concierge, virtual card checkout, printable GST invoices, and persistent order tracking.

## Project Structure

```text
Gaurav Shopping Mart/
├── index.html          # Flagship storefront, department bento, flash deals, filterable 24-item catalog
├── cart.html           # Full shopping bag, free-shipping progress, promo engine & cross-sell shelf
├── login.html          # Split-screen Sign In / Registration + One-Click Demo Shopper login
├── payment.html        # 3-step Checkout with Shipping, Delivery Tiers, UPI / Live Virtual Card / Net Banking / COD
├── success.html        # Animated confirmation & print-ready GST invoice (@media print)
├── orders.html         # Order history with 4-stage fulfillment tracker & 1-click Reorder
├── css/
│   └── styles.css      # Modular design system (Light & Dark CSS variables, responsive grid, print styles)
├── js/
│   ├── products.js     # 24 curated products across 7 departments, variants, specs, reviews & promo rules
│   ├── store.js        # localStorage state engine, shared chrome, autocomplete search, drawer, compare & concierge
│   └── app.js          # Page controllers for shop, cart, auth, checkout, confirmation & orders
└── assets/
    └── images/         # Studio product photography & custom studio vector artwork (25 local assets)
```

## Departments Covered (24 Products)

1. **Electronics & Mobiles**: Smartwatch, 5G Smartphone, 14" OLED Ultrabook, 75% Mechanical Keyboard
2. **Audio & Gaming**: ANC Over-Ear Headphones, True Wireless Earbuds, Hall-Effect Game Controller, Waterproof Bluetooth Speaker
3. **Fashion & Footwear**: Knit Running Shoes, Polarized Sunglasses, Weatherproof Urban Bomber Jacket
4. **Travel & Luggage**: 24L Tech Laptop Backpack, Polycarbonate Cabin Trolley Suitcase
5. **Home & Kitchen**: 15-Bar Espresso Coffee Maker, Architectural LED Desk Lamp, True HEPA-13 Air Purifier, 4K Smart Security Camera
6. **Health & Fitness**: Smart Temperature Steel Bottle, Natural Cork Yoga Mat, Quick-Dial 24kg Adjustable Dumbbell
7. **Beauty, Gourmet & Books**: Vitamin C Skincare Set, Oud Eau de Parfum, Artisanal Coffee/Matcha/Honey Box, Collector Design Book Trilogy

## Active Promo Codes

| Code | Benefit | Condition |
| :--- | :--- | :--- |
| `WELCOME10` | 10% off (up to ₹3,000) | Minimum order ₹999 |
| `GAURAV500` | Flat ₹500 off | Minimum order ₹2,499 |
| `MEGA15` | 15% off (up to ₹7,500) | Minimum order ₹9,999 |
| `FREESHIP` | Free Standard Delivery | Any order |

## Running Locally

Open `index.html` directly in any modern browser, or serve locally:

```bash
python -m http.server 8080
```
