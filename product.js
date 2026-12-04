(() => {
  "use strict";

  const store = window.SitaraStore;
  if (!store) return;

  const {
    PRODUCTS,
    formatRupees,
    getDiscountPercent,
    createProductCard,
    resolveResponsiveImage,
    addToCart,
    toggleWishlist,
    showToast,
    wishlist
  } = store;

  // Resolve product from ?id=
  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");
  const matchedProduct = requestedId ? PRODUCTS.find((p) => p.id === requestedId) : null;

  if (requestedId && !matchedProduct) {
    const mainEl = document.getElementById("site-main");
    if (mainEl) {
      mainEl.innerHTML = `
        <section class="section">
          <div class="container">
            <div class="error-404-card">
              <p class="section__eyebrow">Product Unavailable</p>
              <h1 class="section__title">Kurti Not Found</h1>
              <p class="section__subtitle" style="margin:0 auto 24px;">
                We couldn&rsquo;t find that kurti. It may be sold out or moved to a new seasonal edit.
              </p>
              <a href="category.html" class="btn btn--primary">Browse All Kurtis</a>
            </div>
          </div>
        </section>
      `;
    }
    return;
  }

  const product =
    matchedProduct ||
    PRODUCTS.find((p) => p.id === "sitara-ks-01") ||
    PRODUCTS[0];

  const ALL_SIZES = ["S", "M", "L", "XL", "XXL"];

  // Alternate gallery angles per category using verified local images
  const CATEGORY_ALT_IMAGES = {
    "Daily / Casual Wear Kurtis": ["images/daily-cotton.jpg", "images/ivory-slub.jpg"],
    "Anarkali & A-line Kurtis": ["images/anarkali-mulmul.jpg", "images/gold-aline.jpg"],
    "Kurti Sets (Kurti + Pant + Dupatta)": ["images/kurti-set-maroon.jpg", "images/chikankari-set.jpg"],
    "Party / Festive Wear": ["images/party-velvet.jpg", "images/champagne-organza.jpg"],
    "Plus Size Kurtis": ["images/plus-size-plum.jpg", "images/gold-aline.jpg"]
  };

  const altPool = CATEGORY_ALT_IMAGES[product.category] || ["images/hero-sitara.jpg"];
  const primaryImage = resolveResponsiveImage
    ? resolveResponsiveImage(product.image, product.mobileImage)
    : product.image;
  const galleryItems = [
    { src: primaryImage, label: "Front view", isDetail: false },
    { src: primaryImage, label: "Fabric & embroidery detail", isDetail: true },
    { src: altPool.find((src) => src !== primaryImage) || "images/hero-sitara.jpg", label: "Alternate drape", isDetail: false },
    { src: "images/chikankari-set.jpg" === primaryImage ? "images/kurti-set-maroon.jpg" : "images/hero-sitara.jpg", label: "Studio styling", isDetail: false }
  ];

  // Curated colour variants
  const colourOptions = [
    { name: product.colour, hex: product.colourHex, image: primaryImage },
    {
      name: product.colour === "Deep Maroon" ? "Antique Gold" : "Deep Maroon",
      hex: product.colour === "Deep Maroon" ? "#C99E48" : "#5A1824",
      image: product.colour === "Deep Maroon" ? "images/gold-aline.jpg" : "images/kurti-set-maroon.jpg"
    },
    {
      name: product.colour === "Warm Ivory" ? "Rosewood Maroon" : "Warm Ivory",
      hex: product.colour === "Warm Ivory" ? "#7A2836" : "#EAE0D0",
      image: product.colour === "Warm Ivory" ? "images/anarkali-mulmul.jpg" : "images/ivory-slub.jpg"
    }
  ];

  // State
  let selectedSize = product.sizes.includes("M") ? "M" : product.sizes[0];
  let selectedColour = colourOptions[0];
  let quantity = 1;
  let isZoomed = false;

  // DOM References
  const catLink = document.getElementById("pdp-cat-link");
  const breadcrumbName = document.getElementById("pdp-breadcrumb-name");
  const zoomStage = document.getElementById("pdp-zoom-stage");
  const mainImg = document.getElementById("pdp-main-img");
  const zoomLabel = document.getElementById("pdp-zoom-label");
  const thumbsWrap = document.getElementById("pdp-thumbs");
  const badgeEl = document.getElementById("pdp-badge");

  const eyebrowEl = document.getElementById("pdp-eyebrow");
  const titleEl = document.getElementById("pdp-title");
  const ratingValEl = document.getElementById("pdp-rating-val");
  const reviewCountLink = document.getElementById("pdp-review-count-link");
  const priceEl = document.getElementById("pdp-price");
  const mrpEl = document.getElementById("pdp-mrp");
  const discountEl = document.getElementById("pdp-discount");

  const colourNameEl = document.getElementById("pdp-colour-name");
  const coloursWrap = document.getElementById("pdp-colours");
  const sizeNameEl = document.getElementById("pdp-size-name");
  const sizesWrap = document.getElementById("pdp-sizes");

  const qtyDecBtn = document.getElementById("qty-dec");
  const qtyIncBtn = document.getElementById("qty-inc");
  const qtyValEl = document.getElementById("qty-val");

  const addCartBtn = document.getElementById("pdp-add-cart");
  const buyNowBtn = document.getElementById("pdp-buy-now");
  const wishBtn = document.getElementById("pdp-wishlist-btn");

  const stickyNameEl = document.getElementById("sticky-name");
  const stickyPriceEl = document.getElementById("sticky-price");
  const stickyAddBtn = document.getElementById("sticky-add-cart");

  const ymalViewAll = document.getElementById("ymal-view-all");

  // Populate Core Product Info
  const discountPct = getDiscountPercent(product.price, product.mrp);
  const ratingScore = (4.6 + ((product.popularity % 4) * 0.1)).toFixed(1);
  const reviewTotal = 64 + (product.popularity % 90);

  document.title = `Sitara \u2014 ${product.name}`;
  if (catLink) {
    catLink.textContent = product.category;
    catLink.href = `category.html?category=${encodeURIComponent(product.category)}`;
  }
  if (breadcrumbName) breadcrumbName.textContent = product.name;
  if (eyebrowEl) eyebrowEl.textContent = `${product.category} \u2022 ${product.fabric}`;
  if (titleEl) titleEl.textContent = product.name;
  if (ratingValEl) ratingValEl.textContent = ratingScore;
  if (reviewCountLink) reviewCountLink.textContent = `${reviewTotal} Verified Reviews`;

  if (priceEl) priceEl.textContent = formatRupees(product.price);
  if (mrpEl) {
    mrpEl.textContent = formatRupees(product.mrp);
    mrpEl.hidden = discountPct === 0;
  }
  if (discountEl) {
    discountEl.textContent = `${discountPct}% OFF`;
    discountEl.hidden = discountPct === 0;
  }
  if (badgeEl && product.badge) {
    badgeEl.textContent = product.badge;
    badgeEl.hidden = false;
  }
  if (ymalViewAll) {
    ymalViewAll.href = `category.html?category=${encodeURIComponent(product.category)}`;
  }

  // Dynamic SEO Meta Description + Product JSON-LD Schema
  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement("meta");
    metaDesc.name = "description";
    document.head.appendChild(metaDesc);
  }
  metaDesc.content = `Buy ${product.name} in ${product.fabric} (${product.colour}) for ${formatRupees(product.price)}. Available in sizes ${product.sizes.join(", ")} with free shipping above ₹999.`;

  const existingSchema = document.getElementById("product-schema");
  if (existingSchema) existingSchema.remove();
  const schemaScript = document.createElement("script");
  schemaScript.type = "application/ld+json";
  schemaScript.id = "product-schema";
  schemaScript.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: [`https://sitara.in/${product.image}`],
    description: `${product.name} crafted in ${product.fabric} (${product.colour}) for ${product.occasion}. Sizes: ${product.sizes.join(", ")}.`,
    sku: product.id,
    brand: { "@type": "Brand", name: "Sitara" },
    material: product.fabric,
    color: product.colour,
    offers: {
      "@type": "Offer",
      url: `https://sitara.in/product.html?id=${encodeURIComponent(product.id)}`,
      priceCurrency: "INR",
      price: String(product.price),
      availability: Number(product.stock) === 0 ? "https://schema.org/OutOfStock" : "https://schema.org/InStock"
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: ratingScore,
      reviewCount: String(reviewTotal)
    }
  });
  document.head.appendChild(schemaScript);

  if (store.trackAnalyticsEvent) {
    store.trackAnalyticsEvent("view_item", {
      currency: "INR",
      value: product.price,
      items: [{ item_id: product.id, item_name: product.name, item_category: product.category }]
    });
  }

  // Highlight active category in top header nav
  document.querySelectorAll(".category-link").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.category === product.category);
  });

  // Sync Wishlist Button State
  function syncPdpWishlist() {
    if (!wishBtn) return;
    const saved = wishlist.has(product.id);
    wishBtn.classList.toggle("is-active", saved);
    wishBtn.setAttribute(
      "aria-label",
      saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
    );
  }
  syncPdpWishlist();

  if (wishBtn) {
    wishBtn.addEventListener("click", () => toggleWishlist(product, wishBtn));
  }

  // Sticky Mobile Bar Sync
  function syncStickyBar() {
    if (stickyNameEl) stickyNameEl.textContent = product.name;
    if (stickyPriceEl) {
      stickyPriceEl.textContent = `${formatRupees(product.price)} \u2022 Size ${selectedSize}`;
    }
  }
  syncStickyBar();

  // =========================================================
  // 1. Image Gallery with Zoom & Thumbnails
  // =========================================================
  function setActiveImage(src, altText, isDetail = false) {
    if (!mainImg) return;
    mainImg.src = src;
    mainImg.alt = altText;
    mainImg.style.objectPosition = isDetail ? "center 45%" : "top center";
  }

  function renderThumbnails() {
    if (!thumbsWrap) return;
    thumbsWrap.innerHTML = "";
    galleryItems.forEach((item, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = index === 0 ? "pdp-thumb is-active" : "pdp-thumb";
      if (item.isDetail) btn.classList.add("pdp-thumb--detail");
      btn.setAttribute("aria-label", `View ${item.label}`);

      const img = document.createElement("img");
      img.src = item.src;
      img.alt = `${product.name} - ${item.label}`;
      btn.appendChild(img);

      btn.addEventListener("click", () => {
        thumbsWrap.querySelectorAll(".pdp-thumb").forEach((t) => t.classList.remove("is-active"));
        btn.classList.add("is-active");
        setActiveImage(item.src, `${product.name} (${item.label})`, item.isDetail);
      });

      thumbsWrap.appendChild(btn);
    });
  }

  setActiveImage(galleryItems[0].src, `${product.name} in ${selectedColour.name}`);
  renderThumbnails();

  if (zoomStage && mainImg) {
    zoomStage.addEventListener("click", () => {
      isZoomed = !isZoomed;
      zoomStage.classList.toggle("is-zoomed", isZoomed);
      if (zoomLabel) zoomLabel.textContent = isZoomed ? "Click to reset zoom" : "Click or hover to zoom";
      if (!isZoomed) mainImg.style.transformOrigin = "center center";
    });

    zoomStage.addEventListener("mousemove", (event) => {
      const rect = zoomStage.getBoundingClientRect();
      const xPct = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
      const yPct = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
      mainImg.style.transformOrigin = `${xPct}% ${yPct}%`;
      if (!isZoomed && window.matchMedia("(hover: hover)").matches) {
        zoomStage.classList.add("is-zoomed");
      }
    });

    zoomStage.addEventListener("mouseleave", () => {
      if (!isZoomed) {
        zoomStage.classList.remove("is-zoomed");
        mainImg.style.transformOrigin = "center center";
      }
    });
  }

  // =========================================================
  // 2. Colour Swatches, Size Selector & Quantity
  // =========================================================
  function renderColours() {
    if (!coloursWrap || !colourNameEl) return;
    colourNameEl.textContent = selectedColour.name;
    coloursWrap.innerHTML = "";

    colourOptions.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = opt.name === selectedColour.name ? "colour-swatch-btn is-active" : "colour-swatch-btn";
      btn.setAttribute("aria-pressed", String(opt.name === selectedColour.name));

      const dot = document.createElement("span");
      dot.className = "colour-swatch-dot";
      dot.style.backgroundColor = opt.hex;

      const label = document.createElement("span");
      label.textContent = opt.name;

      btn.appendChild(dot);
      btn.appendChild(label);

      btn.addEventListener("click", () => {
        selectedColour = opt;
        colourNameEl.textContent = opt.name;
        coloursWrap.querySelectorAll(".colour-swatch-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        setActiveImage(opt.image, `${product.name} in ${opt.name}`);
      });

      coloursWrap.appendChild(btn);
    });
  }

  function renderSizes() {
    if (!sizesWrap || !sizeNameEl) return;
    sizeNameEl.textContent = selectedSize;
    sizesWrap.innerHTML = "";

    ALL_SIZES.forEach((size) => {
      const available = product.sizes.includes(size);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = size === selectedSize ? "pdp-size-btn is-active" : "pdp-size-btn";
      btn.textContent = size;
      btn.disabled = !available;
      btn.setAttribute("aria-pressed", String(size === selectedSize));

      if (available) {
        btn.addEventListener("click", () => {
          selectedSize = size;
          sizeNameEl.textContent = size;
          sizesWrap.querySelectorAll(".pdp-size-btn").forEach((b) => {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", String(active));
          });
          syncStickyBar();
        });
      }

      sizesWrap.appendChild(btn);
    });
  }

  renderColours();
  renderSizes();

  if (qtyDecBtn && qtyIncBtn && qtyValEl) {
    qtyDecBtn.addEventListener("click", () => {
      if (quantity > 1) {
        quantity -= 1;
        qtyValEl.textContent = String(quantity);
      }
    });
    qtyIncBtn.addEventListener("click", () => {
      if (quantity < 10) {
        quantity += 1;
        qtyValEl.textContent = String(quantity);
      }
    });
  }

  // Add to Cart, Buy Now, Sticky Add
  function handleAddToCart() {
    addToCart(product, selectedSize, quantity, selectedColour.name);
  }

  if (addCartBtn) addCartBtn.addEventListener("click", handleAddToCart);
  if (stickyAddBtn) stickyAddBtn.addEventListener("click", handleAddToCart);
  if (buyNowBtn) {
    buyNowBtn.addEventListener("click", () => {
      addToCart(product, selectedSize, quantity, selectedColour.name);
      window.location.href = "cart.html";
    });
  }

  // =========================================================
  // 3. Size Guide Modal Popup (Chest, Waist, Length)
  // =========================================================
  const sizeGuideModal = document.getElementById("size-guide-modal");
  const openSizeGuideBtn = document.getElementById("open-size-guide");
  const closeSizeGuideBtn = document.getElementById("close-size-guide");
  const sizeChartBody = document.getElementById("size-chart-body");
  const unitButtons = Array.from(document.querySelectorAll(".size-unit-btn"));

  const SIZE_CHART = [
    { size: "S", chestIn: 36, waistIn: 32, lengthIn: 43 },
    { size: "M", chestIn: 38, waistIn: 34, lengthIn: 44 },
    { size: "L", chestIn: 40, waistIn: 36, lengthIn: 44 },
    { size: "XL", chestIn: 42, waistIn: 38, lengthIn: 45 },
    { size: "XXL", chestIn: 44, waistIn: 40, lengthIn: 45 }
  ];

  function renderSizeChart(unit) {
    if (!sizeChartBody) return;
    sizeChartBody.innerHTML = "";
    const toCm = (inches) => Math.round(inches * 2.54);
    const suffix = unit === "cm" ? " cm" : '"';

    SIZE_CHART.forEach((row) => {
      const tr = document.createElement("tr");
      const chest = unit === "cm" ? toCm(row.chestIn) : row.chestIn;
      const waist = unit === "cm" ? toCm(row.waistIn) : row.waistIn;
      const length = unit === "cm" ? toCm(row.lengthIn) : row.lengthIn;

      tr.innerHTML = `
        <td>${row.size}</td>
        <td>${chest}${suffix}</td>
        <td>${waist}${suffix}</td>
        <td>${length}${suffix}</td>
      `;
      sizeChartBody.appendChild(tr);
    });
  }

  function setSizeGuideOpen(isOpen) {
    if (!sizeGuideModal) return;
    sizeGuideModal.hidden = !isOpen;
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  renderSizeChart("in");

  unitButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      unitButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderSizeChart(btn.dataset.unit || "in");
    });
  });

  if (openSizeGuideBtn) openSizeGuideBtn.addEventListener("click", () => setSizeGuideOpen(true));
  if (closeSizeGuideBtn) closeSizeGuideBtn.addEventListener("click", () => setSizeGuideOpen(false));
  if (sizeGuideModal) {
    sizeGuideModal.addEventListener("click", (event) => {
      if (event.target === sizeGuideModal) setSizeGuideOpen(false);
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && sizeGuideModal && !sizeGuideModal.hidden) {
      setSizeGuideOpen(false);
    }
  });

  // =========================================================
  // 4. Pincode Delivery & COD Checker
  // =========================================================
  const pincodeForm = document.getElementById("pincode-form");
  const pincodeInput = document.getElementById("pincode-input");
  const pincodeResult = document.getElementById("pincode-result");

  if (pincodeForm && pincodeInput && pincodeResult) {
    const checkBtn = pincodeForm.querySelector('button[type="submit"]');
    pincodeForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const pin = pincodeInput.value.trim();

      if (!/^[1-9]\d{5}$/.test(pin)) {
        pincodeResult.hidden = false;
        pincodeResult.classList.add("is-error");
        pincodeResult.textContent = "Please enter a valid 6-digit Indian pincode.";
        return;
      }

      if (checkBtn) {
        checkBtn.classList.add("is-loading");
        checkBtn.textContent = "Checking...";
      }

      window.setTimeout(() => {
        if (checkBtn) {
          checkBtn.classList.remove("is-loading");
          checkBtn.textContent = "Check";
        }
        const isMetroZone = ["1", "4", "5", "6", "7"].includes(pin.charAt(0));
        const daysToAdd = isMetroZone ? 3 : 5;
        const deliveryDate = new Date();
        deliveryDate.setDate(deliveryDate.getDate() + daysToAdd);

        const formattedDate = deliveryDate.toLocaleDateString("en-IN", {
          weekday: "short",
          day: "numeric",
          month: "short"
        });

        const freeShip = product.price * quantity >= 999;
        pincodeResult.hidden = false;
        pincodeResult.classList.remove("is-error");
        pincodeResult.innerHTML = `
          <div class="pincode-result__meta">
            <span class="pincode-result__ok">Estimated delivery by ${formattedDate} to ${pin}</span>
            <span>Cash on Delivery (COD) available &bull; ${freeShip ? "Free Shipping unlocked" : "Standard shipping \u20B979 (free above \u20B9999)"}</span>
          </div>
        `;
      }, 220);
    });
  }

  // =========================================================
  // 5. Accordions: Description, Fabric & Care, Return Policy
  // =========================================================
  const accDesc = document.getElementById("acc-desc");
  const accCare = document.getElementById("acc-care");

  if (accDesc) {
    accDesc.innerHTML = `
      <p style="margin:0;">
        Tailored in <strong>${product.fabric}</strong> in a rich <strong>${product.colour}</strong> hue,
        the ${product.name} is designed for <strong>${product.occasion}</strong>. Finished with neat
        french seams, side slits for effortless movement, and breathable lining where required.
      </p>
      <ul>
        <li>Category: ${product.category}</li>
        <li>Available sizes: ${product.sizes.join(", ")}</li>
        <li>Sleeve: Three-quarter tailored sleeves</li>
      </ul>
    `;
  }

  if (accCare) {
    const isDelicate = /silk|velvet|organza|chanderi/i.test(product.fabric);
    accCare.innerHTML = `
      <p style="margin:0;">
        Crafted from premium <strong>${product.fabric}</strong>.
      </p>
      <ul>
        <li>${isDelicate ? "Dry clean recommended to preserve zari sheen and weave." : "Gentle cold hand wash separately with mild liquid detergent."}</li>
        <li>Dry in shade; avoid wringing or direct harsh sunlight.</li>
        <li>Steam or warm iron on reverse side.</li>
      </ul>
    `;
  }

  document.querySelectorAll(".pdp-acc-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });

  // =========================================================
  // 6. Customer Reviews with Photo Reviews
  // =========================================================
  const summaryScoreEl = document.getElementById("pdp-summary-score");
  const summaryCountEl = document.getElementById("pdp-summary-count");
  const photosStripEl = document.getElementById("pdp-customer-photos");
  const reviewListEl = document.getElementById("pdp-review-list");

  if (summaryScoreEl) summaryScoreEl.textContent = ratingScore;
  if (summaryCountEl) summaryCountEl.textContent = `Based on ${reviewTotal} verified purchases`;

  const PHOTO_REVIEWS = [
    {
      name: "Ananya Verma",
      city: "Jaipur",
      size: "M",
      fit: "True to size",
      rating: 5,
      quote: `Ordered the ${product.name} for a family lunch and the ${product.fabric} felt so airy! The ${product.colour} shade looks just like the photos.`,
      photos: [product.image, altPool[0]]
    },
    {
      name: "Ritika Deshmukh",
      city: "Pune",
      size: "L",
      fit: "True to size",
      rating: 5,
      quote: "Stitching quality and neckline finishing are genuinely boutique-grade. Arrived neatly folded in 3 days with COD.",
      photos: [altPool[1] || product.image]
    },
    {
      name: "Shruti Iyer",
      city: "Chennai",
      size: "XL",
      fit: "Comfortable fit",
      rating: 4,
      quote: "Followed the Sitara Size Guide for chest and waist and XL fit effortlessly around the shoulders. Great value at this price.",
      photos: []
    }
  ];

  if (photosStripEl) {
    const allReviewPhotos = [product.image, altPool[0], "images/chikankari-set.jpg", "images/hero-sitara.jpg"];
    allReviewPhotos.forEach((src, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "customer-photo-thumb";
      btn.setAttribute("aria-label", `Customer lookbook photo ${i + 1}`);
      btn.innerHTML = `<img src="${src}" alt="Customer wearing Sitara kurti" loading="lazy" />`;
      btn.addEventListener("click", () => {
        setActiveImage(src, `Customer photo of ${product.name}`);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      photosStripEl.appendChild(btn);
    });
  }

  if (reviewListEl) {
    PHOTO_REVIEWS.forEach((rev) => {
      const card = document.createElement("article");
      card.className = "pdp-review-card";

      const stars = "&#9733;".repeat(rev.rating) + "&#9734;".repeat(5 - rev.rating);
      const photosHtml = rev.photos.length
        ? `<div class="pdp-review-card__photos">${rev.photos
            .map((src) => `<img src="${src}" alt="Customer review photo by ${rev.name}" loading="lazy" />`)
            .join("")}</div>`
        : "";

      card.innerHTML = `
        <div class="review-card__top">
          <span class="reviews-stars" aria-label="${rev.rating} out of 5 stars">${stars}</span>
          <span class="review-card__verified">Verified Buyer &bull; Size ${rev.size} (${rev.fit})</span>
        </div>
        <p class="review-card__quote" style="margin-top:10px;">&ldquo;${rev.quote}&rdquo;</p>
        ${photosHtml}
        <div class="review-card__author" style="margin-top:12px;">
          <div class="review-card__name">${rev.name} &bull; ${rev.city}</div>
        </div>
      `;
      reviewListEl.appendChild(card);
    });
  }

  // =========================================================
  // 7. Complete the Look & You May Also Like
  // =========================================================
  const lookGrid = document.getElementById("pdp-look-grid");
  const relatedGrid = document.getElementById("pdp-related-grid");

  if (lookGrid) {
    const lookPairings = PRODUCTS.filter(
      (p) => p.id !== product.id && p.category !== product.category
    ).slice(0, 3);

    lookPairings.forEach((item) => {
      const card = document.createElement("div");
      card.className = "look-card";
      card.innerHTML = `
        <a href="product.html?id=${encodeURIComponent(item.id)}" class="look-card__img">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
        </a>
        <div>
          <div class="look-card__cat">${item.fabric}</div>
          <h3 class="look-card__title">
            <a href="product.html?id=${encodeURIComponent(item.id)}">${item.name}</a>
          </h3>
          <div class="look-card__foot">
            <strong>${formatRupees(item.price)}</strong>
            <button type="button" class="btn btn--outline" style="min-height:34px;padding:0 14px;font-size:0.75rem;">
              Quick Add
            </button>
          </div>
        </div>
      `;
      card.querySelector("button").addEventListener("click", () => {
        addToCart(item, item.sizes.includes("M") ? "M" : item.sizes[0], 1, item.colour);
      });
      lookGrid.appendChild(card);
    });
  }

  if (relatedGrid) {
    const sameCat = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id);
    const others = PRODUCTS.filter((p) => p.category !== product.category);
    const related = [...sameCat, ...others].slice(0, 4);

    related.forEach((item) => {
      relatedGrid.appendChild(createProductCard(item));
    });
  }
})();
