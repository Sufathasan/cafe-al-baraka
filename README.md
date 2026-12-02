# Cafe Al Baraka

**Authentic Taste, Timeless Tradition.**  
**ঐতিহ্যের স্বাদ, ভালোবাসার পরিবেশন।**

A premium Bangladeshi restaurant and hotel website built as a fast, fully static site with HTML5, CSS3 and vanilla JavaScript. It includes a searchable and filterable menu, a persistent shopping cart, checkout validation with a WhatsApp order handoff, monthly meal packages, and a complete responsive design system.

> **Demo content notice:** all business details, testimonials, menu prices, package contents and several photographs are clearly marked placeholders or sample content. Replace them with verified restaurant information before launch. See [Editing business information](#editing-business-information).

---

## Live site

- **Live URL:** <https://sufathasan.github.io/cafe-al-baraka/>
- **Repository:** <https://github.com/Sufathasan/cafe-al-baraka>
- **Hosting:** GitHub Pages, deployed from the `main` branch (`/` root).

The live site was verified after deployment: all pages, the stylesheet, scripts, fonts/icons and local images return HTTP 200, and the automated browser test suite passed against the published URL.

---

## Features

### Design & experience
- Premium burgundy, gold and ivory visual identity with light and dark themes.
- Playfair Display headings, Inter UI text and Hind Siliguri for Bengali.
- Custom page loader, scroll-reveal animations, sticky header, marquee and scroll-to-top control.
- Responsive layout tested across 320–480 px, 481–1024 px, 1025–1440 px and 1441 px+ widths.
- Accessible markup: skip link, semantic landmarks, visible focus states, ARIA labels, keyboard-friendly dialogs, reduced-motion support and alt text on every image.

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
- Live navbar badge, subtotal and item count.
- Checkout form validation for name, Bangladeshi mobile number and delivery address.
- Order summary copied to the clipboard or handed to WhatsApp as a formatted message.
- The website never processes a payment; the restaurant confirms every order.

### Other pages
- Homepage with hero, four highlights, eight featured dishes, restaurant story, three monthly packages, testimonial slider, offers and newsletter.
- About page with story, mission, vision, food philosophy, hygiene notes, culinary approach, placeholder chef profiles and a lightbox gallery.
- Contact page with placeholder contact cards, opening hours, validated enquiry form, WhatsApp handoff, embedded map placeholder and FAQ.
- Custom 404 page.

### Packages
- Basic ৳3,000 / month, Standard ৳5,000 / month (highlighted) and Premium ৳8,000 / month.
- Each package opens an accessible enquiry dialog and hands off to WhatsApp.
- No fake payment flow and no automatic recurring subscription.

### SEO & performance
- Semantic HTML5 with unique titles, meta descriptions, canonical URLs and Open Graph/Twitter metadata.
- Structured data (`Restaurant` schema) on the homepage.
- Local WebP imagery with explicit dimensions and lazy loading below the fold.
- `robots.txt`, `sitemap.xml`, SVG favicon and PNG app icons.
- All asset paths are relative, so the site works from a GitHub Pages project subpath.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Markup | HTML5 |
| Styling | CSS3 (custom properties, grid, flexbox, `clamp()`) |
| Behaviour | Vanilla JavaScript (ES2017+, no framework) |
| Fonts | Google Fonts — Playfair Display, Hind Siliguri, Inter |
| Icons | Font Awesome 6 via CDN |
| Images | 50 locally hosted WebP files, sourced from Unsplash |
| Storage | Browser `localStorage` for cart and theme only |
| Build tools | None — no bundler, package manager or backend required |

No React, Vue, Angular, Node.js, Express, PHP, Python or database is used by the published website.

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
│   ├── cart.js           # Config, cart engine, checkout, WhatsApp, toast
│   ├── menu.js           # Menu data, rendering, filters, sorting
│   └── script.js         # Theme, navigation, sliders, forms, dialogs
├── assets/
│   ├── images/           # 50 optimised local WebP images
│   └── icons/            # favicon.svg, icon-192.png, icon-512.png, apple-touch-icon.png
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

No install step, dependency download or build command is required.

---

## Deployment (GitHub Pages)

1. Create a public GitHub repository named `cafe-al-baraka`.
2. Push the project to the `main` branch.
3. In **Settings → Pages**, choose **Deploy from a branch**, select `main` and the **`/ (root)`** folder.
4. Wait for the Pages build to finish, then open the published URL.

Because every asset path is relative, the site works at both a custom domain and a project URL such as `https://<user>.github.io/cafe-al-baraka/`.

Update the canonical/Open Graph URLs in the HTML files and `sitemap.xml` if the final domain differs from `https://sufathasan.github.io/cafe-al-baraka/`.

---

## Editing business information

### 1. Phone, WhatsApp, email and address
Open `js/cart.js` and edit the `CONFIG` object near the top:

```js
const CONFIG = {
  restaurantName: "Cafe Al Baraka",
  whatsappNumber: "8801700000000", // PLACEHOLDER — replace with the real number
  whatsappDisplay: "+880 1700-000000",
  phoneNumber: "8801000000000", // PLACEHOLDER — replace with the real number
  phoneDisplay: "+880 1XXX-XXXXXX",
  email: "hello@cafealbaraka.example",
  address: "[Add full restaurant address], Dhaka, Bangladesh",
  currency: "৳",
  storageKey: "cab_cart_v1",
  themeKey: "cab_theme",
};
```

- `whatsappNumber` must be in international format with digits only, e.g. `8801712345678`.
- Text nodes marked `data-config-phone`, `data-config-whatsapp` and `data-config-email` are filled from this config automatically.
- Also replace the visible placeholder text in the announcement bar, footer, contact cards and dialogs, plus the `tel:` and `mailto:` links in the HTML.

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

### 3. Packages, offers, story and testimonials
- Package prices and feature lists: `index.html` (search for `package-card`).
- Offers: `index.html` (search for `offer-card`).
- Founding year, owner, address and chef profiles: `about.html` placeholders in square brackets.
- Testimonials: `index.html` — replace the three sample reviews with verified feedback and remove the “Sample testimonial” labels.
- Opening hours and map: `contact.html` — replace the address and update the Google Maps embed query.

### 4. Theme colours and typography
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
- **WhatsApp number is a placeholder** (`8801700000000`) and will not reach the restaurant until replaced.
- **Images are illustrative.** They are sourced from Unsplash and should be reviewed or replaced with the restaurant's own photography.

To add real newsletter signups, contact-form email delivery or payments, connect a third-party service (for example Formspree, Netlify Forms or a payment gateway) or add a backend — none of which are included here.

---

## Content & photography credits

- Photography: [Unsplash](https://unsplash.com) contributors, downloaded and optimised as local WebP files for performance and reliability.
- Icons: [Font Awesome](https://fontawesome.com) (CDN).
- Fonts: [Google Fonts](https://fonts.google.com) — Playfair Display, Hind Siliguri, Inter.
- All menu items, prices, testimonials, package contents and business details are demo placeholders unless confirmed by the restaurant.

---

## License

Released under the [MIT License](LICENSE).  
© 2026 Cafe Al Baraka.
