# Cafe Al Baraka

**Authentic Taste, Timeless Tradition.**  
**ঐতিহ্যের স্বাদ, ভালোবাসার পরিবেশন।**

Official website for **Cafe Al Baraka**, a Bangladeshi restaurant in **Jamalpur Sadar Upazila, Jamalpur, Bangladesh**. The site is a fast, fully static build using HTML5, CSS3 and vanilla JavaScript, with a searchable menu, persistent cart, WhatsApp order handoff, monthly meal packages and a responsive light/dark design system.

> **Content notice:** the official logo, name, phone, WhatsApp, email, location and social links are real. Menu prices, testimonials, package contents, offers, chef profiles and some business-story details are editable sample content. Illustrative photography comes from Unsplash. Confirm all sample content with the restaurant before relying on it.

---

## Live site

- **Live URL:** <https://sufathasan.github.io/cafe-al-baraka/>
- **Repository:** <https://github.com/Sufathasan/cafe-al-baraka>
- **Hosting:** GitHub Pages, deployed from the `main` branch (`/` root).

---

## Official business information

| Item | Value |
| --- | --- |
| Name | Cafe Al Baraka |
| Location | Jamalpur Sadar Upazila, Jamalpur, Bangladesh |
| Phone | [+880 1713-223730](tel:+8801713223730) |
| WhatsApp | [+880 1713-223730](https://wa.me/8801713223730) |
| Email | [cafealbarakah26@gmail.com](mailto:cafealbarakah26@gmail.com) |
| Facebook | <https://www.facebook.com/profile.php?id=61587521286626> |
| Instagram | <https://www.instagram.com/cafealbarakah/> |
| Area reference | <https://www.facebook.com/Jamalpur-Sadar-Upazila-208566915856689/> |

No exact street address, GPS coordinates or building pin has been supplied, so the site intentionally shows only the general Jamalpur Sadar area.

---

## Features

### Design & experience
- Official logo used in the navbar, homepage header, inner-page headers, footer, mobile navigation, loader, favicons and social sharing image.
- Burgundy, gold and ivory identity with light and dark themes; the logo sits on a light medallion so it stays legible in both themes.
- Playfair Display headings, Inter UI text and Hind Siliguri for Bengali.
- Page loader, scroll-reveal animations, sticky header, marquee, testimonial slider and scroll-to-top control.
- Responsive layout tested at 320, 360, 390, 480, 768, 1024, 1440 and 1920 px widths.
- Accessible markup: skip link, semantic landmarks, visible focus states, ARIA labels, keyboard-friendly dialogs, reduced-motion support and image alt text.

### Menu
- 37 dishes across 7 categories: Rice & Bhorta, Meat, Fish, Vegetable, Biryani & Pulao, Desserts and Drinks.
- Bengali and English dish names with BDT pricing and descriptions.
- Live search, category filters, price/name sorting and a vegetarian-only toggle.
- Popular and Chef's Special labels, vegetarian indicators and a live result count.
- Category deep links such as `menu.html?category=biryani`.
- Empty-search state with a reset action and a floating cart dock.

### Cart & checkout
- Add to cart from the homepage and menu page.
- Cart persists in `localStorage` across pages and browser sessions.
- Increment, decrement, remove and clear-cart confirmation.
- Live navbar badge and cart totals.
- Checkout validation for customer name, phone and delivery address.
- WhatsApp order message includes restaurant, customer name/phone/address, item names, quantities, unit prices, line subtotals and the order total.
- No payment is processed; the restaurant confirms every order.

### Other pages
- Homepage with hero, highlights, featured dishes, story, monthly packages, testimonial slider, offers and newsletter.
- About page with story, mission, vision, food philosophy, kitchen standards, chef placeholders and a lightbox gallery.
- Contact page with official contact cards, validated enquiry form, WhatsApp handoff, general-area map and FAQ.
- Custom 404 page.

### SEO & performance
- Unique titles, meta descriptions, canonical URLs and Open Graph/Twitter metadata.
- `Restaurant` structured data limited to confirmed fields.
- Local WebP/JPEG imagery with explicit dimensions and lazy loading below the fold.
- `robots.txt`, `sitemap.xml`, SVG favicon and PNG app icons.
- Relative asset paths, so the site works from the GitHub Pages project subpath.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Markup | HTML5 |
| Styling | CSS3 (custom properties, grid, flexbox, `clamp()`) |
| Behaviour | Vanilla JavaScript (ES2017+, no framework) |
| Fonts | Google Fonts — Playfair Display, Hind Siliguri, Inter |
| Icons | Font Awesome 6 via CDN |
| Images | Locally hosted WebP plus a JPEG social card |
| Storage | Browser `localStorage` for cart and theme only |
| Build tools | None — no bundler, package manager or backend required |

No React, Vue, Angular, Node.js, Express, PHP or database is used by the published website.

---

## Project structure

```text
cafe-al-baraka/
├── index.html            # Homepage
├── menu.html             # Searchable, filterable menu
├── about.html            # Story, values, kitchen, gallery
├── contact.html          # Contact details, enquiry form, map, FAQ
├── cart.html             # Cart, order summary and checkout
├── 404.html              # Custom not-found page
├── css/
│   └── style.css         # Complete design system and responsive rules
├── js/
│   ├── cart.js           # Business config, cart engine, checkout, WhatsApp
│   ├── menu.js           # Menu data, rendering, filters, sorting
│   └── script.js         # Theme, navigation, sliders, forms, dialogs
├── assets/
│   ├── images/           # Dish, hero, gallery and logo/social images
│   └── icons/            # favicon.svg, favicon-32.png, app icons
├── robots.txt
├── sitemap.xml
├── README.md
├── LICENSE
└── .gitignore
```

---

## Running locally

The site is fully static, so any simple HTTP server works.

```bash
# from the project folder
python -m http.server 8080
```

Then open <http://localhost:8080>.

You can also open `index.html` directly, but serving over HTTP is recommended so that browser storage, clipboard and dialogs behave exactly as they do in production.

---

## Deployment (GitHub Pages)

1. Push the project to the `main` branch of the repository.
2. In **Settings → Pages**, choose **Deploy from a branch**, select `main` and the **`/ (root)`** folder.
3. Wait for the Pages build to finish, then open the published URL.

Every asset path is relative, so the site works at both a custom domain and a project URL such as `https://<user>.github.io/cafe-al-baraka/`.

If the final domain changes, update the canonical/Open Graph URLs in the HTML files and `sitemap.xml`.

---

## Editing business information

### 1. Central configuration

Open `js/cart.js` and edit `window.CAB_CONFIG` near the top:

```js
window.CAB_CONFIG = {
  restaurantName: "Cafe Al Baraka",
  tagline: "Authentic Taste, Timeless Tradition.",
  location: "Jamalpur Sadar Upazila, Jamalpur, Bangladesh",
  address: "Jamalpur Sadar Upazila, Jamalpur, Bangladesh",
  phone: "+8801713223730",
  phoneDisplay: "+880 1713-223730",
  whatsapp: "8801713223730",
  whatsappDisplay: "+880 1713-223730",
  email: "cafealbarakah26@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=61587521286626",
  instagram: "https://www.instagram.com/cafealbarakah/",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Jamalpur+Sadar+Upazila%2C+Jamalpur%2C+Bangladesh",
  mapEmbed: "https://www.google.com/maps?q=Jamalpur%20Sadar%20Upazila%2C%20Jamalpur%2C%20Bangladesh&z=12&output=embed",
  logo: "assets/images/cafe-al-baraka-logo.webp",
  logoLarge: "assets/images/cafe-al-baraka-logo-large.webp",
  currency: "৳",
  storageKey: "cab_cart_v1",
  themeKey: "cab_theme",
};
```

- `whatsapp` must be in international format with digits only, e.g. `8801713223730`.
- Elements marked `data-config-name`, `data-config-location`, `data-config-address`, `data-config-phone`, `data-config-whatsapp`, `data-config-email`, `data-config-facebook`, `data-config-instagram`, `data-config-map` and `data-config-map-embed` are updated automatically from this config on page load.
- `data-config-whatsapp-link` links open a pre-filled WhatsApp chat.
- The visible text and `href` values in the HTML mirror the config as no-JavaScript fallbacks. If you change a value here, update those fallbacks too (search for the old value).

### 2. Menu and prices

Edit the `ITEMS` array in `js/menu.js`. Each dish supports:

```js
{
  id: "kacchi-biryani",
  bn: "কাচ্চি বিরিয়ানি",
  en: "Kacchi Biryani",
  price: 350,
  category: "biryani",
  veg: false,
  popular: true,
  special: true,
  desc: "Description shown on the card.",
  img: "assets/images/kacchi-biryani.webp",
}
```

- To feature a dish on the homepage, add its `id` to the `FEATURED` array.
- Add or remove categories in the `CATEGORIES` array.
- Replace dish images in `assets/images/` using the same file names, or update the `img` paths.
- Prices are sample content; replace them with the restaurant's confirmed menu and pricing.

### 3. Packages, offers, story, testimonials and hours
- Package prices and feature lists: `index.html` (search for `package-card`).
- Offers: `index.html` (search for `offer-card`).
- Founding year, owner and chef profiles: `about.html` placeholders in square brackets.
- Testimonials: `index.html` — replace the three sample reviews with verified feedback and remove the “Sample testimonial” labels.
- Opening hours: `contact.html` and the footer — hours are not published; add them only when confirmed.
- Exact address or map pin: add only after the restaurant confirms it, then update `CAB_CONFIG.mapUrl`, `CAB_CONFIG.mapEmbed` and the contact page map.

### 4. Logo and social image
- Navbar, page headers, footer and loader use `assets/images/cafe-al-baraka-logo.webp`.
- The high-resolution logo is `assets/images/cafe-al-baraka-logo-large.webp`.
- The social sharing card is `assets/images/og-cover.jpg` (1200 × 630).
- Favicons/app icons live in `assets/icons/` and are generated from the official logo. Keep the square aspect ratio and transparent or white background.

### 5. Theme colours and typography
Design tokens live at the top of `css/style.css` under `:root` and `[data-theme="dark"]`. The palette is:

| Token | Value |
| --- | --- |
| Burgundy | `#8B1E2D` |
| Deep burgundy | `#54121C` |
| Gold | `#D4A64A` |
| Ivory | `#FFF9EF` |
| Near-black | `#171311` |
| Warm grey | `#786D63` |

---

## Static-site limitations

This project is intentionally static and has **no backend, database or server-side code**. As a result:

- **No real payments.** The site never collects card details or charges money.
- **No stored orders.** Checkout prepares a WhatsApp message in the customer's browser; the customer must press Send in WhatsApp.
- **No stored newsletter subscribers.** The newsletter form validates the address and explains that a form service is required, but it does not save it.
- **No contact-form email delivery.** The contact form opens a pre-filled WhatsApp message instead.
- **No accounts or server-side cart.** The cart is stored only in the visitor's own browser via `localStorage`.
- **No live availability or delivery pricing.** Delivery charges, stock and timings must be confirmed manually by the restaurant.
- **No automatic subscriptions.** Choosing a monthly package creates a WhatsApp enquiry only.
- **Opening hours are not published.** The site asks visitors to call or message to confirm.
- **Some content is sample data.** Menu prices, testimonials, package contents, offers, chef profiles and founding details must be confirmed by the restaurant.
- **Images are illustrative.** Several photographs are sourced from Unsplash and should be replaced with the restaurant's own photography.

To add real newsletter signups, contact-form email delivery or payments, connect a third-party service (for example Formspree, Netlify Forms or a payment gateway) or add a backend — none of which are included here.

---

## Content & photography credits

- Logo: official Cafe Al Baraka identity supplied by the restaurant.
- Photography: [Unsplash](https://unsplash.com) contributors, downloaded and optimised as local WebP files for performance and reliability.
- Icons: [Font Awesome](https://fontawesome.com) (CDN).
- Fonts: [Google Fonts](https://fonts.google.com) — Playfair Display, Hind Siliguri, Inter.
- Menu items, prices, testimonials, package contents, offers and team profiles are sample content unless confirmed by the restaurant.

---

## License

Released under the [MIT License](LICENSE).  
© 2026 Cafe Al Baraka.
