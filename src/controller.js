import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createProductCard } from './productCard';
import { allModels as PRODUCTS, catalog, showPhoto, formatPrice } from './catalog';
/* ==========================================================================
   KYK INDIA — INTERACTIVE CONTROLLER
   Pure Vanilla JS · Swiper 11 · GSAP 3 + ScrollTrigger · Accessible UI
   ========================================================================== */

(() => {
  "use strict";

  const heroVideo = document.getElementById("youtube_h068");
  const playVideo = document.querySelector(".hero__play");
  playVideo?.addEventListener("click", () => {
    if (heroVideo.hidden) {
      heroVideo.src = heroVideo.dataset.src;
      heroVideo.hidden = false;
      playVideo.textContent = "Stop video";
    } else {
      heroVideo.hidden = true;
      heroVideo.removeAttribute("src");
      playVideo.textContent = "Play video";
    }
  });

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ------------------------------------------------------------------------
     1. STRUCTURED DATA (Grounded in real KYK India specifications)
     ------------------------------------------------------------------------ */

  const TECH_TOPICS = [
    {
      title: "Molecular Hydrogen Benefits",
      body:
        "Molecular hydrogen (H₂) is the smallest known antioxidant molecule. Generated through KYK's DuPont Nafion™ proton-exchange membrane and patented ozone separator, it dissolves cleanly in water to neutralize excess free radicals without leaving behind ozone or metallic residue.",
      metricLabel: "Typical Dissolved Hydrogen",
      metricValue: "1,570 – 1,800+ PPB",
      image: `${import.meta.env.BASE_URL}src/assets/images/kyk_tech_pouring_1797916517228.jpg`,
      alt: "Crystal-clear water pouring from a glass carafe into a spotless tumbler showing fine micro-bubbles",
      points: [
        "Zero ozone and magnesium-free pure hydrogen generation",
        "Selective targeting of harmful reactive oxygen species",
        "Gentle, neutral taste suitable for every family member"
      ]
    },
    {
      title: "Alkaline & Hydrogen Rich Water",
      body:
        "Multi-layer solid titanium-platinum electrolysis plates separate source water into mineral-rich alkaline drinking water and mild acidic utility water. Users can select dedicated levels for everyday hydration, tea brewing, cooking, and produce rinsing.",
      metricLabel: "Selectable Output Range",
      metricValue: "Up to 4pH – 10pH",
      image: `${import.meta.env.BASE_URL}src/assets/images/kyk_hero_ionizer_1797916515134.jpg`,
      alt: "KYK countertop alkaline water ionizer dispensing pure water into a glass tumbler",
      points: [
        "5 to 11 solid titanium-platinum electrolysis plates (99.99% purity)",
        "Negative ORP potential reaching -850 mV on flagship systems",
        "Automatic Pole Exchange Cleaning (APEC) after every dispensing cycle"
      ]
    },
    {
      title: "Better Hydration",
      body:
        "Freshly ionized water carries crisp clarity and rich dissolved hydrogen micro-bubbles right from your tap, encouraging consistent daily water intake without single-use plastic bottles or heavy storage tanks.",
      metricLabel: "Continuous Flow Rate",
      metricValue: "2 – 3 L / min",
      image: `${import.meta.env.BASE_URL}src/assets/images/kyk_cat_alkaline_1797916513739.jpg`,
      alt: "Minimalist countertop water ionizer in a sunlit white kitchen beside two clear water glasses",
      points: [
        "Tankless direct-flow dispensing minimizes standing water buildup",
        "Dual and triple complex carbon filtration rated up to 9,000+ litres",
        "Embedded smart chip monitors exact remaining filter capacity"
      ]
    },
    {
      title: "Enhanced Wellness",
      body:
        "Developed across 47+ years of Korean R&D and certified under medical device GMP and ISO 13485 standards, KYK systems integrate effortlessly into family kitchens, physiotherapy studios, and corporate wellness rooms.",
      metricLabel: "Warranty Assurance",
      metricValue: "10-Yr Plate · 5-Yr Full",
      image: `${import.meta.env.BASE_URL}src/assets/images/kyk_cat_hydrogen_1797916513353.jpg`,
      alt: "Compact brushed aluminum hydrogen water generator filled with shimmering micro-bubbles",
      points: [
        "Backed by Seoul National University Hospital IRB-approved pilot research",
        "Recognized in South Korea for gastrointestinal symptom support",
        "Dedicated pan-India installation and authorized service support"
      ]
    }
  ];

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     3. KEYBOARD-ACCESSIBLE DESKTOP DROPDOWNS
     ------------------------------------------------------------------------ */

  const dropdownItems = Array.from(document.querySelectorAll(".has-dropdown"));

  const closeAllDropdowns = (exceptItem = null) => {
    dropdownItems.forEach((item) => {
      if (item === exceptItem) return;
      const trigger = item.querySelector(".nav-dropdown-trigger");
      const menu = item.querySelector(".dropdown-menu");
      if (trigger && menu) {
        trigger.setAttribute("aria-expanded", "false");
        menu.hidden = true;
      }
    });
  };

  dropdownItems.forEach((item) => {
    const trigger = item.querySelector(".nav-dropdown-trigger");
    const menu = item.querySelector(".dropdown-menu");
    if (!trigger || !menu) return;

    item.addEventListener("mouseenter", () => {
      if (window.matchMedia("(hover: hover) and (min-width: 1140px)").matches) {
        closeAllDropdowns(item);
        trigger.setAttribute("aria-expanded", "true");
        menu.hidden = false;
      }
    });

    item.addEventListener("mouseleave", () => {
      if (window.matchMedia("(hover: hover) and (min-width: 1140px)").matches) {
        trigger.setAttribute("aria-expanded", "false");
        menu.hidden = true;
      }
    });

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = trigger.getAttribute("aria-expanded") === "true";
      closeAllDropdowns(item);
      trigger.setAttribute("aria-expanded", String(!isOpen));
      menu.hidden = isOpen;
    });

    trigger.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        closeAllDropdowns(item);
        trigger.setAttribute("aria-expanded", "true");
        menu.hidden = false;
        const firstLink = menu.querySelector("a");
        if (firstLink) firstLink.focus();
      } else if (e.key === "Escape") {
        closeAllDropdowns();
        trigger.focus();
      }
    });

    menu.addEventListener("keydown", (e) => {
      const links = Array.from(menu.querySelectorAll("a"));
      const idx = links.indexOf(document.activeElement);
      if (e.key === "Escape") {
        e.preventDefault();
        closeAllDropdowns();
        trigger.focus();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        const next = links[(idx + 1) % links.length];
        if (next) next.focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prev = links[(idx - 1 + links.length) % links.length];
        if (prev) prev.focus();
      }
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => closeAllDropdowns());
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".has-dropdown")) {
      closeAllDropdowns();
    }
  });

  /* ------------------------------------------------------------------------
     4. MOBILE DRAWER MENU
     ------------------------------------------------------------------------ */

  const menuToggle = document.querySelector(".menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.querySelector(".mobile-drawer__close");

  const openDrawer = () => {
    if (!mobileDrawer || !drawerBackdrop || !menuToggle) return;
    mobileDrawer.inert = false;
    mobileDrawer.hidden = false;
    drawerBackdrop.hidden = false;
    requestAnimationFrame(() => {
      mobileDrawer.classList.add("is-open");
      drawerBackdrop.classList.add("is-open");
    });
    mobileDrawer.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("is-locked");
    if (drawerClose) drawerClose.focus();
  };

  const closeDrawer = () => {
    if (!mobileDrawer || !drawerBackdrop || !menuToggle) return;
    mobileDrawer.classList.remove("is-open");
    drawerBackdrop.classList.remove("is-open");
    mobileDrawer.inert = true;
    mobileDrawer.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("is-locked");
    setTimeout(() => {
      if (!mobileDrawer.classList.contains("is-open")) {
        mobileDrawer.hidden = true;
        drawerBackdrop.hidden = true;
      }
    }, 240);
  };

  if (menuToggle) menuToggle.addEventListener("click", openDrawer);
  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeDrawer);

  if (mobileDrawer) {
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    mobileDrawer.querySelectorAll(".mobile-nav__toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("aria-controls");
        const panel = targetId ? document.getElementById(targetId) : null;
        if (!panel) return;
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        panel.hidden = expanded;
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. INTERACTIVE TECHNOLOGY SWITCHER
     ------------------------------------------------------------------------ */

  const techTabs = Array.from(document.querySelectorAll(".tech-tab"));
  const techPanel = document.getElementById("tech-panel");
  const techTitle = document.getElementById("tech-title");
  const techBody = document.getElementById("tech-body");
  const techPoints = document.getElementById("tech-points");
  const techImage = document.getElementById("tech-image");
  const techMetricLabel = document.getElementById("tech-metric-label");
  const techMetricValue = document.getElementById("tech-metric-value");

  const selectTechTopic = (index) => {
    const topic = TECH_TOPICS[index];
    if (!topic || !techPanel || !techTitle || !techBody || !techPoints) return;

    techTabs.forEach((tab, idx) => {
      const isSelected = idx === index;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
    });

    techPanel.setAttribute("aria-labelledby", `tech-tab-${index}`);
    techPanel.classList.add("is-swapping");
    if (techImage) techImage.classList.add("is-swapping");

    window.setTimeout(() => {
      techTitle.textContent = topic.title;
      techBody.textContent = topic.body;
      if (techMetricLabel) techMetricLabel.textContent = topic.metricLabel;
      if (techMetricValue) techMetricValue.textContent = topic.metricValue;
      techPoints.innerHTML = topic.points.map((pt) => `<li>${pt}</li>`).join("");

      if (techImage) {
        techImage.src = topic.image;
        techImage.alt = topic.alt;
      }

      techPanel.classList.remove("is-swapping");
      if (techImage) techImage.classList.remove("is-swapping");
    }, prefersReducedMotion ? 0 : 120);
  };

  techTabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => selectTechTopic(idx));
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        const nextIdx = (idx + 1) % techTabs.length;
        techTabs[nextIdx].focus();
        selectTechTopic(nextIdx);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        const prevIdx = (idx - 1 + techTabs.length) % techTabs.length;
        techTabs[prevIdx].focus();
        selectTechTopic(prevIdx);
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. PRODUCTS RENDER + FILTER + SWIPER 11 CAROUSELS
     ------------------------------------------------------------------------ */

  /* ------------------------------------------------------------------------
     6A. REUSABLE PRODUCT CARD & LINE-BASED SWIPER COMPONENTS
     Can be mounted cleanly in any section across the page.
     ------------------------------------------------------------------------ */

  const bindProductCardEvents = container => {
    container.querySelectorAll('[data-ph-scale]').forEach(scale => {
      scale.onclick = () => scale.focus({ preventScroll: true });
    });
    container.querySelectorAll('[data-photo]').forEach(el => {
      const card = el.closest('article');
      const product = PRODUCTS.find(p => p.id === card.dataset.productId);
      showPhoto(el, product);
      const choices = card.querySelectorAll('[data-variant]');
      choices.forEach((button, index) => {
        button.onclick = () => {
          const variant = product.price.variants[index];
          choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
          card.querySelector('.product-card__desc strong').textContent = formatPrice(variant.mrp_inr);
          const priceLabel = card.querySelector('.product-card__price-label');
          if (priceLabel) priceLabel.textContent = variant.variant;
        };
      });
    });
    container.querySelectorAll('[data-book-model]').forEach(el => {
      el.onclick = () => openModal('demo-modal', el.dataset.bookModel);
    });
  };

  const carouselDescriptions = {
    'best-of-kyk': 'Our picks from across the KYK range.',
    'alkaline-water-ionizers': 'Compare pH range and filtration.',
    'hydrogen-water-generators': 'Make hydrogen water at home.',
    'hydrogen-air-inhalation': 'Compare models by flow rate.',
    'more-products': 'Explore caps, mists and purifiers.',
  };

  const mountProductSwiper = category => {
    const { products: items, name: heading, url: ctaHref } = category;
    if (!items.length) return;
    const description = carouselDescriptions[category.id];
    const mountId = category.id === 'alkaline-water-ionizers' ? 'featured-ionizers' : 'featured-' + category.id;
    const mountEl = document.createElement('section');
    mountEl.id = mountId;
    mountEl.className = 'section product-swiper-section';
    mountEl.setAttribute('aria-labelledby', mountId + '-heading');
    document.getElementById('product-categories').append(mountEl);
    const ctaLabel = category.id === 'alkaline-water-ionizers' ? 'View All Ionizers' : 'View all models';

    const swiperId = `${mountId}-swiper`;
    const prevId = `${mountId}-prev`;
    const nextId = `${mountId}-next`;
    const pagId = `${mountId}-pagination`;

    const headingHtml = heading.replace(
      /Water Ionizers|Water Generators/,
      '<span class="heading-accent">$&</span>',
    );
    const showHead = category.id !== 'hydrogen-air-inhalation';

    mountEl.innerHTML = `
      <div class="container">
        ${showHead ? `<div class="product-swiper-head">
          <div class="product-swiper-head__copy">
            <h2 id="${mountId}-heading" class="section-title section-title--md">${headingHtml}</h2>
          </div>
          <div class="product-swiper-head__actions">
            ${ctaLabel && ctaHref ? `<a href="${ctaHref}" class="product-card__cta">${ctaLabel}</a>` : ""}
            <div class="carousel-controls">
              <button class="carousel-btn" id="${prevId}" type="button" aria-label="Previous slide"></button>
              <button class="carousel-btn" id="${nextId}" type="button" aria-label="Next slide"></button>
            </div>
          </div>
        </div>` : ''}

        <div class="swiper products-swiper" id="${swiperId}">
          <div class="swiper-wrapper">
            ${items.map(product => createProductCard(product)).join("")}
          </div>
          <div class="swiper-pagination" id="${pagId}"></div>
        </div>
      </div>
    `;

    bindProductCardEvents(mountEl);

    if (typeof window.Swiper !== "function") return null;

    return new window.Swiper(`#${swiperId}`, {
      slidesPerView: 1.15,
      spaceBetween: 16,
      grabCursor: true,
      keyboard: { enabled: true },
      navigation: {
        prevEl: `#${prevId}`,
        nextEl: `#${nextId}`
      },
      pagination: {
        el: `#${pagId}`,
        type: "progressbar"
      },
      breakpoints: {
        640: { slidesPerView: 2.2, spaceBetween: 16 },
        960: { slidesPerView: 3.25, spaceBetween: 20 },
        1280: { slidesPerView: Math.min(items.length, 4.3), spaceBetween: 20 }
      }
    });
  };

  /* ------------------------------------------------------------------------
     6B. MAIN FILTERABLE PRODUCT RANGE (Reuses createProductCard)
     ------------------------------------------------------------------------ */

  const productsWrapper = document.getElementById("products-wrapper");
  const filterBar = document.querySelector('#products .filter-bar');
  if (filterBar) {
    for (const group of [{ id: 'all', name: 'All models', products: PRODUCTS }, ...catalog]) {
      const button = document.createElement('button');
      button.className = 'filter-tab';
      button.classList.toggle('is-active', group.id === 'all');
      button.dataset.productFilter = group.id;
      button.setAttribute('aria-selected', String(group.id === 'all'));
      button.setAttribute('role', 'tab');
      button.textContent = group.name + ' (' + group.products.length + ')';
      filterBar.append(button);
    }
  }
  const filterButtons = Array.from(document.querySelectorAll(".filter-tab"));
  let productsSwiper = null;

  const renderProducts = (filter = "all") => {
    if (!productsWrapper) return;
    const list =
      filter === "all"
        ? PRODUCTS
        : PRODUCTS.filter((product) => product.category_id === filter);

    productsWrapper.innerHTML = list.map(product => createProductCard(product)).join("");
    bindProductCardEvents(productsWrapper);

    if (productsSwiper) {
      productsSwiper.update();
      productsSwiper.slideTo(0, 0);
    }
  };

  renderProducts("all");

  // File numbers correspond to the original KYK gallery.
  const credentials = [
    "Good Manufacturing Practice", "TÜV NRTL", "European conformity", "FCC",
    "Russian Federation", "FDA registration", "Australia & NZ EMC", "KOTRA Global Brand",
    "Quality management", "Environmental management", "Good Design", "INNO-BIZ",
    "Venture enterprise", "MAIN-BIZ", "Gyeonggi Frontier Business", "Promising Export Firm",
    "Korean Industrial Property", "Outstanding Product", "Asia LOHAS", "Korea Water Purifier",
    "Korea Academy of Commodity Science", "LOHAS", "KIPO Product Selection", "KOTRA",
    "Korea Testing Certification", "Korea Testing & Research Institute", "Korea Research Council",
    "KOITA", "Korea International Trade Association", "Korea University Invention Association",
    "Korean Made", "Halal Certification Services", "ISO 9001", "ISO 14001",
    "UKAS Management Systems", "QA International", "ISO 13485"
  ];

  const gallery = document.getElementById("credentials");
  credentials.forEach((label, index) => {
    const id = index + 1;
    const file = id + ([31, 32, 36].includes(id) ? ".jpeg" : ".png");
    const slide = document.createElement("div");
    slide.className = "swiper-slide";
    slide.innerHTML = `
      <button class="cert-tile" type="button" aria-haspopup="dialog">
        <span><img src="${import.meta.env.BASE_URL}assets/certificates/${file}" alt="" loading="lazy" decoding="async"
          ${id <= 30 ? "data-captioned" : ""}></span>
        ${label}
      </button>`;
    slide.querySelector("button").onclick = () => {
      const preview = document.getElementById("cert-modal-img");
      document.getElementById("cert-modal-title").textContent = label;
      preview.src = slide.querySelector("img").src;
      preview.alt = label;
      openModal("cert-modal");
    };
    gallery.querySelector(".swiper-wrapper").append(slide);
  });

  const mountCollections = () => {
    const section = document.createElement('section');
    section.id = 'collections';
    section.className = 'section section--compact';
    section.setAttribute('aria-labelledby', 'collections-heading');
    section.innerHTML = `
      <div class="container">
        <div class="product-swiper-head">
          <h2 id="collections-heading" class="section-title section-title--md">Shop by Collection</h2>
          <div class="carousel-controls">
            <button type="button" class="carousel-btn prev" aria-label="Previous collection"></button>
            <button type="button" class="carousel-btn next" aria-label="Next collection"></button>
          </div>
        </div>
        <nav class="swiper products-swiper" aria-labelledby="collections-heading">
          <div class="swiper-wrapper"></div>
          <div class="swiper-pagination"></div>
        </nav>
      </div>`;

    const collectionImages = {
      'alkaline-water-ionizers': 'alkaline-water-ionizers.png',
      'hydrogen-water-generators': 'hydrogen-water-generators.png',
      'hydrogen-air-inhalation': 'hydrogen-air-inhalation.png',
      'portable-hydrogen-cap': 'portable-hydrogen-cap.png',
      'hydrogen-mist': 'hydrogen-mist.png',
    };
    const links = section.querySelector('.swiper-wrapper');
    for (const { id, name, products, url } of catalog.slice(0, 5)) {
      const link = document.createElement('a');
      link.className = 'swiper-slide category-card';
      link.href = url;
      const count = products.length;
      link.innerHTML = `
        <div class="category-card__media" data-photo></div>
        <h3 class="category-card__title">${name} <sup>${count}<span class="sr-only"> ${count === 1 ? 'model' : 'models'}</span></sup></h3>`;
      const media = link.querySelector('[data-photo]');
      if (collectionImages[id]) {
        const img = document.createElement('img');
        img.src = `${import.meta.env.BASE_URL}assets/collections/${collectionImages[id]}`;
        img.alt = '';
        img.loading = 'lazy';
        img.decoding = 'async';
        media.append(img);
      } else {
        const cover = products.find(model => model.images.main) || products[0];
        if (cover) showPhoto(media, cover);
      }
      links.append(link);
    }
    document.getElementById('product-categories').append(section);
    if (typeof window.Swiper === 'function') {
      new window.Swiper(section.querySelector('nav'), {
        a11y: { slideRole: null, slideLabelMessage: null },
        effect: "slide",
        slidesPerView: 1.15,
        spaceBetween: 16,
        grabCursor: true,
        keyboard: { enabled: true },
        navigation: { prevEl: section.querySelector('.prev'), nextEl: section.querySelector('.next') },
        pagination: {
          el: section.querySelector('.swiper-pagination'),
          type: 'progressbar',
        },
        breakpoints: {
          640: { slidesPerView: 2.2, spaceBetween: 16 },
          960: { slidesPerView: 3.25, spaceBetween: 20 },
          1280: { slidesPerView: 5, spaceBetween: 20 },
        },
      });
    }
  };

  const initSwipers = () => {
    mountCollections();

    const featuredIds = [
      'kyk-gen2', 'higen1', 'kyk-hisha', 'higen-a1',
      'h2-cap', 'kyk-re3', 'higen3', 'repia-88',
      'h2-mist', 'kyk-66000-utc', 'my-spa-k', 'rina',
    ];
    mountProductSwiper({
      id: 'best-of-kyk',
      name: 'Best of KYK',
      products: featuredIds.map(id => PRODUCTS.find(model => model.id === id)).filter(Boolean),
    });

    const moreProducts = [];
    for (const category of catalog) {
      if (category.id === 'alkaline-water-ionizers') {
        const alkalineStageRoot = document.getElementById('alkaline-water-stage-root');
        if (alkalineStageRoot) document.getElementById('product-categories').append(alkalineStageRoot);
      }
      if (category.id === 'hydrogen-air-inhalation') {
        const hydrogenAirRoot = document.getElementById('hydrogen-air-root');
        if (hydrogenAirRoot) document.getElementById('product-categories').append(hydrogenAirRoot);
      }
      if (category.products.length === 1) moreProducts.push(category.products[0]);
      else mountProductSwiper(category);
      if (category.id === 'alkaline-water-ionizers') {
        document.getElementById('product-categories').append(document.getElementById('ionizer-guide'));
      }
    }
    mountProductSwiper({ id: 'more-products', name: 'More KYK Products', products: moreProducts });
    if (typeof window.Swiper !== "function") return;

    const carousel = new window.Swiper(gallery, {
      slidesPerView: "auto",
      spaceBetween: 24,
      breakpoints: {
        768: { spaceBetween: 40 },
        1280: { spaceBetween: 64 },
      },
      grabCursor: true,
      rewind: true,
      speed: prefersReducedMotion ? 0 : 350,
      autoplay: prefersReducedMotion ? false : {
        delay: 1500, pauseOnMouseEnter: true, disableOnInteraction: false
      }
    });
    if (!prefersReducedMotion) {
      const stopPlayback = () => carousel.autoplay.stop();
      gallery.addEventListener("focusin", stopPlayback);
      gallery.addEventListener("pointerdown", stopPlayback);
    }

    if (document.getElementById("products-swiper")) {
      productsSwiper = new window.Swiper("#products-swiper", {
        slidesPerView: 1.08,
        spaceBetween: 16,
        grabCursor: true,
        keyboard: { enabled: true },
        navigation: {
          prevEl: "#products-prev",
          nextEl: "#products-next"
        },
        pagination: {
          el: ".products-pagination",
          type: "progressbar"
        },
        breakpoints: {
          640: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 24 }
        }
      });
    }

    if (document.getElementById("clients-swiper")) {
      new window.Swiper("#clients-swiper", {
        slidesPerView: 2,
        spaceBetween: 16,
        loop: true,
        speed: prefersReducedMotion ? 0 : 700,
        autoplay: prefersReducedMotion
          ? false
          : {
              delay: 2600,
              disableOnInteraction: false,
              pauseOnMouseEnter: true
            },
        breakpoints: {
          560: { slidesPerView: 3, spaceBetween: 20 },
          768: { slidesPerView: 4, spaceBetween: 24 },
          1024: { slidesPerView: 6, spaceBetween: 24 }
        }
      });
    }

    new window.Swiper("#reviews-swiper", {
      slidesPerView: 1.08,
      spaceBetween: 16,
      grabCursor: true,
      keyboard: { enabled: true },
      navigation: {
        prevEl: "#reviews-prev",
        nextEl: "#reviews-next"
      },
      pagination: {
        el: ".reviews-pagination",
        type: "progressbar"
      },
      breakpoints: {
        640: { slidesPerView: 2, spaceBetween: 20 },
        1024: { slidesPerView: 3, spaceBetween: 24 }
      }
    });

    if (document.getElementById("certs-swiper")) {
      new window.Swiper("#certs-swiper", {
        slidesPerView: 1.15,
        spaceBetween: 16,
        grabCursor: true,
        keyboard: { enabled: true },
        navigation: {
          prevEl: "#certs-prev",
          nextEl: "#certs-next"
        },
        pagination: {
          el: ".certs-pagination",
          type: "progressbar"
        },
        breakpoints: {
          640: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 24 },
          1280: { slidesPerView: 4, spaceBetween: 24 }
        }
      });
    }
  };

  const applyProductFilter = (filter) => {
    filterButtons.forEach((btn) => {
      const isActive = btn.getAttribute("data-product-filter") === filter;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    renderProducts(filter);
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyProductFilter(btn.getAttribute("data-product-filter") || "all");
    });
  });

  document.querySelectorAll("[data-filter-series]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const series = trigger.getAttribute("data-filter-series");
      if (series) applyProductFilter(series);
    });
  });

  /* ------------------------------------------------------------------------
     7. FAQ ACCORDION
     ------------------------------------------------------------------------ */

  const accordionTriggers = Array.from(
    document.querySelectorAll(".accordion-trigger")
  );

  accordionTriggers.forEach((trigger) => {
    const initialPanelId = trigger.getAttribute("aria-controls");
    const initialPanel = initialPanelId ? document.getElementById(initialPanelId) : null;
    if (initialPanel) {
      initialPanel.hidden = false;
      initialPanel.setAttribute("aria-hidden", trigger.getAttribute("aria-expanded") !== "true" ? "true" : "false");
    }

    trigger.addEventListener("click", () => {
      const currentItem = trigger.closest(".accordion-item");
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel || !currentItem) return;

      const isOpen = trigger.getAttribute("aria-expanded") === "true";

      accordionTriggers.forEach((other) => {
        const otherId = other.getAttribute("aria-controls");
        const otherPanel = otherId ? document.getElementById(otherId) : null;
        const otherItem = other.closest(".accordion-item");
        other.setAttribute("aria-expanded", "false");
        if (otherPanel) otherPanel.setAttribute("aria-hidden", "true");
        if (otherItem) otherItem.classList.remove("is-open");
      });

      if (!isOpen) {
        trigger.setAttribute("aria-expanded", "true");
        panel.setAttribute("aria-hidden", "false");
        currentItem.classList.add("is-open");
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. ACCESSIBLE MODAL SYSTEM (Focus Trap & Escape Support)
     ------------------------------------------------------------------------ */

  let activeModal = null;
  let lastFocusedElement = null;

  const getFocusable = (container) =>
    Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.hidden && el.offsetParent !== null);

  const closeModal = () => {
    if (!activeModal) return;
    activeModal.hidden = true;
    activeModal = null;
    document.body.classList.remove("is-locked");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  };

  const demoForm = document.getElementById("demo-form");
  const demoSuccess = document.getElementById("demo-success");
  const demoModelSelect = document.getElementById("demo-model");

  PRODUCTS.forEach(p => demoModelSelect.add(new Option(p.name, p.name)));

  const resetDemoForm = () => {
    if (demoForm) {
      demoForm.reset();
      demoForm.hidden = false;
      demoForm.querySelectorAll(".is-invalid").forEach((el) => {
        el.classList.remove("is-invalid");
      });
      demoForm.querySelectorAll(".field-error").forEach((el) => {
        el.textContent = "";
      });
    }
    if (demoSuccess) demoSuccess.hidden = true;
  };

  const openModal = (modalId, preselectedModel = null) => {
    const target = document.getElementById(modalId);
    if (!target) return;

    closeDrawer();
    closeAllDropdowns();

    if (activeModal && activeModal !== target) {
      activeModal.hidden = true;
    } else {
      lastFocusedElement = document.activeElement;
    }

    if (modalId === "demo-modal") {
      resetDemoForm();
      if (preselectedModel && demoModelSelect) {
        demoModelSelect.value = preselectedModel;
      }
    }

    target.hidden = false;
    activeModal = target;
    document.body.classList.add("is-locked");

    const focusables = getFocusable(target);
    if (focusables.length > 0) {
      focusables[0].focus();
    }
  };

  document.querySelectorAll("[data-ba-slider]").forEach((slider) => {
    const range = slider.querySelector(".ba-slider__range");
    if (!range) return;

    let userInteracting = false;
    let rafId = 0;
    let startTime = 0;
    const duration = 5200; // ms per left->right sweep

    const setPos = (val) => {
      const clamped = Math.max(0, Math.min(100, val));
      slider.style.setProperty("--ba-pos", `${clamped}%`);
      range.value = String(Math.round(clamped));
    };

    const tick = (now) => {
      if (userInteracting || prefersReducedMotion) return;
      if (!startTime) startTime = now;
      const t = ((now - startTime) % (duration * 2)) / duration;
      const eased = t <= 1
        ? 0.5 - Math.cos(t * Math.PI) / 2
        : 0.5 - Math.cos((2 - t) * Math.PI) / 2;
      setPos(eased * 100);
      rafId = requestAnimationFrame(tick);
    };

    const stopAuto = () => {
      userInteracting = true;
      if (rafId) cancelAnimationFrame(rafId);
    };

    range.addEventListener("pointerdown", stopAuto);
    range.addEventListener("keydown", stopAuto);
    range.addEventListener("input", () => {
      stopAuto();
      setPos(Number(range.value));
    });

    if (!prefersReducedMotion) {
      setPos(0);
      rafId = requestAnimationFrame(tick);
    }
  });

  // Mobile accordion toggle for footer link columns
  const compactFooter = window.matchMedia("(max-width: 767px)");
  document.querySelectorAll(".footer-col .footer-heading").forEach((heading, index) => {
    const col = heading.closest(".footer-col");
    const links = col.querySelector(".footer-links");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = heading.textContent;
    links.id = links.id || `footer-links-${index}`;
    button.setAttribute("aria-controls", links.id);

    const sync = () => {
      const expanded = !compactFooter.matches || col.classList.contains("is-open");
      links.hidden = !expanded;
      button.setAttribute("aria-expanded", String(expanded));
      if (compactFooter.matches && !heading.contains(button)) heading.replaceChildren(button);
      if (!compactFooter.matches) heading.textContent = button.textContent;
    };
    button.addEventListener("click", () => {
      col.classList.toggle("is-open");
      sync();
    });
    compactFooter.addEventListener("change", sync);
    sync();
  });

  // Header buttons and React sections can mount after the initial document scan.
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-modal]");
    if (trigger?.dataset.openModal) {
      openModal(trigger.dataset.openModal, trigger.dataset.bookModel || null);
    }
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (activeModal) {
        closeModal();
      } else if (mobileDrawer && mobileDrawer.classList.contains("is-open")) {
        closeDrawer();
      } else {
        closeAllDropdowns();
      }
    } else if (e.key === "Tab" && activeModal) {
      const focusables = getFocusable(activeModal);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ------------------------------------------------------------------------
     9. DEMO FORM & NEWSLETTER VALIDATION
     ------------------------------------------------------------------------ */

  const setFieldError = (inputId, errId, message) => {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errId);
    if (input) input.classList.toggle("is-invalid", Boolean(message));
    if (err) err.textContent = message;
  };

  if (demoForm) {
    demoForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameVal = (document.getElementById("demo-name")?.value || "").trim();
      const phoneRaw = (document.getElementById("demo-phone")?.value || "").trim();
      const phoneDigits = phoneRaw.replace(/\D/g, "");
      const cityVal = (document.getElementById("demo-city")?.value || "").trim();
      const modelVal = (demoModelSelect?.value || "").trim();

      let valid = true;

      if (nameVal.length < 2) {
        setFieldError("demo-name", "err-demo-name", "Please enter your full name.");
        valid = false;
      } else {
        setFieldError("demo-name", "err-demo-name", "");
      }

      if (!/^[6-9]\d{9}$/.test(phoneDigits) && phoneDigits.length !== 10) {
        setFieldError(
          "demo-phone",
          "err-demo-phone",
          "Please enter a valid 10-digit phone number."
        );
        valid = false;
      } else {
        setFieldError("demo-phone", "err-demo-phone", "");
      }

      if (cityVal.length < 2) {
        setFieldError("demo-city", "err-demo-city", "Please enter your city.");
        valid = false;
      } else {
        setFieldError("demo-city", "err-demo-city", "");
      }

      if (!valid) {
        const firstInvalid = demoForm.querySelector(".is-invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const successText = document.getElementById("demo-success-text");
      if (successText) {
        const modelClause = modelVal ? ` for the ${modelVal}` : "";
        successText.textContent = `Thank you, ${nameVal}. Your free demo request${modelClause} in ${cityVal} has been recorded. Our specialist will reach out to ${phoneDigits} shortly.`;
      }

      demoForm.hidden = true;
      if (demoSuccess) demoSuccess.hidden = false;
    });
  }

  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterEmail = document.getElementById("newsletter-email");
  const newsletterFeedback = document.getElementById("newsletter-feedback");

  if (newsletterForm && newsletterEmail && newsletterFeedback) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = newsletterEmail.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(email)) {
        newsletterFeedback.textContent = "Please enter a valid email address.";
        newsletterEmail.focus();
        return;
      }

      newsletterFeedback.textContent =
        "Subscribed. Thank you for joining KYK India updates.";
      newsletterForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     10. GSAP 3 + SCROLLTRIGGER SUBTLE MOTION (Respects Reduced Motion)
     ------------------------------------------------------------------------ */

  const initMotion = () => {
    if (prefersReducedMotion) return;
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray("[data-reveal]").forEach((el) => {
      gsap.from(el, {
        y: 18,
        opacity: 0,
        duration: 0.65,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true
        }
      });
    });

    gsap.utils.toArray("[data-count]").forEach((counterEl) => {
      const target = Number(counterEl.getAttribute("data-count"));
      if (!Number.isFinite(target) || target <= 0) return;
      const startVal = target > 1900 ? target - 30 : 0;
      const obj = { val: startVal };

      gsap.to(obj, {
        val: target,
        duration: 1.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: counterEl,
          start: "top 90%",
          once: true
        },
        onUpdate: () => {
          counterEl.textContent = String(Math.round(obj.val));
        }
      });
    });

    // Product Families 3-Image Mosaic: staggered clip reveal + parallax + hover zoom
    const mosaicTiles = gsap.utils.toArray(".families-mosaic .mosaic-tile");
    if (mosaicTiles.length) {
      gsap.from(mosaicTiles, {
        y: 36,
        opacity: 0,
        clipPath: "inset(8% 0% 0% 0% round 24px)",
        duration: 0.85,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform,opacity,clipPath",
        scrollTrigger: {
          trigger: ".families-mosaic",
          start: "top 82%",
          once: true
        }
      });

      mosaicTiles.forEach((tile, i) => {
        const img = tile.querySelector(".mosaic-tile__img");
        const nextTile = mosaicTiles[i + 1];

        if (nextTile && window.innerWidth <= 860) {
          gsap.to(tile, {
            scale: 0.95,
            ease: "none",
            scrollTrigger: {
              trigger: nextTile,
              start: "top 85%",
              end: "top 20%",
              scrub: 0.6
            }
          });
        }

        if (!img) return;

        gsap.fromTo(
          img,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: tile,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1
            }
          }
        );

        tile.addEventListener("mouseenter", () => {
          gsap.to(img, { scale: 1.05, duration: 0.55, ease: "power2.out", overwrite: "auto" });
        });
        tile.addEventListener("mouseleave", () => {
          gsap.to(img, { scale: 1, duration: 0.55, ease: "power2.out", overwrite: "auto" });
        });
      });
    }

    // Footer parallax glow drift + subtle lift
    const footerEl = document.querySelector(".site-footer");
    if (footerEl) {
      gsap.from(footerEl.querySelectorAll(".footer-grid > *"), {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: footerEl,
          start: "top 88%",
          once: true
        }
      });
    }

    // About minimal section: GSAP clip reveal + video parallax + staggered stats
    const aboutSection = document.querySelector(".about-minimal");
    if (aboutSection) {
      const aboutCopy = aboutSection.querySelector(".about-minimal__copy");
      const aboutVideo = aboutSection.querySelector(".about-minimal__video");
      const aboutImg = aboutSection.querySelector(".about-minimal__img");
      const aboutStats = aboutSection.querySelectorAll(".about-minimal__stat");

      if (aboutCopy) {
        gsap.from(aboutCopy.children, {
          y: 22,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: aboutSection, start: "top 82%", once: true }
        });
      }
      if (aboutVideo) {
        gsap.from(aboutVideo, {
          clipPath: "inset(8% 0% 0% 0% round 24px)",
          y: 28,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          clearProps: "transform,opacity,clipPath",
          scrollTrigger: { trigger: aboutSection, start: "top 82%", once: true }
        });
      }
      if (aboutImg) {
        gsap.fromTo(
          aboutImg,
          { yPercent: -7, scale: 1.08 },
          {
            yPercent: 7,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: aboutVideo || aboutSection,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9
            }
          }
        );
      }
      if (aboutStats.length) {
        gsap.from(aboutStats, {
          y: 20,
          opacity: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: ".about-minimal__stats", start: "top 88%", once: true }
        });
      }
    }
  };

  const initHeroRotator = () => {
    const textEl = document.getElementById("hero-rotating-text");
    if (!textEl || prefersReducedMotion) return;

    const headlines = [
      [...textEl.childNodes],
      "Pure Alkaline & Hydrogen-Rich Water.",
      "Korean Medical-Grade Science Since 1980.",
      "Clean, Antioxidant Hydration Every Day.",
    ];

    let currentIdx = 0;
    window.setInterval(() => {
      textEl.classList.add("is-fading");
      window.setTimeout(() => {
        currentIdx = (currentIdx + 1) % headlines.length;
        const headline = headlines[currentIdx];
        if (Array.isArray(headline)) textEl.replaceChildren(...headline);
        else textEl.textContent = headline;
        textEl.classList.remove("is-fading");
      }, 420);
    }, 5000);
  };

  const initHeroParallax = () => {
    const heroParallax = document.getElementById("hero-parallax");
    const heroHeading = document.getElementById("hero-heading");
    const heroSection = document.getElementById("home");
    if (!heroParallax || !heroSection || prefersReducedMotion) return;

    let ticking = false;

    const applyParallax = () => {
      const rect = heroSection.getBoundingClientRect();
      const scrollY = Math.max(0, -rect.top);
      const maxScroll = Math.max(1, heroSection.offsetHeight);

      if (scrollY <= maxScroll * 1.25) {
        const videoOffset = Math.round(scrollY * 0.42);
        const textOffset = Math.round(scrollY * -0.14);
        heroParallax.style.transform = `translate3d(0, ${videoOffset}px, 0)`;
        if (heroHeading) {
          heroHeading.style.transform = `translate3d(0, ${textOffset}px, 0)`;
        }
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(applyParallax);
      }
    };

    applyParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", applyParallax, { passive: true });
  };

  initSwipers();
  initMotion();
  initHeroParallax();
  initHeroRotator();
})();
