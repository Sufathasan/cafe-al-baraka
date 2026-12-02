/* ==========================================================================
   CAFE AL BARAKA — Site interactions
   Theme, navigation, animations, testimonials, forms, modals and lightbox.
   ========================================================================== */
(function () {
  "use strict";

  const doc = document;
  const CAB = window.CAB;
  const root = doc.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (selector, scope) => (scope || doc).querySelector(selector);
  const $$ = (selector, scope) => Array.from((scope || doc).querySelectorAll(selector));
  const on = (target, type, handler, options) => target && target.addEventListener(type, handler, options);

  /* ------------------------------ Theme ------------------------------- */
  const THEME_KEY = (CAB && CAB.CONFIG && CAB.CONFIG.themeKey) || "cab_theme";

  function storedTheme() {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch (error) {
      return null;
    }
  }

  function systemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme, persist) {
    const value = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", value);
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, value);
      } catch (error) {
        /* ignore */
      }
    }
    $$("[data-theme-toggle]").forEach((button) => {
      const next = value === "dark" ? "light mode" : "dark mode";
      button.setAttribute("aria-label", "Switch to " + next);
      button.setAttribute("aria-pressed", value === "dark" ? "true" : "false");
      button.setAttribute("title", "Switch to " + next);
    });
  }

  applyTheme(root.getAttribute("data-theme") || storedTheme() || systemTheme(), false);

  $$("[data-theme-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
    });
  });

  /* ---------------------------- Page loader --------------------------- */
  const loader = $("#pageLoader");
  let loaderHidden = false;

  function hideLoader() {
    if (!loader || loaderHidden) return;
    loaderHidden = true;
    loader.classList.add("is-hidden");
    window.setTimeout(() => {
      loader.setAttribute("aria-hidden", "true");
    }, 550);
  }

  on(window, "load", () => window.setTimeout(hideLoader, 250));
  on(window, "pageshow", hideLoader);
  window.setTimeout(hideLoader, 2600);

  /* ---------------------------- Header scroll -------------------------- */
  const header = $(".site-header");
  const scrollTopBtn = $("#scrollTop");

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 10);
    if (scrollTopBtn) scrollTopBtn.classList.toggle("is-visible", y > 520);
  }

  on(window, "scroll", onScroll, { passive: true });
  onScroll();

  on(scrollTopBtn, "click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* --------------------------- Mobile navigation ----------------------- */
  const mobileNav = $("#mobileNav");
  const navBackdrop = $("#navBackdrop");
  const hamburger = $("#hamburger");
  const navClose = $("#mobileNavClose");
  let lastFocused = null;

  function openNav() {
    if (!mobileNav || !navBackdrop || !hamburger) return;
    lastFocused = doc.activeElement;
    navBackdrop.hidden = false;
    mobibleNavOpen(true);
    doc.body.classList.add("nav-open");
    hamburger.setAttribute("aria-expanded", "true");
    mobileNav.setAttribute("aria-hidden", "false");
    window.requestAnimationFrame(() => {
      mobileNav.classList.add("is-open");
      navBackdrop.classList.add("is-visible");
    });
    window.setTimeout(() => {
      if (navClose) navClose.focus();
    }, 220);
  }

  function mobibleNavOpen(state) {
    if (!mobileNav) return;
    mobileNav.setAttribute("aria-hidden", state ? "false" : "true");
  }

  function closeNav(returnFocus) {
    if (!mobileNav || !navBackdrop || !hamburger) return;
    mobileNav.classList.remove("is-open");
    navBackdrop.classList.remove("is-visible");
    doc.body.classList.remove("nav-open");
    hamburger.setAttribute("aria-expanded", "false");
    mobileNav.setAttribute("aria-hidden", "true");
    window.setTimeout(() => {
      navBackdrop.hidden = true;
    }, 380);
    if (returnFocus && lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  on(hamburger, "click", openNav);
  on(navClose, "click", () => closeNav(true));
  on(navBackdrop, "click", () => closeNav(true));
  $$("#mobileNav a").forEach((link) => link.addEventListener("click", () => closeNav(false)));

  on(doc, "keydown", (event) => {
    if (event.key === "Escape" && mobileNav && mobileNav.classList.contains("is-open")) {
      closeNav(true);
    }
    if (event.key === "Tab" && mobileNav && mobileNav.classList.contains("is-open")) {
      const focusable = $$(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
        mobileNav
      ).filter((node) => node.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && doc.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && doc.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  on(window, "resize", () => {
    if (window.innerWidth > 1024 && mobileNav && mobileNav.classList.contains("is-open")) closeNav(false);
  });

  /* --------------------------- Scroll reveal --------------------------- */
  let revealObserver = null;

  function showAllReveals() {
    $$(".reveal").forEach((node) => node.classList.add("in-view"));
  }

  if ("IntersectionObserver" in window && !reduceMotion) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    window.observeReveals = function (scope) {
      $$(".reveal:not(.in-view)", scope || doc).forEach((node) => revealObserver.observe(node));
    };
  } else {
    window.observeReveals = showAllReveals;
    showAllReveals();
  }

  if (window.observeReveals) window.observeReveals();

  /* --------------------------- Testimonials ---------------------------- */
  const track = $(".testimonial-track");
  const slides = $$(".testimonial-slide");
  const dotsWrap = $("#testimonialDots");
  const prevBtn = $("#testimonialPrev");
  const nextBtn = $("#testimonialNext");

  if (track && slides.length) {
    let current = 0;
    let autoTimer = null;

    const dots = slides.map((slide, index) => {
      const dot = doc.createElement("button");
      dot.type = "button";
      dot.className = "testimonial-dot";
      dot.setAttribute("aria-label", "Show testimonial " + (index + 1));
      dot.addEventListener("click", () => {
        goTo(index);
        restartAuto();
      });
      if (dotsWrap) dotsWrap.appendChild(dot);
      return dot;
    });

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = "translateX(-" + current * 100 + "%)";
      dots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === current);
        dot.setAttribute("aria-current", i === current ? "true" : "false");
      });
      slides.forEach((slide, i) => slide.setAttribute("aria-hidden", i === current ? "false" : "true"));
    }

    function startAuto() {
      if (reduceMotion || slides.length < 2) return;
      stopAuto();
      autoTimer = window.setInterval(() => goTo(current + 1), 6500);
    }

    function stopAuto() {
      if (autoTimer) window.clearInterval(autoTimer);
      autoTimer = null;
    }

    function restartAuto() {
      stopAuto();
      startAuto();
    }

    on(prevBtn, "click", () => {
      goTo(current - 1);
      restartAuto();
    });
    on(nextBtn, "click", () => {
      goTo(current + 1);
      restartAuto();
    });

    const viewport = $(".testimonial-viewport");
    on(viewport, "mouseenter", stopAuto);
    on(viewport, "mouseleave", startAuto);
    on(viewport, "focusin", stopAuto);
    on(viewport, "focusout", startAuto);

    let touchStart = null;
    on(viewport, "pointerdown", (event) => {
      touchStart = event.clientX;
    });
    on(viewport, "pointerup", (event) => {
      if (touchStart === null) return;
      const diff = event.clientX - touchStart;
      if (Math.abs(diff) > 45) goTo(diff < 0 ? current + 1 : current - 1);
      touchStart = null;
      restartAuto();
    });

    on(doc, "visibilitychange", () => {
      if (doc.hidden) stopAuto();
      else startAuto();
    });

    goTo(0);
    startAuto();
  }

  /* ----------------------------- Newsletter ---------------------------- */
  const newsletterForm = $("#newsletterForm");
  const newsletterStatus = $("#newsletterStatus");

  on(newsletterForm, "submit", (event) => {
    event.preventDefault();
    const input = $("#newsletterEmail");
    if (!input || !newsletterStatus) return;
    const email = input.value.trim();
    if (!CAB || !CAB.isValidEmail(email)) {
      newsletterStatus.textContent = "Please enter a valid email address.";
      newsletterStatus.className = "form-status is-error";
      input.focus();
      return;
    }
    newsletterStatus.textContent =
      "Demo only: this static site cannot store subscribers yet. To receive updates, email " +
      CAB.CONFIG.email +
      " or connect a form service such as Formspree.";
    newsletterStatus.className = "form-status is-success";
  });

  /* ------------------------------- Contact ----------------------------- */
  function setFieldError(input, message) {
    if (!input) return;
    const field = input.closest(".field");
    const error = doc.getElementById(input.id + "Error");
    if (field) field.classList.toggle("has-error", Boolean(message));
    input.setAttribute("aria-invalid", message ? "true" : "false");
    if (error) error.textContent = message || "";
  }

  function clearOnInput(input) {
    if (!input) return;
    input.addEventListener("input", () => {
      if (input.closest(".field") && input.closest(".field").classList.contains("has-error")) {
        setFieldError(input, "");
      }
    });
  }

  function whatsappFeedback(status, opened, url, message) {
    if (!status) return;
    status.textContent = message;
    status.className = "form-status is-success";
    if (!opened) {
      status.appendChild(doc.createTextNode(" "));
      const link = doc.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Open WhatsApp";
      link.style.textDecoration = "underline";
      status.appendChild(link);
    }
  }

  const contactForm = $("#contactForm");

  if (contactForm) {
    const nameInput = $("#contactName");
    const phoneInput = $("#contactPhone");
    const emailInput = $("#contactEmail");
    const messageInput = $("#contactMessage");
    const status = $("#contactStatus");

    [nameInput, phoneInput, emailInput, messageInput].forEach(clearOnInput);

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      let firstInvalid = null;

      if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
        setFieldError(nameInput, "Please enter your full name.");
        firstInvalid = firstInvalid || nameInput;
      } else setFieldError(nameInput, "");

      if (!CAB.isValidBDPhone(phoneInput.value)) {
        setFieldError(phoneInput, "Enter a valid Bangladeshi mobile number, e.g. 01712 345678.");
        firstInvalid = firstInvalid || phoneInput;
      } else setFieldError(phoneInput, "");

      if (!CAB.isValidEmail(emailInput.value)) {
        setFieldError(emailInput, "Please enter a valid email address.");
        firstInvalid = firstInvalid || emailInput;
      } else setFieldError(emailInput, "");

      if (messageInput.value.trim().length < 10) {
        setFieldError(messageInput, "Please write a message of at least 10 characters.");
        firstInvalid = firstInvalid || messageInput;
      } else setFieldError(messageInput, "");

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const text = [
        "*WEBSITE ENQUIRY — " + CAB.CONFIG.restaurantName.toUpperCase() + "*",
        "",
        "Name: " + nameInput.value.trim(),
        "Phone: " + phoneInput.value.trim(),
        "Email: " + emailInput.value.trim(),
        "",
        "Message:",
        messageInput.value.trim(),
      ].join("\n");

      const url = CAB.whatsappLink(text);
      const opened = window.open(url, "_blank");
      whatsappFeedback(
        status,
        opened,
        url,
        "WhatsApp has been opened in a new tab with your message ready to send. Nothing is sent until you press Send inside WhatsApp. Note: the site currently uses a placeholder WhatsApp number — update it in js/cart.js."
      );
    });
  }

  /* --------------------------- Package modal --------------------------- */
  const packageDialog = $("#packageDialog");
  const packageForm = $("#packageForm");

  function openPackageDialog(name, price) {
    if (!packageDialog) return;
    const nameNode = $("#modalPackageName");
    const priceNode = $("#modalPackagePrice");
    const hidden = $("#selectedPackage");
    const status = $("#packageStatus");
    if (nameNode) nameNode.textContent = name;
    if (priceNode) priceNode.textContent = price + " / month";
    if (hidden) hidden.value = name + " (" + price + " / month)";
    if (status) {
      status.textContent = "";
      status.className = "form-status";
    }
    packageDialog.showModal();
    doc.body.classList.add("modal-open");
    window.setTimeout(() => {
      const first = $("#subscriberName");
      if (first) first.focus();
    }, 120);
  }

  $$("[data-package]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      openPackageDialog(button.getAttribute("data-package"), button.getAttribute("data-price"));
    });
  });

  $$("[data-close-dialog]").forEach((button) => {
    button.addEventListener("click", () => {
      const dialog = button.closest("dialog");
      if (dialog) dialog.close();
    });
  });

  $$("dialog").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      if (!doc.querySelector("dialog[open]")) doc.body.classList.remove("modal-open");
    });
  });

  if (packageForm) {
    const subscriberName = $("#subscriberName");
    const subscriberPhone = $("#subscriberPhone");
    const packageStatus = $("#packageStatus");

    [subscriberName, subscriberPhone].forEach(clearOnInput);

    packageForm.addEventListener("submit", (event) => {
      event.preventDefault();
      let firstInvalid = null;

      if (!subscriberName.value.trim() || subscriberName.value.trim().length < 2) {
        setFieldError(subscriberName, "Please enter your full name.");
        firstInvalid = firstInvalid || subscriberName;
      } else setFieldError(subscriberName, "");

      if (!CAB.isValidBDPhone(subscriberPhone.value)) {
        setFieldError(subscriberPhone, "Enter a valid Bangladeshi mobile number, e.g. 01712 345678.");
        firstInvalid = firstInvalid || subscriberPhone;
      } else setFieldError(subscriberPhone, "");

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const selected = $("#selectedPackage") ? $("#selectedPackage").value : "Monthly package";
      const notes = $("#subscriberNotes") ? $("#subscriberNotes").value.trim() : "";
      const text = [
        "*MONTHLY PACKAGE ENQUIRY — " + CAB.CONFIG.restaurantName.toUpperCase() + "*",
        "",
        "Package: " + selected,
        "Name: " + subscriberName.value.trim(),
        "Phone: " + subscriberPhone.value.trim(),
        "Notes: " + (notes || "—"),
        "",
        "Please confirm availability, menu options and payment details. Thank you.",
      ].join("\n");

      const url = CAB.whatsappLink(text);
      const opened = window.open(url, "_blank");
      whatsappFeedback(
        packageStatus,
        opened,
        url,
        "WhatsApp opened with your package enquiry. This is an enquiry only — no automatic subscription or payment has been created. The WhatsApp number is a placeholder until the restaurant replaces it."
      );
    });
  }

  /* ------------------------------ Lightbox ----------------------------- */
  const lightbox = $("#lightboxDialog");
  const lightboxImg = $("#lightboxImage");
  const lightboxCaption = $("#lightboxCaption");

  $$(".gallery-item[data-full]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = button.getAttribute("data-full");
      lightboxImg.alt = button.getAttribute("data-caption") || "Restaurant gallery image";
      if (lightboxCaption) lightboxCaption.textContent = button.getAttribute("data-caption") || "";
      lightbox.showModal();
      doc.body.classList.add("modal-open");
    });
  });

  /* ------------------------- Placeholder social links ------------------ */
  $$("[data-placeholder-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      if (CAB && CAB.toast) {
        CAB.toast("Social link placeholder — add your real profile URL in the HTML.", {
          link: false,
          duration: 5000,
        });
      }
    });
  });

  /* ------------------------------- Footer year ------------------------- */
  $$("[data-year]").forEach((node) => {
    node.textContent = new Date().getFullYear();
  });

  /* ------------------------- Init menu + cart -------------------------- */
  if (CAB) {
    if (typeof CAB.init === "function") CAB.init();
    if (window.CABMenu && typeof window.CABMenu.init === "function") window.CABMenu.init();
    if (typeof CAB.initCartPage === "function") CAB.initCartPage();
    if (typeof CAB.refreshBadge === "function") CAB.refreshBadge(false);
  }

  if (window.observeReveals) window.observeReveals();

  /* Expose a tiny helper for inline usage/debugging (documented in README) */
  window.CafeAlBaraka = {
    theme: (value) => applyTheme(value, true),
    currentTheme: () => root.getAttribute("data-theme"),
  };
})();
