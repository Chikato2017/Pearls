/* ==========================================================================
   PEARLS — Vanilla JavaScript Storefront Engine
   Catalog, Studio Artwork Renderer, Cart Persistence, Filters, PDP & Checkout
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_CART_KEY = "pearls_cart_v1";
  const STORAGE_PROMO_KEY = "pearls_promo_v1";
  const STORAGE_ORDER_KEY = "pearls_last_order_v1";
  const FREE_SHIPPING_THRESHOLD = 50;

  const CATEGORY_LABELS = {
    all: "All Products",
    "lip-care": "Lip Gloss & Lip Oils",
    "body-mists": "Body Mists & Fragrances",
    skincare: "Skin Care Products",
  };

  const PROMO_CODES = {
    PEARLS25: { rate: 0.25, label: "25% off seasonal ritual applied" },
    GLOW10: { rate: 0.1, label: "10% welcome discount applied" },
  };

  const PRODUCTS = [
    {
      id: "pearl-dew-lip-oil",
      name: "Pearl Dew Lip Oil",
      category: "lip-care",
      categoryLabel: "Lip Gloss & Lip Oils",
      price: 22.0,
      compareAt: 26.0,
      tag: "Bestseller",
      rating: 4.9,
      reviews: 142,
      featured: true,
      artType: "lip-oil",
      accent: "#E3B8BA",
      accentDeep: "#BA8084",
      variants: ["Clear Quartz", "Rosewood Sheen", "Honey Nectar"],
      variantLabel: "Shade",
      shortDesc:
        "Cushioning cold-pressed lip oil infused with cloudberry seed and plant squalane for mirror-like gloss without stickiness.",
      ingredients:
        "Simmondsia Chinensis (Jojoba) Seed Oil, Plant Squalane, Rubus Chamaemorus (Cloudberry) Seed Oil, Tocopherol (Vitamin E), Rosehip Fruit Extract.",
      ritual:
        "Glide the plush doe-foot wand across bare lips for glassy hydration, or layer over lip liner for soft dimensional shine.",
    },
    {
      id: "velvet-petal-lip-gloss",
      name: "Velvet Petal Lip Gloss",
      category: "lip-care",
      categoryLabel: "Lip Gloss & Lip Oils",
      price: 20.0,
      compareAt: null,
      tag: "New",
      rating: 4.8,
      reviews: 96,
      featured: false,
      artType: "lip-gloss",
      accent: "#D99C9E",
      accentDeep: "#A66368",
      variants: ["Soft Blush", "Warm Fig", "Champagne Glaze"],
      variantLabel: "Shade",
      shortDesc:
        "Peptide-enriched conditioning gloss that visibly smooths lip contours with a luminous, weightless pearl finish.",
      ingredients:
        "Tripeptide-1, Shea Butter Esters, Meadowfoam Seed Oil, Hyaluronic Filling Spheres, Mineral Pearl Pigments.",
      ritual:
        "Apply one swipe for sheer tint or two coats for plush editorial luster throughout the day.",
    },
    {
      id: "overnight-nectar-lip-elixir",
      name: "Overnight Nectar Lip Elixir",
      category: "lip-care",
      categoryLabel: "Lip Gloss & Lip Oils",
      price: 24.0,
      compareAt: null,
      tag: "",
      rating: 4.9,
      reviews: 118,
      featured: false,
      artType: "lip-elixir",
      accent: "#E7CFA8",
      accentDeep: "#B89563",
      variants: ["Unscented Pure", "Vanilla Bean"],
      variantLabel: "Formula",
      shortDesc:
        "Intensive restorative lip treatment oil with botanical ceramides that locks in deep moisture for 12 hours.",
      ingredients:
        "Ricinus Communis Seed Oil, Ceramide NP, Camellia Japonica Seed Oil, Bisabolol, Botanical Nectar Complex.",
      ritual:
        "Smooth a generous layer before sleep to wake up with soft, replenished, supple lips.",
    },
    {
      id: "white-tea-sage-body-mist",
      name: "White Tea & Sage Body Mist",
      category: "body-mists",
      categoryLabel: "Body Mists & Fragrances",
      price: 34.0,
      compareAt: null,
      tag: "Signature",
      rating: 4.9,
      reviews: 204,
      featured: true,
      artType: "mist-sage",
      accent: "#9AB4A2",
      accentDeep: "#4E6E58",
      variants: ["100 ml", "200 ml"],
      variantLabel: "Size",
      shortDesc:
        "Airy, alcohol-free fine fragrance mist blending crisp white tea leaves, crushed garden sage, and soft cedarwood musk.",
      ingredients:
        "Aloe Barbadensis Leaf Water, Camellia Sinensis (White Tea) Hydrosol, Salvia Officinalis Extract, Glycerin, Natural Botanical Fragrance.",
      ritual:
        "Mist generously over pulse points, hair, and damp skin after showering for a tranquil botanical aura.",
    },
    {
      id: "solar-neroli-skin-perfume",
      name: "Solar Neroli Eau de Parfum",
      category: "body-mists",
      categoryLabel: "Body Mists & Fragrances",
      price: 58.0,
      compareAt: 68.0,
      tag: "-15%",
      rating: 4.8,
      reviews: 89,
      featured: false,
      artType: "perfume",
      accent: "#D9C398",
      accentDeep: "#9C7D49",
      variants: ["30 ml", "50 ml"],
      variantLabel: "Size",
      shortDesc:
        "Sun-warmed Mediterranean neroli, bergamot zest, and clean white amber crafted to evolve with your skin chemistry.",
      ingredients:
        "Organic Sugarcane Alcohol, Citrus Aurantium Amara (Neroli) Oil, Bergamot Peel Oil, Ambrette Seed, White Amber Accord.",
      ritual:
        "Spray once at wrists and collarbone; allow to settle naturally without rubbing to preserve bright top notes.",
    },
    {
      id: "rainwater-fig-hair-body-mist",
      name: "Rainwater & Fig Mist",
      category: "body-mists",
      categoryLabel: "Body Mists & Fragrances",
      price: 32.0,
      compareAt: null,
      tag: "",
      rating: 4.7,
      reviews: 74,
      featured: false,
      artType: "mist-bottle",
      accent: "#6C8299",
      accentDeep: "#2E435A",
      variants: ["100 ml", "200 ml"],
      variantLabel: "Size",
      shortDesc:
        "Refreshing hair and body veil with green fig leaf, dewy iris, and mineral vetiver for effortless daily layering.",
      ingredients:
        "Purified Botanical Distillate, Ficus Carica Leaf Extract, Panthenol (Pro-Vitamin B5), Vetiver Root Oil.",
      ritual:
        "Keep at your desk or in your travel tote for an instant cool botanical refresh anytime.",
    },
    {
      id: "perfecting-botanical-facial-oil",
      name: "Perfecting Botanical Facial Oil",
      category: "skincare",
      categoryLabel: "Skin Care Products",
      price: 44.0,
      compareAt: null,
      tag: "Featured",
      rating: 4.9,
      reviews: 176,
      featured: true,
      artType: "facial-oil",
      accent: "#EAEAE6",
      accentDeep: "#525854",
      variants: ["30 ml", "50 ml"],
      variantLabel: "Size",
      shortDesc:
        "Lightweight cold-pressed facial oil combining rosehip, sea buckthorn, and squalane to restore radiance and calm skin.",
      ingredients:
        "Olive-Derived Squalane, Rosa Canina Fruit Oil, Hippophae Rhamnoides Oil, Blue Tansy Flower Oil, Tocopherol.",
      ritual:
        "Warm 3–4 drops between fingertips and press gently onto damp skin morning and evening.",
    },
    {
      id: "intensive-glow-c-serum",
      name: "Intensive Glow C+ Serum",
      category: "skincare",
      categoryLabel: "Skin Care Products",
      price: 48.0,
      compareAt: null,
      tag: "New Collection",
      rating: 4.8,
      reviews: 131,
      featured: true,
      artType: "serum",
      accent: "#E3CFB2",
      accentDeep: "#8E7351",
      variants: ["30 ml", "50 ml"],
      variantLabel: "Size",
      shortDesc:
        "Stabilized 15% Vitamin C and niacinamide brightening essence that refines skin texture and boosts daily luminosity.",
      ingredients:
        "3-O-Ethyl Ascorbic Acid (15%), Niacinamide (4%), Ferulic Acid, Sodium Hyaluronate, Centella Asiatica Extract.",
      ritual:
        "Apply two pumps each morning onto clean skin before moisturizer and mineral sunscreen.",
    },
    {
      id: "barrier-cloud-cleansing-balm",
      name: "Barrier Cloud Cleansing Balm",
      category: "skincare",
      categoryLabel: "Skin Care Products",
      price: 28.0,
      compareAt: 32.0,
      tag: "-12%",
      rating: 4.8,
      reviews: 112,
      featured: false,
      artType: "balm-jar",
      accent: "#BCE0DE",
      accentDeep: "#5B9A97",
      variants: ["75 ml", "120 ml"],
      variantLabel: "Size",
      shortDesc:
        "Silky oat-milk and coconut lipid balm that melts away SPF and makeup while leaving the moisture barrier calm.",
      ingredients:
        "Cocos Nucifera Oil, Avena Sativa (Oat) Kernel Oil, Polyglyceryl-4 Oleate, Chamomile Extract, Vitamin E.",
      ritual:
        "Massage onto dry skin, add warm water to emulsify into a soft milk, and rinse thoroughly.",
    },
  ];

  /* ------------------------------------------------------------------------
     Studio Product SVG Artwork Generator (Zero Broken Images, Pure Vector)
     ------------------------------------------------------------------------ */

  function createStudioArtwork(product, viewMode) {
    const mode = viewMode || "bottle";
    const accent = product.accent || "#DCE5DF";
    const accentDeep = product.accentDeep || "#4E6E58";

    if (mode === "texture") {
      return `
        <svg viewBox="0 0 280 280" width="100%" height="100%" role="img" aria-label="${product.name} texture study">
          <defs>
            <radialGradient id="tex-${product.id}" cx="42%" cy="38%" r="60%">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/>
              <stop offset="45%" stop-color="${accent}" stop-opacity="0.88"/>
              <stop offset="100%" stop-color="${accentDeep}" stop-opacity="0.5"/>
            </radialGradient>
          </defs>
          <rect width="280" height="280" fill="none"/>
          <ellipse cx="144" cy="216" rx="80" ry="12" fill="rgba(20,24,21,0.08)"/>
          <path d="M68,144 C64,96 106,62 152,68 C202,74 226,118 214,162 C202,202 152,216 112,202 C80,192 70,170 68,144 Z" fill="url(#tex-${product.id})"/>
          <path d="M96,116 C112,92 148,86 174,102" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.72"/>
          <circle cx="186" cy="156" r="14" fill="url(#tex-${product.id})" opacity="0.8"/>
          <circle cx="182" cy="152" r="4" fill="#ffffff" opacity="0.8"/>
          <text x="140" y="252" text-anchor="middle" font-size="11" letter-spacing="2" fill="#6E7370" font-family="sans-serif">BOTANICAL TEXTURE</text>
        </svg>
      `;
    }

    if (mode === "notes") {
      return `
        <svg viewBox="0 0 280 280" width="100%" height="100%" role="img" aria-label="${product.name} botanical notes">
          <rect width="280" height="280" fill="none"/>
          <circle cx="140" cy="134" r="78" fill="#ffffff" stroke="rgba(20,24,21,0.08)" stroke-width="1"/>
          <circle cx="140" cy="134" r="62" fill="${accent}" opacity="0.32"/>
          <path d="M140,86 C158,108 164,136 140,172 C116,136 122,108 140,86 Z" fill="#4E6E58" opacity="0.8"/>
          <path d="M140,172 C164,154 182,134 190,114 C166,114 148,132 140,172 Z" fill="#71947C" opacity="0.72"/>
          <path d="M140,172 C116,154 98,134 90,114 C114,114 132,132 140,172 Z" fill="#71947C" opacity="0.72"/>
          <text x="140" y="246" text-anchor="middle" font-size="11" letter-spacing="2" fill="#6E7370" font-family="sans-serif">CLEAN BOTANICAL ORIGIN</text>
        </svg>
      `;
    }

    switch (product.artType) {
      case "lip-oil":
      case "lip-gloss":
      case "lip-elixir":
        return `
          <svg viewBox="0 0 260 280" width="100%" height="100%" role="img" aria-label="${product.name}">
            <defs>
              <linearGradient id="lipglass-${product.id}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.78"/>
                <stop offset="30%" stop-color="${accent}" stop-opacity="0.95"/>
                <stop offset="78%" stop-color="${accentDeep}" stop-opacity="0.9"/>
                <stop offset="100%" stop-color="#ffffff" stop-opacity="0.55"/>
              </linearGradient>
              <linearGradient id="cap-${product.id}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#e7e4de"/>
                <stop offset="50%" stop-color="#ffffff"/>
                <stop offset="100%" stop-color="#d2cec6"/>
              </linearGradient>
            </defs>
            <ellipse cx="130" cy="242" rx="64" ry="10" fill="rgba(20,24,21,0.1)"/>
            <!-- Lip Tube -->
            <rect x="92" y="102" width="56" height="132" rx="14" fill="url(#lipglass-${product.id})" stroke="rgba(20,24,21,0.12)" stroke-width="1.2"/>
            <rect x="99" y="108" width="10" height="118" rx="5" fill="#ffffff" opacity="0.45"/>
            <rect x="97" y="42" width="46" height="62" rx="6" fill="url(#cap-${product.id})" stroke="rgba(20,24,21,0.14)" stroke-width="1"/>
            <rect x="95" y="96" width="50" height="9" rx="2" fill="#c9c4ba"/>
            <text x="120" y="164" text-anchor="middle" font-size="10" font-weight="700" letter-spacing="2.2" fill="#141815" font-family="serif">PEARLS</text>
            <text x="120" y="180" text-anchor="middle" font-size="6.5" letter-spacing="1.2" fill="#323834" font-family="sans-serif">LIP CARE</text>
            <!-- Applicator Wand beside tube -->
            <rect x="176" y="48" width="12" height="46" rx="4" fill="url(#cap-${product.id})" stroke="rgba(20,24,21,0.14)" stroke-width="1"/>
            <rect x="180" y="94" width="4" height="106" fill="#d8d5ce"/>
            <path d="M175,200 C175,196 189,196 189,200 L187,224 C186,230 178,230 177,224 Z" fill="${accentDeep}" opacity="0.92"/>
          </svg>
        `;

      case "mist-sage":
      case "mist-bottle":
      case "perfume":
        return `
          <svg viewBox="0 0 260 280" width="100%" height="100%" role="img" aria-label="${product.name}">
            <defs>
              <linearGradient id="mist-${product.id}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.72"/>
                <stop offset="35%" stop-color="${accent}" stop-opacity="0.88"/>
                <stop offset="85%" stop-color="${accentDeep}" stop-opacity="0.86"/>
                <stop offset="100%" stop-color="#ffffff" stop-opacity="0.45"/>
              </linearGradient>
            </defs>
            <ellipse cx="130" cy="242" rx="68" ry="11" fill="rgba(20,24,21,0.11)"/>
            <!-- Mist spray plume hint -->
            <circle cx="164" cy="48" r="2" fill="${accentDeep}" opacity="0.35"/>
            <circle cx="176" cy="42" r="1.8" fill="${accentDeep}" opacity="0.28"/>
            <circle cx="170" cy="56" r="1.5" fill="${accentDeep}" opacity="0.3"/>
            <!-- Bottle body -->
            <rect x="78" y="92" width="104" height="142" rx="14" fill="url(#mist-${product.id})" stroke="rgba(20,24,21,0.14)" stroke-width="1.2"/>
            <rect x="86" y="102" width="12" height="122" rx="6" fill="#ffffff" opacity="0.4"/>
            <!-- Neck & Atomizer -->
            <rect x="114" y="64" width="32" height="28" rx="3" fill="#232825"/>
            <rect x="118" y="42" width="24" height="24" rx="4" fill="#141815"/>
            <circle cx="138" cy="52" r="3" fill="#8b918d"/>
            <!-- Paper Label -->
            <rect x="92" y="124" width="76" height="82" rx="2" fill="#fcfcfa" stroke="rgba(20,24,21,0.08)" stroke-width="1"/>
            <text x="130" y="152" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="2" fill="#141815" font-family="serif">PEARLS</text>
            <line x1="108" y1="162" x2="152" y2="162" stroke="#d5d8d5" stroke-width="1"/>
            <text x="130" y="178" text-anchor="middle" font-size="7" letter-spacing="1.2" fill="#4E6E58" font-family="sans-serif">BOTANICAL</text>
            <text x="130" y="190" text-anchor="middle" font-size="7" letter-spacing="1.2" fill="#626864" font-family="sans-serif">FRAGRANCE</text>
          </svg>
        `;

      case "balm-jar":
        return `
          <svg viewBox="0 0 260 280" width="100%" height="100%" role="img" aria-label="${product.name}">
            <ellipse cx="130" cy="236" rx="76" ry="12" fill="rgba(20,24,21,0.11)"/>
            <rect x="64" y="120" width="132" height="108" rx="14" fill="${accent}" stroke="rgba(20,24,21,0.1)" stroke-width="1.2"/>
            <rect x="74" y="128" width="14" height="92" rx="6" fill="#ffffff" opacity="0.38"/>
            <rect x="64" y="92" width="132" height="32" rx="8" fill="#ffffff" stroke="rgba(20,24,21,0.12)" stroke-width="1.2"/>
            <text x="130" y="176" text-anchor="middle" font-size="12" font-weight="700" letter-spacing="2.4" fill="#ffffff" font-family="serif">PEARLS</text>
            <text x="130" y="194" text-anchor="middle" font-size="7" letter-spacing="1.4" fill="#ffffff" opacity="0.9" font-family="sans-serif">CLEANSING BALM</text>
          </svg>
        `;

      default:
        /* Dropper / Facial Oil / Serum */
        return `
          <svg viewBox="0 0 260 280" width="100%" height="100%" role="img" aria-label="${product.name}">
            <defs>
              <linearGradient id="dropper-${product.id}" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="55%" stop-color="${accent}"/>
                <stop offset="100%" stop-color="#d8dad7"/>
              </linearGradient>
            </defs>
            <ellipse cx="130" cy="242" rx="66" ry="11" fill="rgba(20,24,21,0.11)"/>
            <!-- Bottle -->
            <rect x="82" y="104" width="96" height="130" rx="18" fill="url(#dropper-${product.id})" stroke="rgba(20,24,21,0.12)" stroke-width="1.2"/>
            <rect x="92" y="114" width="12" height="110" rx="6" fill="#ffffff" opacity="0.65"/>
            <!-- Collar & Dropper Bulb -->
            <rect x="104" y="80" width="52" height="24" rx="4" fill="#ecebe7" stroke="rgba(20,24,21,0.12)" stroke-width="1"/>
            <path d="M115,80 L115,48 C115,34 145,34 145,48 L145,80 Z" fill="#f7f7f5" stroke="rgba(20,24,21,0.14)" stroke-width="1.2"/>
            <text x="130" y="160" text-anchor="middle" font-size="11.5" font-weight="700" letter-spacing="2.2" fill="#141815" font-family="serif">PEARLS</text>
            <line x1="108" y1="172" x2="152" y2="172" stroke="rgba(20,24,21,0.16)" stroke-width="1"/>
            <text x="130" y="190" text-anchor="middle" font-size="7" letter-spacing="1.4" fill="#4E6E58" font-family="sans-serif">BOTANICAL</text>
            <text x="130" y="202" text-anchor="middle" font-size="7" letter-spacing="1.4" fill="#626864" font-family="sans-serif">SKINCARE</text>
          </svg>
        `;
    }
  }

  function renderStars(rating) {
    const full = Math.round(rating);
    let html = "";
    for (let i = 0; i < 5; i++) {
      html += `<svg width="13" height="13" viewBox="0 0 24 24" fill="${i < full ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    }
    return html;
  }

  function formatMoney(val) {
    return "$" + Number(val).toFixed(2);
  }

  /* ------------------------------------------------------------------------
     Cart & Storage Helpers
     ------------------------------------------------------------------------ */

  function getCart() {
    try {
      const raw = localStorage.getItem(STORAGE_CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    updateHeaderCartCount();
  }

  function getPromoCode() {
    return (localStorage.getItem(STORAGE_PROMO_KEY) || "").toUpperCase();
  }

  function setPromoCode(code) {
    if (!code) {
      localStorage.removeItem(STORAGE_PROMO_KEY);
    } else {
      localStorage.setItem(STORAGE_PROMO_KEY, code.toUpperCase());
    }
  }

  function addToCart(productId, variant, quantity) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const chosenVariant = variant || product.variants[0];
    const qty = Math.max(1, Number(quantity) || 1);
    const cart = getCart();
    const existing = cart.find(
      (item) => item.id === product.id && item.variant === chosenVariant
    );

    if (existing) {
      existing.quantity += qty;
    } else {
      cart.push({
        id: product.id,
        variant: chosenVariant,
        quantity: qty,
      });
    }

    saveCart(cart);
    showToast(`${product.name} (${chosenVariant}) added to bag.`);
  }

  function updateCartQuantity(index, delta) {
    const cart = getCart();
    if (!cart[index]) return;
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
    saveCart(cart);
  }

  function removeFromCart(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
  }

  function calculateTotals(shippingChoice) {
    const cart = getCart();
    let subtotal = 0;
    let totalItems = 0;

    const detailedItems = cart
      .map((item, index) => {
        const product = PRODUCTS.find((p) => p.id === item.id);
        if (!product) return null;
        const lineTotal = product.price * item.quantity;
        subtotal += lineTotal;
        totalItems += item.quantity;
        return {
          index,
          product,
          variant: item.variant,
          quantity: item.quantity,
          lineTotal,
        };
      })
      .filter(Boolean);

    const promoCode = getPromoCode();
    const promoInfo = PROMO_CODES[promoCode];
    const discount = promoInfo ? subtotal * promoInfo.rate : 0;
    const afterDiscount = Math.max(0, subtotal - discount);

    let shipping = 0;
    if (detailedItems.length > 0) {
      if (shippingChoice === "express") {
        shipping = 14.0;
      } else {
        shipping = afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : 6.0;
      }
    }

    return {
      items: detailedItems,
      totalItems,
      subtotal,
      promoCode,
      promoInfo,
      discount,
      shipping,
      total: afterDiscount + shipping,
    };
  }

  function updateHeaderCartCount() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = String(count);
    });
  }

  /* ------------------------------------------------------------------------
     Toast Notification
     ------------------------------------------------------------------------ */

  let toastTimer = null;

  function showToast(message) {
    let toast = document.getElementById("pearls-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "pearls-toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }

    toast.innerHTML = `
      <span>${message}</span>
      <a href="cart.html">View Bag</a>
    `;
    toast.classList.add("is-visible");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3400);
  }

  /* ------------------------------------------------------------------------
     Shared Product Card Renderer
     ------------------------------------------------------------------------ */

  function renderProductCard(product) {
    const compareHtml = product.compareAt
      ? `<span class="product-compare-price tabular-nums">${formatMoney(product.compareAt)}</span>`
      : "";
    const tagHtml = product.tag
      ? `<span class="product-tag">${product.tag}</span>`
      : "";

    return `
      <article class="product-card" data-product-id="${product.id}">
        <a href="product-detail.html?id=${encodeURIComponent(product.id)}" class="product-media" aria-label="View ${product.name}">
          ${tagHtml}
          ${createStudioArtwork(product, "bottle")}
        </a>
        <div class="product-card-body">
          <div class="product-meta-line">${product.categoryLabel}</div>
          <div class="product-price-row">
            ${compareHtml}
            <span class="tabular-nums">${formatMoney(product.price)}</span>
          </div>
          <h3 class="product-title">
            <a href="product-detail.html?id=${encodeURIComponent(product.id)}">${product.name}</a>
          </h3>
          <div class="product-rating" aria-label="Rated ${product.rating} out of 5">
            <span class="star-row">${renderStars(product.rating)}</span>
            <span class="tabular-nums">(${product.reviews})</span>
          </div>
          <div class="product-card-actions">
            <button type="button" class="btn btn-primary btn-sm btn-block" data-quick-add="${product.id}">
              Add to Bag
            </button>
          </div>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     Global Navigation, Hamburger Menu, Search Bar & Newsletter
     ------------------------------------------------------------------------ */

  function initHeaderInteractions() {
    updateHeaderCartCount();

    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-link").forEach((link) => {
      const href = link.getAttribute("href");
      if (href === currentPage) {
        link.classList.add("is-active");
      }
    });

    // Mobile Hamburger Menu Drawer
    const hamburger = document.querySelector("[data-hamburger]");
    const drawer = document.querySelector("[data-mobile-drawer]");
    const backdrop = document.querySelector("[data-mobile-backdrop]");
    const closeBtn = document.querySelector("[data-drawer-close]");

    function toggleDrawer(open) {
      if (!drawer || !backdrop || !hamburger) return;
      drawer.classList.toggle("is-open", open);
      backdrop.classList.toggle("is-open", open);
      hamburger.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    if (hamburger && drawer) {
      hamburger.addEventListener("click", () => {
        const isOpen = drawer.classList.contains("is-open");
        toggleDrawer(!isOpen);
      });
      if (closeBtn) closeBtn.addEventListener("click", () => toggleDrawer(false));
      if (backdrop) backdrop.addEventListener("click", () => toggleDrawer(false));
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && drawer.classList.contains("is-open")) {
          toggleDrawer(false);
        }
      });
    }

    // Inline Header Search Toggle
    const searchToggle = document.querySelector("[data-search-toggle]");
    const searchBar = document.querySelector("[data-search-bar]");
    const searchForm = document.querySelector("[data-header-search-form]");
    const searchInput = document.querySelector("[data-header-search-input]");

    if (searchToggle && searchBar) {
      searchToggle.addEventListener("click", () => {
        const nextState = !searchBar.classList.contains("is-open");
        searchBar.classList.toggle("is-open", nextState);
        searchToggle.setAttribute("aria-expanded", String(nextState));
        if (nextState && searchInput) {
          searchInput.focus();
        }
      });
    }

    if (searchForm && searchInput) {
      searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const query = searchInput.value.trim();
        window.location.href = query
          ? `shop.html?search=${encodeURIComponent(query)}`
          : "shop.html";
      });
    }

    // Delegated Quick-Add Button Clicks
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-quick-add]");
      if (!btn) return;
      const productId = btn.getAttribute("data-quick-add");
      addToCart(productId, null, 1);
    });

    // Footer Newsletter Form
    document.querySelectorAll("[data-newsletter-form]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = form.querySelector("input[type='email']");
        const msgEl = form.parentElement.querySelector("[data-newsletter-msg]");
        if (!input || !msgEl) return;
        if (!input.value.trim() || !input.checkValidity()) {
          msgEl.textContent = "Please enter a valid email address.";
          return;
        }
        msgEl.textContent = "Welcome to Pearls. Use code GLOW10 for 10% off your first ritual.";
        input.value = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     Page Initializer: Home (index.html)
     ------------------------------------------------------------------------ */

  function initHomePage() {
    const featuredContainer = document.getElementById("featured-products-grid");
    if (featuredContainer) {
      const featured = PRODUCTS.filter((p) => p.featured).slice(0, 4);
      featuredContainer.innerHTML = featured.map(renderProductCard).join("");
    }

    const slides = Array.from(document.querySelectorAll("[data-hero-slide]"));
    const dots = Array.from(document.querySelectorAll("[data-hero-dot]"));
    if (slides.length > 0 && dots.length > 0) {
      let activeIndex = 0;
      let timer = null;

      function goToSlide(index) {
        activeIndex = (index + slides.length) % slides.length;
        slides.forEach((s, i) => s.classList.toggle("is-active", i === activeIndex));
        dots.forEach((d, i) => {
          d.classList.toggle("is-active", i === activeIndex);
          d.setAttribute("aria-pressed", String(i === activeIndex));
        });
      }

      dots.forEach((dot, idx) => {
        dot.addEventListener("click", () => {
          goToSlide(idx);
          restartAutoPlay();
        });
      });

      function restartAutoPlay() {
        clearInterval(timer);
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        timer = setInterval(() => goToSlide(activeIndex + 1), 6000);
      }

      restartAutoPlay();
    }
  }

  /* ------------------------------------------------------------------------
     Page Initializer: Shop (shop.html)
     ------------------------------------------------------------------------ */

  function initShopPage() {
    const grid = document.getElementById("shop-products-grid");
    if (!grid) return;

    const filterBtns = Array.from(document.querySelectorAll("[data-category-filter]"));
    const searchInput = document.getElementById("shop-search-input");
    const sortSelect = document.getElementById("shop-sort-select");
    const countLabel = document.getElementById("shop-results-count");
    const emptyState = document.getElementById("shop-empty-state");
    const resetBtn = document.getElementById("shop-reset-btn");

    const params = new URLSearchParams(window.location.search);
    let currentCategory = params.get("category") || "all";
    if (!CATEGORY_LABELS[currentCategory]) currentCategory = "all";
    let currentSearch = params.get("search") || "";
    let currentSort = "featured";

    if (searchInput && currentSearch) {
      searchInput.value = currentSearch;
    }

    function syncFilterTabs() {
      filterBtns.forEach((btn) => {
        const isMatch = btn.getAttribute("data-category-filter") === currentCategory;
        btn.classList.toggle("is-active", isMatch);
        btn.setAttribute("aria-pressed", String(isMatch));
      });
    }

    function renderShop() {
      syncFilterTabs();
      let list = PRODUCTS.slice();

      if (currentCategory !== "all") {
        list = list.filter((p) => p.category === currentCategory);
      }

      if (currentSearch.trim()) {
        const q = currentSearch.trim().toLowerCase();
        list = list.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.categoryLabel.toLowerCase().includes(q) ||
            p.shortDesc.toLowerCase().includes(q)
        );
      }

      if (currentSort === "price-asc") {
        list.sort((a, b) => a.price - b.price);
      } else if (currentSort === "price-desc") {
        list.sort((a, b) => b.price - a.price);
      } else if (currentSort === "rating") {
        list.sort((a, b) => b.rating - a.rating);
      }

      if (countLabel) {
        const catName = CATEGORY_LABELS[currentCategory] || "Products";
        countLabel.textContent = `Showing ${list.length} ${list.length === 1 ? "item" : "items"} in ${catName}`;
      }

      if (list.length === 0) {
        grid.innerHTML = "";
        if (emptyState) emptyState.hidden = false;
      } else {
        if (emptyState) emptyState.hidden = true;
        grid.innerHTML = list.map(renderProductCard).join("");
      }
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        currentCategory = btn.getAttribute("data-category-filter") || "all";
        renderShop();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        currentSearch = searchInput.value;
        renderShop();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        currentSort = sortSelect.value;
        renderShop();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        currentCategory = "all";
        currentSearch = "";
        currentSort = "featured";
        if (searchInput) searchInput.value = "";
        if (sortSelect) sortSelect.value = "featured";
        renderShop();
      });
    }

    renderShop();
  }

  /* ------------------------------------------------------------------------
     Page Initializer: Product Detail (product-detail.html)
     ------------------------------------------------------------------------ */

  function initProductDetailPage() {
    const root = document.getElementById("pdp-root");
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const idParam = params.get("id");
    const product = PRODUCTS.find((p) => p.id === idParam) || PRODUCTS[0];

    let selectedVariant = product.variants[0];
    let quantity = 1;
    let activeView = "bottle";

    document.title = `${product.name} — Pearls`;

    const crumbName = document.getElementById("pdp-breadcrumb-name");
    const crumbCat = document.getElementById("pdp-breadcrumb-cat");
    if (crumbName) crumbName.textContent = product.name;
    if (crumbCat) {
      crumbCat.textContent = product.categoryLabel;
      crumbCat.href = `shop.html?category=${encodeURIComponent(product.category)}`;
    }

    const stage = document.getElementById("pdp-main-stage");
    const metaEl = document.getElementById("pdp-category");
    const titleEl = document.getElementById("pdp-title");
    const priceEl = document.getElementById("pdp-price");
    const compareEl = document.getElementById("pdp-compare-price");
    const ratingEl = document.getElementById("pdp-rating");
    const descEl = document.getElementById("pdp-short-desc");
    const variantLabelEl = document.getElementById("pdp-variant-label");
    const variantsWrap = document.getElementById("pdp-variants");
    const qtyValEl = document.getElementById("pdp-qty-val");
    const qtyDecBtn = document.getElementById("pdp-qty-dec");
    const qtyIncBtn = document.getElementById("pdp-qty-inc");
    const addBtn = document.getElementById("pdp-add-btn");
    const feedbackEl = document.getElementById("pdp-feedback");
    const tabPanel = document.getElementById("pdp-tab-panel");

    function renderGallery() {
      if (stage) {
        stage.innerHTML = createStudioArtwork(product, activeView);
      }
      document.querySelectorAll("[data-pdp-view]").forEach((btn) => {
        btn.classList.toggle("is-active", btn.getAttribute("data-pdp-view") === activeView);
      });
    }

    if (metaEl) metaEl.textContent = product.categoryLabel;
    if (titleEl) titleEl.textContent = product.name;
    if (priceEl) priceEl.textContent = formatMoney(product.price);
    if (compareEl) {
      if (product.compareAt) {
        compareEl.textContent = formatMoney(product.compareAt);
        compareEl.style.display = "inline";
      } else {
        compareEl.style.display = "none";
      }
    }
    if (ratingEl) {
      ratingEl.innerHTML = `<span class="star-row">${renderStars(product.rating)}</span> <span>${product.rating} · ${product.reviews} verified reviews</span>`;
    }
    if (descEl) descEl.textContent = product.shortDesc;
    if (variantLabelEl) {
      variantLabelEl.textContent = `${product.variantLabel}: ${selectedVariant}`;
    }

    if (variantsWrap) {
      variantsWrap.innerHTML = product.variants
        .map(
          (v, idx) =>
            `<button type="button" class="variant-btn ${idx === 0 ? "is-selected" : ""}" data-variant="${v}">${v}</button>`
        )
        .join("");

      variantsWrap.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-variant]");
        if (!btn) return;
        selectedVariant = btn.getAttribute("data-variant");
        if (variantLabelEl) {
          variantLabelEl.textContent = `${product.variantLabel}: ${selectedVariant}`;
        }
        variantsWrap.querySelectorAll(".variant-btn").forEach((b) => {
          b.classList.toggle("is-selected", b === btn);
        });
      });
    }

    document.querySelectorAll("[data-pdp-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeView = btn.getAttribute("data-pdp-view") || "bottle";
        renderGallery();
      });
    });

    if (qtyDecBtn && qtyIncBtn && qtyValEl) {
      qtyDecBtn.addEventListener("click", () => {
        quantity = Math.max(1, quantity - 1);
        qtyValEl.textContent = String(quantity);
      });
      qtyIncBtn.addEventListener("click", () => {
        quantity = Math.min(20, quantity + 1);
        qtyValEl.textContent = String(quantity);
      });
    }

    if (addBtn) {
      addBtn.addEventListener("click", () => {
        addToCart(product.id, selectedVariant, quantity);
        if (feedbackEl) {
          feedbackEl.classList.add("is-visible");
        }
      });
    }

    // PDP Tabs
    const tabContents = {
      ritual: product.ritual,
      ingredients: product.ingredients,
      shipping:
        "Complimentary standard shipping on orders over $50. Orders dispatch within 1 business day in recyclable glass-safe packaging, backed by our 30-day return guarantee.",
    };

    function setTab(key) {
      if (tabPanel) tabPanel.textContent = tabContents[key] || tabContents.ritual;
      document.querySelectorAll("[data-pdp-tab]").forEach((btn) => {
        btn.classList.toggle("is-active", btn.getAttribute("data-pdp-tab") === key);
      });
    }

    document.querySelectorAll("[data-pdp-tab]").forEach((btn) => {
      btn.addEventListener("click", () => setTab(btn.getAttribute("data-pdp-tab")));
    });

    renderGallery();
    setTab("ritual");

    // Related Products
    const relatedGrid = document.getElementById("pdp-related-grid");
    if (relatedGrid) {
      const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);
      relatedGrid.innerHTML = related.map(renderProductCard).join("");
    }
  }

  /* ------------------------------------------------------------------------
     Page Initializer: Cart (cart.html)
     ------------------------------------------------------------------------ */

  function initCartPage() {
    const itemsWrap = document.getElementById("cart-items-container");
    if (!itemsWrap) return;

    const emptyView = document.getElementById("cart-empty-state");
    const filledView = document.getElementById("cart-filled-view");
    const subtotalEl = document.getElementById("cart-subtotal");
    const discountRow = document.getElementById("cart-discount-row");
    const discountEl = document.getElementById("cart-discount");
    const shippingEl = document.getElementById("cart-shipping");
    const totalEl = document.getElementById("cart-total");
    const progressText = document.getElementById("shipping-progress-text");
    const progressFill = document.getElementById("shipping-progress-fill");
    const promoForm = document.getElementById("promo-form");
    const promoInput = document.getElementById("promo-input");
    const promoFeedback = document.getElementById("promo-feedback");
    const clearBtn = document.getElementById("cart-clear-btn");

    function renderCart() {
      const totals = calculateTotals("standard");

      if (totals.items.length === 0) {
        if (emptyView) emptyView.hidden = false;
        if (filledView) filledView.hidden = true;
        return;
      }

      if (emptyView) emptyView.hidden = true;
      if (filledView) filledView.hidden = false;

      // Free shipping threshold meter
      const netSubtotal = Math.max(0, totals.subtotal - totals.discount);
      const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - netSubtotal);
      const pct = Math.min(100, (netSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

      if (progressText) {
        progressText.textContent =
          remaining === 0
            ? "You unlocked complimentary standard shipping."
            : `Add ${formatMoney(remaining)} more to unlock free standard shipping.`;
      }
      if (progressFill) {
        progressFill.style.width = `${pct}%`;
      }

      itemsWrap.innerHTML = totals.items
        .map(
          (entry) => `
          <div class="cart-item-row" data-cart-idx="${entry.index}">
            <a href="product-detail.html?id=${encodeURIComponent(entry.product.id)}" class="cart-thumb" aria-label="${entry.product.name}">
              ${createStudioArtwork(entry.product, "bottle")}
            </a>
            <div>
              <div class="cart-item-title">
                <a href="product-detail.html?id=${encodeURIComponent(entry.product.id)}">${entry.product.name}</a>
              </div>
              <div class="cart-item-variant">${entry.product.variantLabel}: ${entry.variant} · ${formatMoney(entry.product.price)} each</div>
              <button type="button" class="cart-remove-btn" data-cart-remove="${entry.index}">Remove</button>
            </div>
            <div class="qty-stepper" aria-label="Quantity for ${entry.product.name}">
              <button type="button" class="qty-btn" data-cart-dec="${entry.index}" aria-label="Decrease quantity">-</button>
              <span class="qty-val">${entry.quantity}</span>
              <button type="button" class="qty-btn" data-cart-inc="${entry.index}" aria-label="Increase quantity">+</button>
            </div>
            <div class="cart-line-total">${formatMoney(entry.lineTotal)}</div>
          </div>
        `
        )
        .join("");

      if (subtotalEl) subtotalEl.textContent = formatMoney(totals.subtotal);
      if (discountRow && discountEl) {
        discountRow.style.display = totals.discount > 0 ? "flex" : "none";
        discountEl.textContent = `-${formatMoney(totals.discount)}`;
      }
      if (shippingEl) {
        shippingEl.textContent =
          totals.shipping === 0 ? "Free" : formatMoney(totals.shipping);
      }
      if (totalEl) totalEl.textContent = formatMoney(totals.total);

      if (promoFeedback) {
        promoFeedback.textContent = totals.promoInfo ? totals.promoInfo.label : "";
      }
    }

    itemsWrap.addEventListener("click", (e) => {
      const dec = e.target.closest("[data-cart-dec]");
      const inc = e.target.closest("[data-cart-inc]");
      const rem = e.target.closest("[data-cart-remove]");

      if (dec) {
        updateCartQuantity(Number(dec.getAttribute("data-cart-dec")), -1);
        renderCart();
      } else if (inc) {
        updateCartQuantity(Number(inc.getAttribute("data-cart-inc")), 1);
        renderCart();
      } else if (rem) {
        removeFromCart(Number(rem.getAttribute("data-cart-remove")));
        renderCart();
      }
    });

    if (promoForm && promoInput) {
      promoInput.value = getPromoCode();
      promoForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const code = promoInput.value.trim().toUpperCase();
        if (!code) {
          setPromoCode("");
          renderCart();
          return;
        }
        if (PROMO_CODES[code]) {
          setPromoCode(code);
          renderCart();
        } else if (promoFeedback) {
          promoFeedback.textContent = "Code not recognized. Try PEARLS25 or GLOW10.";
        }
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        saveCart([]);
        setPromoCode("");
        renderCart();
      });
    }

    renderCart();
  }

  /* ------------------------------------------------------------------------
     Page Initializer: Checkout (checkout.html)
     ------------------------------------------------------------------------ */

  function initCheckoutPage() {
    const form = document.getElementById("checkout-form");
    if (!form) return;

    const emptyNotice = document.getElementById("checkout-empty");
    const checkoutView = document.getElementById("checkout-active-view");
    const confirmationView = document.getElementById("checkout-confirmation-view");
    const summaryList = document.getElementById("checkout-items-list");
    const subtotalEl = document.getElementById("checkout-subtotal");
    const discountRow = document.getElementById("checkout-discount-row");
    const discountEl = document.getElementById("checkout-discount");
    const shippingEl = document.getElementById("checkout-shipping");
    const totalEl = document.getElementById("checkout-total");
    const cardDetailsBox = document.getElementById("card-fields-group");

    let shippingMethod = "standard";
    let paymentMethod = "card";

    function renderSummary() {
      const totals = calculateTotals(shippingMethod);

      if (totals.items.length === 0) {
        if (emptyNotice) emptyNotice.hidden = false;
        if (checkoutView) checkoutView.hidden = true;
        return;
      }

      if (emptyNotice) emptyNotice.hidden = true;
      if (checkoutView) checkoutView.hidden = false;

      if (summaryList) {
        summaryList.innerHTML = totals.items
          .map(
            (entry) => `
            <div class="summary-row">
              <span>${entry.product.name} (${entry.variant}) × ${entry.quantity}</span>
              <span class="tabular-nums">${formatMoney(entry.lineTotal)}</span>
            </div>
          `
          )
          .join("");
      }

      if (subtotalEl) subtotalEl.textContent = formatMoney(totals.subtotal);
      if (discountRow && discountEl) {
        discountRow.style.display = totals.discount > 0 ? "flex" : "none";
        discountEl.textContent = `-${formatMoney(totals.discount)}`;
      }
      if (shippingEl) {
        shippingEl.textContent =
          totals.shipping === 0 ? "Free" : formatMoney(totals.shipping);
      }
      if (totalEl) totalEl.textContent = formatMoney(totals.total);
    }

    form.querySelectorAll("input[name='shippingMethod']").forEach((radio) => {
      radio.addEventListener("change", () => {
        shippingMethod = radio.value;
        renderSummary();
      });
    });

    form.querySelectorAll("input[name='paymentMethod']").forEach((radio) => {
      radio.addEventListener("change", () => {
        paymentMethod = radio.value;
        if (cardDetailsBox) {
          cardDetailsBox.style.display = paymentMethod === "card" ? "block" : "none";
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      const requiredIds = [
        "chk-name",
        "chk-email",
        "chk-phone",
        "chk-address",
        "chk-city",
        "chk-postal",
      ];

      if (paymentMethod === "card") {
        requiredIds.push("chk-card-number", "chk-card-exp", "chk-card-cvc");
      }

      requiredIds.forEach((id) => {
        const input = document.getElementById(id);
        const err = document.getElementById(`${id}-error`);
        if (!input) return;
        const val = input.value.trim();
        let msg = "";

        if (!val) {
          msg = "This field is required.";
        } else if (id === "chk-email" && !input.checkValidity()) {
          msg = "Enter a valid email address.";
        } else if (id === "chk-card-number" && val.replace(/\s+/g, "").length < 12) {
          msg = "Enter a valid card number.";
        }

        if (err) err.textContent = msg;
        if (msg) valid = false;
      });

      if (!valid) return;

      const totals = calculateTotals(shippingMethod);
      const orderNum = "PRL-" + Math.floor(1000 + Math.random() * 8999);
      const customerName = document.getElementById("chk-name").value.trim();
      const customerEmail = document.getElementById("chk-email").value.trim();
      const customerAddress = `${document.getElementById("chk-address").value.trim()}, ${document.getElementById("chk-city").value.trim()} ${document.getElementById("chk-postal").value.trim()}`;

      localStorage.setItem(
        STORAGE_ORDER_KEY,
        JSON.stringify({
          orderNum,
          customerName,
          customerEmail,
          customerAddress,
          paymentMethod,
          total: totals.total,
          items: totals.items.map((i) => ({
            name: i.product.name,
            variant: i.variant,
            quantity: i.quantity,
            lineTotal: i.lineTotal,
          })),
        })
      );

      saveCart([]);
      setPromoCode("");

      if (checkoutView) checkoutView.hidden = true;
      if (confirmationView) {
        confirmationView.hidden = false;
        const orderRefEl = document.getElementById("confirm-order-number");
        const orderMetaEl = document.getElementById("confirm-order-meta");
        const orderItemsEl = document.getElementById("confirm-order-items");
        const orderTotalEl = document.getElementById("confirm-order-total");

        if (orderRefEl) orderRefEl.textContent = `Order #${orderNum} Confirmed`;
        if (orderMetaEl) {
          orderMetaEl.textContent = `Thank you, ${customerName}. Confirmation sent to ${customerEmail}. Shipping to: ${customerAddress}.`;
        }
        if (orderItemsEl) {
          orderItemsEl.innerHTML = totals.items
            .map(
              (entry) => `
              <div class="summary-row">
                <span>${entry.product.name} (${entry.variant}) × ${entry.quantity}</span>
                <span class="tabular-nums">${formatMoney(entry.lineTotal)}</span>
              </div>
            `
            )
            .join("");
        }
        if (orderTotalEl) orderTotalEl.textContent = formatMoney(totals.total);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    renderSummary();
  }

  /* ------------------------------------------------------------------------
     Page Initializer: Contact (contact.html)
     ------------------------------------------------------------------------ */

  function initContactPage() {
    document.querySelectorAll("[data-faq-trigger]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        if (!item) return;
        const nextOpen = !item.classList.contains("is-open");
        item.classList.toggle("is-open", nextOpen);
        btn.setAttribute("aria-expanded", String(nextOpen));
        const symbol = btn.querySelector("[data-faq-symbol]");
        if (symbol) {
          symbol.textContent = nextOpen ? "−" : "+";
        }
      });
    });

    const form = document.getElementById("contact-form");
    if (!form) return;

    const statusEl = document.getElementById("contact-form-status");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      ["contact-name", "contact-email", "contact-message"].forEach((id) => {
        const input = document.getElementById(id);
        const err = document.getElementById(`${id}-error`);
        if (!input) return;
        const val = input.value.trim();
        let msg = "";
        if (!val) {
          msg = "Please complete this field.";
        } else if (id === "contact-email" && !input.checkValidity()) {
          msg = "Please enter a valid email address.";
        }
        if (err) err.textContent = msg;
        if (msg) valid = false;
      });

      if (!valid) return;

      if (statusEl) {
        statusEl.className = "form-status is-success";
        statusEl.textContent =
          "Thank you for reaching out to Pearls Concierge. Our team replies within 1 business day.";
      }
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap on DOMContentLoaded
     ------------------------------------------------------------------------ */

  document.addEventListener("DOMContentLoaded", () => {
    initHeaderInteractions();
    initHomePage();
    initShopPage();
    initProductDetailPage();
    initCartPage();
    initCheckoutPage();
    initContactPage();
  });
})();
