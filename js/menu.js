/* ==========================================================================
   CAFE AL BARAKA — Menu data & rendering
   --------------------------------------------------------------------------
   ✏️  EDIT THE MENU HERE.
   Each item: id, bn (Bengali name), en (English name), price (BDT number),
   desc, img (relative path), category, veg, popular, special.
   Add or remove items freely — the page, filters and counts update themselves.
   ========================================================================== */
(function () {
  "use strict";

  const CATEGORIES = [
    { id: "all", bn: "সব", en: "All Dishes" },
    { id: "rice", bn: "ভাত ও ভর্তা", en: "Rice & Bhorta" },
    { id: "meat", bn: "মাংস", en: "Meat" },
    { id: "fish", bn: "মাছ", en: "Fish" },
    { id: "veg", bn: "ভাজি / তরকারি", en: "Veg" },
    { id: "biryani", bn: "বিরিয়ানি ও পোলাও", en: "Biryani & Pulao" },
    { id: "dessert", bn: "মিষ্টি ও ডেজার্ট", en: "Desserts" },
    { id: "drinks", bn: "পানীয়", en: "Drinks" },
  ];

  const ITEMS = [
    /* ---------------------------- Rice & Bhorta ------------------------- */
    {
      id: "steamed-rice",
      bn: "সাদা ভাত",
      en: "Steamed Rice",
      price: 60,
      category: "rice",
      veg: true,
      desc: "Fragrant, fluffy rice steamed to order — the quiet centre of every Bangladeshi meal.",
      img: "assets/images/steamed-rice.webp",
    },
    {
      id: "aloo-bhorta",
      bn: "আলু ভর্তা",
      en: "Mashed Potato Bhorta",
      price: 90,
      category: "rice",
      veg: true,
      popular: true,
      desc: "Silky mashed potato with mustard oil, green chilli and fresh coriander.",
      img: "assets/images/aloo-bhorta.webp",
    },
    {
      id: "begun-bhorta",
      bn: "বেগুন ভর্তা",
      en: "Roasted Aubergine Bhorta",
      price: 100,
      category: "rice",
      veg: true,
      desc: "Smoky roasted aubergine folded with onion, chilli and a drizzle of mustard oil.",
      img: "assets/images/bhorta-platter.webp",
    },
    {
      id: "maach-bhorta",
      bn: "মাছ ভর্তা",
      en: "Fish Bhorta",
      price: 150,
      category: "rice",
      desc: "Flaked fish with mustard, coriander and chilli — a traditional rice companion.",
      img: "assets/images/hilsa-curry.webp",
    },
    {
      id: "tomato-bhorta",
      bn: "টমেটো ভর্তা",
      en: "Tomato Bhorta",
      price: 90,
      category: "rice",
      veg: true,
      desc: "Charred tomatoes, onion and green chilli mashed together with mustard oil.",
      img: "assets/images/tomato-bhorta.webp",
    },
    {
      id: "bhorta-platter",
      bn: "ভর্তা প্ল্যাটার",
      en: "Bhorta Platter",
      price: 450,
      category: "rice",
      veg: true,
      special: true,
      desc: "A generous selection of seasonal bhortas served with steamed rice — perfect for sharing.",
      img: "assets/images/bhorta-platter.webp",
    },

    /* ------------------------------- Meat ------------------------------- */
    {
      id: "beef-bhuna",
      bn: "গরুর মাংস ভুনা",
      en: "Beef Bhuna",
      price: 320,
      category: "meat",
      popular: true,
      special: true,
      desc: "Slow-cooked beef in a thick, deeply spiced masala finished with ghee and coriander.",
      img: "assets/images/beef-bhuna.webp",
    },
    {
      id: "kala-bhuna",
      bn: "কালা ভুনা",
      en: "Beef Kala Bhuna",
      price: 340,
      category: "meat",
      popular: true,
      desc: "A dark, slow-simmered Chittagong-style beef curry with roasted spice and ginger.",
      img: "assets/images/kala-bhuna.webp",
    },
    {
      id: "mutton-rezala",
      bn: "খাসির রেজালা",
      en: "Mutton Rezala",
      price: 380,
      category: "meat",
      special: true,
      desc: "Tender mutton in a fragrant, creamy gravy of cashew, poppy seed and warm spices.",
      img: "assets/images/mutton-rezala.webp",
    },
    {
      id: "chicken-curry",
      bn: "মুরগির মাংস",
      en: "Chicken Curry",
      price: 260,
      category: "meat",
      desc: "Everyday comfort — chicken simmered with onion, tomato, ginger and Bengali garam masala.",
      img: "assets/images/chicken-curry.webp",
    },
    {
      id: "chicken-roast",
      bn: "মুরগি রোস্ট",
      en: "Chicken Roast",
      price: 300,
      category: "meat",
      popular: true,
      desc: "A festive favourite: chicken roasted in a rich, sweet-spiced yoghurt gravy.",
      img: "assets/images/chicken-roast.webp",
    },

    /* ------------------------------- Fish ------------------------------- */
    {
      id: "hilsa-fry",
      bn: "ইলিশ মাছ ভাজা",
      en: "Hilsa Fish Fry",
      price: 480,
      category: "fish",
      popular: true,
      special: true,
      desc: "Prized hilsa marinated in turmeric and chilli, pan-fried until golden at the edges.",
      img: "assets/images/hilsa-fry.webp",
    },
    {
      id: "hilsa-curry",
      bn: "ইলিশ মাছের ঝোল",
      en: "Hilsa Curry",
      price: 450,
      category: "fish",
      desc: "Hilsa gently simmered in a light, mustard-touched gravy with green chilli.",
      img: "assets/images/hilsa-curry.webp",
    },
    {
      id: "shorshe-ilish",
      bn: "সরিষা ইলিশ",
      en: "Shorshe Ilish",
      price: 490,
      category: "fish",
      special: true,
      desc: "Hilsa steamed in a pungent mustard gravy — a classic Bengali celebration dish.",
      img: "assets/images/shorshe-ilish.webp",
    },
    {
      id: "rui-curry",
      bn: "রুই মাছের ঝোল",
      en: "Rui Fish Curry",
      price: 280,
      category: "fish",
      desc: "Fresh rui fish in a clean, warming ginger and cumin broth.",
      img: "assets/images/rui-curry.webp",
    },
    {
      id: "prawn-malai",
      bn: "চিংড়ি মালাইকারি",
      en: "Prawn Malai Curry",
      price: 420,
      category: "fish",
      popular: true,
      special: true,
      desc: "Plump prawns in a velvety coconut milk curry, delicately sweet and aromatic.",
      img: "assets/images/prawn-malai.webp",
    },

    /* -------------------------- Vegetable ------------------------------- */
    {
      id: "mixed-vegetable",
      bn: "মিশ্র সবজি",
      en: "Mixed Vegetable Curry",
      price: 180,
      category: "veg",
      veg: true,
      desc: "Seasonal vegetables cooked lightly with panch phoron and a whisper of ghee.",
      img: "assets/images/mixed-vegetable.webp",
    },
    {
      id: "aloo-bhaji",
      bn: "আলু ভাজি",
      en: "Aloo Bhaji",
      price: 120,
      category: "veg",
      veg: true,
      desc: "Golden potato cubes tossed with turmeric, green chilli and curry leaves.",
      img: "assets/images/aloo-bhaji.webp",
    },
    {
      id: "palong-shak",
      bn: "পালং শাক",
      en: "Spinach Bhaji",
      price: 130,
      category: "veg",
      veg: true,
      desc: "Tender spinach wilted with garlic and ginger — simple, green and nourishing.",
      img: "assets/images/palong-shak.webp",
    },
    {
      id: "cholar-dal",
      bn: "ছোলার ডাল",
      en: "Cholar Dal",
      price: 110,
      category: "veg",
      veg: true,
      popular: true,
      desc: "Slow-cooked chana dal with coconut slivers, bay leaf and a hint of sweetness.",
      img: "assets/images/cholar-dal.webp",
    },
    {
      id: "begun-bhaji",
      bn: "বেগুন ভাজি",
      en: "Begun Bhaji",
      price: 140,
      category: "veg",
      veg: true,
      desc: "Aubergine slices pan-fried with turmeric and green chilli until tender.",
      img: "assets/images/begun-bhaji.webp",
    },

    /* --------------------------- Biryani & Pulao ------------------------ */
    {
      id: "kacchi-biryani",
      bn: "কাচ্চি বিরিয়ানি",
      en: "Kacchi Biryani",
      price: 350,
      category: "biryani",
      popular: true,
      special: true,
      desc: "The house signature — marinated mutton and basmati rice sealed and cooked together with saffron.",
      img: "assets/images/kacchi-biryani.webp",
    },
    {
      id: "mutton-kacchi",
      bn: "মাটন কাচ্চি",
      en: "Mutton Kacchi",
      price: 420,
      category: "biryani",
      popular: true,
      desc: "An extra-generous portion of slow-cooked mutton kacchi with aromatic rice and aloo.",
      img: "assets/images/mutton-kacchi.webp",
    },
    {
      id: "morog-polao",
      bn: "মোরগ পোলাও",
      en: "Morog Polao",
      price: 330,
      category: "biryani",
      special: true,
      desc: "Fragrant chicken pulao with caramelised onion, ghee and whole spices.",
      img: "assets/images/morog-polao.webp",
    },
    {
      id: "beef-tehari",
      bn: "গরুর তেহারি",
      en: "Beef Tehari",
      price: 300,
      category: "biryani",
      popular: true,
      desc: "Spiced beef and rice cooked together in the beloved Bangladeshi street-food style.",
      img: "assets/images/beef-tehari.webp",
    },
    {
      id: "veg-pulao",
      bn: "সবজি পোলাও",
      en: "Vegetable Pulao",
      price: 220,
      category: "biryani",
      veg: true,
      desc: "Basmati rice layered with seasonal vegetables, cashew and gentle whole spices.",
      img: "assets/images/veg-pulao.webp",
    },
    {
      id: "khichuri",
      bn: "খিচুড়ি",
      en: "Khichuri",
      price: 200,
      category: "biryani",
      veg: true,
      popular: true,
      desc: "Comforting rice and lentil khichuri with ghee, peas and a warm spice note.",
      img: "assets/images/khichuri.webp",
    },

    /* ----------------------------- Dessert ------------------------------ */
    {
      id: "firni",
      bn: "ফিরনি",
      en: "Firni",
      price: 120,
      category: "dessert",
      veg: true,
      popular: true,
      desc: "Silky rice pudding set in a clay bowl, scented with cardamom and topped with pistachio.",
      img: "assets/images/firni.webp",
    },
    {
      id: "rosogolla",
      bn: "রসগোল্লা",
      en: "Rosogolla",
      price: 100,
      category: "dessert",
      veg: true,
      desc: "Soft, spongy chhena dumplings resting in a light sugar syrup.",
      img: "assets/images/rosogolla.webp",
    },
    {
      id: "gulab-jamun",
      bn: "গোলাপ জামুন",
      en: "Gulab Jamun",
      price: 110,
      category: "dessert",
      veg: true,
      desc: "Warm milk dumplings soaked in rose-scented syrup — a sweet finish to any meal.",
      img: "assets/images/gulab-jamun.webp",
    },
    {
      id: "mishti-doi",
      bn: "মিষ্টি দই",
      en: "Mishti Doi",
      price: 130,
      category: "dessert",
      veg: true,
      popular: true,
      desc: "Slow-set sweet yoghurt with a caramel depth, served chilled.",
      img: "assets/images/mishti-doi.webp",
    },
    {
      id: "payesh",
      bn: "পায়েশ",
      en: "Payesh",
      price: 120,
      category: "dessert",
      veg: true,
      desc: "Creamy Bengali rice pudding with dates, raisins and a touch of cardamom.",
      img: "assets/images/payesh.webp",
    },

    /* ------------------------------ Drinks ------------------------------ */
    {
      id: "borhani",
      bn: "বোরহানি",
      en: "Borhani",
      price: 80,
      category: "drinks",
      veg: true,
      popular: true,
      desc: "The classic savoury yoghurt drink with mint, mustard and roasted cumin.",
      img: "assets/images/borhani.webp",
    },
    {
      id: "mango-lassi",
      bn: "ম্যাংগো লাচ্ছি",
      en: "Mango Lassi",
      price: 120,
      category: "drinks",
      veg: true,
      desc: "Thick yoghurt blended with ripe mango and a little honey.",
      img: "assets/images/mango-lassi.webp",
    },
    {
      id: "lemon-tea",
      bn: "লেবু চা",
      en: "Lemon Tea",
      price: 40,
      category: "drinks",
      veg: true,
      desc: "Bright black tea with fresh lemon and a slice of ginger.",
      img: "assets/images/lemon-tea.webp",
    },
    {
      id: "masala-cha",
      bn: "মসলা চা",
      en: "Masala Cha",
      price: 50,
      category: "drinks",
      veg: true,
      desc: "Milky tea simmered with cardamom, cinnamon and clove.",
      img: "assets/images/masala-cha.webp",
    },
    {
      id: "rooh-afza",
      bn: "রুহ আফজা",
      en: "Rooh Afza",
      price: 70,
      category: "drinks",
      veg: true,
      desc: "A chilled rose sherbet, sweet and floral — a nostalgic Bangladeshi favourite.",
      img: "assets/images/rooh-afza.webp",
    },
  ];

  const FEATURED = [
    "kacchi-biryani",
    "beef-bhuna",
    "hilsa-fry",
    "morog-polao",
    "mutton-rezala",
    "bhorta-platter",
    "prawn-malai",
    "firni",
  ];

  const state = {
    category: "all",
    query: "",
    sort: "popular",
    vegOnly: false,
  };

  const $ = (selector, scope) => (scope || document).querySelector(selector);
  const $$ = (selector, scope) => Array.from((scope || document).querySelectorAll(selector));

  function findById(id) {
    return ITEMS.find((item) => item.id === id) || null;
  }

  function categoryById(id) {
    return CATEGORIES.find((category) => category.id === id) || CATEGORIES[0];
  }

  function escape(value) {
    if (window.CAB && typeof window.CAB.escapeHTML === "function") return window.CAB.escapeHTML(value);
    return String(value == null ? "" : value);
  }

  function priceLabel(value) {
    return window.CAB ? window.CAB.money(value) : "৳" + value;
  }

  function badges(item) {
    let html = "";
    if (item.special) html += '<span class="badge badge--gold">Chef\'s Special</span>';
    if (item.popular) html += '<span class="badge badge--burgundy">Popular</span>';
    return html;
  }

  function dishCard(item) {
    const veg = item.veg
      ? '<span class="veg-mark" title="Vegetarian" aria-label="Vegetarian"><span class="sr-only">Vegetarian</span></span>'
      : "";
    return (
      '<article class="dish-card" data-category="' + escape(item.category) + '">' +
      '<div class="dish-card__media">' +
      '<img src="' + escape(item.img) + '" alt="' + escape(item.en) + " — " + escape(item.bn) + '" width="800" height="600" loading="lazy" decoding="async">' +
      '<div class="dish-card__badges">' + badges(item) + "</div>" +
      veg +
      "</div>" +
      '<div class="dish-card__body">' +
      '<p class="dish-card__bn" lang="bn">' + escape(item.bn) + "</p>" +
      '<h3 class="dish-card__en">' + escape(item.en) + "</h3>" +
      '<p class="dish-card__desc">' + escape(item.desc) + "</p>" +
      '<div class="dish-card__foot">' +
      '<p class="dish-card__price"><strong>' + priceLabel(item.price) + '</strong><small>BDT · per plate</small></p>' +
      '<button type="button" class="add-btn" data-add-to-cart="' + escape(item.id) + '" aria-label="Add ' + escape(item.en) + ' to cart">' +
      '<i class="fa-solid fa-plus" aria-hidden="true"></i> Add</button>' +
      "</div>" +
      "</div>" +
      "</article>"
    );
  }

  function renderFeatured() {
    const grid = document.getElementById("featuredGrid");
    if (!grid) return;
    grid.innerHTML = FEATURED.map(findById)
      .filter(Boolean)
      .map(dishCard)
      .join("");
  }

  function renderTabs() {
    const tabs = document.getElementById("categoryTabs");
    if (!tabs) return;
    tabs.innerHTML = CATEGORIES.map((category) => {
      const count = category.id === "all" ? ITEMS.length : ITEMS.filter((item) => item.category === category.id).length;
      return (
        '<button type="button" class="category-tab' + (state.category === category.id ? " is-active" : "") + '" data-category="' + category.id + '" aria-pressed="' + (state.category === category.id) + '">' +
        '<span class="bn" lang="bn">' + escape(category.bn) + "</span>" +
        '<span class="count">' + count + "</span>" +
        "</button>"
      );
    }).join("");
  }

  function filteredItems() {
    const query = state.query.trim().toLowerCase();
    let result = ITEMS.filter((item) => {
      const inCategory = state.category === "all" || item.category === state.category;
      const inVeg = !state.vegOnly || item.veg;
      const inSearch =
        !query ||
        item.en.toLowerCase().includes(query) ||
        item.bn.includes(query) ||
        item.desc.toLowerCase().includes(query) ||
        categoryById(item.category).en.toLowerCase().includes(query);
      return inCategory && inVeg && inSearch;
    });

    if (state.sort === "price-asc") {
      result = result.slice().sort((a, b) => a.price - b.price || a.en.localeCompare(b.en));
    } else if (state.sort === "price-desc") {
      result = result.slice().sort((a, b) => b.price - a.price || a.en.localeCompare(b.en));
    } else if (state.sort === "name") {
      result = result.slice().sort((a, b) => a.en.localeCompare(b.en));
    } else {
      result = result.slice().sort((a, b) => {
        const score = (b.popular ? 1 : 0) + (b.special ? 2 : 0) - ((a.popular ? 1 : 0) + (a.special ? 2 : 0));
        return score;
      });
    }
    return result;
  }

  function renderMenu() {
    const grid = document.getElementById("menuGrid");
    if (!grid) return;

    const results = filteredItems();
    grid.innerHTML = results.map(dishCard).join("");

    const empty = document.getElementById("menuEmpty");
    if (empty) empty.classList.toggle("is-visible", results.length === 0);

    const countLabel = document.getElementById("menuResultCount");
    if (countLabel) {
      countLabel.innerHTML = "Showing <strong>" + results.length + "</strong> of <strong>" + ITEMS.length + "</strong> dishes";
    }

    const activeLabel = document.getElementById("menuActiveLabel");
    if (activeLabel) {
      const category = categoryById(state.category);
      activeLabel.textContent = category.bn + " · " + category.en;
    }

    const summary = document.getElementById("menuSummaryCount");
    if (summary) summary.textContent = results.length;

    renderTabs();

    const searchField = document.querySelector(".search-field");
    if (searchField) searchField.classList.toggle("has-value", state.query.trim().length > 0);
  }

  function setCategory(categoryId, updateUrl) {
    if (!categoryById(categoryId) || !CATEGORIES.some((category) => category.id === categoryId)) return;
    state.category = categoryId;
    renderMenu();
    if (updateUrl !== false) {
      try {
        const url = new URL(window.location.href);
        if (categoryId === "all") url.searchParams.delete("category");
        else url.searchParams.set("category", categoryId);
        window.history.replaceState({}, "", url);
      } catch (error) {
        /* file:// or restricted environments — filtering still works */
      }
    }
    const grid = document.getElementById("menuGrid");
    if (grid) {
      const top = grid.getBoundingClientRect().top + window.scrollY - 170;
      if (window.scrollY > top) window.scrollTo({ top: top, behavior: "smooth" });
    }
  }

  function initMenuPage() {
    const grid = document.getElementById("menuGrid");
    if (!grid) return false;

    const params = new URLSearchParams(window.location.search);
    const requestedCategory = params.get("category");
    const hash = window.location.hash.replace("#cat-", "").replace("#", "");
    if (requestedCategory && CATEGORIES.some((category) => category.id === requestedCategory)) {
      state.category = requestedCategory;
    } else if (hash && CATEGORIES.some((category) => category.id === hash)) {
      state.category = hash;
    }

    const tabs = document.getElementById("categoryTabs");
    if (tabs) {
      tabs.addEventListener("click", (event) => {
        const button = event.target.closest("[data-category]");
        if (button) setCategory(button.getAttribute("data-category"));
      });
    }

    const search = document.getElementById("searchInput");
    if (search) {
      search.addEventListener("input", () => {
        state.query = search.value;
        renderMenu();
      });
      search.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          search.value = "";
          state.query = "";
          renderMenu();
        }
      });
    }

    const clear = document.getElementById("searchClear");
    if (clear) {
      clear.addEventListener("click", () => {
        if (search) {
          search.value = "";
          search.focus();
        }
        state.query = "";
        renderMenu();
      });
    }

    const sort = document.getElementById("sortSelect");
    if (sort) {
      sort.addEventListener("change", () => {
        state.sort = sort.value;
        renderMenu();
      });
      state.sort = sort.value || "popular";
    }

    const veg = document.getElementById("vegOnly");
    if (veg) {
      veg.addEventListener("change", () => {
        state.vegOnly = veg.checked;
        renderMenu();
      });
    }

    const reset = document.getElementById("resetFilters");
    if (reset) {
      reset.addEventListener("click", () => {
        state.query = "";
        state.category = "all";
        state.vegOnly = false;
        state.sort = "popular";
        if (search) search.value = "";
        if (sort) sort.value = "popular";
        if (veg) veg.checked = false;
        try {
          const url = new URL(window.location.href);
          url.searchParams.delete("category");
          window.history.replaceState({}, "", url);
        } catch (error) {
          /* filtering still works without history access */
        }
        renderMenu();
      });
    }

    renderTabs();
    renderMenu();
    return true;
  }

  function updateDock() {
    const dock = document.getElementById("cartDock");
    if (!dock || !window.CAB) return;
    const count = window.CAB.cart.count();
    const total = window.CAB.cart.subtotal();
    const countNode = document.getElementById("cartDockCount");
    const totalNode = document.getElementById("cartDockTotal");
    if (countNode) countNode.textContent = count + (count === 1 ? " item" : " items");
    if (totalNode) totalNode.textContent = window.CAB.money(total);
    dock.classList.toggle("is-visible", count > 0);
    document.body.classList.toggle("dock-visible", count > 0);
  }

  function init() {
    renderFeatured();
    initMenuPage();
    updateDock();
    document.addEventListener("cab:cart-updated", updateDock);
  }

  window.CABMenu = {
    ITEMS: ITEMS,
    CATEGORIES: CATEGORIES,
    FEATURED: FEATURED,
    findById: findById,
    init: init,
    renderMenu: renderMenu,
    updateDock: updateDock,
  };
})();
