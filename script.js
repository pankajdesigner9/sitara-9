(() => {
  "use strict";

  // =========================================================
  // Shared Sitara Catalog & Constants (Used Across All Pages)
  // =========================================================
  const CATEGORIES = [
    "Daily / Casual Wear Kurtis",
    "Anarkali & A-line Kurtis",
    "Kurti Sets (Kurti + Pant + Dupatta)",
    "Party / Festive Wear",
    "Plus Size Kurtis"
  ];

  const PRODUCTS = [
    // 1. Daily / Casual Wear Kurtis (5)
    {
      id: "sitara-dc-01",
      name: "Meera Indigo Block-Print Cotton Kurti",
      category: "Daily / Casual Wear Kurtis",
      price: 899,
      mrp: 1199,
      sizes: ["S", "M", "L", "XL", "XXL"],
      fabric: "100% Pure Cotton",
      fabricGroup: "Cotton & Cambric",
      colour: "Indigo Maroon",
      colourGroup: "Maroon & Wine",
      colourHex: "#5A1824",
      occasion: "Daily Wear",
      popularity: 98,
      newestRank: 5,
      image: "images/daily-cotton.jpg",
      badge: "Bestseller",
      homeRow: "bestseller"
    },
    {
      id: "sitara-dc-02",
      name: "Kaveri Handloom Slub Straight Kurti",
      category: "Daily / Casual Wear Kurtis",
      price: 1099,
      mrp: 1399,
      sizes: ["S", "M", "L", "XL", "XXL"],
      fabric: "Cotton Slub",
      fabricGroup: "Cotton & Cambric",
      colour: "Warm Ivory",
      colourGroup: "Cream & Ivory",
      colourHex: "#C7B299",
      occasion: "Office & Work",
      popularity: 86,
      newestRank: 1,
      image: "images/ivory-slub.jpg",
      badge: "New",
      homeRow: "new-arrival"
    },
    {
      id: "sitara-dc-03",
      name: "Aarohi Chikankari Everyday Modal Kurti",
      category: "Daily / Casual Wear Kurtis",
      price: 1299,
      mrp: 1599,
      sizes: ["S", "M", "L", "XL"],
      fabric: "Breathable Modal",
      fabricGroup: "Modal, Rayon & Organza",
      colour: "Cream & Gold",
      colourGroup: "Cream & Ivory",
      colourHex: "#D2B68A",
      occasion: "Office & Work",
      popularity: 82,
      newestRank: 9,
      image: "images/chikankari-set.jpg",
      badge: "Daily Pick",
      homeRow: null
    },
    {
      id: "sitara-dc-04",
      name: "Nandini Printed Cambric Work Kurti",
      category: "Daily / Casual Wear Kurtis",
      price: 949,
      mrp: 1199,
      sizes: ["S", "M", "L", "XL", "XXL"],
      fabric: "Pure Cambric",
      fabricGroup: "Cotton & Cambric",
      colour: "Sage Olive",
      colourGroup: "Teal & Sage",
      colourHex: "#4F6457",
      occasion: "Daily Wear",
      popularity: 79,
      newestRank: 12,
      image: "images/daily-cotton.jpg",
      badge: "21% Off",
      homeRow: null
    },
    {
      id: "sitara-dc-05",
      name: "Saanvi Piping Collar Linen Kurti",
      category: "Daily / Casual Wear Kurtis",
      price: 1149,
      mrp: 1499,
      sizes: ["M", "L", "XL", "XXL"],
      fabric: "Cotton Linen",
      fabricGroup: "Cotton & Cambric",
      colour: "Ivory Maroon",
      colourGroup: "Cream & Ivory",
      colourHex: "#DFD3C3",
      occasion: "Office & Work",
      popularity: 75,
      newestRank: 6,
      image: "images/ivory-slub.jpg",
      badge: "23% Off",
      homeRow: null
    },

    // 2. Anarkali & A-line Kurtis (5)
    {
      id: "sitara-aa-01",
      name: "Ruhani Flared Mulmul Anarkali Kurti",
      category: "Anarkali & A-line Kurtis",
      price: 1799,
      mrp: 2299,
      sizes: ["S", "M", "L", "XL", "XXL"],
      fabric: "Pure Mulmul",
      fabricGroup: "Mulmul & Voile",
      colour: "Rosewood Maroon",
      colourGroup: "Maroon & Wine",
      colourHex: "#7A2836",
      occasion: "Festive & Wedding",
      popularity: 93,
      newestRank: 2,
      image: "images/anarkali-mulmul.jpg",
      badge: "New",
      homeRow: "new-arrival"
    },
    {
      id: "sitara-aa-02",
      name: "Noorani Zari Yoke A-Line Kurti",
      category: "Anarkali & A-line Kurtis",
      price: 1599,
      mrp: 1999,
      sizes: ["S", "M", "L", "XL", "XXL"],
      fabric: "Cotton Cambric",
      fabricGroup: "Cotton & Cambric",
      colour: "Antique Gold",
      colourGroup: "Gold & Mustard",
      colourHex: "#B8893A",
      occasion: "Office & Work",
      popularity: 88,
      newestRank: 3,
      image: "images/gold-aline.jpg",
      badge: "New",
      homeRow: "new-arrival"
    },
    {
      id: "sitara-aa-03",
      name: "Vaani Kalidar Tiered Anarkali Kurti",
      category: "Anarkali & A-line Kurtis",
      price: 2199,
      mrp: 2799,
      sizes: ["S", "M", "L", "XL"],
      fabric: "Chanderi Cotton",
      fabricGroup: "Chanderi",
      colour: "Terracotta Rust",
      colourGroup: "Plum & Rust",
      colourHex: "#9E4B3B",
      occasion: "Festive & Wedding",
      popularity: 84,
      newestRank: 11,
      image: "images/anarkali-mulmul.jpg",
      badge: "Trending",
      homeRow: null
    },
    {
      id: "sitara-aa-04",
      name: "Ira Block-Border A-Line Kurti",
      category: "Anarkali & A-line Kurtis",
      price: 1349,
      mrp: 1699,
      sizes: ["S", "M", "L", "XL", "XXL"],
      fabric: "Soft Mulmul",
      fabricGroup: "Mulmul & Voile",
      colour: "Warm Ivory",
      colourGroup: "Cream & Ivory",
      colourHex: "#E8DFD1",
      occasion: "Daily Wear",
      popularity: 77,
      newestRank: 14,
      image: "images/ivory-slub.jpg",
      badge: "21% Off",
      homeRow: null
    },
    {
      id: "sitara-aa-05",
      name: "Kavita Gota Flare A-Line Kurti",
      category: "Anarkali & A-line Kurtis",
      price: 1949,
      mrp: 2599,
      sizes: ["M", "L", "XL", "XXL"],
      fabric: "Viscose Rayon",
      fabricGroup: "Modal, Rayon & Organza",
      colour: "Mustard Gold",
      colourGroup: "Gold & Mustard",
      colourHex: "#C99E48",
      occasion: "Party & Evening",
      popularity: 81,
      newestRank: 8,
      image: "images/gold-aline.jpg",
      badge: "25% Off",
      homeRow: null
    },

    // 3. Kurti Sets (Kurti + Pant + Dupatta) (5)
    {
      id: "sitara-ks-01",
      name: "Gulbahar Chanderi 3-Piece Kurti Set",
      category: "Kurti Sets (Kurti + Pant + Dupatta)",
      price: 2499,
      mrp: 3199,
      sizes: ["S", "M", "L", "XL", "XXL"],
      fabric: "Chanderi Silk Blend",
      fabricGroup: "Chanderi",
      colour: "Deep Maroon",
      colourGroup: "Maroon & Wine",
      colourHex: "#5A1824",
      occasion: "Festive & Wedding",
      popularity: 99,
      newestRank: 7,
      image: "images/kurti-set-maroon.jpg",
      badge: "Bestseller",
      homeRow: "bestseller"
    },
    {
      id: "sitara-ks-02",
      name: "Noor Lucknowi Chikankari Kurti Set",
      category: "Kurti Sets (Kurti + Pant + Dupatta)",
      price: 2299,
      mrp: 3099,
      sizes: ["S", "M", "L", "XL", "XXL"],
      fabric: "Cotton Voile",
      fabricGroup: "Mulmul & Voile",
      colour: "Cream & Gold",
      colourGroup: "Cream & Ivory",
      colourHex: "#D2B68A",
      occasion: "Festive & Wedding",
      popularity: 91,
      newestRank: 10,
      image: "images/chikankari-set.jpg",
      badge: "26% Off",
      homeRow: null
    },
    {
      id: "sitara-ks-03",
      name: "Tara Gotta Patti Straight Kurti Set",
      category: "Kurti Sets (Kurti + Pant + Dupatta)",
      price: 2699,
      mrp: 3399,
      sizes: ["S", "M", "L", "XL"],
      fabric: "Chanderi Blend",
      fabricGroup: "Chanderi",
      colour: "Maroon Gold",
      colourGroup: "Maroon & Wine",
      colourHex: "#6D202F",
      occasion: "Party & Evening",
      popularity: 85,
      newestRank: 13,
      image: "images/hero-sitara.jpg",
      badge: "Popular",
      homeRow: null
    },
    {
      id: "sitara-ks-04",
      name: "Padmini Organza Dupatta Kurti Set",
      category: "Kurti Sets (Kurti + Pant + Dupatta)",
      price: 2899,
      mrp: 3799,
      sizes: ["M", "L", "XL", "XXL"],
      fabric: "Silk Organza",
      fabricGroup: "Modal, Rayon & Organza",
      colour: "Champagne Gold",
      colourGroup: "Gold & Mustard",
      colourHex: "#D5B165",
      occasion: "Festive & Wedding",
      popularity: 80,
      newestRank: 15,
      image: "images/champagne-organza.jpg",
      badge: "24% Off",
      homeRow: null
    },
    {
      id: "sitara-ks-05",
      name: "Roshni Everyday Cotton Kurti Set",
      category: "Kurti Sets (Kurti + Pant + Dupatta)",
      price: 1849,
      mrp: 2299,
      sizes: ["S", "M", "L", "XL", "XXL"],
      fabric: "Pure Cotton",
      fabricGroup: "Cotton & Cambric",
      colour: "Teal Indigo",
      colourGroup: "Teal & Sage",
      colourHex: "#2F5249",
      occasion: "Office & Work",
      popularity: 83,
      newestRank: 18,
      image: "images/daily-cotton.jpg",
      badge: "20% Off",
      homeRow: null
    },

    // 4. Party / Festive Wear (5)
    {
      id: "sitara-pf-01",
      name: "Chandni Velvet Zardozi Festive Kurti",
      category: "Party / Festive Wear",
      price: 3299,
      mrp: 4199,
      sizes: ["S", "M", "L", "XL", "XXL"],
      fabric: "Silk Velvet",
      fabricGroup: "Silk & Velvet",
      colour: "Royal Wine",
      colourGroup: "Maroon & Wine",
      colourHex: "#4D1320",
      occasion: "Party & Evening",
      popularity: 97,
      newestRank: 16,
      image: "images/party-velvet.jpg",
      badge: "Bestseller",
      homeRow: "bestseller"
    },
    {
      id: "sitara-pf-02",
      name: "Sitara Sequined Organza Party Kurti",
      category: "Party / Festive Wear",
      price: 2899,
      mrp: 3799,
      sizes: ["S", "M", "L", "XL"],
      fabric: "Silk Organza",
      fabricGroup: "Modal, Rayon & Organza",
      colour: "Champagne Gold",
      colourGroup: "Gold & Mustard",
      colourHex: "#C99E48",
      occasion: "Party & Evening",
      popularity: 95,
      newestRank: 17,
      image: "images/champagne-organza.jpg",
      badge: "Festive Hit",
      homeRow: "bestseller"
    },
    {
      id: "sitara-pf-03",
      name: "Zoya Banarasi Brocade Festive Kurti",
      category: "Party / Festive Wear",
      price: 3499,
      mrp: 4699,
      sizes: ["S", "M", "L", "XL", "XXL"],
      fabric: "Banarasi Silk",
      fabricGroup: "Silk & Velvet",
      colour: "Deep Maroon",
      colourGroup: "Maroon & Wine",
      colourHex: "#8C1D2F",
      occasion: "Festive & Wedding",
      popularity: 89,
      newestRank: 19,
      image: "images/kurti-set-maroon.jpg",
      badge: "26% Off",
      homeRow: null
    },
    {
      id: "sitara-pf-04",
      name: "Niharika Chanderi Foil-Print Kurti",
      category: "Party / Festive Wear",
      price: 2399,
      mrp: 2999,
      sizes: ["M", "L", "XL", "XXL"],
      fabric: "Chanderi Silk",
      fabricGroup: "Chanderi",
      colour: "Antique Gold",
      colourGroup: "Gold & Mustard",
      colourHex: "#B8893A",
      occasion: "Festive & Wedding",
      popularity: 76,
      newestRank: 21,
      image: "images/gold-aline.jpg",
      badge: "20% Off",
      homeRow: null
    },
    {
      id: "sitara-pf-05",
      name: "Meher Resham Velvet Evening Kurti",
      category: "Party / Festive Wear",
      price: 3599,
      mrp: 4499,
      sizes: ["S", "M", "L", "XL"],
      fabric: "Micro Velvet",
      fabricGroup: "Silk & Velvet",
      colour: "Plum Wine",
      colourGroup: "Plum & Rust",
      colourHex: "#661D31",
      occasion: "Party & Evening",
      popularity: 84,
      newestRank: 20,
      image: "images/party-velvet.jpg",
      badge: "Limited",
      homeRow: null
    },

    // 5. Plus Size Kurtis (5)
    {
      id: "sitara-ps-01",
      name: "Ananya Comfort-Fit Floral Cotton Kurti",
      category: "Plus Size Kurtis",
      price: 1399,
      mrp: 1799,
      sizes: ["S", "M", "L", "XL", "XXL"],
      fabric: "Pure Cambric Cotton",
      fabricGroup: "Cotton & Cambric",
      colour: "Plum Berry",
      colourGroup: "Plum & Rust",
      colourHex: "#6B2737",
      occasion: "Daily Wear",
      popularity: 92,
      newestRank: 4,
      image: "images/plus-size-plum.jpg",
      badge: "New",
      homeRow: "new-arrival"
    },
    {
      id: "sitara-ps-02",
      name: "Kavya Pleated Pintuck A-Line Kurti",
      category: "Plus Size Kurtis",
      price: 1549,
      mrp: 1999,
      sizes: ["L", "XL", "XXL"],
      fabric: "Rayon Linen",
      fabricGroup: "Modal, Rayon & Organza",
      colour: "Antique Gold",
      colourGroup: "Gold & Mustard",
      colourHex: "#B57F2E",
      occasion: "Office & Work",
      popularity: 87,
      newestRank: 22,
      image: "images/gold-aline.jpg",
      badge: "23% Off",
      homeRow: null
    },
    {
      id: "sitara-ps-03",
      name: "Suhana Embroidered Festive Plus Kurti",
      category: "Plus Size Kurtis",
      price: 1899,
      mrp: 2499,
      sizes: ["M", "L", "XL", "XXL"],
      fabric: "Muslin Silk",
      fabricGroup: "Silk & Velvet",
      colour: "Plum Wine",
      colourGroup: "Plum & Rust",
      colourHex: "#5A1824",
      occasion: "Festive & Wedding",
      popularity: 85,
      newestRank: 23,
      image: "images/plus-size-plum.jpg",
      badge: "24% Off",
      homeRow: null
    },
    {
      id: "sitara-ps-04",
      name: "Divya Relaxed Mulmul Straight Kurti",
      category: "Plus Size Kurtis",
      price: 1249,
      mrp: 1599,
      sizes: ["L", "XL", "XXL"],
      fabric: "Pure Mulmul",
      fabricGroup: "Mulmul & Voile",
      colour: "Cream & Gold",
      colourGroup: "Cream & Ivory",
      colourHex: "#DFD3C3",
      occasion: "Daily Wear",
      popularity: 78,
      newestRank: 24,
      image: "images/chikankari-set.jpg",
      badge: "22% Off",
      homeRow: null
    },
    {
      id: "sitara-ps-05",
      name: "Rhea Flared Chanderi Plus Kurti",
      category: "Plus Size Kurtis",
      price: 2099,
      mrp: 2799,
      sizes: ["M", "L", "XL", "XXL"],
      fabric: "Chanderi Cotton",
      fabricGroup: "Chanderi",
      colour: "Rosewood Maroon",
      colourGroup: "Maroon & Wine",
      colourHex: "#7A2836",
      occasion: "Party & Evening",
      popularity: 80,
      newestRank: 25,
      image: "images/anarkali-mulmul.jpg",
      badge: "25% Off",
      homeRow: null
    }
  ];

  const STORAGE_CART_KEY = "sitara_cart_v1";
  const STORAGE_WISHLIST_KEY = "sitara_wishlist_v1";
  const STORAGE_COUPON_KEY = "sitara_coupon_v1";
  const STORAGE_ADMIN_PRODUCTS_KEY = "sitara_admin_products_v1";
  const STORAGE_ADMIN_COUPONS_KEY = "sitara_admin_coupons_v1";
  const STORAGE_ADMIN_BANNERS_KEY = "sitara_admin_banners_v1";
  const STORAGE_ORDERS_KEY = "sitara_orders_v1";
  const STORAGE_RETURNS_KEY = "sitara_admin_returns_v1";
  const STORAGE_ALERTS_KEY = "sitara_admin_alerts_v1";
  const STORAGE_MESSAGES_KEY = "sitara_customer_messages_v1";
  const STORAGE_CMS_KEY = "sitara_cms_v1";
  let FREE_SHIPPING_THRESHOLD = 999;
  let SHIPPING_FEE = 79;

  // Ensure every product has a stock count and sync admin overrides if saved
  PRODUCTS.forEach((p, idx) => {
    if (typeof p.stock !== "number") {
      p.stock = idx % 5 === 1 ? 3 : idx % 7 === 0 ? 4 : 18 + (idx % 9);
    }
  });

  const DEFAULT_PRODUCTS = JSON.parse(JSON.stringify(PRODUCTS));

  try {
    const customProdRaw = window.localStorage.getItem(STORAGE_ADMIN_PRODUCTS_KEY);
    if (customProdRaw) {
      const parsedProds = JSON.parse(customProdRaw);
      if (Array.isArray(parsedProds) && parsedProds.length > 0) {
        PRODUCTS.splice(0, PRODUCTS.length, ...parsedProds);
      }
    }
  } catch {
    // Ignore storage read errors
  }

  const DEFAULT_COUPONS = {
    SITARA25: { type: "percent", value: 25, minSubtotal: 0, label: "25% off", active: true },
    SITARA300: { type: "flat", value: 300, minSubtotal: 1200, label: "\u20B9300 off (min \u20B91,200)", active: true },
    FESTIVE10: { type: "percent", value: 10, minSubtotal: 0, label: "10% off", active: true }
  };

  function getActiveCoupons() {
    try {
      const raw = window.localStorage.getItem(STORAGE_ADMIN_COUPONS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return DEFAULT_COUPONS;
  }

  const COUPONS = getActiveCoupons();

  function loadStoredCart() {
    try {
      const raw = window.localStorage.getItem(STORAGE_CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function loadStoredWishlist() {
    try {
      const raw = window.localStorage.getItem(STORAGE_WISHLIST_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function loadStoredCoupon() {
    try {
      const raw = window.localStorage.getItem(STORAGE_COUPON_KEY);
      return raw && COUPONS[raw] ? raw : "";
    } catch {
      return "";
    }
  }

  function saveCart() {
    try {
      window.localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota restrictions
    }
  }

  function saveWishlist() {
    try {
      window.localStorage.setItem(STORAGE_WISHLIST_KEY, JSON.stringify(Array.from(wishlist)));
    } catch {
      // Ignore storage quota restrictions
    }
  }

  function saveCoupon() {
    try {
      if (appliedCoupon) {
        window.localStorage.setItem(STORAGE_COUPON_KEY, appliedCoupon);
      } else {
        window.localStorage.removeItem(STORAGE_COUPON_KEY);
      }
    } catch {
      // Ignore storage quota restrictions
    }
  }

  function formatRupees(amount) {
    return `\u20B9${Number(amount).toLocaleString("en-IN")}`;
  }

  function getDiscountPercent(price, mrp) {
    if (!mrp || mrp <= price) return 0;
    return Math.round(((mrp - price) / mrp) * 100);
  }

  const cart = loadStoredCart();
  const wishlist = loadStoredWishlist();
  let appliedCoupon = loadStoredCoupon();
  const cartListeners = [];

  function notifyCartChange() {
    syncHeaderBadges(false);
    cartListeners.forEach((cb) => cb());
  }

  function onCartChange(cb) {
    if (typeof cb === "function") cartListeners.push(cb);
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  }

  function getCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const mrpTotal = cart.reduce((sum, item) => {
      const prod = getProductById(item.id);
      return sum + (prod && prod.mrp > item.price ? prod.mrp : item.price) * item.qty;
    }, 0);
    const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);

    let discount = 0;
    let couponValid = false;
    const activeCoupons = getActiveCoupons();
    if (appliedCoupon && activeCoupons[appliedCoupon] && activeCoupons[appliedCoupon].active !== false && subtotal > 0) {
      const rule = activeCoupons[appliedCoupon];
      if (subtotal >= rule.minSubtotal) {
        couponValid = true;
        discount =
          rule.type === "percent"
            ? Math.round((subtotal * rule.value) / 100)
            : Math.min(rule.value, subtotal);
      }
    }

    const afterDiscount = Math.max(0, subtotal - discount);
    const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
    const shipping = subtotal === 0 || qualifiesFreeShipping ? 0 : SHIPPING_FEE;
    const total = afterDiscount + shipping;
    const amountForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const shippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

    return {
      subtotal,
      mrpSavings: Math.max(0, mrpTotal - subtotal),
      discount,
      couponCode: couponValid ? appliedCoupon : "",
      shipping,
      total,
      itemCount,
      amountForFreeShipping,
      shippingProgress,
      qualifiesFreeShipping
    };
  }

  function updateCartQty(index, delta) {
    const item = cart[index];
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cart.splice(index, 1);
    }
    saveCart();
    notifyCartChange();
  }

  function removeFromCart(index) {
    const item = cart[index];
    if (!item) return;
    cart.splice(index, 1);
    saveCart();
    notifyCartChange();
    showToast(`Removed "${item.name}" from bag`);
  }

  function moveCartItemToWishlist(index) {
    const item = cart[index];
    if (!item) return;
    wishlist.add(item.id);
    cart.splice(index, 1);
    saveWishlist();
    saveCart();
    syncHeaderBadges(true);
    notifyCartChange();
    showToast(`Moved "${item.name}" to wishlist`);
  }

  function applyCoupon(rawCode) {
    const code = String(rawCode || "").trim().toUpperCase();
    if (!code) return { ok: false, message: "Please enter a coupon code." };
    const activeCoupons = getActiveCoupons();
    const rule = activeCoupons[code];
    if (!rule || rule.active === false) {
      return { ok: false, message: `Coupon "${code}" is invalid or inactive.` };
    }

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    if (subtotal < rule.minSubtotal) {
      return {
        ok: false,
        message: `${code} requires a minimum bag value of ${formatRupees(rule.minSubtotal)}.`
      };
    }

    appliedCoupon = code;
    saveCoupon();
    notifyCartChange();
    return { ok: true, message: `Coupon ${code} applied (${rule.label})!` };
  }

  // =========================================================
  // Automated Order, Stock, Return & Messaging Workflow Engine
  // =========================================================
  function readJsonStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed !== null && parsed !== undefined) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return fallback;
  }

  function writeJsonStorage(key, val) {
    try {
      window.localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch {
      return false;
    }
  }

  function reloadProductsFromStorage() {
    try {
      const customProdRaw = window.localStorage.getItem(STORAGE_ADMIN_PRODUCTS_KEY);
      if (customProdRaw) {
        const parsedProds = JSON.parse(customProdRaw);
        if (Array.isArray(parsedProds) && parsedProds.length > 0) {
          PRODUCTS.splice(0, PRODUCTS.length, ...parsedProds);
          return;
        }
      }
    } catch {
      // Fallback to default catalog
    }
    PRODUCTS.splice(0, PRODUCTS.length, ...JSON.parse(JSON.stringify(DEFAULT_PRODUCTS)));
  }

  /**
   * Compress an uploaded File to a reasonably sized JPEG Data URL so multiple
   * product and homepage photos fit comfortably inside browser localStorage.
   */
  function compressImageFile(file, maxWidth = 900, quality = 0.82) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Could not read image file"));
      reader.onload = () => {
        const rawUrl = typeof reader.result === "string" ? reader.result : "";
        if (!rawUrl) {
          reject(new Error("Empty image data"));
          return;
        }
        const img = new Image();
        img.onerror = () => resolve(rawUrl);
        img.onload = () => {
          const origW = img.naturalWidth || img.width || maxWidth;
          const origH = img.naturalHeight || img.height || maxWidth;
          const scale = origW > maxWidth ? maxWidth / origW : 1;
          const targetW = Math.max(1, Math.round(origW * scale));
          const targetH = Math.max(1, Math.round(origH * scale));
          try {
            const canvas = document.createElement("canvas");
            canvas.width = targetW;
            canvas.height = targetH;
            const ctx = canvas.getContext("2d");
            if (!ctx) {
              resolve(rawUrl);
              return;
            }
            ctx.drawImage(img, 0, 0, targetW, targetH);
            resolve(canvas.toDataURL("image/jpeg", quality));
          } catch {
            resolve(rawUrl);
          }
        };
        img.src = rawUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  function getDefaultSeededOrders() {
    const now = Date.now();
    const dayMs = 86400000;
    return [
      {
        orderId: "SIT-2611-8412",
        placedAt: "26 Nov 2026, 11:20 AM",
        etaFormatted: "30 Nov 2026",
        status: "Placed",
        paymentLabel: "UPI (ananya@okaxis)",
        paymentMethod: "upi",
        total: 2499,
        address: { name: "Ananya Sharma", phone: "9876543210", line1: "402 Lotus Residency, MI Road", city: "Jaipur", state: "Rajasthan", pincode: "302001", type: "Home" },
        items: [{ id: "sitara-ks-01", name: "Gulbahar Chanderi 3-Piece Kurti Set", price: 2499, size: "M", colour: "Deep Maroon", qty: 1, image: "images/kurti-set-maroon.jpg" }]
      },
      {
        orderId: "SIT-2611-7105",
        placedAt: "26 Nov 2026, 09:40 AM",
        etaFormatted: "30 Nov 2026",
        status: "Needs confirmation",
        paymentLabel: "Cash on Delivery (COD)",
        paymentMethod: "cod",
        total: 3299,
        address: { name: "Riya Malhotra", phone: "9811234567", line1: "B-14 Greater Kailash I", city: "New Delhi", state: "Delhi", pincode: "110048", type: "Home" },
        items: [{ id: "sitara-pf-01", name: "Chandni Velvet Zardozi Festive Kurti", price: 3299, size: "M", colour: "Royal Wine", qty: 1, image: "images/party-velvet.jpg" }]
      },
      {
        orderId: "SIT-2511-5390",
        placedAt: "25 Nov 2026, 04:45 PM",
        etaFormatted: "29 Nov 2026",
        status: "Packed",
        invoiceNumber: "INV-SIT-2511-5390",
        invoiceGeneratedAt: "25 Nov 2026, 06:10 PM",
        paymentLabel: "Card ending in 9044",
        paymentMethod: "card",
        total: 2899,
        address: { name: "Kavya Menon", phone: "9895123456", line1: "14 Panampilly Nagar", city: "Kochi", state: "Kerala", pincode: "682036", type: "Home" },
        items: [{ id: "sitara-pf-02", name: "Sitara Sequined Organza Party Kurti", price: 2899, size: "M", colour: "Champagne Gold", qty: 1, image: "images/champagne-organza.jpg" }]
      },
      {
        orderId: "SIT-2311-1904",
        placedAt: "23 Nov 2026, 09:15 AM",
        etaFormatted: "27 Nov 2026",
        status: "Shipped",
        invoiceNumber: "INV-SIT-2311-1904",
        courierName: "BlueDart Express",
        awb: "BD749201843IN",
        trackingUrl: "https://www.bluedart.com/tracking?awb=BD749201843IN",
        paymentLabel: "UPI",
        paymentMethod: "upi",
        total: 1599,
        address: { name: "Priya Nair", phone: "9845012345", line1: "18 Indiranagar 12th Main", city: "Bengaluru", state: "Karnataka", pincode: "560038", type: "Work" },
        items: [{ id: "sitara-aa-02", name: "Noorani Zari Yoke A-Line Kurti", price: 1599, size: "L", colour: "Antique Gold", qty: 1, image: "images/gold-aline.jpg" }]
      },
      {
        orderId: "SIT-1811-7741",
        placedAt: "18 Nov 2026, 02:30 PM",
        etaFormatted: "Delivered",
        status: "Delivered",
        invoiceNumber: "INV-SIT-1811-7741",
        courierName: "BlueDart Express",
        awb: "BD612093418IN",
        deliveredAt: new Date(now - 2 * dayMs).toISOString(),
        daysSinceDelivery: 2,
        reviewRequestSent: false,
        paymentLabel: "UPI",
        paymentMethod: "upi",
        total: 1799,
        address: { name: "Meera Kulkarni", phone: "9822098765", line1: "72 Prabhat Road, Deccan", city: "Pune", state: "Maharashtra", pincode: "411004", type: "Home" },
        items: [{ id: "sitara-aa-01", name: "Ruhani Flared Mulmul Anarkali Kurti", price: 1799, size: "M", colour: "Rosewood Maroon", qty: 1, image: "images/anarkali-mulmul.jpg" }]
      },
      {
        orderId: "SIT-0911-3120",
        placedAt: "09 Nov 2026, 06:10 PM",
        etaFormatted: "Delivered",
        status: "Delivered",
        invoiceNumber: "INV-SIT-0911-3120",
        deliveredAt: new Date(now - 12 * dayMs).toISOString(),
        daysSinceDelivery: 12,
        reviewRequestSent: true,
        paymentLabel: "Net Banking (HDFC)",
        paymentMethod: "netbanking",
        total: 899,
        address: { name: "Ananya Sharma", phone: "9876543210", line1: "402 Lotus Residency, MI Road", city: "Jaipur", state: "Rajasthan", pincode: "302001", type: "Home" },
        items: [{ id: "sitara-dc-01", name: "Meera Indigo Block-Print Cotton Kurti", price: 899, size: "M", colour: "Indigo Maroon", qty: 1, image: "images/daily-cotton.jpg" }]
      }
    ];
  }

  function getDaysSinceDelivery(order) {
    if (order && order.deliveredAt) {
      const diff = Date.now() - new Date(order.deliveredAt).getTime();
      return Math.max(0, Math.floor(diff / 86400000));
    }
    return typeof order.daysSinceDelivery === "number" ? order.daysSinceDelivery : 0;
  }

  function loadOrders() {
    const stored = readJsonStorage(STORAGE_ORDERS_KEY, null);
    if (Array.isArray(stored) && stored.length > 0) return stored;
    const seeded = getDefaultSeededOrders();
    writeJsonStorage(STORAGE_ORDERS_KEY, seeded);
    return seeded;
  }

  function saveOrders(list) {
    writeJsonStorage(STORAGE_ORDERS_KEY, list);
  }

  function loadReturns() {
    const stored = readJsonStorage(STORAGE_RETURNS_KEY, null);
    if (Array.isArray(stored)) return stored;
    const defaults = [
      {
        requestId: "RET-4590",
        orderId: "SIT-1911-3012",
        customer: "Kavya Menon",
        item: "Meera Indigo Block-Print Cotton Kurti (S)",
        productId: "sitara-dc-01",
        qty: 1,
        type: "Return for Refund",
        reason: "Ordered wrong colour",
        amount: 899,
        status: "Refunded",
        restocked: true
      }
    ];
    writeJsonStorage(STORAGE_RETURNS_KEY, defaults);
    return defaults;
  }

  function saveReturns(list) {
    writeJsonStorage(STORAGE_RETURNS_KEY, list);
  }

  function loadAdminAlerts() {
    const stored = readJsonStorage(STORAGE_ALERTS_KEY, null);
    if (Array.isArray(stored)) return stored;
    const defaults = [
      {
        id: "alert-cod-seed",
        type: "cod",
        orderId: "SIT-2611-7105",
        title: "COD Order #SIT-2611-7105 needs confirmation",
        detail: "Riya Malhotra (New Delhi) \u2022 \u20B93,299",
        createdAt: "26 Nov 2026, 09:40 AM",
        read: false
      }
    ];
    writeJsonStorage(STORAGE_ALERTS_KEY, defaults);
    return defaults;
  }

  function pushAdminAlert(alert) {
    const list = loadAdminAlerts();
    list.unshift({
      id: `alert-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      createdAt: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
      read: false,
      ...alert
    });
    writeJsonStorage(STORAGE_ALERTS_KEY, list.slice(0, 25));
  }

  function dismissAdminAlert(alertId) {
    const list = loadAdminAlerts().filter((a) => a.id !== alertId);
    writeJsonStorage(STORAGE_ALERTS_KEY, list);
  }

  function loadCustomerMessages() {
    const stored = readJsonStorage(STORAGE_MESSAGES_KEY, null);
    return Array.isArray(stored) ? stored : [];
  }

  function pushCustomerMessage(msg) {
    const list = loadCustomerMessages();
    list.unshift({
      id: `msg-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      sentAt: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
      ...msg
    });
    writeJsonStorage(STORAGE_MESSAGES_KEY, list.slice(0, 40));
  }

  function adjustProductStock(productId, delta) {
    const prod = PRODUCTS.find((p) => p.id === productId);
    if (!prod) return null;
    const nextStock = Math.max(0, Number(prod.stock || 0) + Number(delta));
    prod.stock = nextStock;
    writeJsonStorage(STORAGE_ADMIN_PRODUCTS_KEY, PRODUCTS);
    if (delta < 0 && nextStock <= 5) {
      pushAdminAlert({
        type: "stock",
        productId: prod.id,
        title: `Low stock alert: ${prod.name}`,
        detail: `Only ${nextStock} unit(s) remaining after recent order.`
      });
    }
    return nextStock;
  }

  function placeSitaraOrder(orderRecord) {
    const isCod = orderRecord.paymentMethod === "cod" || /cod/i.test(orderRecord.paymentLabel || "");
    const initialStatus = isCod ? "Needs confirmation" : "Placed";
    const fullOrder = {
      ...orderRecord,
      status: initialStatus,
      reviewRequestSent: false
    };

    // 1. Reduce stock automatically for every ordered item
    (fullOrder.items || []).forEach((item) => {
      adjustProductStock(item.id, -Math.max(1, Number(item.qty || 1)));
    });

    // 2. Save order
    const orders = loadOrders();
    orders.unshift(fullOrder);
    saveOrders(orders);
    writeJsonStorage("sitara_last_order_v1", fullOrder);

    // 3. Push Admin Order Alert
    const custName = (fullOrder.address && fullOrder.address.name) || "Customer";
    const custCity = (fullOrder.address && fullOrder.address.city) || "India";
    pushAdminAlert({
      type: isCod ? "cod" : "order",
      orderId: fullOrder.orderId,
      title: isCod
        ? `COD Order #${fullOrder.orderId} needs confirmation`
        : `New Order Alert: #${fullOrder.orderId}`,
      detail: `${custName} (${custCity}) \u2022 ${formatRupees(fullOrder.total)} \u2022 ${fullOrder.paymentLabel}`
    });

    // 4. Customer Confirmation Message (WhatsApp + Email)
    trackAnalyticsEvent("purchase", {
      transaction_id: fullOrder.orderId,
      currency: "INR",
      value: fullOrder.total
    });
    const firstItem = fullOrder.items && fullOrder.items[0] ? fullOrder.items[0].name : "Sitara Kurti";
    pushCustomerMessage({
      orderId: fullOrder.orderId,
      event: isCod ? "COD Order Pending Confirmation" : "Order Confirmation",
      channels: ["WhatsApp", "Email"],
      recipient: fullOrder.contact || (fullOrder.address && fullOrder.address.phone) || custName,
      whatsappText: isCod
        ? `Namaste ${custName}! Your COD order #${fullOrder.orderId} (${firstItem}, ${formatRupees(fullOrder.total)}) is received and awaiting quick confirmation from our team.`
        : `Namaste ${custName}! Your Sitara order #${fullOrder.orderId} (${firstItem}) for ${formatRupees(fullOrder.total)} is confirmed! Est. delivery: ${fullOrder.etaFormatted}. Track: track.html?orderId=${fullOrder.orderId}`,
      emailSubject: isCod
        ? `COD Order Received (Needs Confirmation) \u2014 #${fullOrder.orderId}`
        : `Sitara Order Confirmed \u2014 #${fullOrder.orderId}`
    });

    return fullOrder;
  }

  function confirmCodOrder(orderId) {
    const orders = loadOrders();
    const order = orders.find((o) => o.orderId === orderId);
    if (!order) return null;
    order.status = "Placed";
    saveOrders(orders);

    const custName = (order.address && order.address.name) || "Customer";
    const firstItem = order.items && order.items[0] ? order.items[0].name : "Sitara Kurti";
    pushCustomerMessage({
      orderId: order.orderId,
      event: "COD Confirmed & Order Placed",
      channels: ["WhatsApp", "Email"],
      recipient: (order.address && order.address.phone) || custName,
      whatsappText: `Namaste ${custName}! Your COD order #${order.orderId} (${firstItem}) is confirmed and queued for packing. Track: track.html?orderId=${order.orderId}`,
      emailSubject: `COD Order Confirmed \u2014 #${order.orderId}`
    });
    return order;
  }

  function markOrderPacked(orderId) {
    const orders = loadOrders();
    const order = orders.find((o) => o.orderId === orderId);
    if (!order) return null;
    order.status = "Packed";
    order.invoiceNumber = order.invoiceNumber || `INV-${order.orderId}`;
    order.invoiceGeneratedAt = new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
    saveOrders(orders);
    return order;
  }

  function shipOrderWithTracking(orderId, courierName, awb) {
    const orders = loadOrders();
    const order = orders.find((o) => o.orderId === orderId);
    if (!order) return null;
    order.status = "Shipped";
    order.courierName = courierName || "BlueDart Express";
    order.awb = awb || `BD${Math.floor(100000000 + Math.random() * 899999999)}IN`;
    order.trackingUrl = `track.html?orderId=${encodeURIComponent(order.orderId)}`;
    saveOrders(orders);

    const custName = (order.address && order.address.name) || "Customer";
    pushCustomerMessage({
      orderId: order.orderId,
      event: "Order Shipped (Tracking)",
      channels: ["WhatsApp", "Email"],
      recipient: (order.address && order.address.phone) || custName,
      whatsappText: `Good news, ${custName}! Your Sitara order #${order.orderId} has shipped via ${order.courierName}. AWB: ${order.awb}. Track live: track.html?orderId=${order.orderId}`,
      emailSubject: `Your Sitara Order #${order.orderId} Has Shipped via ${order.courierName}`
    });
    return order;
  }

  function markOrderDelivered(orderId) {
    const orders = loadOrders();
    const order = orders.find((o) => o.orderId === orderId);
    if (!order) return null;
    order.status = "Delivered";
    order.deliveredAt = new Date().toISOString();
    order.daysSinceDelivery = 0;
    order.returnWindowEndsAt = new Date(Date.now() + 7 * 86400000).toISOString();
    order.reviewRequestSent = false;
    saveOrders(orders);

    const custName = (order.address && order.address.name) || "Customer";
    const firstItem = order.items && order.items[0] ? order.items[0].name : "Sitara Kurti";
    pushCustomerMessage({
      orderId: order.orderId,
      event: "Order Delivered (7-Day Return Window Started)",
      channels: ["WhatsApp", "Email"],
      recipient: (order.address && order.address.phone) || custName,
      whatsappText: `Delivered! Namaste ${custName}, your Sitara order #${order.orderId} (${firstItem}) has arrived. Your 7-day easy return/exchange window starts today.`,
      emailSubject: `Delivered: Your Sitara Order #${order.orderId}`
    });
    return order;
  }

  function runLifecycleAutomations() {
    const orders = loadOrders();
    let changed = false;
    let sentCount = 0;

    orders.forEach((order) => {
      if (order.status === "Delivered" && !order.reviewRequestSent) {
        const days = getDaysSinceDelivery(order);
        order.daysSinceDelivery = days;
        if (days >= 3) {
          order.reviewRequestSent = true;
          changed = true;
          sentCount += 1;
          const custName = (order.address && order.address.name) || "Customer";
          const firstItem = order.items && order.items[0] ? order.items[0] : { id: "sitara-ks-01", name: "Sitara Kurti" };
          pushCustomerMessage({
            orderId: order.orderId,
            event: "Review Request (3 Days Post-Delivery)",
            channels: ["WhatsApp", "Email"],
            recipient: (order.address && order.address.phone) || custName,
            whatsappText: `Namaste ${custName}! How are you loving your ${firstItem.name}? Share a review at product.html?id=${firstItem.id}#pdp-reviews and enjoy 10% off with code FESTIVE10.`,
            emailSubject: `How did your ${firstItem.name} fit? Share a review & get 10% off`
          });
        }
      }
    });

    if (changed) saveOrders(orders);
    return sentCount;
  }

  function simulateThreeDaysAfterDelivery(orderId) {
    const orders = loadOrders();
    const order = orders.find((o) => o.orderId === orderId);
    if (!order) return 0;
    order.deliveredAt = new Date(Date.now() - 3 * 86400000 - 60000).toISOString();
    order.daysSinceDelivery = 3;
    order.reviewRequestSent = false;
    saveOrders(orders);
    return runLifecycleAutomations();
  }

  function createReturnRequest(orderId, { type, newSize, reason, notes }) {
    const orders = loadOrders();
    const order = orders.find((o) => o.orderId === orderId);
    if (!order) return null;

    const requestId = `RET-${Math.floor(1000 + Math.random() * 9000)}`;
    order.returnRequest = { requestId, type, newSize, reason, notes };
    saveOrders(orders);

    const firstItem = order.items && order.items[0] ? order.items[0] : { id: "sitara-ks-01", name: "Sitara Kurti", size: "M", qty: 1 };
    const returns = loadReturns();
    returns.unshift({
      requestId,
      orderId: order.orderId,
      customer: (order.address && order.address.name) || "Sitara Customer",
      item: `${firstItem.name} (${firstItem.size})`,
      productId: firstItem.id,
      qty: firstItem.qty || 1,
      type,
      reason,
      amount: order.total,
      status: "Pending Pickup",
      restocked: false
    });
    saveReturns(returns);

    pushAdminAlert({
      type: "return",
      orderId: order.orderId,
      title: `${type} Request ${requestId}`,
      detail: `Order #${order.orderId} \u2022 ${reason}`
    });
    return requestId;
  }

  function completeReturnRequest(requestId) {
    const returns = loadReturns();
    const ret = returns.find((r) => r.requestId === requestId);
    if (!ret) return null;
    ret.status = ret.type === "Exchange Size" ? "Exchanged" : "Refunded";
    let restockedUnits = 0;
    if (!ret.restocked && ret.productId) {
      const qty = Math.max(1, Number(ret.qty || 1));
      adjustProductStock(ret.productId, qty);
      ret.restocked = true;
      restockedUnits = qty;
    }
    saveReturns(returns);
    return { ret, restockedUnits };
  }

  // =========================================================
  // Site-Wide CMS Store & Live Hydrator (Header, Menu, Footer & All Pages)
  // =========================================================
  const DEFAULT_CMS = {
    header: {
      brandName: "Sitara",
      searchPlaceholder: "Search kurtis, fabrics, colours...",
      showOfferSlider: true,
      showAccountIcon: true,
      showWishlistIcon: true,
      whatsappEnabled: true,
      whatsappNumber: "919876543210",
      whatsappGreeting: "Namaste! Need help choosing a size (S\u2013XXL), fabric care advice, or tracking an order?"
    },
    navItems: [
      { label: "Daily / Casual Wear Kurtis", href: "category.html?category=Daily%20%2F%20Casual%20Wear%20Kurtis", category: "Daily / Casual Wear Kurtis", accent: false },
      { label: "Anarkali & A-line Kurtis", href: "category.html?category=Anarkali%20%26%20A-line%20Kurtis", category: "Anarkali & A-line Kurtis", accent: false },
      { label: "Kurti Sets", href: "category.html?category=Kurti%20Sets%20(Kurti%20%2B%20Pant%20%2B%20Dupatta)", category: "Kurti Sets (Kurti + Pant + Dupatta)", accent: false },
      { label: "Party / Festive Wear", href: "category.html?category=Party%20%2F%20Festive%20Wear", category: "Party / Festive Wear", accent: true },
      { label: "Plus Size Kurtis", href: "category.html?category=Plus%20Size%20Kurtis", category: "Plus Size Kurtis", accent: false }
    ],
    footer: {
      tagline: "Modern Indian kurtis woven in breathable natural fabrics, celebrating craft, colour, and everyday confidence in sizes S to XXL.",
      copyright: "\u00A9 2026 Sitara Ethnic Wear India. All rights reserved.",
      instagramUrl: "https://instagram.com",
      facebookUrl: "https://facebook.com",
      pinterestUrl: "https://pinterest.com",
      youtubeUrl: "https://youtube.com",
      showPayments: true
    },
    commerce: {
      freeShippingThreshold: 999,
      shippingFee: 79,
      expressFee: 149
    },
    pages: {
      home: {
        heroEyebrow: "Autumn / Festive Edit \u201926",
        heroTitle: "Timeless Kurtis, Crafted for Every Moment",
        heroSubtitle: "From breathable handblock cottons for sunlit mornings to Chanderi & zardozi sets for festive evenings \u2014 tailored thoughtfully in sizes S to XXL.",
        heroCtaText: "Shop Now",
        heroCtaLink: "#new-arrivals",
        heroImage: "images/hero-sitara.jpg",
        heroMobileImage: "",
        categoriesTitle: "Shop by Category",
        categoriesSubtitle: "Five signature silhouettes designed for everyday grace, celebratory evenings, and effortless comfort.",
        categoryCards: [
          { name: "Daily / Casual Wear Kurtis", meta: "Pure Cotton & Modal \u2192", image: "images/daily-cotton.jpg", mobileImage: "", href: "category.html?category=Daily%20%2F%20Casual%20Wear%20Kurtis" },
          { name: "Anarkali & A-line Kurtis", meta: "Flared Mulmul & Kalidar \u2192", image: "images/anarkali-mulmul.jpg", mobileImage: "", href: "category.html?category=Anarkali%20%26%20A-line%20Kurtis" },
          { name: "Kurti Sets (Kurti + Pant + Dupatta)", meta: "3-Piece Ensembles \u2192", image: "images/kurti-set-maroon.jpg", mobileImage: "", href: "category.html?category=Kurti%20Sets%20(Kurti%20%2B%20Pant%20%2B%20Dupatta)" },
          { name: "Party / Festive Wear", meta: "Velvet, Organza & Zari \u2192", image: "images/party-velvet.jpg", mobileImage: "", href: "category.html?category=Party%20%2F%20Festive%20Wear" },
          { name: "Plus Size Kurtis", meta: "Flattering Fits up to XXL \u2192", image: "images/plus-size-plum.jpg", mobileImage: "", href: "category.html?category=Plus%20Size%20Kurtis" }
        ],
        newArrivalsTitle: "New Arrivals",
        newArrivalsSubtitle: "Handcrafted silhouettes newly added in sizes S to XXL.",
        bestsellersTitle: "Bestsellers",
        bestsellersSubtitle: "Our most-loved kurtis and 3-piece sets worn across India.",
        offerTag: "Offer of the Week",
        offerTitle: "Flat 25% Off on Handcrafted 3-Piece Kurti Sets",
        offerText: "Elevate your festive & work wardrobe with our Chanderi and Lucknowi Chikankari sets (Kurti + Tailored Pant + Sheer Dupatta). Valid this week only.",
        offerCtaText: "Shop Kurti Sets",
        offerCode: "SITARA25",
        offerImage: "images/chikankari-set.jpg",
        offerMobileImage: "",
        instaImages: [
          "images/daily-cotton.jpg",
          "images/anarkali-mulmul.jpg",
          "images/kurti-set-maroon.jpg",
          "images/party-velvet.jpg",
          "images/gold-aline.jpg",
          "images/plus-size-plum.jpg"
        ],
        instaMobileImages: ["", "", "", "", "", ""],
        reviewsTitle: "Customer Reviews",
        newsletterTitle: "Unlock \u20B9300 Off Your First Kurti Order",
        newsletterSubtitle: "Get early access to festive drops, restock alerts, and private offers on Email or WhatsApp."
      },
      category: {
        titleAll: "All Kurtis",
        subtitleAll: "Handcrafted women's kurtis tailored in sizes S to XXL."
      },
      product: {
        fitNote: "Model is 5\u20196\u201D and wears size M. Tailored for a relaxed Indian silhouette.",
        taxNote: "Inclusive of all taxes \u2022 Free shipping above \u20B9999",
        returnPolicyText: "Easy 7-day hassle-free exchange and return across India. Items must be unworn, unwashed, and have original Sitara tags intact. Reverse pickup is free for all size exchanges.",
        ctlTitle: "Complete the Look",
        ymalTitle: "You May Also Like"
      },
      cart: {
        title: "Your Shopping Bag",
        emptyTitle: "Your Sitara bag is empty",
        emptyText: "Explore breathable cottons, flared mulmul Anarkalis, and festive Chanderi sets tailored in sizes S to XXL."
      },
      checkout: {
        step1Title: "Contact & Shipping Address",
        step2Title: "Choose Delivery Speed",
        step3Title: "Payment Method"
      },
      track: {
        title: "Track Your Order",
        subtitle: "Enter your Sitara Order ID to view live dispatch status, courier details, and estimated delivery."
      },
      about: {
        eyebrow: "Our Craft & Story",
        title: "Woven in Heritage, Tailored for Today",
        subtitle: "Born in Jaipur, Sitara celebrates Indian women\u2019s everyday elegance through breathable natural fabrics and inclusive sizing from S to XXL.",
        storyTitle: "Why We Started Sitara",
        storyPara1: "Sitara began with a simple observation: Indian women shouldn\u2019t have to choose between ornate festive wear that feels heavy and everyday kurtis that lose shape after two washes.",
        storyPara2: "Working directly with master block-printers in Sanganer, chikankari artisans in Lucknow, and Chanderi weavers, we craft kurtis that breathe through humid summers and shine softly at evening gatherings."
      },
      contact: {
        eyebrow: "We\u2019re Here to Help",
        title: "Contact Sitara",
        subtitle: "Questions about sizing, orders, bridal/festive styling, or returns? Reach out below or message our stylists directly on WhatsApp.",
        companyName: "Sitara Ethnic Wear Pvt. Ltd.",
        address: "Plot 42, Johari Courtyard, C-Scheme, Jaipur, Rajasthan \u2013 302001, India",
        email: "care@sitara.in",
        phone: "+91 141 402 8890",
        hours: "Mon\u2013Sat, 10:00 AM \u2013 7:00 PM IST"
      },
      faq: {
        title: "Frequently Asked Questions",
        subtitle: "Everything you need to know about Sitara sizing, fabrics, shipping, COD, and 7-day returns.",
        items: [
          { q: "How do I pick my right Sitara kurti size (S to XXL)?", a: "Every Sitara product page includes an interactive Size Guide with chest, waist, and length measurements in both inches and centimetres. If you fall between two sizes, we suggest sizing up for a relaxed cotton drape." },
          { q: "Do you offer Cash on Delivery (COD) and free shipping?", a: "Yes! Shipping is FREE across India on orders above \u20B9999 (flat \u20B979 below \u20B9999). COD is available on most Indian pincodes up to \u20B915,000, and you can pay via cash or UPI scan at delivery." },
          { q: "How long does delivery take across India?", a: "Orders ship from our Jaipur atelier within 24 hours. Metro cities receive orders in 2\u20134 business days, and other serviceable pin codes in 4\u20136 business days. Express Air Dispatch arrives in 1\u20132 days." },
          { q: "What is your 7-day Return & Size Exchange policy?", a: "You can request a free size exchange or refund within 7 days of delivery directly from My Account \u2192 My Orders, provided the kurti is unworn with original tags intact." },
          { q: "How should I wash cotton, mulmul, and Chanderi kurtis?", a: "Pure cotton and mulmul kurtis can be gently hand-washed separately in cold water using mild detergent and dried in shade. For Silk Velvet, Organza, and Chanderi zari pieces, we recommend dry cleaning." }
        ]
      },
      shippingPolicy: {
        title: "Shipping Policy",
        subtitle: "Fast, tracked shipping across 24,000+ Indian pin codes via BlueDart & Delhivery.",
        body: "Shipping Charges:\n- Free Standard Shipping on all orders of \u20B9999 or above across India.\n- A flat \u20B979 shipping fee applies on orders below \u20B9999.\n- Express Air Dispatch (1\u20132 business days): Available at checkout for \u20B9149.\n\nDispatch & Delivery:\nAll ready-to-ship kurtis are quality-checked and dispatched from our Jaipur atelier within 24 business hours.\n- Metro Cities: 2\u20134 business days\n- Rest of India: 4\u20136 business days"
      },
      returnPolicy: {
        title: "Return & Refund Policy",
        subtitle: "7-day easy returns & complimentary size exchanges across India.",
        body: "7-Day Return & Exchange Window:\nYou can raise a Return or Size Exchange request within 7 days of delivery from your My Account dashboard.\n\nEligibility:\n- Garments must be unworn, unwashed, unaltered, and returned with original tags intact.\n- Free reverse pickup within 48 hours.\n\nRefund Timelines:\n- Prepaid Orders: Refunded within 5\u20137 business days.\n- Cash on Delivery (COD): Instant refund via UPI / NEFT bank transfer link."
      },
      privacyPolicy: {
        title: "Privacy Policy",
        subtitle: "How Sitara Ethnic Wear India collects, uses, and protects your personal information.",
        body: "Information We Collect:\nWe collect your name, Indian mobile number, email address, delivery address, and order history solely to fulfill your purchases.\n\nPayment Security:\nAll online payments are processed over SSL-encrypted gateways compliant with RBI and PCI-DSS guidelines.\n\nYour Rights:\nUnder the Digital Personal Data Protection (DPDP) Act, you may request access, correction, or deletion of your data by emailing care@sitara.in."
      },
      terms: {
        title: "Terms & Conditions",
        subtitle: "Terms governing your use of Sitara Ethnic Wear India\u2019s online storefront.",
        body: "Pricing & Taxes:\nAll prices displayed on Sitara are in Indian Rupees (\u20B9) and are inclusive of GST.\n\nHandcrafted Variation:\nMinor variations in handblock printing, chikankari, and natural dyes are hallmarks of authentic craftsmanship.\n\nGoverning Law:\nThese terms are governed by the laws of India, with jurisdiction in Jaipur, Rajasthan."
      }
    }
  };

  function deepMergeCms(base, custom) {
    if (!custom || typeof custom !== "object") return JSON.parse(JSON.stringify(base));
    const out = Array.isArray(base) ? [...base] : { ...base };
    Object.keys(custom).forEach((key) => {
      if (Array.isArray(custom[key])) {
        out[key] = custom[key];
      } else if (custom[key] && typeof custom[key] === "object" && base[key] && typeof base[key] === "object" && !Array.isArray(base[key])) {
        out[key] = deepMergeCms(base[key], custom[key]);
      } else if (custom[key] !== undefined) {
        out[key] = custom[key];
      }
    });
    return out;
  }

  function loadCms() {
    const stored = readJsonStorage(STORAGE_CMS_KEY, null);
    return deepMergeCms(DEFAULT_CMS, stored);
  }

  function saveCms(cms) {
    return writeJsonStorage(STORAGE_CMS_KEY, cms);
  }

  function resetCms() {
    try {
      window.localStorage.removeItem(STORAGE_CMS_KEY);
    } catch {
      // Ignore storage error
    }
    return JSON.parse(JSON.stringify(DEFAULT_CMS));
  }

  const activeCms = loadCms();
  if (activeCms.commerce) {
    FREE_SHIPPING_THRESHOLD = Number(activeCms.commerce.freeShippingThreshold) || 999;
    SHIPPING_FEE = Number(activeCms.commerce.shippingFee) || 79;
  }

  const MOBILE_VIEW_QUERY = window.matchMedia ? window.matchMedia("(max-width: 767px)") : null;

  function resolveResponsiveImage(desktopSrc, mobileSrc) {
    if (mobileSrc && MOBILE_VIEW_QUERY && MOBILE_VIEW_QUERY.matches) {
      return mobileSrc;
    }
    return desktopSrc;
  }

  function applyCmsToCurrentPage(force = false) {
    const cms = loadCms();
    const path = (window.location.pathname || "").toLowerCase();
    const isAdminPage = path.endsWith("admin.html") || path === "/admin" || path === "/admin/";
    if (isAdminPage) return;

    // 1. Global Header & Brand
    document.querySelectorAll(".brand-mark__text").forEach((el) => {
      el.textContent = cms.header.brandName || "Sitara";
    });
    const searchEl = document.getElementById("search-input");
    if (searchEl && cms.header.searchPlaceholder) {
      searchEl.placeholder = cms.header.searchPlaceholder;
    }
    const offerSliderEl = document.getElementById("offer-slider");
    if (offerSliderEl) {
      offerSliderEl.hidden = cms.header.showOfferSlider === false;
    }
    const accBtn = document.getElementById("account-btn");
    if (accBtn) accBtn.hidden = cms.header.showAccountIcon === false;
    const wishBtn = document.getElementById("wishlist-btn");
    if (wishBtn) wishBtn.hidden = cms.header.showWishlistIcon === false;

    // 2. Global Navigation Menu
    const catListEl = document.getElementById("category-list");
    if (catListEl && Array.isArray(cms.navItems)) {
      catListEl.innerHTML = "";
      cms.navItems.forEach((item) => {
        const li = document.createElement("li");
        li.className = "category-list__item";
        const a = document.createElement("a");
        a.href = item.href || "category.html";
        a.className = item.accent ? "category-link category-link--accent" : "category-link";
        if (item.category) a.dataset.category = item.category;
        a.textContent = item.label;
        li.appendChild(a);
        catListEl.appendChild(li);
      });
    }

    // 3. Global Footer
    const footerEl = document.getElementById("site-footer");
    if (footerEl) {
      const copyEl = footerEl.querySelector(".footer-brand__copy");
      if (copyEl && cms.footer.tagline) copyEl.textContent = cms.footer.tagline;
      const bottomSpan = footerEl.querySelector(".footer-bottom > span");
      if (bottomSpan && cms.footer.copyright) {
        if (path.endsWith("index.html") || path === "/" || path === "") {
          bottomSpan.innerHTML = `${cms.footer.copyright} &bull; <a href="admin.html" style="color:var(--gold-soft);text-decoration:underline;">Store Admin</a>`;
        } else {
          bottomSpan.textContent = cms.footer.copyright;
        }
      }
      const socialLinks = footerEl.querySelectorAll(".footer-social__link");
      if (socialLinks[0] && cms.footer.instagramUrl) socialLinks[0].href = cms.footer.instagramUrl;
      if (socialLinks[1] && cms.footer.facebookUrl) socialLinks[1].href = cms.footer.facebookUrl;
      if (socialLinks[2] && cms.footer.pinterestUrl) socialLinks[2].href = cms.footer.pinterestUrl;
      if (socialLinks[3] && cms.footer.youtubeUrl) socialLinks[3].href = cms.footer.youtubeUrl;
      const payEl = footerEl.querySelector(".footer-payments");
      if (payEl) payEl.hidden = cms.footer.showPayments === false;
    }

    // 4. Page-Specific Content
    const hasCustomCms = Boolean(readJsonStorage(STORAGE_CMS_KEY, null));
    if (!force && !hasCustomCms) return;

    // Home Page (index.html)
    const heroTitle = document.querySelector(".hero__title");
    if (heroTitle && cms.pages.home) {
      const h = cms.pages.home;
      const heroEyebrow = document.querySelector(".hero__eyebrow");
      const heroSub = document.querySelector(".hero__subtitle");
      const heroBtn = document.querySelector(".hero__actions .btn--primary");
      const heroImg = document.querySelector(".hero__media img");
      if (heroEyebrow) heroEyebrow.textContent = h.heroEyebrow;
      heroTitle.textContent = h.heroTitle;
      if (heroSub) heroSub.textContent = h.heroSubtitle;
      if (heroBtn) {
        heroBtn.textContent = h.heroCtaText;
        heroBtn.setAttribute("href", h.heroCtaLink || "#new-arrivals");
      }
      if (heroImg && h.heroImage) heroImg.src = resolveResponsiveImage(h.heroImage, h.heroMobileImage);

      const catTitle = document.getElementById("categories-heading");
      const catSub = document.querySelector("#categories .section__subtitle");
      if (catTitle) catTitle.textContent = h.categoriesTitle;
      if (catSub) catSub.textContent = h.categoriesSubtitle;

      const catCards = document.querySelectorAll("#categories .category-card");
      if (Array.isArray(h.categoryCards)) {
        catCards.forEach((card, i) => {
          const c = h.categoryCards[i];
          if (!c) return;
          const nameEl = card.querySelector(".category-card__name");
          const metaEl = card.querySelector(".category-card__meta");
          const imgEl = card.querySelector("img");
          if (nameEl) nameEl.textContent = c.name;
          if (metaEl) metaEl.textContent = c.meta;
          if (imgEl && c.image) imgEl.src = resolveResponsiveImage(c.image, c.mobileImage);
          if (c.href) card.setAttribute("href", c.href);
        });
      }

      const naHead = document.getElementById("new-arrivals-heading");
      const naSub = document.querySelector("#new-arrivals .section__subtitle");
      if (naHead) naHead.textContent = h.newArrivalsTitle;
      if (naSub) naSub.textContent = h.newArrivalsSubtitle;

      const bsHead = document.getElementById("bestsellers-heading");
      const bsSub = document.querySelector("#bestsellers .section__subtitle");
      if (bsHead) bsHead.textContent = h.bestsellersTitle;
      if (bsSub) bsSub.textContent = h.bestsellersSubtitle;

      const owTag = document.querySelector("#offer-of-the-week .offer-banner__tag");
      const owHead = document.getElementById("offer-week-heading");
      const owText = document.querySelector("#offer-of-the-week .offer-banner__text");
      const owBtn = document.querySelector("#offer-of-the-week .btn--gold");
      const owCopy = document.getElementById("copy-promo-btn");
      const owImg = document.querySelector("#offer-of-the-week .offer-banner__media img");
      if (owTag) owTag.textContent = h.offerTag;
      if (owHead) owHead.textContent = h.offerTitle;
      if (owText) owText.textContent = h.offerText;
      if (owBtn) owBtn.textContent = h.offerCtaText;
      if (owImg && h.offerImage) owImg.src = resolveResponsiveImage(h.offerImage, h.offerMobileImage);
      if (owCopy && h.offerCode) {
        owCopy.dataset.code = h.offerCode;
        owCopy.textContent = `Code: ${h.offerCode} \u2022 Copy`;
      }

      const instaImgs = document.querySelectorAll("#instagram .insta-tile img");
      if (Array.isArray(h.instaImages)) {
        instaImgs.forEach((imgEl, i) => {
          if (h.instaImages[i]) {
            const mSrc = Array.isArray(h.instaMobileImages) ? h.instaMobileImages[i] : "";
            imgEl.src = resolveResponsiveImage(h.instaImages[i], mSrc);
          }
        });
      }

      const revHead = document.getElementById("reviews-heading");
      if (revHead) revHead.textContent = h.reviewsTitle;

      const nlHead = document.getElementById("newsletter-heading");
      const nlSub = document.querySelector("#newsletter .section__subtitle");
      if (nlHead) nlHead.textContent = h.newsletterTitle;
      if (nlSub) nlSub.textContent = h.newsletterSubtitle;
    }

    // Category Page
    if (path.endsWith("category.html") && cms.pages.category) {
      const params = new URLSearchParams(window.location.search);
      if (!params.get("category")) {
        const plpT = document.getElementById("plp-title");
        const plpS = document.getElementById("plp-subtitle");
        if (plpT) plpT.textContent = cms.pages.category.titleAll;
        if (plpS) plpS.textContent = cms.pages.category.subtitleAll;
      }
    }

    // Product Detail Page
    if (path.endsWith("product.html") && cms.pages.product) {
      const p = cms.pages.product;
      const fitEl = document.querySelector(".pdp-fit-note");
      const taxEl = document.querySelector(".pdp-tax-note");
      const retPanel = document.getElementById("acc-returns");
      const ctlHead = document.getElementById("ctl-heading");
      const ymalHead = document.getElementById("ymal-heading");
      if (fitEl) fitEl.textContent = p.fitNote;
      if (taxEl) taxEl.textContent = p.taxNote;
      if (retPanel) retPanel.textContent = p.returnPolicyText;
      if (ctlHead) ctlHead.textContent = p.ctlTitle;
      if (ymalHead) ymalHead.textContent = p.ymalTitle;
    }

    // Cart Page
    if (path.endsWith("cart.html") && cms.pages.cart) {
      const ct = document.getElementById("cart-page-title");
      const et = document.querySelector("#cart-empty .cart-empty__title");
      const ex = document.querySelector("#cart-empty .cart-empty__text");
      if (ct) ct.textContent = cms.pages.cart.title;
      if (et) et.textContent = cms.pages.cart.emptyTitle;
      if (ex) ex.textContent = cms.pages.cart.emptyText;
    }

    // Checkout Page
    if (path.endsWith("checkout.html") && cms.pages.checkout) {
      const s1 = document.getElementById("step1-title");
      const s2 = document.getElementById("step2-title");
      const s3 = document.getElementById("step3-title");
      if (s1) s1.textContent = cms.pages.checkout.step1Title;
      if (s2) s2.textContent = cms.pages.checkout.step2Title;
      if (s3) s3.textContent = cms.pages.checkout.step3Title;
    }

    // Track Page
    if (path.endsWith("track.html") && cms.pages.track) {
      const tt = document.querySelector(".track-lookup-card .section__title");
      const ts = document.querySelector(".track-lookup-card .section__subtitle");
      if (tt) tt.textContent = cms.pages.track.title;
      if (ts) ts.textContent = cms.pages.track.subtitle;
    }

    // About Us Page
    if (path.endsWith("about.html") && cms.pages.about) {
      const a = cms.pages.about;
      const heroEyebrow = document.querySelector(".info-hero .section__eyebrow");
      const heroT = document.querySelector(".info-hero .section__title");
      const heroS = document.querySelector(".info-hero .section__subtitle");
      const stT = document.querySelector(".about-split .section__title");
      const stPs = document.querySelectorAll(".about-split .section__subtitle");
      if (heroEyebrow) heroEyebrow.textContent = a.eyebrow;
      if (heroT) heroT.textContent = a.title;
      if (heroS) heroS.textContent = a.subtitle;
      if (stT) stT.textContent = a.storyTitle;
      if (stPs[0]) stPs[0].textContent = a.storyPara1;
      if (stPs[1]) stPs[1].textContent = a.storyPara2;
    }

    // Contact Us Page
    if (path.endsWith("contact.html") && cms.pages.contact) {
      const c = cms.pages.contact;
      const heroEyebrow = document.querySelector(".info-hero .section__eyebrow");
      const heroT = document.querySelector(".info-hero .section__title");
      const heroS = document.querySelector(".info-hero .section__subtitle");
      if (heroEyebrow) heroEyebrow.textContent = c.eyebrow;
      if (heroT) heroT.textContent = c.title;
      if (heroS) heroS.textContent = c.subtitle;
      const sidePs = document.querySelectorAll(".contact-side-card p");
      if (sidePs[1]) {
        sidePs[1].innerHTML = `<strong>${c.companyName}</strong><br />${c.address}`;
      }
      if (sidePs[2]) {
        sidePs[2].innerHTML = `<strong>Email:</strong> ${c.email}<br /><strong>Phone:</strong> ${c.phone}<br /><strong>Hours:</strong> ${c.hours}`;
      }
    }

    // FAQ Page
    if (path.endsWith("faq.html") && cms.pages.faq) {
      const f = cms.pages.faq;
      const heroT = document.querySelector(".info-hero .section__title");
      const heroS = document.querySelector(".info-hero .section__subtitle");
      if (heroT) heroT.textContent = f.title;
      if (heroS) heroS.textContent = f.subtitle;
      const accWrap = document.querySelector(".info-prose .pdp-accordions");
      if (accWrap && Array.isArray(f.items)) {
        accWrap.innerHTML = "";
        f.items.forEach((item, idx) => {
          const div = document.createElement("div");
          div.className = "pdp-acc-item";
          const panelId = `faq-dyn-${idx}`;
          div.innerHTML = `
            <button type="button" class="pdp-acc-trigger" aria-expanded="${idx === 0 ? "true" : "false"}" aria-controls="${panelId}">
              <span></span>
              <span class="pdp-acc-icon" aria-hidden="true"></span>
            </button>
            <div class="pdp-acc-panel" id="${panelId}" ${idx === 0 ? "" : "hidden"}></div>
          `;
          div.querySelector(".pdp-acc-trigger span").textContent = item.q;
          div.querySelector(".pdp-acc-panel").textContent = item.a;
          div.querySelector(".pdp-acc-trigger").addEventListener("click", (ev) => {
            const btn = ev.currentTarget;
            const p = document.getElementById(panelId);
            const exp = btn.getAttribute("aria-expanded") === "true";
            btn.setAttribute("aria-expanded", String(!exp));
            if (p) p.hidden = exp;
          });
          accWrap.appendChild(div);
        });
      }
    }

    // 4 Policy Pages
    const policyMap = {
      "shipping-policy.html": cms.pages.shippingPolicy,
      "return-policy.html": cms.pages.returnPolicy,
      "privacy-policy.html": cms.pages.privacyPolicy,
      "terms.html": cms.pages.terms
    };
    Object.entries(policyMap).forEach(([file, pData]) => {
      if (path.endsWith(file) && pData) {
        const heroT = document.querySelector(".info-hero .section__title");
        const heroS = document.querySelector(".info-hero .section__subtitle");
        const prose = document.querySelector(".info-prose");
        if (heroT) heroT.textContent = pData.title;
        if (heroS) heroS.textContent = pData.subtitle;
        if (prose && pData.body) {
          prose.innerHTML = "";
          pData.body.split(/\n\n+/).forEach((block) => {
            const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
            if (lines.length === 0) return;
            if (lines[0].endsWith(":")) {
              const h2 = document.createElement("h2");
              h2.textContent = lines[0].slice(0, -1);
              prose.appendChild(h2);
              lines.slice(1).forEach((line) => {
                const p = document.createElement("p");
                p.textContent = line.replace(/^-\s*/, "• ");
                prose.appendChild(p);
              });
            } else {
              const p = document.createElement("p");
              p.textContent = lines.join(" ");
              prose.appendChild(p);
            }
          });
        }
      }
    });
  }

  applyCmsToCurrentPage();

  function removeCoupon() {
    appliedCoupon = "";
    saveCoupon();
    notifyCartChange();
  }

  // =========================================================
  // Toast & Header Badge Helpers
  // =========================================================
  const toastEl = document.getElementById("sitara-toast");
  const cartBadge = document.getElementById("cart-badge");
  const cartBtn = document.getElementById("cart-btn");
  const wishlistBadge = document.getElementById("wishlist-badge");
  const wishlistBtn = document.getElementById("wishlist-btn");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    if (toastTimer !== null) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2600);
  }

  function bumpBadge(el) {
    if (!el) return;
    el.classList.remove("is-bumped");
    void el.offsetWidth;
    el.classList.add("is-bumped");
  }

  function syncHeaderBadges(shouldBump = false) {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartBadge && cartBtn) {
      cartBadge.textContent = String(totalItems);
      cartBtn.setAttribute("aria-label", `Shopping cart, ${totalItems} items`);
      if (shouldBump) bumpBadge(cartBadge);
    }

    const wishCount = wishlist.size;
    if (wishlistBadge) {
      wishlistBadge.textContent = String(wishCount);
      wishlistBadge.hidden = wishCount === 0;
      if (shouldBump && wishCount > 0) bumpBadge(wishlistBadge);
    }
    if (wishlistBtn) {
      wishlistBtn.setAttribute("aria-label", `Wishlist, ${wishCount} saved`);
    }
  }

  function addToCart(product, size, quantity = 1, colourName = product.colour) {
    const qty = Math.max(1, Number(quantity) || 1);
    const existing = cart.find(
      (item) => item.id === product.id && item.size === size && (item.colour || product.colour) === colourName
    );
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        size,
        colour: colourName,
        qty
      });
    }
    saveCart();
    syncHeaderBadges(true);
    cartListeners.forEach((cb) => cb());
    trackAnalyticsEvent("add_to_cart", {
      currency: "INR",
      value: product.price * qty,
      items: [{ item_id: product.id, item_name: product.name, quantity: qty }]
    });
    showToast(`Added ${qty > 1 ? `${qty}x ` : ""}"${product.name}" (Size ${size}) to bag`);
    if (!document.getElementById("cart-items-list")) {
      openMiniCart();
    }
  }

  function toggleWishlist(product, buttonEl) {
    const isNowSaved = !wishlist.has(product.id);
    if (isNowSaved) {
      wishlist.add(product.id);
    } else {
      wishlist.delete(product.id);
    }
    saveWishlist();

    buttonEl.classList.toggle("is-active", isNowSaved);
    buttonEl.setAttribute(
      "aria-label",
      isNowSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
    );

    syncHeaderBadges(true);
    showToast(isNowSaved ? `Saved "${product.name}" to wishlist` : `Removed from wishlist`);
  }

  function createProductCard(product) {
    const discountPct = getDiscountPercent(product.price, product.mrp);
    let selectedSize = product.sizes.includes("M") ? "M" : product.sizes[0];
    const isSaved = wishlist.has(product.id);
    const detailUrl = `product.html?id=${encodeURIComponent(product.id)}`;

    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.productId = product.id;

    // Media wrapper
    const media = document.createElement("div");
    media.className = "product-card__media";

    const imgLink = document.createElement("a");
    imgLink.href = detailUrl;
    imgLink.setAttribute("aria-label", `View ${product.name}`);

    const img = document.createElement("img");
    img.src = resolveResponsiveImage(product.image, product.mobileImage);
    img.alt = `${product.name} in ${product.colour}`;
    img.width = 720;
    img.height = 964;
    img.loading = "lazy";
    img.decoding = "async";
    imgLink.appendChild(img);
    media.appendChild(imgLink);

    if (product.badge) {
      const badge = document.createElement("span");
      badge.className = "product-card__badge";
      badge.textContent = product.badge;
      media.appendChild(badge);
    }

    const wishBtn = document.createElement("button");
    wishBtn.type = "button";
    wishBtn.className = isSaved ? "wishlist-toggle is-active" : "wishlist-toggle";
    wishBtn.setAttribute(
      "aria-label",
      isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
    );
    wishBtn.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.4l-1.35-1.22C5.4 14.42 2 11.34 2 7.5 2 4.42 4.42 2 7.5 2c1.74 0 3.41.81 4.5 2.09C13.09 2.81 14.76 2 16.5 2 19.58 2 22 4.42 22 7.5c0 3.84-3.4 6.92-8.65 11.69L12 20.4z"/></svg>';
    wishBtn.addEventListener("click", () => toggleWishlist(product, wishBtn));
    media.appendChild(wishBtn);

    // Body
    const body = document.createElement("div");
    body.className = "product-card__body";

    const meta = document.createElement("div");
    meta.className = "product-card__meta";
    meta.textContent = `${product.fabric} \u2022 ${product.colour}`;

    const title = document.createElement("h3");
    title.className = "product-card__title";
    const titleLink = document.createElement("a");
    titleLink.href = detailUrl;
    titleLink.textContent = product.name;
    title.appendChild(titleLink);

    const pricing = document.createElement("div");
    pricing.className = "product-card__pricing";

    const priceEl = document.createElement("span");
    priceEl.className = "product-card__price";
    priceEl.textContent = formatRupees(product.price);
    pricing.appendChild(priceEl);

    if (discountPct > 0) {
      const mrpEl = document.createElement("span");
      mrpEl.className = "product-card__mrp";
      mrpEl.textContent = formatRupees(product.mrp);
      pricing.appendChild(mrpEl);

      const discountEl = document.createElement("span");
      discountEl.className = "product-card__discount";
      discountEl.textContent = `${discountPct}% OFF`;
      pricing.appendChild(discountEl);
    }

    // Sizes S - XXL
    const sizesWrap = document.createElement("div");
    sizesWrap.className = "product-card__sizes";
    sizesWrap.setAttribute("role", "group");
    sizesWrap.setAttribute("aria-label", `Select size for ${product.name}`);

    product.sizes.forEach((size) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = size === selectedSize ? "size-pill is-selected" : "size-pill";
      pill.textContent = size;
      pill.setAttribute("aria-pressed", String(size === selectedSize));
      pill.addEventListener("click", () => {
        selectedSize = size;
        sizesWrap.querySelectorAll(".size-pill").forEach((btn) => {
          const active = btn === pill;
          btn.classList.toggle("is-selected", active);
          btn.setAttribute("aria-pressed", String(active));
        });
      });
      sizesWrap.appendChild(pill);
    });

    const quickAddBtn = document.createElement("button");
    quickAddBtn.type = "button";
    quickAddBtn.className = "quick-add-btn";
    quickAddBtn.textContent = "Quick Add";
    quickAddBtn.addEventListener("click", () => addToCart(product, selectedSize));

    body.appendChild(meta);
    body.appendChild(title);
    body.appendChild(pricing);
    body.appendChild(sizesWrap);
    body.appendChild(quickAddBtn);

    card.appendChild(media);
    card.appendChild(body);
    return card;
  }

  // =========================================================
  // Slide-In Mini Cart Drawer (Shared Across All Pages)
  // =========================================================
  let miniCartEls = null;

  function ensureMiniCart() {
    if (miniCartEls) return miniCartEls;

    const backdrop = document.createElement("div");
    backdrop.className = "mini-cart-backdrop";
    backdrop.id = "mini-cart-backdrop";

    const drawer = document.createElement("aside");
    drawer.className = "mini-cart";
    drawer.id = "mini-cart-drawer";
    drawer.setAttribute("role", "dialog");
    drawer.setAttribute("aria-modal", "true");
    drawer.setAttribute("aria-label", "Shopping bag");

    drawer.innerHTML = `
      <div class="mini-cart__head">
        <h2 class="mini-cart__title">Your Bag (<span id="mini-cart-count">0</span>)</h2>
        <button type="button" class="filters-drawer__close" id="mini-cart-close" aria-label="Close bag">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg>
        </button>
      </div>
      <div class="mini-cart__shipping">
        <p class="shipping-meter__text" id="mini-cart-ship-text"></p>
        <div class="shipping-meter__track" aria-hidden="true">
          <div class="shipping-meter__fill" id="mini-cart-ship-fill" style="width:0%"></div>
        </div>
      </div>
      <div class="mini-cart__body" id="mini-cart-body"></div>
      <div class="mini-cart__foot" id="mini-cart-foot">
        <div class="mini-cart__subtotal">
          <span>Subtotal</span>
          <strong id="mini-cart-subtotal">\u20B90</strong>
        </div>
        <div class="mini-cart__cta-grid">
          <a href="cart.html" class="btn btn--outline">View Cart</a>
          <a href="checkout.html" class="btn btn--primary">Checkout</a>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    const closeBtn = drawer.querySelector("#mini-cart-close");
    closeBtn.addEventListener("click", closeMiniCart);
    backdrop.addEventListener("click", closeMiniCart);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        closeMiniCart();
      }
    });

    miniCartEls = {
      backdrop,
      drawer,
      count: drawer.querySelector("#mini-cart-count"),
      shipText: drawer.querySelector("#mini-cart-ship-text"),
      shipFill: drawer.querySelector("#mini-cart-ship-fill"),
      body: drawer.querySelector("#mini-cart-body"),
      foot: drawer.querySelector("#mini-cart-foot"),
      subtotal: drawer.querySelector("#mini-cart-subtotal")
    };

    renderMiniCart();
    return miniCartEls;
  }

  function renderMiniCart() {
    const els = miniCartEls;
    if (!els) return;

    const totals = getCartTotals();
    els.count.textContent = String(totals.itemCount);
    els.subtotal.textContent = formatRupees(totals.subtotal);
    els.shipFill.style.width = `${totals.shippingProgress}%`;

    if (totals.subtotal === 0) {
      els.shipText.innerHTML = `Add <strong>${formatRupees(FREE_SHIPPING_THRESHOLD)}</strong> more for free shipping`;
    } else if (totals.qualifiesFreeShipping) {
      els.shipText.innerHTML = `<strong>Unlocked!</strong> You get FREE Pan-India shipping`;
    } else {
      els.shipText.innerHTML = `Add <strong>${formatRupees(totals.amountForFreeShipping)}</strong> more for free shipping`;
    }

    els.body.innerHTML = "";
    if (cart.length === 0) {
      els.foot.hidden = true;
      els.body.innerHTML = `
        <div class="cart-empty" style="margin:24px 0;padding:32px 16px;">
          <h3 class="cart-empty__title" style="font-size:1.45rem;">Your bag is empty</h3>
          <p class="cart-empty__text" style="margin-bottom:18px;">Add kurtis from our 5 handcrafted collections.</p>
          <a href="category.html" class="btn btn--primary">Continue Shopping</a>
        </div>
      `;
      return;
    }

    els.foot.hidden = false;
    const list = document.createElement("div");
    list.className = "mini-cart__list";

    cart.forEach((item, index) => {
      const prod = getProductById(item.id);
      const row = document.createElement("div");
      row.className = "mini-cart-item";
      row.innerHTML = `
        <a href="product.html?id=${encodeURIComponent(item.id)}" class="mini-cart-item__img">
          <img src="${prod.image}" alt="${item.name}" />
        </a>
        <div>
          <div class="mini-cart-item__top">
            <h4 class="mini-cart-item__name">
              <a href="product.html?id=${encodeURIComponent(item.id)}">${item.name}</a>
            </h4>
            <strong>${formatRupees(item.price * item.qty)}</strong>
          </div>
          <div class="mini-cart-item__meta">Size: ${item.size} &bull; ${item.colour || prod.colour}</div>
          <div class="mini-cart-item__controls">
            <div class="mini-qty">
              <button type="button" data-act="dec" aria-label="Decrease quantity">&minus;</button>
              <span>${item.qty}</span>
              <button type="button" data-act="inc" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="text-action-btn" data-act="remove">Remove</button>
          </div>
          <div class="mini-cart-item__actions">
            <button type="button" class="text-action-btn" data-act="wishlist">Move to Wishlist</button>
          </div>
        </div>
      `;

      row.querySelector('[data-act="dec"]').addEventListener("click", () => updateCartQty(index, -1));
      row.querySelector('[data-act="inc"]').addEventListener("click", () => updateCartQty(index, 1));
      row.querySelector('[data-act="remove"]').addEventListener("click", () => removeFromCart(index));
      row.querySelector('[data-act="wishlist"]').addEventListener("click", () => moveCartItemToWishlist(index));
      list.appendChild(row);
    });

    els.body.appendChild(list);
  }

  function openMiniCart() {
    const els = ensureMiniCart();
    renderMiniCart();
    els.backdrop.classList.add("is-open");
    els.drawer.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeMiniCart() {
    if (!miniCartEls) return;
    miniCartEls.backdrop.classList.remove("is-open");
    miniCartEls.drawer.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  if (cartBtn) {
    cartBtn.addEventListener("click", openMiniCart);
  }
  const accountBtn = document.getElementById("account-btn");
  if (accountBtn) {
    accountBtn.addEventListener("click", () => {
      window.location.href = "account.html";
    });
  }
  if (wishlistBtn) {
    wishlistBtn.addEventListener("click", () => {
      window.location.href = "account.html?tab=wishlist";
    });
  }
  onCartChange(renderMiniCart);

  // =========================================================
  // Floating WhatsApp Chat Button (All Pages, Synced with CMS)
  // =========================================================
  function initWhatsAppWidget() {
    if (document.getElementById("whatsapp-float-wrap")) return;
    if (activeCms.header && activeCms.header.whatsappEnabled === false) return;

    const waNumber = (activeCms.header && activeCms.header.whatsappNumber) || "919876543210";
    const waGreeting =
      (activeCms.header && activeCms.header.whatsappGreeting) ||
      "Namaste! Need help choosing a size (S\u2013XXL), fabric care advice, or tracking an order?";

    const wrap = document.createElement("div");
    wrap.className = "whatsapp-float-wrap";
    wrap.id = "whatsapp-float-wrap";

    wrap.innerHTML = `
      <div class="whatsapp-popover" id="whatsapp-popover" hidden>
        <div class="whatsapp-popover__head">
          <span>Sitara Stylist Support</span>
          <button type="button" id="wa-pop-close" style="border:none;background:transparent;color:#fff;font-size:1.1rem;line-height:1;" aria-label="Close WhatsApp chat">&times;</button>
        </div>
        <div class="whatsapp-popover__body">
          <p style="margin:0 0 12px;" id="wa-greeting-text"></p>
          <a
            href="https://wa.me/${encodeURIComponent(waNumber)}?text=Namaste%20Sitara!%20I%20would%20like%20help%20with%20kurtis."
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn--primary"
            style="width:100%;min-height:38px;background:#1e7e4b;border-color:#1e7e4b;"
          >
            Start WhatsApp Chat
          </a>
        </div>
      </div>

      <button
        type="button"
        class="whatsapp-float-btn"
        id="whatsapp-float-btn"
        aria-label="Chat with Sitara on WhatsApp"
        aria-expanded="false"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.11c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.81-4.18-4.96-4.38-.14-.2-1.18-1.57-1.18-3s.75-2.13 1.01-2.42c.27-.29.59-.36.79-.36.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.06.92 2.21.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.77 1.27 1.65 2.05 1.14 1.01 2.09 1.33 2.38 1.48.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.14.27.1 1.72.81 2.02.96.29.15.49.22.56.34.07.12.07.7-.17 1.38z" />
        </svg>
        <span class="whatsapp-float-btn__label">WhatsApp Us</span>
      </button>
    `;

    document.body.appendChild(wrap);
    const greetEl = wrap.querySelector("#wa-greeting-text");
    if (greetEl) greetEl.textContent = waGreeting;

    const btn = wrap.querySelector("#whatsapp-float-btn");
    const popover = wrap.querySelector("#whatsapp-popover");
    const closeBtn = wrap.querySelector("#wa-pop-close");

    btn.addEventListener("click", () => {
      const opening = popover.hidden;
      popover.hidden = !opening;
      btn.setAttribute("aria-expanded", String(opening));
    });

    closeBtn.addEventListener("click", () => {
      popover.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    });
  }

  initWhatsAppWidget();

  // =========================================================
  // Google Analytics 4 & Meta Pixel Placeholder Helper
  // =========================================================
  const SITARA_ANALYTICS = {
    ga4Id: "G-XXXXXXXXXX",
    metaPixelId: "000000000000000"
  };

  function trackAnalyticsEvent(eventName, params = {}) {
    if (typeof window.gtag === "function" && SITARA_ANALYTICS.ga4Id !== "G-XXXXXXXXXX") {
      window.gtag("event", eventName, params);
    }
    if (typeof window.fbq === "function" && SITARA_ANALYTICS.metaPixelId !== "000000000000000") {
      const fbMap = {
        view_item: "ViewContent",
        add_to_cart: "AddToCart",
        begin_checkout: "InitiateCheckout",
        purchase: "Purchase"
      };
      window.fbq("track", fbMap[eventName] || eventName, params);
    }
  }

  trackAnalyticsEvent("page_view", { page_path: window.location.pathname });

  // Expose shared store & helpers across pages
  window.SitaraStore = {
    CATEGORIES,
    PRODUCTS,
    DEFAULT_PRODUCTS,
    DEFAULT_COUPONS,
    DEFAULT_CMS,
    loadCms,
    saveCms,
    resetCms,
    applyCmsToCurrentPage,
    reloadProductsFromStorage,
    compressImageFile,
    resolveResponsiveImage,
    SITARA_ANALYTICS,
    trackAnalyticsEvent,
    FREE_SHIPPING_THRESHOLD,
    SHIPPING_FEE,
    formatRupees,
    getDiscountPercent,
    getProductById,
    createProductCard,
    addToCart,
    updateCartQty,
    removeFromCart,
    moveCartItemToWishlist,
    applyCoupon,
    removeCoupon,
    getCartTotals,
    onCartChange,
    openMiniCart,
    closeMiniCart,
    toggleWishlist,
    syncHeaderBadges,
    showToast,
    loadOrders,
    saveOrders,
    loadReturns,
    saveReturns,
    loadAdminAlerts,
    pushAdminAlert,
    dismissAdminAlert,
    loadCustomerMessages,
    pushCustomerMessage,
    adjustProductStock,
    getDaysSinceDelivery,
    placeSitaraOrder,
    confirmCodOrder,
    markOrderPacked,
    shipOrderWithTracking,
    markOrderDelivered,
    runLifecycleAutomations,
    simulateThreeDaysAfterDelivery,
    createReturnRequest,
    completeReturnRequest,
    cart,
    wishlist
  };

  runLifecycleAutomations();

  syncHeaderBadges(false);

  // =========================================================
  // 1. Auto-Playing Offer Slider (with Admin Banner Sync)
  // =========================================================
  const sliderEl = document.getElementById("offer-slider");
  const trackEl = document.getElementById("offer-track");
  const slides = Array.from(document.querySelectorAll(".offer-slide"));
  const dots = Array.from(document.querySelectorAll(".offer-dot"));
  const prevBtn = document.getElementById("offer-prev");
  const nextBtn = document.getElementById("offer-next");

  function applyAdminBannersToSlider() {
    try {
      const customBannersRaw = window.localStorage.getItem(STORAGE_ADMIN_BANNERS_KEY);
      if (customBannersRaw && slides.length > 0) {
        const customBanners = JSON.parse(customBannersRaw);
        if (Array.isArray(customBanners)) {
          slides.forEach((slideEl, i) => {
            const b = customBanners[i];
            if (!b) return;
            const tagEl = slideEl.querySelector(".offer-slide__tag");
            const textEl = slideEl.querySelector(".offer-slide__text");
            const ctaEl = slideEl.querySelector(".offer-slide__cta");
            if (tagEl && b.tag) tagEl.textContent = b.tag;
            if (textEl && b.text) textEl.textContent = b.text;
            if (ctaEl) {
              if (b.cta) ctaEl.textContent = b.cta;
              if (b.href) ctaEl.setAttribute("href", b.href);
            }
          });
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }
  applyAdminBannersToSlider();

  let activeSlide = 0;
  let autoPlayTimer = null;
  const AUTOPLAY_INTERVAL_MS = 4500;

  function goToSlide(index) {
    if (!trackEl || slides.length === 0) return;
    activeSlide = (index + slides.length) % slides.length;
    trackEl.style.transform = `translateX(-${activeSlide * 100}%)`;

    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === activeSlide);
    });

    dots.forEach((dot, i) => {
      const isCurrent = i === activeSlide;
      dot.classList.toggle("is-active", isCurrent);
      dot.setAttribute("aria-selected", String(isCurrent));
    });
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoPlayTimer = window.setInterval(() => {
      goToSlide(activeSlide + 1);
    }, AUTOPLAY_INTERVAL_MS);
  }

  function stopAutoPlay() {
    if (autoPlayTimer !== null) {
      window.clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
  }

  if (sliderEl && prevBtn && nextBtn) {
    prevBtn.addEventListener("click", () => {
      goToSlide(activeSlide - 1);
      startAutoPlay();
    });

    nextBtn.addEventListener("click", () => {
      goToSlide(activeSlide + 1);
      startAutoPlay();
    });

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        goToSlide(Number(dot.dataset.slide));
        startAutoPlay();
      });
    });

    sliderEl.addEventListener("mouseenter", stopAutoPlay);
    sliderEl.addEventListener("mouseleave", startAutoPlay);
    sliderEl.addEventListener("focusin", stopAutoPlay);
    sliderEl.addEventListener("focusout", startAutoPlay);

    let touchStartX = 0;
    sliderEl.addEventListener(
      "touchstart",
      (event) => {
        touchStartX = event.changedTouches[0].clientX;
        stopAutoPlay();
      },
      { passive: true }
    );
    sliderEl.addEventListener(
      "touchend",
      (event) => {
        const deltaX = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(deltaX) > 36) {
          goToSlide(deltaX < 0 ? activeSlide + 1 : activeSlide - 1);
        }
        startAutoPlay();
      },
      { passive: true }
    );

    startAutoPlay();
  }

  // =========================================================
  // 2. Live Search Suggestions
  // =========================================================
  const searchContainer = document.getElementById("header-search");
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");
  const searchClear = document.getElementById("search-clear");
  const suggestionsBox = document.getElementById("search-suggestions");

  let filteredProducts = [];
  let highlightedIndex = -1;

  function appendHighlightedText(parent, text, query) {
    const lowerText = text.toLowerCase();
    const lowerQuery = query.toLowerCase();
    const matchIndex = lowerText.indexOf(lowerQuery);

    if (matchIndex === -1 || !query) {
      parent.textContent = text;
      return;
    }

    const before = text.slice(0, matchIndex);
    const match = text.slice(matchIndex, matchIndex + query.length);
    const after = text.slice(matchIndex + query.length);

    if (before) parent.appendChild(document.createTextNode(before));
    const mark = document.createElement("mark");
    mark.textContent = match;
    parent.appendChild(mark);
    if (after) parent.appendChild(document.createTextNode(after));
  }

  function closeSuggestions() {
    if (!suggestionsBox || !searchInput) return;
    suggestionsBox.hidden = true;
    searchInput.setAttribute("aria-expanded", "false");
    highlightedIndex = -1;
  }

  function selectProduct(product) {
    searchInput.value = product.name;
    searchClear.hidden = false;
    closeSuggestions();
    window.location.href = `product.html?id=${encodeURIComponent(product.id)}`;
  }

  function renderSuggestions(query) {
    const trimmed = query.trim();
    searchClear.hidden = trimmed.length === 0;

    if (!trimmed) {
      closeSuggestions();
      return;
    }

    const lower = trimmed.toLowerCase();
    filteredProducts = PRODUCTS.filter(
      (item) =>
        item.name.toLowerCase().includes(lower) ||
        item.category.toLowerCase().includes(lower) ||
        item.fabric.toLowerCase().includes(lower) ||
        item.colour.toLowerCase().includes(lower) ||
        item.occasion.toLowerCase().includes(lower) ||
        item.badge.toLowerCase().includes(lower)
    ).slice(0, 6);

    suggestionsBox.innerHTML = "";
    highlightedIndex = -1;

    if (filteredProducts.length === 0) {
      const empty = document.createElement("div");
      empty.className = "search-suggestions__empty";
      empty.textContent = `No kurtis matching "${trimmed}"`;
      suggestionsBox.appendChild(empty);
    } else {
      const heading = document.createElement("div");
      heading.className = "search-suggestions__heading";
      heading.textContent = "Kurti Suggestions";
      suggestionsBox.appendChild(heading);

      filteredProducts.forEach((product, idx) => {
        const option = document.createElement("button");
        option.type = "button";
        option.className = "suggestion-item";
        option.setAttribute("role", "option");
        option.setAttribute("aria-selected", "false");
        option.dataset.index = String(idx);

        const swatch = document.createElement("span");
        swatch.className = "suggestion-item__swatch";
        swatch.style.backgroundColor = product.colourHex;
        swatch.textContent = product.name.charAt(0);

        const meta = document.createElement("div");
        meta.className = "suggestion-item__meta";

        const title = document.createElement("div");
        title.className = "suggestion-item__title";
        appendHighlightedText(title, product.name, trimmed);

        const sub = document.createElement("div");
        sub.className = "suggestion-item__sub";
        sub.textContent = `${product.fabric} \u2022 ${product.colour}`;

        meta.appendChild(title);
        meta.appendChild(sub);

        const price = document.createElement("span");
        price.className = "suggestion-item__price";
        price.textContent = formatRupees(product.price);

        option.appendChild(swatch);
        option.appendChild(meta);
        option.appendChild(price);

        option.addEventListener("click", () => selectProduct(product));
        suggestionsBox.appendChild(option);
      });
    }

    suggestionsBox.hidden = false;
    searchInput.setAttribute("aria-expanded", "true");
  }

  function updateHighlightedOption() {
    const items = suggestionsBox.querySelectorAll(".suggestion-item");
    items.forEach((item, idx) => {
      const active = idx === highlightedIndex;
      item.classList.toggle("is-highlighted", active);
      item.setAttribute("aria-selected", String(active));
    });
  }

  if (searchInput && searchForm && searchClear && suggestionsBox) {
    searchInput.addEventListener("input", (event) => {
      renderSuggestions(event.target.value);
    });

    searchInput.addEventListener("focus", () => {
      if (searchInput.value.trim()) {
        renderSuggestions(searchInput.value);
      }
    });

    searchInput.addEventListener("keydown", (event) => {
      if (suggestionsBox.hidden || filteredProducts.length === 0) {
        if (event.key === "Escape") closeSuggestions();
        return;
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        highlightedIndex = (highlightedIndex + 1) % filteredProducts.length;
        updateHighlightedOption();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        highlightedIndex =
          (highlightedIndex - 1 + filteredProducts.length) % filteredProducts.length;
        updateHighlightedOption();
      } else if (event.key === "Enter" && highlightedIndex >= 0) {
        event.preventDefault();
        selectProduct(filteredProducts[highlightedIndex]);
      } else if (event.key === "Escape") {
        closeSuggestions();
      }
    });

    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (highlightedIndex >= 0 && filteredProducts[highlightedIndex]) {
        selectProduct(filteredProducts[highlightedIndex]);
      } else if (filteredProducts.length > 0) {
        selectProduct(filteredProducts[0]);
      }
    });

    searchClear.addEventListener("click", () => {
      searchInput.value = "";
      searchClear.hidden = true;
      closeSuggestions();
      searchInput.focus();
    });

    document.addEventListener("click", (event) => {
      if (!searchContainer.contains(event.target)) {
        closeSuggestions();
      }
    });
  }

  // =========================================================
  // 3. Mobile Hamburger Menu & Category Navigation
  // =========================================================
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const categoryNav = document.getElementById("category-nav");
  const categoryLinks = Array.from(document.querySelectorAll(".category-link"));

  function setMobileMenuOpen(isOpen) {
    if (!categoryNav || !hamburgerBtn) return;
    categoryNav.classList.toggle("is-open", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  }

  if (hamburgerBtn && categoryNav) {
    hamburgerBtn.addEventListener("click", () => {
      const isOpen = hamburgerBtn.getAttribute("aria-expanded") === "true";
      setMobileMenuOpen(!isOpen);
    });

    categoryNav.addEventListener("click", (event) => {
      if (event.target.closest(".category-link")) {
        setMobileMenuOpen(false);
      }
    });

    document.addEventListener("click", (event) => {
      if (
        categoryNav.classList.contains("is-open") &&
        !categoryNav.contains(event.target) &&
        !hamburgerBtn.contains(event.target)
      ) {
        setMobileMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && categoryNav.classList.contains("is-open")) {
        setMobileMenuOpen(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024 && categoryNav.classList.contains("is-open")) {
        setMobileMenuOpen(false);
      }
    });
  }

  // =========================================================
  // 4. Home Page Product Rows & Cross-Tab Live Sync
  // =========================================================
  const newArrivalsGrid = document.getElementById("new-arrivals-grid");
  const bestsellersGrid = document.getElementById("bestsellers-grid");

  function renderHomeProductRows() {
    if (newArrivalsGrid) {
      newArrivalsGrid.innerHTML = "";
      PRODUCTS.filter((p) => p.homeRow === "new-arrival").forEach((product) => {
        newArrivalsGrid.appendChild(createProductCard(product));
      });
    }

    if (bestsellersGrid) {
      bestsellersGrid.innerHTML = "";
      PRODUCTS.filter((p) => p.homeRow === "bestseller").forEach((product) => {
        bestsellersGrid.appendChild(createProductCard(product));
      });
    }
  }

  renderHomeProductRows();

  window.addEventListener("storage", (ev) => {
    if (!ev.key || ev.key === STORAGE_CMS_KEY) {
      applyCmsToCurrentPage(true);
    }
    if (!ev.key || ev.key === STORAGE_ADMIN_PRODUCTS_KEY) {
      reloadProductsFromStorage();
      renderHomeProductRows();
    }
    if (!ev.key || ev.key === STORAGE_ADMIN_BANNERS_KEY) {
      applyAdminBannersToSlider();
    }
  });

  if (MOBILE_VIEW_QUERY && typeof MOBILE_VIEW_QUERY.addEventListener === "function") {
    MOBILE_VIEW_QUERY.addEventListener("change", () => {
      applyCmsToCurrentPage(true);
      renderHomeProductRows();
    });
  }

  // =========================================================
  // 5. Offer of the Week Promo Copy
  // =========================================================
  const copyPromoBtn = document.getElementById("copy-promo-btn");
  if (copyPromoBtn) {
    copyPromoBtn.addEventListener("click", async () => {
      const code = copyPromoBtn.dataset.code || "SITARA25";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(code);
        }
      } catch {
        // Fallback still notifies user cleanly
      }
      copyPromoBtn.textContent = `Copied: ${code}`;
      showToast(`Promo code ${code} copied to clipboard`);
      window.setTimeout(() => {
        copyPromoBtn.textContent = `Code: ${code} \u2022 Copy`;
      }, 2500);
    });
  }

  // =========================================================
  // 6. Newsletter Signup (Email or WhatsApp)
  // =========================================================
  const newsletterTabs = Array.from(document.querySelectorAll(".newsletter-tab"));
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterInput = document.getElementById("newsletter-input");
  const newsletterPrefix = document.getElementById("newsletter-prefix");
  const newsletterSubmit = document.getElementById("newsletter-submit");
  const newsletterStatus = document.getElementById("newsletter-status");

  let activeChannel = "email";

  newsletterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeChannel = tab.dataset.channel || "email";
      newsletterTabs.forEach((t) => {
        const isCurrent = t === tab;
        t.classList.toggle("is-active", isCurrent);
        t.setAttribute("aria-selected", String(isCurrent));
      });

      if (newsletterStatus) {
        newsletterStatus.textContent = "";
        newsletterStatus.classList.remove("is-error");
      }

      if (activeChannel === "whatsapp") {
        newsletterPrefix.hidden = false;
        newsletterInput.type = "tel";
        newsletterInput.inputMode = "numeric";
        newsletterInput.maxLength = 10;
        newsletterInput.placeholder = "Enter 10-digit WhatsApp number";
        newsletterSubmit.textContent = "Join on WhatsApp";
      } else {
        newsletterPrefix.hidden = true;
        newsletterInput.type = "email";
        newsletterInput.inputMode = "email";
        newsletterInput.removeAttribute("maxlength");
        newsletterInput.placeholder = "Enter your email address";
        newsletterSubmit.textContent = "Subscribe";
      }
      newsletterInput.value = "";
      newsletterInput.focus();
    });
  });

  if (newsletterForm && newsletterInput && newsletterStatus) {
    newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const value = newsletterInput.value.trim();

      if (activeChannel === "whatsapp") {
        const digits = value.replace(/\D/g, "");
        if (!/^[6-9]\d{9}$/.test(digits)) {
          newsletterStatus.classList.add("is-error");
          newsletterStatus.textContent = "Please enter a valid 10-digit Indian mobile number.";
          return;
        }
        newsletterStatus.classList.remove("is-error");
        newsletterStatus.textContent = `Thank you! WhatsApp updates & your \u20B9300 code SITARA300 will arrive on +91 ${digits}.`;
      } else {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          newsletterStatus.classList.add("is-error");
          newsletterStatus.textContent = "Please enter a valid email address.";
          return;
        }
        newsletterStatus.classList.remove("is-error");
        newsletterStatus.textContent = `Welcome to Sitara! Your \u20B9300 off code SITARA300 has been sent to ${value}.`;
      }

      newsletterInput.value = "";
      showToast("Welcome to the Sitara Circle!");
    });
  }
})();
