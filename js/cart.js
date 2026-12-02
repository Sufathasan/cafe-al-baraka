/* ==========================================================================
   CAFE AL BARAKA — Business configuration & cart engine
   - one central place for business details
   - localStorage persistence
   - live navbar count + toast feedback
   - cart page rendering, quantity controls, clear-cart dialog
   - checkout validation and WhatsApp order handoff
   ========================================================================== */
(function () {
  "use strict";

  const CAB = (window.CAB = window.CAB || {});

  /* ---------------------------------------------------------------------
     OFFICIAL BUSINESS CONFIGURATION
     ---------------------------------------------------------------------
     Edit these values to update the business information used across the
     website. `whatsapp` must be in international format with digits only.
     --------------------------------------------------------------------- */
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
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Jamalpur+Sadar+Upazila%2C+Jamalpur%2C+Bangladesh",
    mapEmbed:
      "https://www.google.com/maps?q=Jamalpur%20Sadar%20Upazila%2C%20Jamalpur%2C%20Bangladesh&z=12&output=embed",
    logo: "assets/images/cafe-al-baraka-logo.webp",
    logoLarge: "assets/images/cafe-al-baraka-logo-large.webp",
    currency: "৳",
    storageKey: "cab_cart_v1",
    themeKey: "cab_theme",
  };

  const CONFIG = Object.assign({}, window.CAB_CONFIG, {
    whatsappNumber: window.CAB_CONFIG.whatsapp,
    phoneNumber: String(window.CAB_CONFIG.phone).replace(/\D/g, ""),
  });
  CAB.CONFIG = CONFIG;

  /* ---------------------------- helpers -------------------------------- */
  CAB.money = function (amount) {
    const value = Number(amount) || 0;
    return CONFIG.currency + value.toLocaleString("en-IN");
  };

  CAB.escapeHTML = function (value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };

  CAB.isValidBDPhone = function (value) {
    let digits = String(value || "").replace(/[^\d+]/g, "");
    if (digits.startsWith("+")) digits = digits.slice(1);
    if (digits.startsWith("00")) digits = digits.slice(2);
    if (digits.startsWith("0")) digits = "880" + digits.slice(1);
    return /^8801[3-9]\d{8}$/.test(digits);
  };

  CAB.isValidEmail = function (value) {
    return /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(String(value || "").trim());
  };

  CAB.whatsappLink = function (message) {
    const digits = String(CONFIG.whatsappNumber).replace(/\D/g, "");
    return "https://wa.me/" + digits + "?text=" + encodeURIComponent(message);
  };

  CAB.copyText = async function (text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) {
      /* fall through to legacy copy */
    }
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch (error) {
      return false;
    }
  };

  /* ---------------------------- storage -------------------------------- */
  function readCart() {
    try {
      const raw = localStorage.getItem(CONFIG.storageKey);
      const parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter((line) => line && typeof line.id === "string" && Number(line.qty) > 0)
        .map((line) => ({ id: line.id, qty: Math.min(99, Math.max(1, parseInt(line.qty, 10) || 1)) }));
    } catch (error) {
      return [];
    }
  }

  let cart = readCart();

  function saveCart() {
    try {
      localStorage.setItem(CONFIG.storageKey, JSON.stringify(cart));
    } catch (error) {
      /* storage may be unavailable (private mode); cart still works in memory */
    }
    document.dispatchEvent(new CustomEvent("cab:cart-updated", { detail: { count: CAB.count(), subtotal: CAB.subtotal() } }));
  }

  function findItem(id) {
    if (window.CABMenu && typeof window.CABMenu.findById === "function") {
      return window.CABMenu.findById(id);
    }
    return null;
  }

  /* ---------------------------- public API ----------------------------- */
  CAB.cart = {
    items() {
      return cart.slice();
    },
    lines() {
      return cart
        .map((line) => {
          const item = findItem(line.id);
          return item ? { ...item, qty: line.qty, lineTotal: item.price * line.qty } : null;
        })
        .filter(Boolean);
    },
    count() {
      return cart.reduce((total, line) => total + line.qty, 0);
    },
    subtotal() {
      return this.lines().reduce((total, line) => total + line.lineTotal, 0);
    },
    add(id, qty) {
      const item = findItem(id);
      if (!item) return false;
      const amount = Math.max(1, parseInt(qty, 10) || 1);
      const existing = cart.find((line) => line.id === id);
      if (existing) {
        existing.qty = Math.min(99, existing.qty + amount);
      } else {
        cart.push({ id: id, qty: Math.min(99, amount) });
      }
      saveCart();
      return true;
    },
    setQty(id, qty) {
      const amount = parseInt(qty, 10) || 0;
      cart = cart
        .map((line) => (line.id === id ? { ...line, qty: Math.max(0, Math.min(99, amount)) } : line))
        .filter((line) => line.qty > 0);
      saveCart();
    },
    remove(id) {
      cart = cart.filter((line) => line.id !== id);
      saveCart();
    },
    clear() {
      cart = [];
      saveCart();
    },
  };

  CAB.count = () => CAB.cart.count();
  CAB.subtotal = () => CAB.cart.subtotal();

  /* ---------------------------- navbar badge --------------------------- */
  function refreshBadge(animate) {
    const count = CAB.count();
    document.querySelectorAll("[data-cart-count]").forEach((node) => {
      node.textContent = count;
      node.classList.toggle("is-hidden", count === 0);
      if (count === 0) node.setAttribute("aria-hidden", "true");
      else node.removeAttribute("aria-hidden");
      if (animate && count > 0) {
        node.classList.remove("bump");
        void node.offsetWidth;
        node.classList.add("bump");
      }
    });
  }

  /* ---------------------------- toast ---------------------------------- */
  let toastTimer = null;

  function ensureToast() {
    let toast = document.getElementById("siteToast");
    if (toast) return toast;
    toast = document.createElement("div");
    toast.id = "siteToast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.innerHTML =
      '<i class="fa-solid fa-circle-check toast__icon" aria-hidden="true"></i>' +
      '<span class="toast__message"></span>' +
      '<a class="toast__link" href="cart.html">View cart</a>' +
      '<button type="button" class="toast__close" aria-label="Close notification"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>';
    document.body.appendChild(toast);
    toast.querySelector(".toast__close").addEventListener("click", hideToast);
    return toast;
  }

  function hideToast() {
    const toast = document.getElementById("siteToast");
    if (toast) toast.classList.remove("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
  }

  CAB.toast = function (message, options) {
    const opts = options || {};
    const toast = ensureToast();
    toast.querySelector(".toast__message").textContent = message;
    const link = toast.querySelector(".toast__link");
    link.hidden = opts.link === false;
    if (opts.linkText) link.textContent = opts.linkText;
    if (opts.href) link.href = opts.href;
    toast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, opts.duration || 3800);
  };

  /* ------------------------ central config fill ------------------------ */
  function fillConfig() {
    document.querySelectorAll("[data-config-name]").forEach((node) => {
      node.textContent = CONFIG.restaurantName;
    });
    document.querySelectorAll("[data-config-location]").forEach((node) => {
      node.textContent = CONFIG.location;
    });
    document.querySelectorAll("[data-config-address]").forEach((node) => {
      node.textContent = CONFIG.address;
    });
    document.querySelectorAll("[data-config-whatsapp]").forEach((node) => {
      node.textContent = CONFIG.whatsappDisplay;
    });
    document.querySelectorAll("[data-config-phone]").forEach((node) => {
      node.textContent = CONFIG.phoneDisplay;
      if (node.tagName === "A") node.href = "tel:+" + CONFIG.phoneNumber;
    });
    document.querySelectorAll("[data-config-email]").forEach((node) => {
      node.textContent = CONFIG.email;
      if (node.tagName === "A") node.href = "mailto:" + CONFIG.email;
    });
    document.querySelectorAll("[data-config-whatsapp-link]").forEach((node) => {
      node.href = CAB.whatsappLink("Hello Cafe Al Baraka, I would like to ask about your menu.");
      node.target = "_blank";
      node.rel = "noopener noreferrer";
      if (!node.getAttribute("aria-label")) {
        node.setAttribute("aria-label", "Chat with Cafe Al Baraka on WhatsApp");
      }
    });
    document.querySelectorAll("[data-config-facebook]").forEach((node) => {
      node.href = CONFIG.facebook;
    });
    document.querySelectorAll("[data-config-instagram]").forEach((node) => {
      node.href = CONFIG.instagram;
    });
    document.querySelectorAll("[data-config-map]").forEach((node) => {
      node.href = CONFIG.mapUrl;
    });
    document.querySelectorAll("[data-config-map-embed]").forEach((node) => {
      node.src = CONFIG.mapEmbed;
    });
  }

  /* ------------------------ add-to-cart delegation --------------------- */
  function handleAddClick(event) {
    const button = event.target.closest("[data-add-to-cart]");
    if (!button) return;
    const id = button.getAttribute("data-add-to-cart");
    const item = findItem(id);
    if (!item) return;
    const added = CAB.cart.add(id, 1);
    if (!added) return;

    if (!button.dataset.originalHtml) button.dataset.originalHtml = button.innerHTML;
    button.classList.add("is-added");
    button.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> Added';
    button.setAttribute("aria-label", item.en + " added to cart");
    window.setTimeout(() => {
      button.classList.remove("is-added");
      button.innerHTML = button.dataset.originalHtml;
      button.setAttribute("aria-label", "Add " + item.en + " to cart");
    }, 1400);

    CAB.toast(item.bn ? item.bn + " added to your cart" : item.en + " added to your cart");
  }

  /* ------------------------ cart page rendering ------------------------ */
  let cartPageReady = false;

  function cartLineTemplate(line) {
    return (
      '<article class="cart-item" data-id="' + CAB.escapeHTML(line.id) + '">' +
      '<div class="cart-item__media"><img src="' + CAB.escapeHTML(line.img) + '" alt="' + CAB.escapeHTML(line.en) + '" width="92" height="78" loading="lazy"></div>' +
      '<div class="cart-item__info">' +
      '<p class="cart-item__bn" lang="bn">' + CAB.escapeHTML(line.bn) + "</p>" +
      '<h3 class="cart-item__en">' + CAB.escapeHTML(line.en) + "</h3>" +
      '<p class="cart-item__unit">' + CAB.money(line.price) + " each</p>" +
      "</div>" +
      '<div class="cart-item__side">' +
      '<div class="qty-control" role="group" aria-label="Quantity for ' + CAB.escapeHTML(line.en) + '">' +
      '<button type="button" class="qty-btn" data-cart-action="decrease" aria-label="Decrease quantity of ' + CAB.escapeHTML(line.en) + '"><i class="fa-solid fa-minus" aria-hidden="true"></i></button>' +
      '<span class="qty-value" aria-live="polite">' + line.qty + "</span>" +
      '<button type="button" class="qty-btn" data-cart-action="increase" aria-label="Increase quantity of ' + CAB.escapeHTML(line.en) + '"><i class="fa-solid fa-plus" aria-hidden="true"></i></button>' +
      "</div>" +
      '<span class="cart-item__total">' + CAB.money(line.lineTotal) + "</span>" +
      '<button type="button" class="cart-item__remove" data-cart-action="remove" aria-label="Remove ' + CAB.escapeHTML(line.en) + ' from cart">Remove</button>' +
      "</div>" +
      "</article>"
    );
  }

  function renderCartPage() {
    const page = document.getElementById("cartPage");
    if (!page) return;

    const lines = CAB.cart.lines();
    const empty = lines.length === 0;
    const layout = document.getElementById("cartLayout");
    const emptyPanel = document.getElementById("cartEmpty");
    const list = document.getElementById("cartList");
    const checkout = document.getElementById("checkoutPanel");

    if (layout) layout.hidden = empty;
    if (emptyPanel) emptyPanel.hidden = !empty;
    if (checkout) checkout.hidden = empty;
    if (list) list.innerHTML = lines.map(cartLineTemplate).join("");

    const count = CAB.cart.count();
    const subtotal = CAB.cart.subtotal();
    const setText = (id, value) => {
      const node = document.getElementById(id);
      if (node) node.textContent = value;
    };
    setText("summaryCount", count + (count === 1 ? " item" : " items"));
    setText("summarySubtotal", CAB.money(subtotal));
    setText("summaryTotal", CAB.money(subtotal));
    setText("summaryItemsLabel", count + (count === 1 ? " item" : " items"));
    setText("cartPageCount", count + (count === 1 ? " item" : " items"));

    const badge = document.getElementById("cartPanelCount");
    if (badge) badge.textContent = count;

    document.querySelectorAll("[data-config-whatsapp]").forEach((node) => {
      node.textContent = CONFIG.whatsappDisplay;
    });
  }

  function buildOrderMessage() {
    const lines = CAB.cart.lines();
    const total = CAB.cart.subtotal();
    const value = (id) => {
      const el = document.getElementById(id);
      return el ? el.value.trim() : "";
    };
    const rows = lines.map((line, index) => {
      return (
        index +
        1 +
        ". " +
        line.en +
        " (" +
        line.bn +
        ") — " +
        line.qty +
        " × " +
        CAB.money(line.price) +
        " = " +
        CAB.money(line.lineTotal)
      );
    });

    return [
      "*NEW ORDER — " + CONFIG.restaurantName.toUpperCase() + "*",
      "_Prepared from the website order form_",
      "",
      "*Customer information*",
      "Name: " + (value("customerName") || "—"),
      "Phone: " + (value("customerPhone") || "—"),
      "Delivery address: " + (value("customerAddress") || "—"),
      "Notes: " + (value("orderNotes") || "—"),
      "",
      "*Order details*",
      rows.join("\n"),
      "",
      "*Items:* " + lines.reduce((n, line) => n + line.qty, 0),
      "*Subtotal:* " + CAB.money(total),
      "*Total:* " + CAB.money(total),
      "*Delivery charge:* To be confirmed",
      "",
      "Please confirm availability, delivery charge and timing. Thank you.",
    ].join("\n");
  }

  function setFieldError(input, message) {
    if (!input) return;
    const field = input.closest(".field");
    const error = document.getElementById(input.id + "Error");
    if (field) field.classList.toggle("has-error", Boolean(message));
    input.setAttribute("aria-invalid", message ? "true" : "false");
    if (error) error.textContent = message || "";
  }

  function validateCheckout() {
    const name = document.getElementById("customerName");
    const phone = document.getElementById("customerPhone");
    const address = document.getElementById("customerAddress");
    let firstInvalid = null;
    let valid = true;

    if (!name || name.value.trim().length < 2) {
      setFieldError(name, "Please enter your full name.");
      valid = false;
      firstInvalid = firstInvalid || name;
    } else {
      setFieldError(name, "");
    }

    if (!phone || !CAB.isValidBDPhone(phone.value)) {
      setFieldError(phone, "Enter a valid Bangladeshi mobile number, e.g. 01712 345678.");
      valid = false;
      firstInvalid = firstInvalid || phone;
    } else {
      setFieldError(phone, "");
    }

    if (!address || address.value.trim().length < 10) {
      setFieldError(address, "Please enter a complete delivery address (at least 10 characters).");
      valid = false;
      firstInvalid = firstInvalid || address;
    } else {
      setFieldError(address, "");
    }

    if (firstInvalid) firstInvalid.focus();
    return valid;
  }

  function showOrderStatus(message, link) {
    const status = document.getElementById("orderStatus");
    if (!status) return;
    status.textContent = message;
    status.classList.add("is-visible");
    if (link) {
      status.appendChild(document.createTextNode(" "));
      const anchor = document.createElement("a");
      anchor.href = link;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.textContent = "Open WhatsApp";
      anchor.style.textDecoration = "underline";
      status.appendChild(anchor);
    }
  }

  function initCartPage() {
    const page = document.getElementById("cartPage");
    if (!page) return;

    if (!cartPageReady) {
      cartPageReady = true;

      page.addEventListener("click", (event) => {
        const actionBtn = event.target.closest("[data-cart-action]");
        if (!actionBtn) return;
        const itemEl = actionBtn.closest("[data-id]");
        if (!itemEl) return;
        const id = itemEl.getAttribute("data-id");
        const action = actionBtn.getAttribute("data-cart-action");
        const line = CAB.cart.items().find((entry) => entry.id === id);
        if (!line) return;

        if (action === "increase") CAB.cart.setQty(id, line.qty + 1);
        if (action === "decrease") CAB.cart.setQty(id, line.qty - 1);
        if (action === "remove") {
          CAB.cart.remove(id);
          CAB.toast("Item removed from cart", { link: false });
        }
      });

      const proceedBtn = document.getElementById("proceedBtn");
      if (proceedBtn) {
        proceedBtn.addEventListener("click", () => {
          const checkout = document.getElementById("checkoutPanel");
          if (checkout) {
            checkout.scrollIntoView({ behavior: "smooth", block: "start" });
            const first = document.getElementById("customerName");
            if (first) setTimeout(() => first.focus({ preventScroll: true }), 500);
          }
        });
      }

      const clearBtn = document.getElementById("clearCartBtn");
      const clearDialog = document.getElementById("clearCartDialog");
      if (clearBtn && clearDialog) {
        clearBtn.addEventListener("click", () => {
          clearDialog.showModal();
          document.body.classList.add("modal-open");
        });
        clearDialog.querySelector("[data-confirm-clear]").addEventListener("click", () => {
          CAB.cart.clear();
          clearDialog.close();
          CAB.toast("Cart cleared", { link: false });
        });
      }

      const copyBtn = document.getElementById("copyOrderBtn");
      if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
          const lines = CAB.cart.lines();
          if (!lines.length) return;
          const text = lines
            .map((line) => line.bn + " (" + line.en + ") × " + line.qty + " — " + CAB.money(line.lineTotal))
            .join("\n") + "\nSubtotal: " + CAB.money(CAB.cart.subtotal());
          const ok = await CAB.copyText(text);
          CAB.toast(ok ? "Order summary copied" : "Could not copy automatically", { link: false });
        });
      }

      const form = document.getElementById("checkoutForm");
      if (form) {
        form.addEventListener("submit", (event) => {
          event.preventDefault();
          if (!CAB.cart.count()) {
            CAB.toast("Your cart is empty", { linkText: "View menu", href: "menu.html" });
            return;
          }
          if (!validateCheckout()) return;

          const message = buildOrderMessage();
          const url = CAB.whatsappLink(message);
          const opened = window.open(url, "_blank");
          showOrderStatus(
            opened
              ? "WhatsApp has been opened in a new tab with your order draft. Nothing is sent until you press Send inside WhatsApp."
              : "Your browser blocked the WhatsApp window. Use the link below to open your order draft.",
            opened ? null : url
          );
          CAB.toast("Order draft prepared", { linkText: "View cart", href: "cart.html" });
        });

        ["customerName", "customerPhone", "customerAddress"].forEach((id) => {
          const input = document.getElementById(id);
          if (!input) return;
          input.addEventListener("blur", () => {
            if (id === "customerName" && input.value.trim().length < 2) return;
            if (id === "customerPhone" && input.value.trim() === "") return;
            if (input.value.trim() === "") return;
            if (id === "customerPhone" && !CAB.isValidBDPhone(input.value)) {
              setFieldError(input, "Enter a valid Bangladeshi mobile number, e.g. 01712 345678.");
            } else if (id === "customerAddress" && input.value.trim().length < 10) {
              setFieldError(input, "Please enter a complete delivery address.");
            } else {
              setFieldError(input, "");
            }
          });
          input.addEventListener("input", () => {
            if (input.closest(".field").classList.contains("has-error")) setFieldError(input, "");
          });
        });
      }
    }

    renderCartPage();
  }

  /* ---------------------------- init ----------------------------------- */
  function init() {
    refreshBadge(false);
    document.addEventListener("cab:cart-updated", () => {
      refreshBadge(true);
      if (document.getElementById("cartPage")) renderCartPage();
    });
    document.addEventListener("click", handleAddClick);
    fillConfig();

    document.querySelectorAll("[data-add-to-cart]").forEach((button) => {
      const item = findItem(button.getAttribute("data-add-to-cart"));
      if (item) button.setAttribute("aria-label", "Add " + item.en + " to cart");
    });
  }

  CAB.init = init;
  CAB.initCartPage = initCartPage;
  CAB.refreshBadge = refreshBadge;
  CAB.renderCartPage = renderCartPage;
})();
