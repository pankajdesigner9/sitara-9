(() => {
  "use strict";

  const store = window.SitaraStore;
  if (!store) return;

  const { CATEGORIES, PRODUCTS, getDiscountPercent, createProductCard } = store;

  const CATEGORY_SUBTITLES = {
    "All Kurtis": "Explore our complete range of handcrafted women's kurtis in sizes S to XXL.",
    "Daily / Casual Wear Kurtis": "Breathable pure cotton, modal, and slub silhouettes made for everyday ease.",
    "Anarkali & A-line Kurtis": "Graceful flared mulmul, kalidar, and zari-yoke silhouettes with effortless movement.",
    "Kurti Sets (Kurti + Pant + Dupatta)": "Coordinated 3-piece ensembles crafted in Chanderi, Chikankari, and soft organza.",
    "Party / Festive Wear": "Rich velvet zardozi, Banarasi silk, and sequined organza kurtis for celebrations.",
    "Plus Size Kurtis": "Thoughtfully tailored comfort fits designed to flatter curves through size XXL."
  };

  // DOM References
  const plpTitle = document.getElementById("plp-title");
  const plpBreadcrumb = document.getElementById("plp-breadcrumb");
  const plpSubtitle = document.getElementById("plp-subtitle");
  const plpCount = document.getElementById("plp-count");
  const plpCatPills = document.getElementById("plp-cat-pills");
  const plpGrid = document.getElementById("plp-grid");
  const plpEmpty = document.getElementById("plp-empty");
  const plpPagination = document.getElementById("plp-pagination");
  const paginationStatus = document.getElementById("plp-pagination-status");
  const paginationFill = document.getElementById("plp-pagination-fill");
  const loadMoreBtn = document.getElementById("load-more-btn");
  const sortSelect = document.getElementById("sort-select");
  const activeFiltersEl = document.getElementById("active-filters");

  // Drawer & Filter Controls
  const openFiltersBtn = document.getElementById("open-filters-btn");
  const closeFiltersBtn = document.getElementById("close-filters-btn");
  const filtersDrawer = document.getElementById("filters-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const filterTriggerCount = document.getElementById("filter-trigger-count");
  const mobileApplyBtn = document.getElementById("mobile-apply-btn");
  const mobileClearBtn = document.getElementById("mobile-clear-btn");
  const desktopClearBtn = document.getElementById("desktop-clear-btn");
  const emptyResetBtn = document.getElementById("empty-reset-btn");

  const sizeButtons = Array.from(document.querySelectorAll("#filter-sizes .filter-size-btn"));
  const priceInputs = Array.from(document.querySelectorAll("#filter-price input"));
  const fabricInputs = Array.from(document.querySelectorAll("#filter-fabric input"));
  const colourInputs = Array.from(document.querySelectorAll("#filter-colour input"));
  const occasionInputs = Array.from(document.querySelectorAll("#filter-occasion input"));
  const discountInputs = Array.from(document.querySelectorAll("#filter-discount input"));

  // State
  function resolveInitialCategory() {
    const params = new URLSearchParams(window.location.search);
    const paramCat = params.get("category");
    if (paramCat && CATEGORIES.includes(paramCat)) {
      return paramCat;
    }
    return "All Kurtis";
  }

  const state = {
    category: resolveInitialCategory(),
    sizes: new Set(),
    prices: new Set(),
    fabrics: new Set(),
    colours: new Set(),
    occasions: new Set(),
    minDiscount: 0,
    sort: "popularity",
    visibleCount: 4
  };

  function getPageSize() {
    return state.category === "All Kurtis" ? 8 : 4;
  }

  state.visibleCount = getPageSize();

  // Sync Category Pills & Header Active State
  function renderCategoryPills() {
    if (!plpCatPills) return;
    plpCatPills.innerHTML = "";
    const allOptions = ["All Kurtis", ...CATEGORIES];

    allOptions.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = cat === state.category ? "plp-cat-pill is-active" : "plp-cat-pill";
      btn.textContent = cat === "Kurti Sets (Kurti + Pant + Dupatta)" ? "Kurti Sets" : cat;
      btn.addEventListener("click", () => {
        setCategory(cat);
      });
      plpCatPills.appendChild(btn);
    });
  }

  function syncNavHighlight() {
    const navLinks = document.querySelectorAll(".category-link");
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.category === state.category);
    });
  }

  function setCategory(nextCategory) {
    state.category = nextCategory;
    state.visibleCount = getPageSize();

    const url = new URL(window.location.href);
    if (nextCategory === "All Kurtis") {
      url.searchParams.delete("category");
    } else {
      url.searchParams.set("category", nextCategory);
    }
    window.history.replaceState({}, "", url.toString());

    renderCategoryPills();
    syncNavHighlight();
    render();
  }

  // Filtering & Sorting
  function matchesPrice(price, priceSet) {
    if (priceSet.size === 0) return true;
    for (const range of priceSet) {
      const [min, max] = range.split("-").map(Number);
      if (price >= min && price < max) return true;
    }
    return false;
  }

  function getFilteredProducts() {
    return PRODUCTS.filter((product) => {
      if (state.category !== "All Kurtis" && product.category !== state.category) {
        return false;
      }
      if (state.sizes.size > 0 && !product.sizes.some((s) => state.sizes.has(s))) {
        return false;
      }
      if (!matchesPrice(product.price, state.prices)) {
        return false;
      }
      if (state.fabrics.size > 0 && !state.fabrics.has(product.fabricGroup)) {
        return false;
      }
      if (state.colours.size > 0 && !state.colours.has(product.colourGroup)) {
        return false;
      }
      if (state.occasions.size > 0 && !state.occasions.has(product.occasion)) {
        return false;
      }
      if (state.minDiscount > 0 && getDiscountPercent(product.price, product.mrp) < state.minDiscount) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (state.sort === "price-asc") return a.price - b.price;
      if (state.sort === "price-desc") return b.price - a.price;
      if (state.sort === "newest") return a.newestRank - b.newestRank;
      return b.popularity - a.popularity;
    });
  }

  function countActiveFilters() {
    return (
      state.sizes.size +
      state.prices.size +
      state.fabrics.size +
      state.colours.size +
      state.occasions.size +
      (state.minDiscount > 0 ? 1 : 0)
    );
  }

  function formatPriceChip(range) {
    if (range === "0-1200") return "Under \u20B91,200";
    if (range === "1200-2000") return "\u20B91,200 \u2013 \u20B92,000";
    if (range === "2000-3000") return "\u20B92,000 \u2013 \u20B93,000";
    return "Above \u20B93,000";
  }

  function renderActiveFilterChips() {
    if (!activeFiltersEl) return;
    activeFiltersEl.innerHTML = "";

    const chips = [];
    state.sizes.forEach((s) => chips.push({ label: `Size: ${s}`, remove: () => toggleSize(s) }));
    state.prices.forEach((p) =>
      chips.push({
        label: formatPriceChip(p),
        remove: () => uncheckInput(priceInputs, p, state.prices)
      })
    );
    state.fabrics.forEach((f) =>
      chips.push({ label: f, remove: () => uncheckInput(fabricInputs, f, state.fabrics) })
    );
    state.colours.forEach((c) =>
      chips.push({ label: c, remove: () => uncheckInput(colourInputs, c, state.colours) })
    );
    state.occasions.forEach((o) =>
      chips.push({ label: o, remove: () => uncheckInput(occasionInputs, o, state.occasions) })
    );
    if (state.minDiscount > 0) {
      chips.push({
        label: `${state.minDiscount}%+ Off`,
        remove: () => {
          state.minDiscount = 0;
          const allRadio = discountInputs.find((i) => i.value === "0");
          if (allRadio) allRadio.checked = true;
          render();
        }
      });
    }

    if (chips.length === 0) {
      activeFiltersEl.hidden = true;
      return;
    }

    activeFiltersEl.hidden = false;
    chips.forEach((chip) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip";
      btn.innerHTML = `<span>${chip.label}</span><span aria-hidden="true">&times;</span>`;
      btn.setAttribute("aria-label", `Remove filter ${chip.label}`);
      btn.addEventListener("click", chip.remove);
      activeFiltersEl.appendChild(btn);
    });

    const clearAll = document.createElement("button");
    clearAll.type = "button";
    clearAll.className = "filter-chip__clear-all";
    clearAll.textContent = "Clear All";
    clearAll.addEventListener("click", clearAllFilters);
    activeFiltersEl.appendChild(clearAll);
  }

  function render() {
    const filtered = getFilteredProducts();
    const total = filtered.length;
    const shownList = filtered.slice(0, state.visibleCount);
    const filterCount = countActiveFilters();

    // Update page heading & SEO metadata
    document.title = `Sitara \u2014 ${state.category}`;
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = `Shop ${state.category} online at Sitara India. ${CATEGORY_SUBTITLES[state.category] || ""}`;

    if (plpTitle) plpTitle.textContent = state.category;
    if (plpBreadcrumb) plpBreadcrumb.textContent = state.category;
    if (plpSubtitle) {
      plpSubtitle.textContent =
        CATEGORY_SUBTITLES[state.category] || CATEGORY_SUBTITLES["All Kurtis"];
    }
    if (plpCount) {
      plpCount.textContent = `${total} ${total === 1 ? "product" : "products"}`;
    }

    // Update mobile filter badge & button text
    if (filterTriggerCount) {
      filterTriggerCount.textContent = String(filterCount);
      filterTriggerCount.hidden = filterCount === 0;
    }
    if (mobileApplyBtn) {
      mobileApplyBtn.textContent = `Show ${total} ${total === 1 ? "Kurti" : "Kurtis"}`;
    }

    renderActiveFilterChips();

    // Render product grid or empty state
    if (plpGrid) {
      plpGrid.innerHTML = "";
      shownList.forEach((product) => {
        plpGrid.appendChild(createProductCard(product));
      });
      plpGrid.hidden = total === 0;
    }

    if (plpEmpty) {
      plpEmpty.hidden = total > 0;
    }

    // Pagination / Load more
    if (plpPagination) {
      if (total === 0) {
        plpPagination.hidden = true;
      } else {
        plpPagination.hidden = false;
        const shownCount = shownList.length;
        if (paginationStatus) {
          paginationStatus.textContent = `Showing ${shownCount} of ${total} kurtis`;
        }
        if (paginationFill) {
          paginationFill.style.width = `${Math.round((shownCount / total) * 100)}%`;
        }
        if (loadMoreBtn) {
          loadMoreBtn.hidden = shownCount >= total;
        }
      }
    }
  }

  // Filter Event Helpers
  function toggleSize(size) {
    if (state.sizes.has(size)) {
      state.sizes.delete(size);
    } else {
      state.sizes.add(size);
    }
    sizeButtons.forEach((btn) => {
      const active = state.sizes.has(btn.dataset.size);
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    state.visibleCount = getPageSize();
    render();
  }

  function uncheckInput(inputs, value, setRef) {
    setRef.delete(value);
    const input = inputs.find((i) => i.value === value);
    if (input) input.checked = false;
    state.visibleCount = getPageSize();
    render();
  }

  function bindCheckboxGroup(inputs, setRef) {
    inputs.forEach((input) => {
      input.addEventListener("change", () => {
        if (input.checked) {
          setRef.add(input.value);
        } else {
          setRef.delete(input.value);
        }
        state.visibleCount = getPageSize();
        render();
      });
    });
  }

  function clearAllFilters() {
    state.sizes.clear();
    state.prices.clear();
    state.fabrics.clear();
    state.colours.clear();
    state.occasions.clear();
    state.minDiscount = 0;
    state.visibleCount = getPageSize();

    sizeButtons.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-pressed", "false");
    });
    [...priceInputs, ...fabricInputs, ...colourInputs, ...occasionInputs].forEach((input) => {
      input.checked = false;
    });
    const allDiscount = discountInputs.find((i) => i.value === "0");
    if (allDiscount) allDiscount.checked = true;

    render();
  }

  // Bind UI Events
  sizeButtons.forEach((btn) => {
    btn.addEventListener("click", () => toggleSize(btn.dataset.size));
  });

  bindCheckboxGroup(priceInputs, state.prices);
  bindCheckboxGroup(fabricInputs, state.fabrics);
  bindCheckboxGroup(colourInputs, state.colours);
  bindCheckboxGroup(occasionInputs, state.occasions);

  discountInputs.forEach((radio) => {
    radio.addEventListener("change", () => {
      if (radio.checked) {
        state.minDiscount = Number(radio.value) || 0;
        state.visibleCount = getPageSize();
        render();
      }
    });
  });

  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      state.sort = sortSelect.value;
      state.visibleCount = getPageSize();
      render();
    });
  }

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", () => {
      state.visibleCount += getPageSize();
      render();
    });
  }

  if (desktopClearBtn) desktopClearBtn.addEventListener("click", clearAllFilters);
  if (mobileClearBtn) mobileClearBtn.addEventListener("click", clearAllFilters);
  if (emptyResetBtn) emptyResetBtn.addEventListener("click", clearAllFilters);

  // Mobile Slide-In Filter Drawer
  function setDrawerOpen(isOpen) {
    if (!filtersDrawer || !drawerBackdrop || !openFiltersBtn) return;
    filtersDrawer.classList.toggle("is-open", isOpen);
    drawerBackdrop.classList.toggle("is-open", isOpen);
    openFiltersBtn.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  if (openFiltersBtn) {
    openFiltersBtn.addEventListener("click", () => setDrawerOpen(true));
  }
  if (closeFiltersBtn) {
    closeFiltersBtn.addEventListener("click", () => setDrawerOpen(false));
  }
  if (drawerBackdrop) {
    drawerBackdrop.addEventListener("click", () => setDrawerOpen(false));
  }
  if (mobileApplyBtn) {
    mobileApplyBtn.addEventListener("click", () => setDrawerOpen(false));
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && filtersDrawer && filtersDrawer.classList.contains("is-open")) {
      setDrawerOpen(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024 && filtersDrawer && filtersDrawer.classList.contains("is-open")) {
      setDrawerOpen(false);
    }
  });

  // Initialize Page
  renderCategoryPills();
  syncNavHighlight();
  render();
})();
