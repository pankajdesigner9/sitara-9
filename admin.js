(() => {
  "use strict";

  const store = window.SitaraStore;
  if (!store) return;

  const {
    CATEGORIES,
    PRODUCTS,
    DEFAULT_COUPONS,
    loadCms,
    saveCms,
    resetCms,
    compressImageFile,
    formatRupees,
    showToast,
    loadOrders,
    loadReturns,
    saveReturns,
    loadAdminAlerts,
    dismissAdminAlert,
    loadCustomerMessages,
    confirmCodOrder,
    markOrderPacked,
    shipOrderWithTracking,
    markOrderDelivered,
    simulateThreeDaysAfterDelivery,
    completeReturnRequest,
    runLifecycleAutomations
  } = store;

  const ADMIN_AUTH_KEY = "sitara_admin_auth_v2";
  const ADMIN_SESSION_KEY = "sitara_admin_logged_in_v1";
  const ADMIN_SESSION_USER_KEY = "sitara_admin_user_v1";
  const ADMIN_PRODUCTS_KEY = "sitara_admin_products_v1";
  const ADMIN_COUPONS_KEY = "sitara_admin_coupons_v1";
  const ADMIN_BANNERS_KEY = "sitara_admin_banners_v1";

  const DEFAULT_USER_HASH = "aad04422e9ebdb9faa10fe0b63531ab1b43aca13e51e4ce1fc5bcb40cd784fb4";
  const DEFAULT_PASS_HASH = "eec6116b46523a1397582444d81efeb556fa369615f78f95ad1095f50ae58eb6";

  const DEFAULT_BANNERS = [
    { tag: "Limited Time", text: "Flat 20% off on 3-Piece Kurti Sets", cta: "Shop Now", href: "category.html?category=Kurti%20Sets%20(Kurti%20%2B%20Pant%20%2B%20Dupatta)" },
    { tag: "Pan-India", text: "Free shipping across India above \u20B9999", cta: "Explore", href: "category.html?category=Daily%20%2F%20Casual%20Wear%20Kurtis" },
    { tag: "Festive Sale", text: "Festive Sale \u2014 Up to 30% off Party Kurtis", cta: "View Edit", href: "category.html?category=Party%20%2F%20Festive%20Wear" },
    { tag: "Inclusive Sizing", text: "Sizes S to XXL in Breathable Mulmul & Cotton", cta: "Discover", href: "category.html?category=Plus%20Size%20Kurtis" }
  ];

  // =========================================================
  // 0. Single-Login Authentication Gate
  // =========================================================
  async function sha256Hex(text) {
    const data = new TextEncoder().encode(text);
    const buf = await window.crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  function getStoredAuthOverrides() {
    try {
      const raw = window.localStorage.getItem(ADMIN_AUTH_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.userHash && parsed.passHash) return parsed;
      }
    } catch {
      // Fallback to default salted hashes
    }
    return null;
  }

  async function verifyAdminLogin(username, password) {
    const uHash = await sha256Hex(`sitara-u:${username}`);
    const pHash = await sha256Hex(`sitara-p:${password}`);
    const custom = getStoredAuthOverrides();
    if (custom) {
      return uHash === custom.userHash && pHash === custom.passHash;
    }
    return uHash === DEFAULT_USER_HASH && pHash === DEFAULT_PASS_HASH;
  }

  function isLoggedIn() {
    try {
      return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === "1";
    } catch {
      return false;
    }
  }

  function setLoggedIn(val, username = "") {
    try {
      if (val) {
        window.sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
        if (username) window.sessionStorage.setItem(ADMIN_SESSION_USER_KEY, username);
      } else {
        window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
        window.sessionStorage.removeItem(ADMIN_SESSION_USER_KEY);
      }
    } catch {
      // Ignore storage error
    }
  }

  const loginScreen = document.getElementById("admin-login-screen");
  const adminApp = document.getElementById("admin-app");
  const logoutBtn = document.getElementById("admin-logout-btn");
  const loginForm = document.getElementById("admin-login-form");
  const loginUserInp = document.getElementById("login-username");
  const loginPassInp = document.getElementById("login-password");
  const loginErrorEl = document.getElementById("login-error");

  function syncAuthView() {
    const authed = isLoggedIn();
    loginScreen.hidden = authed;
    adminApp.hidden = !authed;
    logoutBtn.hidden = !authed;
    if (authed) {
      initDashboardApp();
    }
  }

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const u = loginUserInp.value.trim();
    const p = loginPassInp.value;
    if (!u || !p) {
      loginErrorEl.textContent = "Please enter both username and password.";
      return;
    }
    try {
      const ok = await verifyAdminLogin(u, p);
      if (ok) {
        loginErrorEl.textContent = "";
        setLoggedIn(true, u);
        syncAuthView();
        showToast("Welcome to Sitara Master Admin");
      } else {
        loginErrorEl.textContent = "Invalid username or password.";
      }
    } catch {
      loginErrorEl.textContent = "Unable to verify login in this browser context.";
    }
  });

  logoutBtn.addEventListener("click", () => {
    setLoggedIn(false);
    loginPassInp.value = "";
    syncAuthView();
    showToast("Signed out of Admin Panel");
  });

  let initialized = false;
  function initDashboardApp() {
    if (initialized) {
      renderDashboard();
      return;
    }
    initialized = true;

    function saveProducts() {
      try {
        window.localStorage.setItem(ADMIN_PRODUCTS_KEY, JSON.stringify(PRODUCTS));
        return true;
      } catch {
        return false;
      }
    }

    function loadCoupons() {
      try {
        const raw = window.localStorage.getItem(ADMIN_COUPONS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === "object") return parsed;
        }
      } catch {
        // Fallback
      }
      return JSON.parse(JSON.stringify(DEFAULT_COUPONS));
    }

    function saveCoupons(obj) {
      try {
        window.localStorage.setItem(ADMIN_COUPONS_KEY, JSON.stringify(obj));
      } catch {
        // Ignore storage error
      }
    }

    function loadBanners() {
      try {
        const raw = window.localStorage.getItem(ADMIN_BANNERS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length === 4) return parsed;
        }
      } catch {
        // Fallback
      }
      return JSON.parse(JSON.stringify(DEFAULT_BANNERS));
    }

    // Tab Navigation
    const navBtns = Array.from(document.querySelectorAll("[data-admin-tab]"));
    const panels = {
      dashboard: document.getElementById("admin-tab-dashboard"),
      header: document.getElementById("admin-tab-header"),
      pages: document.getElementById("admin-tab-pages"),
      products: document.getElementById("admin-tab-products"),
      orders: document.getElementById("admin-tab-orders"),
      returns: document.getElementById("admin-tab-returns"),
      marketing: document.getElementById("admin-tab-marketing"),
      customers: document.getElementById("admin-tab-customers"),
      settings: document.getElementById("admin-tab-settings")
    };

    function switchTab(tab) {
      navBtns.forEach((b) => {
        const active = b.dataset.adminTab === tab;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      Object.entries(panels).forEach(([key, el]) => {
        if (el) el.hidden = key !== tab;
      });
    }

    navBtns.forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.adminTab));
    });

    // =========================================================
    // 1. Dashboard KPIs, Alerts & Messages
    // =========================================================
    function renderAlerts() {
      const alerts = loadAdminAlerts();
      const orders = loadOrders();
      const codPendingCount = orders.filter((o) => o.status === "Needs confirmation").length;

      const alertsPanel = document.getElementById("admin-alerts-panel");
      const alertsCountEl = document.getElementById("admin-alerts-count");
      const alertsListEl = document.getElementById("admin-alerts-list");
      const orderBadge = document.getElementById("admin-orders-alert-badge");

      if (orderBadge) {
        const badgeTotal = alerts.length + codPendingCount;
        orderBadge.textContent = String(alerts.length || codPendingCount);
        orderBadge.hidden = badgeTotal === 0;
      }

      if (!alertsPanel || !alertsListEl) return;
      alertsPanel.hidden = alerts.length === 0;
      if (alertsCountEl) alertsCountEl.textContent = String(alerts.length);
      alertsListEl.innerHTML = "";

      alerts.slice(0, 6).forEach((al) => {
        const row = document.createElement("div");
        row.className = "admin-alert-item";
        row.innerHTML = `
          <div>
            <strong>${al.title}</strong>
            <div class="checkout-mini-row__meta">${al.detail} &bull; ${al.createdAt}</div>
          </div>
          <div class="admin-actions-row">
            ${al.orderId ? '<button type="button" class="admin-mini-btn" data-act="view">View Order</button>' : ""}
            <button type="button" class="admin-mini-btn" data-act="dismiss">Dismiss</button>
          </div>
        `;
        const viewBtn = row.querySelector('[data-act="view"]');
        if (viewBtn) {
          viewBtn.addEventListener("click", () => {
            switchTab("orders");
            renderOrdersTable();
          });
        }
        row.querySelector('[data-act="dismiss"]').addEventListener("click", () => {
          dismissAdminAlert(al.id);
          renderAlerts();
        });
        alertsListEl.appendChild(row);
      });
    }

    function renderMessagesFeed() {
      const feedEl = document.getElementById("admin-messages-feed");
      if (!feedEl) return;
      const msgs = loadCustomerMessages();
      feedEl.innerHTML = "";

      if (msgs.length === 0) {
        feedEl.innerHTML = `<p class="section__subtitle">No automated messages sent yet. Confirm, ship, or deliver an order to see live WhatsApp &amp; Email triggers.</p>`;
        return;
      }

      msgs.slice(0, 8).forEach((m) => {
        const item = document.createElement("div");
        item.className = "msg-feed-item";
        item.innerHTML = `
          <div class="msg-feed-item__head">
            <div>
              <span class="channel-pill channel-pill--wa" style="margin-right:6px;">WhatsApp + Email</span>
              <strong>${m.event}</strong> (#${m.orderId})
            </div>
            <span class="checkout-mini-row__meta">To: ${m.recipient} &bull; ${m.sentAt}</span>
          </div>
          <div style="color:var(--ink-primary);">${m.whatsappText}</div>
          <div class="checkout-mini-row__meta" style="margin-top:4px;">Email Subject: ${m.emailSubject}</div>
        `;
        feedEl.appendChild(item);
      });
    }

    function renderDashboard() {
      runLifecycleAutomations();
      const orders = loadOrders();
      const returns = loadReturns();
      const lowStockItems = PRODUCTS.filter((p) => Number(p.stock) <= 5);
      const openReturns = returns.filter((r) => r.status === "Pending Pickup" || r.status === "Approved");
      const totalSales = orders.reduce((sum, o) => sum + Number(o.total || 0), 0);
      const codPending = orders.filter((o) => o.status === "Needs confirmation").length;

      document.getElementById("kpi-orders").textContent = String(orders.length);
      document.getElementById("kpi-orders-sub").textContent =
        codPending > 0 ? `${codPending} COD awaiting confirmation` : "All orders confirmed";
      document.getElementById("kpi-sales").textContent = formatRupees(totalSales);
      document.getElementById("kpi-low-stock").textContent = String(lowStockItems.length);
      document.getElementById("kpi-returns").textContent = String(openReturns.length);

      renderAlerts();
      renderMessagesFeed();

      const topWrap = document.getElementById("dash-top-products");
      topWrap.innerHTML = "";
      [...PRODUCTS]
        .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
        .slice(0, 4)
        .forEach((p) => {
          const row = document.createElement("div");
          row.className = "checkout-mini-row";
          row.innerHTML = `
            <img src="${p.image}" alt="${p.name}" />
            <div>
              <div class="checkout-mini-row__name">${p.name}</div>
              <div class="checkout-mini-row__meta">${p.category} &bull; Stock: ${p.stock}</div>
            </div>
            <strong>${formatRupees(p.price)}</strong>
          `;
          topWrap.appendChild(row);
        });

      const lowWrap = document.getElementById("dash-low-stock");
      lowWrap.innerHTML = "";
      if (lowStockItems.length === 0) {
        lowWrap.innerHTML = `<p class="section__subtitle">All kurtis have healthy stock (&gt; 5 units).</p>`;
      } else {
        lowStockItems.forEach((p) => {
          const row = document.createElement("div");
          row.className = "checkout-mini-row";
          row.innerHTML = `
            <img src="${p.image}" alt="${p.name}" />
            <div>
              <div class="checkout-mini-row__name">${p.name}</div>
              <div class="checkout-mini-row__meta"><span class="stock-pill stock-pill--low">${p.stock} left</span> &bull; ${p.fabric}</div>
            </div>
            <button type="button" class="admin-mini-btn">+10 Restock</button>
          `;
          row.querySelector("button").addEventListener("click", () => {
            p.stock = Number(p.stock) + 10;
            saveProducts();
            renderDashboard();
            renderProductsTable();
            showToast(`Restocked "${p.name}" (+10 units)`);
          });
          lowWrap.appendChild(row);
        });
      }
    }

    // =========================================================
    // 2. Header, Navigation Menu & Footer Editor (Global CMS)
    // =========================================================
    const cmsBrandName = document.getElementById("cms-brand-name");
    const cmsSearchPh = document.getElementById("cms-search-ph");
    const cmsWaNum = document.getElementById("cms-wa-num");
    const cmsWaGreet = document.getElementById("cms-wa-greet");
    const cmsShowSlider = document.getElementById("cms-show-slider");
    const cmsShowAccount = document.getElementById("cms-show-account");
    const cmsShowWishlist = document.getElementById("cms-show-wishlist");
    const cmsWaEnabled = document.getElementById("cms-wa-enabled");
    const cmsMenuList = document.getElementById("cms-menu-list");

    const cmsFtTagline = document.getElementById("cms-ft-tagline");
    const cmsFtCopy = document.getElementById("cms-ft-copy");
    const cmsFtIg = document.getElementById("cms-ft-ig");
    const cmsFtFb = document.getElementById("cms-ft-fb");
    const cmsFtPin = document.getElementById("cms-ft-pin");
    const cmsFtYt = document.getElementById("cms-ft-yt");
    const cmsFtPayments = document.getElementById("cms-ft-payments");

    let workingNavItems = [];

    function loadHeaderMenuFooterEditor() {
      const cms = loadCms();
      cmsBrandName.value = cms.header.brandName;
      cmsSearchPh.value = cms.header.searchPlaceholder;
      cmsWaNum.value = cms.header.whatsappNumber;
      cmsWaGreet.value = cms.header.whatsappGreeting;
      cmsShowSlider.checked = cms.header.showOfferSlider !== false;
      cmsShowAccount.checked = cms.header.showAccountIcon !== false;
      cmsShowWishlist.checked = cms.header.showWishlistIcon !== false;
      cmsWaEnabled.checked = cms.header.whatsappEnabled !== false;

      workingNavItems = JSON.parse(JSON.stringify(cms.navItems || []));
      renderMenuEditor();

      cmsFtTagline.value = cms.footer.tagline;
      cmsFtCopy.value = cms.footer.copyright;
      cmsFtIg.value = cms.footer.instagramUrl;
      cmsFtFb.value = cms.footer.facebookUrl;
      cmsFtPin.value = cms.footer.pinterestUrl;
      cmsFtYt.value = cms.footer.youtubeUrl;
      cmsFtPayments.checked = cms.footer.showPayments !== false;
    }

    function renderMenuEditor() {
      cmsMenuList.innerHTML = "";
      workingNavItems.forEach((item, idx) => {
        const row = document.createElement("div");
        row.className = "cms-menu-item-row";
        row.innerHTML = `
          <div class="field">
            <label class="field__label">Menu Label #${idx + 1}</label>
            <input type="text" class="field__input" data-m-idx="${idx}" data-m-key="label" />
          </div>
          <div class="field">
            <label class="field__label">Destination URL / Page</label>
            <input type="text" class="field__input" data-m-idx="${idx}" data-m-key="href" />
          </div>
          <div class="cms-menu-item-row__controls">
            <label class="filter-check"><input type="checkbox" data-m-idx="${idx}" data-m-key="accent" /><span>Accent</span></label>
            <div class="admin-actions-row">
              <button type="button" class="admin-mini-btn" data-m-move="up">&uarr;</button>
              <button type="button" class="admin-mini-btn" data-m-move="down">&darr;</button>
              <button type="button" class="admin-mini-btn admin-mini-btn--danger" data-m-del="1">Remove</button>
            </div>
          </div>
        `;
        const lblInp = row.querySelector('[data-m-key="label"]');
        const hrefInp = row.querySelector('[data-m-key="href"]');
        const accChk = row.querySelector('[data-m-key="accent"]');
        lblInp.value = item.label;
        hrefInp.value = item.href;
        accChk.checked = Boolean(item.accent);

        lblInp.addEventListener("input", () => (workingNavItems[idx].label = lblInp.value));
        hrefInp.addEventListener("input", () => (workingNavItems[idx].href = hrefInp.value));
        accChk.addEventListener("change", () => (workingNavItems[idx].accent = accChk.checked));

        row.querySelector('[data-m-move="up"]').addEventListener("click", () => {
          if (idx > 0) {
            [workingNavItems[idx - 1], workingNavItems[idx]] = [workingNavItems[idx], workingNavItems[idx - 1]];
            renderMenuEditor();
          }
        });
        row.querySelector('[data-m-move="down"]').addEventListener("click", () => {
          if (idx < workingNavItems.length - 1) {
            [workingNavItems[idx + 1], workingNavItems[idx]] = [workingNavItems[idx], workingNavItems[idx + 1]];
            renderMenuEditor();
          }
        });
        row.querySelector('[data-m-del="1"]').addEventListener("click", () => {
          workingNavItems.splice(idx, 1);
          renderMenuEditor();
        });

        cmsMenuList.appendChild(row);
      });
    }

    document.getElementById("cms-add-menu-btn").addEventListener("click", () => {
      workingNavItems.push({ label: "New Offer Edit", href: "category.html", category: "", accent: false });
      renderMenuEditor();
    });

    document.getElementById("cms-save-menu-btn").addEventListener("click", () => {
      const cms = loadCms();
      cms.navItems = workingNavItems.filter((i) => i.label.trim().length > 0);
      saveCms(cms);
      showToast("Navigation menu updated across all pages!");
    });

    document.getElementById("cms-header-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const cms = loadCms();
      cms.header.brandName = cmsBrandName.value.trim() || "Sitara";
      cms.header.searchPlaceholder = cmsSearchPh.value.trim() || "Search kurtis...";
      cms.header.whatsappNumber = cmsWaNum.value.replace(/\D/g, "") || "919876543210";
      cms.header.whatsappGreeting = cmsWaGreet.value.trim();
      cms.header.showOfferSlider = cmsShowSlider.checked;
      cms.header.showAccountIcon = cmsShowAccount.checked;
      cms.header.showWishlistIcon = cmsShowWishlist.checked;
      cms.header.whatsappEnabled = cmsWaEnabled.checked;
      saveCms(cms);
      showToast("Header & WhatsApp settings saved for all pages!");
    });

    document.getElementById("cms-footer-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const cms = loadCms();
      cms.footer.tagline = cmsFtTagline.value.trim();
      cms.footer.copyright = cmsFtCopy.value.trim();
      cms.footer.instagramUrl = cmsFtIg.value.trim();
      cms.footer.facebookUrl = cmsFtFb.value.trim();
      cms.footer.pinterestUrl = cmsFtPin.value.trim();
      cms.footer.youtubeUrl = cmsFtYt.value.trim();
      cms.footer.showPayments = cmsFtPayments.checked;
      saveCms(cms);
      showToast("Footer updated across all pages!");
    });

    // =========================================================
    // 3. All Pages Content Editor
    // =========================================================
    const PAGE_OPTIONS = [
      { key: "home", label: "Home Page", url: "index.html" },
      { key: "category", label: "Category Listing", url: "category.html" },
      { key: "product", label: "Product Detail", url: "product.html" },
      { key: "cartCheckout", label: "Cart & Checkout", url: "cart.html" },
      { key: "track", label: "Track Order", url: "track.html" },
      { key: "about", label: "About Us", url: "about.html" },
      { key: "contact", label: "Contact Us", url: "contact.html" },
      { key: "faq", label: "FAQ Page", url: "faq.html" },
      { key: "policies", label: "Policy Pages (4)", url: "shipping-policy.html" }
    ];

    const pagePillsEl = document.getElementById("cms-page-pills");
    const pageFieldsEl = document.getElementById("cms-page-fields");
    const pageForm = document.getElementById("cms-page-form");
    const previewLinkEl = document.getElementById("cms-preview-page-link");
    let activeCmsPageKey = "home";

    const STUDIO_IMAGE_PRESETS = [
      { value: "images/hero-sitara.jpg", label: "Hero Festive Maroon" },
      { value: "images/daily-cotton.jpg", label: "Daily Cotton Photo" },
      { value: "images/ivory-slub.jpg", label: "Ivory Slub Photo" },
      { value: "images/anarkali-mulmul.jpg", label: "Anarkali Mulmul Photo" },
      { value: "images/gold-aline.jpg", label: "Antique Gold A-Line Photo" },
      { value: "images/kurti-set-maroon.jpg", label: "Maroon Kurti Set Photo" },
      { value: "images/chikankari-set.jpg", label: "Chikankari Set Photo" },
      { value: "images/party-velvet.jpg", label: "Party Velvet Photo" },
      { value: "images/champagne-organza.jpg", label: "Champagne Organza Photo" },
      { value: "images/plus-size-plum.jpg", label: "Plus Size Plum Photo" }
    ];

    function buildPresetOptions(selectedVal) {
      const opts = STUDIO_IMAGE_PRESETS.map(
        (p) => `<option value="${p.value}"${p.value === selectedVal ? " selected" : ""}>${p.label}</option>`
      ).join("");
      const isPreset = STUDIO_IMAGE_PRESETS.some((p) => p.value === selectedVal);
      return `<option value=""${!isPreset ? " selected" : ""}>-- Custom URL / Uploaded Image --</option>${opts}`;
    }

    function createImageControlHtml(prefixId, label, currentVal, currentMobileVal = "") {
      const safeVal = currentVal || "images/daily-cotton.jpg";
      const safeMobileVal = currentMobileVal || "";
      const mobilePreviewSrc = safeMobileVal || safeVal;
      return `
        <div class="field" data-img-control="${prefixId}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <label for="${prefixId}-url" class="field__label" style="margin:0;">${label}</label>
            <div style="display:inline-flex;gap:4px;">
              <button type="button" class="cms-page-pill is-active" data-img-tab-btn="${prefixId}" data-mode="desktop" style="padding:3px 10px;font-size:0.72rem;">Desktop</button>
              <button type="button" class="cms-page-pill" data-img-tab-btn="${prefixId}" data-mode="mobile" style="padding:3px 10px;font-size:0.72rem;">Mobile View${safeMobileVal ? " &#10003;" : ""}</button>
            </div>
          </div>

          <div data-img-pane="${prefixId}" data-mode="desktop" style="display:flex;gap:8px;align-items:center;margin-bottom:4px;">
            <img id="${prefixId}-prev" src="${safeVal}" alt="${label} desktop" style="width:48px;height:58px;object-fit:cover;border-radius:6px;border:1px solid var(--border);flex-shrink:0;" />
            <div style="flex:1;display:flex;flex-direction:column;gap:6px;">
              <select id="${prefixId}-preset" class="field__select">${buildPresetOptions(safeVal)}</select>
              <div class="cms-img-upload-row">
                <input type="text" id="${prefixId}-url" class="field__input" placeholder="images/... or https://..." style="flex:1;" />
                <input type="file" id="${prefixId}-file" accept="image/*" style="font-size:0.75rem;max-width:145px;" />
              </div>
            </div>
          </div>

          <div data-img-pane="${prefixId}" data-mode="mobile" style="display:none;gap:8px;align-items:center;margin-bottom:4px;background:var(--bg-ivory);padding:8px;border-radius:var(--radius-sm);border:1px dashed var(--border-sand);">
            <img id="${prefixId}-m-prev" src="${mobilePreviewSrc}" alt="${label} mobile" style="width:48px;height:58px;object-fit:cover;border-radius:6px;border:1px solid var(--border);flex-shrink:0;" />
            <div style="flex:1;display:flex;flex-direction:column;gap:6px;">
              <div style="display:flex;gap:6px;align-items:center;">
                <select id="${prefixId}-m-preset" class="field__select" style="flex:1;">
                  <option value=""${!safeMobileVal ? " selected" : ""}>-- Same as Desktop --</option>
                  ${STUDIO_IMAGE_PRESETS.map((p) => `<option value="${p.value}"${p.value === safeMobileVal ? " selected" : ""}>${p.label}</option>`).join("")}
                </select>
                <button type="button" id="${prefixId}-m-clear" class="admin-mini-btn">Clear</button>
              </div>
              <div class="cms-img-upload-row">
                <input type="text" id="${prefixId}-m-url" class="field__input" placeholder="Mobile URL (&lt; 768px, optional)" style="flex:1;" />
                <input type="file" id="${prefixId}-m-file" accept="image/*" style="font-size:0.75rem;max-width:145px;" />
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function switchImageControlMode(prefixId, mode) {
      const btns = document.querySelectorAll(`[data-img-tab-btn="${prefixId}"]`);
      const panes = document.querySelectorAll(`[data-img-pane="${prefixId}"]`);
      btns.forEach((b) => b.classList.toggle("is-active", b.dataset.mode === mode));
      panes.forEach((p) => {
        p.style.display = p.dataset.mode === mode ? "flex" : "none";
      });
    }

    function wireImageControl(prefixId, initialVal, maxWidth = 1000, initialMobileVal = "") {
      const presetEl = document.getElementById(`${prefixId}-preset`);
      const urlEl = document.getElementById(`${prefixId}-url`);
      const fileEl = document.getElementById(`${prefixId}-file`);
      const prevEl = document.getElementById(`${prefixId}-prev`);

      const mPresetEl = document.getElementById(`${prefixId}-m-preset`);
      const mUrlEl = document.getElementById(`${prefixId}-m-url`);
      const mFileEl = document.getElementById(`${prefixId}-m-file`);
      const mPrevEl = document.getElementById(`${prefixId}-m-prev`);
      const mClearBtn = document.getElementById(`${prefixId}-m-clear`);
      const mobileBtn = document.querySelector(`[data-img-tab-btn="${prefixId}"][data-mode="mobile"]`);

      if (!urlEl || !prevEl) return;
      urlEl.value = initialVal || "";
      prevEl.src = initialVal || "images/daily-cotton.jpg";

      const refreshMobileUi = () => {
        if (!mUrlEl || !mPrevEl) return;
        const mVal = mUrlEl.value.trim();
        mPrevEl.src = mVal || urlEl.value.trim() || "images/daily-cotton.jpg";
        if (mobileBtn) {
          mobileBtn.innerHTML = mVal ? "Mobile View &#10003;" : "Mobile View";
        }
      };

      if (mUrlEl) {
        mUrlEl.value = initialMobileVal || "";
        refreshMobileUi();
      }

      document.querySelectorAll(`[data-img-tab-btn="${prefixId}"]`).forEach((b) => {
        b.addEventListener("click", () => switchImageControlMode(prefixId, b.dataset.mode));
      });

      if (presetEl) {
        presetEl.addEventListener("change", () => {
          if (!presetEl.value) return;
          urlEl.value = presetEl.value;
          prevEl.src = presetEl.value;
          refreshMobileUi();
        });
      }
      urlEl.addEventListener("input", () => {
        const val = urlEl.value.trim();
        if (val) prevEl.src = val;
        if (presetEl) {
          const match = STUDIO_IMAGE_PRESETS.some((p) => p.value === val);
          presetEl.value = match ? val : "";
        }
        refreshMobileUi();
      });
      if (fileEl) {
        fileEl.addEventListener("change", async () => {
          const file = fileEl.files && fileEl.files[0];
          if (!file) return;
          try {
            const compressed = typeof compressImageFile === "function"
              ? await compressImageFile(file, maxWidth, 0.82)
              : "";
            if (compressed) {
              urlEl.value = compressed;
              prevEl.src = compressed;
              if (presetEl) presetEl.value = "";
              refreshMobileUi();
              showToast("Desktop image ready! Click 'Save Page Changes' to publish.");
            }
          } catch {
            showToast("Could not read this image file.");
          }
        });
      }

      if (mPresetEl && mUrlEl) {
        mPresetEl.addEventListener("change", () => {
          mUrlEl.value = mPresetEl.value;
          if (mFileEl) mFileEl.value = "";
          refreshMobileUi();
        });
      }
      if (mUrlEl) {
        mUrlEl.addEventListener("input", () => {
          const val = mUrlEl.value.trim();
          if (mPresetEl) {
            const match = STUDIO_IMAGE_PRESETS.some((p) => p.value === val);
            mPresetEl.value = match ? val : "";
          }
          refreshMobileUi();
        });
      }
      if (mClearBtn && mUrlEl) {
        mClearBtn.addEventListener("click", () => {
          mUrlEl.value = "";
          if (mPresetEl) mPresetEl.value = "";
          if (mFileEl) mFileEl.value = "";
          refreshMobileUi();
        });
      }
      if (mFileEl && mUrlEl) {
        mFileEl.addEventListener("change", async () => {
          const file = mFileEl.files && mFileEl.files[0];
          if (!file) return;
          try {
            const mobileMaxW = Math.min(640, maxWidth);
            const compressed = typeof compressImageFile === "function"
              ? await compressImageFile(file, mobileMaxW, 0.8)
              : "";
            if (compressed) {
              mUrlEl.value = compressed;
              if (mPresetEl) mPresetEl.value = "";
              refreshMobileUi();
              showToast("Mobile view image ready! Click 'Save Page Changes' to publish.");
            }
          } catch {
            showToast("Could not read this mobile image file.");
          }
        });
      }
    }

    function createFieldHtml(id, label, val, type = "text") {
      if (type === "textarea") {
        return `<div class="field"><label for="${id}" class="field__label">${label}</label><textarea id="${id}" class="field__textarea"></textarea></div>`;
      }
      return `<div class="field"><label for="${id}" class="field__label">${label}</label><input type="${type}" id="${id}" class="field__input" /></div>`;
    }

    function renderPageEditor() {
      const cms = loadCms();
      pagePillsEl.innerHTML = "";
      PAGE_OPTIONS.forEach((opt) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = opt.key === activeCmsPageKey ? "cms-page-pill is-active" : "cms-page-pill";
        b.textContent = opt.label;
        b.addEventListener("click", () => {
          activeCmsPageKey = opt.key;
          previewLinkEl.href = opt.url;
          renderPageEditor();
        });
        pagePillsEl.appendChild(b);
      });

      const currentMeta = PAGE_OPTIONS.find((p) => p.key === activeCmsPageKey);
      if (currentMeta) previewLinkEl.href = currentMeta.url;
      pageFieldsEl.innerHTML = "";

      if (activeCmsPageKey === "home") {
        const h = cms.pages.home;
        const instaList = Array.isArray(h.instaImages) && h.instaImages.length === 6
          ? h.instaImages
          : [
              "images/daily-cotton.jpg",
              "images/anarkali-mulmul.jpg",
              "images/kurti-set-maroon.jpg",
              "images/party-velvet.jpg",
              "images/gold-aline.jpg",
              "images/plus-size-plum.jpg"
            ];
        const instaMobileList = Array.isArray(h.instaMobileImages) && h.instaMobileImages.length === 6
          ? h.instaMobileImages
          : ["", "", "", "", "", ""];
        pageFieldsEl.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:10px 14px;background:var(--bg-ivory);border:1px solid var(--border-sand);border-radius:var(--radius-sm);margin-bottom:14px;">
            <span style="font-size:0.84rem;font-weight:600;color:var(--maroon);">Image Viewport Mode:</span>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="cms-page-pill is-active" data-home-view-mode="desktop">Desktop Images</button>
              <button type="button" class="cms-page-pill" data-home-view-mode="mobile">Mobile View Images (&lt; 768px)</button>
            </div>
          </div>
          <div class="cms-sub-section">
            <h3 class="cms-sub-section__title">Hero Banner</h3>
            <div class="form-grid form-grid--2">
              ${createFieldHtml("pf-h-eyebrow", "Hero Eyebrow", "")}
              ${createFieldHtml("pf-h-title", "Hero Headline", "")}
              ${createFieldHtml("pf-h-cta", "Button Text", "")}
              ${createFieldHtml("pf-h-link", "Button Link", "")}
              <div style="grid-column:1 / -1;">${createImageControlHtml("pf-h-img", "Hero Banner Image", h.heroImage, h.heroMobileImage)}</div>
              <div style="grid-column:1 / -1;">${createFieldHtml("pf-h-sub", "Hero Subtitle", "", "textarea")}</div>
            </div>
          </div>
          <div class="cms-sub-section">
            <h3 class="cms-sub-section__title">5 Category Cards (Shop by Category)</h3>
            <div class="form-grid form-grid--2" style="margin-bottom:12px;">
              ${createFieldHtml("pf-c-title", "Section Title", "")}
              ${createFieldHtml("pf-c-sub", "Section Subtitle", "")}
            </div>
            <div id="pf-cat-cards" class="form-grid form-grid--2"></div>
          </div>
          <div class="cms-sub-section">
            <h3 class="cms-sub-section__title">Product Rows, Offer of the Week &amp; Newsletter</h3>
            <div class="form-grid form-grid--2">
              ${createFieldHtml("pf-na-title", "New Arrivals Title", "")}
              ${createFieldHtml("pf-na-sub", "New Arrivals Subtitle", "")}
              ${createFieldHtml("pf-bs-title", "Bestsellers Title", "")}
              ${createFieldHtml("pf-bs-sub", "Bestsellers Subtitle", "")}
              ${createFieldHtml("pf-ow-tag", "Offer Banner Tag", "")}
              ${createFieldHtml("pf-ow-title", "Offer Banner Title", "")}
              ${createFieldHtml("pf-ow-code", "Offer Promo Code", "")}
              ${createFieldHtml("pf-ow-cta", "Offer Button Text", "")}
              <div style="grid-column:1 / -1;">${createImageControlHtml("pf-ow-img", "Offer of the Week Image", h.offerImage, h.offerMobileImage)}</div>
              <div style="grid-column:1 / -1;">${createFieldHtml("pf-ow-text", "Offer Description", "", "textarea")}</div>
              ${createFieldHtml("pf-nl-title", "Newsletter Title", "")}
              ${createFieldHtml("pf-nl-sub", "Newsletter Subtitle", "")}
            </div>
          </div>
          <div class="cms-sub-section">
            <h3 class="cms-sub-section__title">Instagram Lookbook Grid (6 Photos)</h3>
            <div id="pf-insta-grid" class="form-grid form-grid--2">
              ${instaList.map((imgSrc, idx) => createImageControlHtml(`pf-ig-img-${idx}`, `Lookbook Tile ${idx + 1}`, imgSrc, instaMobileList[idx])).join("")}
            </div>
          </div>
        `;
        document.getElementById("pf-h-eyebrow").value = h.heroEyebrow;
        document.getElementById("pf-h-title").value = h.heroTitle;
        document.getElementById("pf-h-cta").value = h.heroCtaText;
        document.getElementById("pf-h-link").value = h.heroCtaLink;
        document.getElementById("pf-h-sub").value = h.heroSubtitle;
        document.getElementById("pf-c-title").value = h.categoriesTitle;
        document.getElementById("pf-c-sub").value = h.categoriesSubtitle;
        document.getElementById("pf-na-title").value = h.newArrivalsTitle;
        document.getElementById("pf-na-sub").value = h.newArrivalsSubtitle;
        document.getElementById("pf-bs-title").value = h.bestsellersTitle;
        document.getElementById("pf-bs-sub").value = h.bestsellersSubtitle;
        document.getElementById("pf-ow-tag").value = h.offerTag;
        document.getElementById("pf-ow-title").value = h.offerTitle;
        document.getElementById("pf-ow-code").value = h.offerCode;
        document.getElementById("pf-ow-cta").value = h.offerCtaText;
        document.getElementById("pf-ow-text").value = h.offerText;
        document.getElementById("pf-nl-title").value = h.newsletterTitle;
        document.getElementById("pf-nl-sub").value = h.newsletterSubtitle;

        wireImageControl("pf-h-img", h.heroImage, 1200, h.heroMobileImage);
        wireImageControl("pf-ow-img", h.offerImage || "images/chikankari-set.jpg", 900, h.offerMobileImage);
        instaList.forEach((imgSrc, idx) => wireImageControl(`pf-ig-img-${idx}`, imgSrc, 640, instaMobileList[idx]));

        const cardsWrap = document.getElementById("pf-cat-cards");
        h.categoryCards.forEach((c, idx) => {
          const box = document.createElement("div");
          box.className = "banner-edit-card";
          box.innerHTML = `
            <div class="field" style="margin-bottom:8px;"><label class="field__label">Card ${idx + 1} Title</label><input type="text" class="field__input" data-cc-idx="${idx}" data-cc-k="name" /></div>
            <div class="field" style="margin-bottom:8px;"><label class="field__label">Card ${idx + 1} Sublabel</label><input type="text" class="field__input" data-cc-idx="${idx}" data-cc-k="meta" /></div>
            ${createImageControlHtml(`pf-cc-img-${idx}`, `Card ${idx + 1} Image`, c.image, c.mobileImage)}
          `;
          box.querySelector('[data-cc-k="name"]').value = c.name;
          box.querySelector('[data-cc-k="meta"]').value = c.meta;
          cardsWrap.appendChild(box);
          wireImageControl(`pf-cc-img-${idx}`, c.image, 720, c.mobileImage);
        });

        const homeModeBtns = Array.from(document.querySelectorAll("[data-home-view-mode]"));
        homeModeBtns.forEach((btn) => {
          btn.addEventListener("click", () => {
            const mode = btn.dataset.homeViewMode;
            homeModeBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
            document.querySelectorAll("[data-img-control]").forEach((ctrl) => {
              switchImageControlMode(ctrl.dataset.imgControl, mode);
            });
          });
        });
      } else if (activeCmsPageKey === "category") {
        pageFieldsEl.innerHTML = `<div class="form-grid form-grid--2">${createFieldHtml("pf-cat-title", "All Kurtis Heading", "")}${createFieldHtml("pf-cat-sub", "Default Subtitle", "")}</div>`;
        document.getElementById("pf-cat-title").value = cms.pages.category.titleAll;
        document.getElementById("pf-cat-sub").value = cms.pages.category.subtitleAll;
      } else if (activeCmsPageKey === "product") {
        const p = cms.pages.product;
        pageFieldsEl.innerHTML = `<div class="form-grid form-grid--2">${createFieldHtml("pf-p-fit", "Model Fit Note", "")}${createFieldHtml("pf-p-tax", "Tax & Shipping Note", "")}${createFieldHtml("pf-p-ctl", "Complete the Look Heading", "")}${createFieldHtml("pf-p-ymal", "You May Also Like Heading", "")}<div style="grid-column:1 / -1;">${createFieldHtml("pf-p-ret", "Return Policy Accordion Text", "", "textarea")}</div></div>`;
        document.getElementById("pf-p-fit").value = p.fitNote;
        document.getElementById("pf-p-tax").value = p.taxNote;
        document.getElementById("pf-p-ctl").value = p.ctlTitle;
        document.getElementById("pf-p-ymal").value = p.ymalTitle;
        document.getElementById("pf-p-ret").value = p.returnPolicyText;
      } else if (activeCmsPageKey === "cartCheckout") {
        pageFieldsEl.innerHTML = `
          <div class="cms-sub-section">
            <h3 class="cms-sub-section__title">Shipping Rates &amp; Threshold</h3>
            <div class="form-grid form-grid--2">
              ${createFieldHtml("pf-co-free", "Free Shipping Above (₹)", "", "number")}
              ${createFieldHtml("pf-co-std", "Standard Shipping Fee (₹)", "", "number")}
            </div>
          </div>
          <div class="form-grid form-grid--2">
            ${createFieldHtml("pf-cart-title", "Cart Page Title", "")}
            ${createFieldHtml("pf-cart-empty-t", "Empty Bag Title", "")}
            <div style="grid-column:1 / -1;">${createFieldHtml("pf-cart-empty-x", "Empty Bag Message", "")}</div>
            ${createFieldHtml("pf-chk-s1", "Checkout Step 1 Heading", "")}
            ${createFieldHtml("pf-chk-s2", "Checkout Step 2 Heading", "")}
            ${createFieldHtml("pf-chk-s3", "Checkout Step 3 Heading", "")}
          </div>
        `;
        document.getElementById("pf-co-free").value = cms.commerce.freeShippingThreshold;
        document.getElementById("pf-co-std").value = cms.commerce.shippingFee;
        document.getElementById("pf-cart-title").value = cms.pages.cart.title;
        document.getElementById("pf-cart-empty-t").value = cms.pages.cart.emptyTitle;
        document.getElementById("pf-cart-empty-x").value = cms.pages.cart.emptyText;
        document.getElementById("pf-chk-s1").value = cms.pages.checkout.step1Title;
        document.getElementById("pf-chk-s2").value = cms.pages.checkout.step2Title;
        document.getElementById("pf-chk-s3").value = cms.pages.checkout.step3Title;
      } else if (activeCmsPageKey === "track") {
        pageFieldsEl.innerHTML = `<div class="form-grid">${createFieldHtml("pf-tr-title", "Track Page Title", "")}${createFieldHtml("pf-tr-sub", "Track Page Subtitle", "")}</div>`;
        document.getElementById("pf-tr-title").value = cms.pages.track.title;
        document.getElementById("pf-tr-sub").value = cms.pages.track.subtitle;
      } else if (activeCmsPageKey === "about") {
        const a = cms.pages.about;
        pageFieldsEl.innerHTML = `<div class="form-grid form-grid--2">${createFieldHtml("pf-ab-eye", "Eyebrow", "")}${createFieldHtml("pf-ab-title", "Page Title", "")}<div style="grid-column:1 / -1;">${createFieldHtml("pf-ab-sub", "Subtitle", "")}</div>${createFieldHtml("pf-ab-st", "Story Section Heading", "")}<div style="grid-column:1 / -1;">${createFieldHtml("pf-ab-p1", "Story Paragraph 1", "", "textarea")}</div><div style="grid-column:1 / -1;">${createFieldHtml("pf-ab-p2", "Story Paragraph 2", "", "textarea")}</div></div>`;
        document.getElementById("pf-ab-eye").value = a.eyebrow;
        document.getElementById("pf-ab-title").value = a.title;
        document.getElementById("pf-ab-sub").value = a.subtitle;
        document.getElementById("pf-ab-st").value = a.storyTitle;
        document.getElementById("pf-ab-p1").value = a.storyPara1;
        document.getElementById("pf-ab-p2").value = a.storyPara2;
      } else if (activeCmsPageKey === "contact") {
        const c = cms.pages.contact;
        pageFieldsEl.innerHTML = `<div class="form-grid form-grid--2">${createFieldHtml("pf-cn-title", "Page Title", "")}${createFieldHtml("pf-cn-sub", "Subtitle", "")}${createFieldHtml("pf-cn-comp", "Company Name", "")}${createFieldHtml("pf-cn-email", "Support Email", "")}${createFieldHtml("pf-cn-phone", "Support Phone", "")}${createFieldHtml("pf-cn-hrs", "Studio Hours", "")}<div style="grid-column:1 / -1;">${createFieldHtml("pf-cn-addr", "Studio Address", "")}</div></div>`;
        document.getElementById("pf-cn-title").value = c.title;
        document.getElementById("pf-cn-sub").value = c.subtitle;
        document.getElementById("pf-cn-comp").value = c.companyName;
        document.getElementById("pf-cn-email").value = c.email;
        document.getElementById("pf-cn-phone").value = c.phone;
        document.getElementById("pf-cn-hrs").value = c.hours;
        document.getElementById("pf-cn-addr").value = c.address;
      } else if (activeCmsPageKey === "faq") {
        const f = cms.pages.faq;
        pageFieldsEl.innerHTML = `<div class="form-grid form-grid--2" style="margin-bottom:14px;">${createFieldHtml("pf-fq-title", "FAQ Title", "")}${createFieldHtml("pf-fq-sub", "FAQ Subtitle", "")}</div><div id="pf-fq-list"></div><button type="button" class="btn btn--outline" id="pf-fq-add">+ Add FAQ Question</button>`;
        document.getElementById("pf-fq-title").value = f.title;
        document.getElementById("pf-fq-sub").value = f.subtitle;
        const fqListEl = document.getElementById("pf-fq-list");
        const renderFaqInputs = (items) => {
          fqListEl.innerHTML = "";
          items.forEach((it, idx) => {
            const box = document.createElement("div");
            box.className = "cms-sub-section";
            box.innerHTML = `
              <div class="field" style="margin-bottom:8px;"><label class="field__label">Question ${idx + 1}</label><input type="text" class="field__input" data-fq-k="q" /></div>
              <div class="field" style="margin-bottom:8px;"><label class="field__label">Answer</label><textarea class="field__textarea" style="min-height:60px;" data-fq-k="a"></textarea></div>
              <button type="button" class="admin-mini-btn admin-mini-btn--danger">Remove Question</button>
            `;
            box.querySelector('[data-fq-k="q"]').value = it.q;
            box.querySelector('[data-fq-k="a"]').value = it.a;
            box.querySelector("button").addEventListener("click", () => {
              box.remove();
            });
            fqListEl.appendChild(box);
          });
        };
        renderFaqInputs(f.items);
        document.getElementById("pf-fq-add").addEventListener("click", () => {
          const current = Array.from(fqListEl.querySelectorAll(".cms-sub-section")).map((b) => ({
            q: b.querySelector('[data-fq-k="q"]').value,
            a: b.querySelector('[data-fq-k="a"]').value
          }));
          current.push({ q: "New question?", a: "Answer here." });
          renderFaqInputs(current);
        });
      } else if (activeCmsPageKey === "policies") {
        pageFieldsEl.innerHTML = `
          <div class="cms-sub-section"><h3 class="cms-sub-section__title">Shipping Policy (shipping-policy.html)</h3>${createFieldHtml("pf-pol-ship-t", "Title", "")}${createFieldHtml("pf-pol-ship-b", "Content", "", "textarea")}</div>
          <div class="cms-sub-section"><h3 class="cms-sub-section__title">Return &amp; Refund Policy (return-policy.html)</h3>${createFieldHtml("pf-pol-ret-t", "Title", "")}${createFieldHtml("pf-pol-ret-b", "Content", "", "textarea")}</div>
          <div class="cms-sub-section"><h3 class="cms-sub-section__title">Privacy Policy (privacy-policy.html)</h3>${createFieldHtml("pf-pol-priv-t", "Title", "")}${createFieldHtml("pf-pol-priv-b", "Content", "", "textarea")}</div>
          <div class="cms-sub-section"><h3 class="cms-sub-section__title">Terms &amp; Conditions (terms.html)</h3>${createFieldHtml("pf-pol-term-t", "Title", "")}${createFieldHtml("pf-pol-term-b", "Content", "", "textarea")}</div>
        `;
        document.getElementById("pf-pol-ship-t").value = cms.pages.shippingPolicy.title;
        document.getElementById("pf-pol-ship-b").value = cms.pages.shippingPolicy.body;
        document.getElementById("pf-pol-ret-t").value = cms.pages.returnPolicy.title;
        document.getElementById("pf-pol-ret-b").value = cms.pages.returnPolicy.body;
        document.getElementById("pf-pol-priv-t").value = cms.pages.privacyPolicy.title;
        document.getElementById("pf-pol-priv-b").value = cms.pages.privacyPolicy.body;
        document.getElementById("pf-pol-term-t").value = cms.pages.terms.title;
        document.getElementById("pf-pol-term-b").value = cms.pages.terms.body;
      }
    }

    pageForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const cms = loadCms();

      if (activeCmsPageKey === "home") {
        const h = cms.pages.home;
        h.heroEyebrow = document.getElementById("pf-h-eyebrow").value.trim();
        h.heroTitle = document.getElementById("pf-h-title").value.trim();
        h.heroCtaText = document.getElementById("pf-h-cta").value.trim();
        h.heroCtaLink = document.getElementById("pf-h-link").value.trim();
        const heroImgInput = document.getElementById("pf-h-img-url");
        if (heroImgInput && heroImgInput.value.trim()) h.heroImage = heroImgInput.value.trim();
        const heroMobileImgInput = document.getElementById("pf-h-img-m-url");
        h.heroMobileImage = heroMobileImgInput ? heroMobileImgInput.value.trim() : "";
        h.heroSubtitle = document.getElementById("pf-h-sub").value.trim();
        h.categoriesTitle = document.getElementById("pf-c-title").value.trim();
        h.categoriesSubtitle = document.getElementById("pf-c-sub").value.trim();
        h.newArrivalsTitle = document.getElementById("pf-na-title").value.trim();
        h.newArrivalsSubtitle = document.getElementById("pf-na-sub").value.trim();
        h.bestsellersTitle = document.getElementById("pf-bs-title").value.trim();
        h.bestsellersSubtitle = document.getElementById("pf-bs-sub").value.trim();
        h.offerTag = document.getElementById("pf-ow-tag").value.trim();
        h.offerTitle = document.getElementById("pf-ow-title").value.trim();
        h.offerCode = document.getElementById("pf-ow-code").value.trim().toUpperCase();
        h.offerCtaText = document.getElementById("pf-ow-cta").value.trim();
        const owImgInput = document.getElementById("pf-ow-img-url");
        if (owImgInput && owImgInput.value.trim()) h.offerImage = owImgInput.value.trim();
        const owMobileImgInput = document.getElementById("pf-ow-img-m-url");
        h.offerMobileImage = owMobileImgInput ? owMobileImgInput.value.trim() : "";
        h.offerText = document.getElementById("pf-ow-text").value.trim();
        h.newsletterTitle = document.getElementById("pf-nl-title").value.trim();
        h.newsletterSubtitle = document.getElementById("pf-nl-sub").value.trim();

        document.querySelectorAll("#pf-cat-cards input[data-cc-idx]").forEach((inp) => {
          const i = Number(inp.dataset.ccIdx);
          const k = inp.dataset.ccK;
          if (h.categoryCards[i]) h.categoryCards[i][k] = inp.value.trim();
        });
        h.categoryCards.forEach((c, i) => {
          const cardImgInput = document.getElementById(`pf-cc-img-${i}-url`);
          if (cardImgInput && cardImgInput.value.trim()) c.image = cardImgInput.value.trim();
          const cardMobInput = document.getElementById(`pf-cc-img-${i}-m-url`);
          c.mobileImage = cardMobInput ? cardMobInput.value.trim() : "";
        });
        h.instaImages = Array.from({ length: 6 }, (_, i) => {
          const igInput = document.getElementById(`pf-ig-img-${i}-url`);
          const fallback = (h.instaImages && h.instaImages[i]) || "images/daily-cotton.jpg";
          return igInput && igInput.value.trim() ? igInput.value.trim() : fallback;
        });
        h.instaMobileImages = Array.from({ length: 6 }, (_, i) => {
          const igMobInput = document.getElementById(`pf-ig-img-${i}-m-url`);
          return igMobInput ? igMobInput.value.trim() : "";
        });
      } else if (activeCmsPageKey === "category") {
        cms.pages.category.titleAll = document.getElementById("pf-cat-title").value.trim();
        cms.pages.category.subtitleAll = document.getElementById("pf-cat-sub").value.trim();
      } else if (activeCmsPageKey === "product") {
        cms.pages.product.fitNote = document.getElementById("pf-p-fit").value.trim();
        cms.pages.product.taxNote = document.getElementById("pf-p-tax").value.trim();
        cms.pages.product.ctlTitle = document.getElementById("pf-p-ctl").value.trim();
        cms.pages.product.ymalTitle = document.getElementById("pf-p-ymal").value.trim();
        cms.pages.product.returnPolicyText = document.getElementById("pf-p-ret").value.trim();
      } else if (activeCmsPageKey === "cartCheckout") {
        cms.commerce.freeShippingThreshold = Math.max(0, Number(document.getElementById("pf-co-free").value) || 999);
        cms.commerce.shippingFee = Math.max(0, Number(document.getElementById("pf-co-std").value) || 0);
        cms.pages.cart.title = document.getElementById("pf-cart-title").value.trim();
        cms.pages.cart.emptyTitle = document.getElementById("pf-cart-empty-t").value.trim();
        cms.pages.cart.emptyText = document.getElementById("pf-cart-empty-x").value.trim();
        cms.pages.checkout.step1Title = document.getElementById("pf-chk-s1").value.trim();
        cms.pages.checkout.step2Title = document.getElementById("pf-chk-s2").value.trim();
        cms.pages.checkout.step3Title = document.getElementById("pf-chk-s3").value.trim();
      } else if (activeCmsPageKey === "track") {
        cms.pages.track.title = document.getElementById("pf-tr-title").value.trim();
        cms.pages.track.subtitle = document.getElementById("pf-tr-sub").value.trim();
      } else if (activeCmsPageKey === "about") {
        cms.pages.about.eyebrow = document.getElementById("pf-ab-eye").value.trim();
        cms.pages.about.title = document.getElementById("pf-ab-title").value.trim();
        cms.pages.about.subtitle = document.getElementById("pf-ab-sub").value.trim();
        cms.pages.about.storyTitle = document.getElementById("pf-ab-st").value.trim();
        cms.pages.about.storyPara1 = document.getElementById("pf-ab-p1").value.trim();
        cms.pages.about.storyPara2 = document.getElementById("pf-ab-p2").value.trim();
      } else if (activeCmsPageKey === "contact") {
        cms.pages.contact.title = document.getElementById("pf-cn-title").value.trim();
        cms.pages.contact.subtitle = document.getElementById("pf-cn-sub").value.trim();
        cms.pages.contact.companyName = document.getElementById("pf-cn-comp").value.trim();
        cms.pages.contact.email = document.getElementById("pf-cn-email").value.trim();
        cms.pages.contact.phone = document.getElementById("pf-cn-phone").value.trim();
        cms.pages.contact.hours = document.getElementById("pf-cn-hrs").value.trim();
        cms.pages.contact.address = document.getElementById("pf-cn-addr").value.trim();
      } else if (activeCmsPageKey === "faq") {
        cms.pages.faq.title = document.getElementById("pf-fq-title").value.trim();
        cms.pages.faq.subtitle = document.getElementById("pf-fq-sub").value.trim();
        cms.pages.faq.items = Array.from(document.querySelectorAll("#pf-fq-list .cms-sub-section"))
          .map((box) => ({
            q: box.querySelector('[data-fq-k="q"]').value.trim(),
            a: box.querySelector('[data-fq-k="a"]').value.trim()
          }))
          .filter((x) => x.q && x.a);
      } else if (activeCmsPageKey === "policies") {
        cms.pages.shippingPolicy.title = document.getElementById("pf-pol-ship-t").value.trim();
        cms.pages.shippingPolicy.body = document.getElementById("pf-pol-ship-b").value.trim();
        cms.pages.returnPolicy.title = document.getElementById("pf-pol-ret-t").value.trim();
        cms.pages.returnPolicy.body = document.getElementById("pf-pol-ret-b").value.trim();
        cms.pages.privacyPolicy.title = document.getElementById("pf-pol-priv-t").value.trim();
        cms.pages.privacyPolicy.body = document.getElementById("pf-pol-priv-b").value.trim();
        cms.pages.terms.title = document.getElementById("pf-pol-term-t").value.trim();
        cms.pages.terms.body = document.getElementById("pf-pol-term-b").value.trim();
      }

      if (!saveCms(cms)) {
        showToast("Storage full! Use a preset or smaller image.");
        return;
      }
      showToast("Page changes saved & published to live site!");
    });

    // =========================================================
    // 4. Products CRUD (with Image Upload / Custom URL & Home Section)
    // =========================================================
    const prodSearch = document.getElementById("admin-prod-search");
    const prodCatFilter = document.getElementById("admin-prod-cat-filter");
    const prodTbody = document.getElementById("admin-products-tbody");
    const prodCountEl = document.getElementById("admin-prod-count");

    const prodModal = document.getElementById("admin-prod-modal");
    const prodForm = document.getElementById("admin-prod-form");
    const apTitle = document.getElementById("ap-modal-title");
    const apId = document.getElementById("ap-id");
    const apName = document.getElementById("ap-name");
    const apCategory = document.getElementById("ap-category");
    const apHomeRow = document.getElementById("ap-home-row");
    const apImage = document.getElementById("ap-image");
    const apImageCustom = document.getElementById("ap-image-custom");
    const apImageFile = document.getElementById("ap-image-file");
    const apImagePreview = document.getElementById("ap-image-preview");
    const apMobileImage = document.getElementById("ap-mobile-image");
    const apMobileImageCustom = document.getElementById("ap-mobile-image-custom");
    const apMobileImageFile = document.getElementById("ap-mobile-image-file");
    const apMobileImagePreview = document.getElementById("ap-mobile-image-preview");
    const apMobileClearBtn = document.getElementById("ap-mobile-clear");
    const apPrice = document.getElementById("ap-price");
    const apMrp = document.getElementById("ap-mrp");
    const apFabric = document.getElementById("ap-fabric");
    const apColour = document.getElementById("ap-colour");
    const apStock = document.getElementById("ap-stock");
    const apBadge = document.getElementById("ap-badge");
    const apSizeBoxes = Array.from(document.querySelectorAll("#ap-sizes-wrap input[type='checkbox']"));

    function syncProductImagePreview() {
      const desktopSrc = apImageCustom.value.trim() || apImage.value || "images/daily-cotton.jpg";
      if (apImagePreview) {
        apImagePreview.src = desktopSrc;
      }
      if (apMobileImagePreview && apMobileImageCustom && apMobileImage) {
        apMobileImagePreview.src = apMobileImageCustom.value.trim() || apMobileImage.value || desktopSrc;
      }
    }

    CATEGORIES.forEach((cat) => {
      const opt1 = document.createElement("option");
      opt1.value = cat;
      opt1.textContent = cat;
      prodCatFilter.appendChild(opt1);

      const opt2 = document.createElement("option");
      opt2.value = cat;
      opt2.textContent = cat;
      apCategory.appendChild(opt2);
    });

    apImage.addEventListener("change", () => {
      // Selecting a Studio Photo Preset overrides any stale custom URL/upload
      apImageCustom.value = "";
      apImageFile.value = "";
      syncProductImagePreview();
    });

    apImageCustom.addEventListener("input", syncProductImagePreview);

    apImageFile.addEventListener("change", async () => {
      const file = apImageFile.files && apImageFile.files[0];
      if (!file) return;
      try {
        const compressed = typeof compressImageFile === "function"
          ? await compressImageFile(file, 720, 0.82)
          : "";
        if (compressed) {
          apImageCustom.value = compressed;
          syncProductImagePreview();
          showToast("Image compressed & loaded! Click 'Save Kurti'.");
        }
      } catch {
        showToast("Could not read this image file.");
      }
    });

    if (apMobileImage) {
      apMobileImage.addEventListener("change", () => {
        if (apMobileImageCustom) apMobileImageCustom.value = "";
        if (apMobileImageFile) apMobileImageFile.value = "";
        syncProductImagePreview();
      });
    }

    if (apMobileImageCustom) {
      apMobileImageCustom.addEventListener("input", syncProductImagePreview);
    }

    if (apMobileClearBtn) {
      apMobileClearBtn.addEventListener("click", () => {
        if (apMobileImage) apMobileImage.value = "";
        if (apMobileImageCustom) apMobileImageCustom.value = "";
        if (apMobileImageFile) apMobileImageFile.value = "";
        syncProductImagePreview();
      });
    }

    if (apMobileImageFile) {
      apMobileImageFile.addEventListener("change", async () => {
        const file = apMobileImageFile.files && apMobileImageFile.files[0];
        if (!file) return;
        try {
          const compressed = typeof compressImageFile === "function"
            ? await compressImageFile(file, 640, 0.8)
            : "";
          if (compressed && apMobileImageCustom) {
            apMobileImageCustom.value = compressed;
            if (apMobileImage) apMobileImage.value = "";
            syncProductImagePreview();
            showToast("Mobile image ready! Click 'Save Kurti'.");
          }
        } catch {
          showToast("Could not read this mobile image file.");
        }
      });
    }

    function renderProductsTable() {
      const query = (prodSearch.value || "").trim().toLowerCase();
      const cat = prodCatFilter.value;

      const list = PRODUCTS.filter((p) => {
        if (cat !== "All" && p.category !== cat) return false;
        if (query && !p.name.toLowerCase().includes(query) && !p.fabric.toLowerCase().includes(query)) return false;
        return true;
      });

      prodCountEl.textContent = String(list.length);
      prodTbody.innerHTML = "";

      list.forEach((p) => {
        const stockClass = Number(p.stock) <= 5 ? "stock-pill stock-pill--low" : "stock-pill stock-pill--ok";
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>
            <div class="admin-prod-cell">
              <img src="${p.image}" alt="${p.name}" />
              <div>
                <strong>${p.name}</strong>
                <div class="checkout-mini-row__meta">${p.fabric} &bull; ${p.colour}${p.mobileImage ? " &bull; Mobile photo set" : ""}</div>
              </div>
            </div>
          </td>
          <td>${p.category}</td>
          <td><strong>${formatRupees(p.price)}</strong><br /><span class="checkout-mini-row__meta" style="text-decoration:line-through;">${formatRupees(p.mrp)}</span></td>
          <td>${p.sizes.join(", ")}</td>
          <td><span class="${stockClass}">${p.stock} units</span></td>
          <td>
            <div class="admin-actions-row">
              <button type="button" class="admin-mini-btn" data-act="edit">Edit</button>
              <button type="button" class="admin-mini-btn admin-mini-btn--danger" data-act="delete">Delete</button>
            </div>
          </td>
        `;
        tr.querySelector('[data-act="edit"]').addEventListener("click", () => openProductModal(p));
        tr.querySelector('[data-act="delete"]').addEventListener("click", () => {
          const idx = PRODUCTS.findIndex((item) => item.id === p.id);
          if (idx >= 0) {
            PRODUCTS.splice(idx, 1);
            saveProducts();
            renderProductsTable();
            renderDashboard();
            showToast(`Deleted "${p.name}"`);
          }
        });
        prodTbody.appendChild(tr);
      });
    }

    function openProductModal(existing = null) {
      apTitle.textContent = existing ? "Edit Kurti" : "Add New Kurti";
      apId.value = existing ? existing.id : "";
      apName.value = existing ? existing.name : "";
      apCategory.value = existing ? existing.category : CATEGORIES[0];
      apHomeRow.value = existing ? existing.homeRow || "" : "new-arrival";
      const isPreset = existing && Array.from(apImage.options).some((o) => o.value === existing.image);
      apImage.value = isPreset ? existing.image : "images/daily-cotton.jpg";
      apImageCustom.value = existing && !isPreset ? existing.image : "";
      apImageFile.value = "";
      if (apMobileImage && apMobileImageCustom) {
        const mobVal = existing && existing.mobileImage ? existing.mobileImage : "";
        const isMobPreset = mobVal && Array.from(apMobileImage.options).some((o) => o.value === mobVal);
        apMobileImage.value = isMobPreset ? mobVal : "";
        apMobileImageCustom.value = mobVal && !isMobPreset ? mobVal : "";
        if (apMobileImageFile) apMobileImageFile.value = "";
      }
      apPrice.value = existing ? existing.price : 1499;
      apMrp.value = existing ? existing.mrp : 1899;
      apFabric.value = existing ? existing.fabric : "100% Pure Cotton";
      apColour.value = existing ? existing.colour : "Deep Maroon";
      apStock.value = existing ? existing.stock : 15;
      apBadge.value = existing ? existing.badge || "" : "New";

      const activeSizes = existing ? existing.sizes : ["S", "M", "L", "XL", "XXL"];
      apSizeBoxes.forEach((box) => {
        box.checked = activeSizes.includes(box.value);
      });

      syncProductImagePreview();
      prodModal.hidden = false;
      document.body.style.overflow = "hidden";
    }

    function closeProductModal() {
      prodModal.hidden = true;
      document.body.style.overflow = "";
    }

    document.getElementById("admin-add-prod-btn").addEventListener("click", () => openProductModal(null));
    document.getElementById("ap-close-btn").addEventListener("click", closeProductModal);
    document.getElementById("ap-cancel-btn").addEventListener("click", closeProductModal);
    prodSearch.addEventListener("input", renderProductsTable);
    prodCatFilter.addEventListener("change", renderProductsTable);

    prodForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = apName.value.trim();
      const price = Number(apPrice.value);
      const mrp = Number(apMrp.value);
      const sizes = apSizeBoxes.filter((b) => b.checked).map((b) => b.value);

      if (name.length < 3 || !price || sizes.length === 0) {
        showToast("Please fill Name, Price, and at least one Size.");
        return;
      }

      const chosenImg = apImageCustom.value.trim() || apImage.value;
      const chosenMobileImg = apMobileImageCustom && apMobileImageCustom.value.trim()
        ? apMobileImageCustom.value.trim()
        : (apMobileImage ? apMobileImage.value : "");
      const payload = {
        id: apId.value || `sitara-custom-${Date.now()}`,
        name,
        category: apCategory.value,
        price,
        mrp: mrp >= price ? mrp : price + 300,
        sizes,
        fabric: apFabric.value.trim() || "Pure Cotton",
        fabricGroup: "Cotton & Cambric",
        colour: apColour.value.trim() || "Deep Maroon",
        colourGroup: "Maroon & Wine",
        colourHex: "#5A1824",
        occasion: "Daily Wear",
        popularity: 90,
        newestRank: 1,
        image: chosenImg,
        mobileImage: chosenMobileImg,
        badge: apBadge.value.trim(),
        stock: Math.max(0, Number(apStock.value) || 0),
        homeRow: apHomeRow.value || null
      };

      const existingIdx = PRODUCTS.findIndex((p) => p.id === payload.id);
      const previousProd = existingIdx >= 0 ? { ...PRODUCTS[existingIdx] } : null;
      if (existingIdx >= 0) {
        PRODUCTS[existingIdx] = { ...PRODUCTS[existingIdx], ...payload };
      } else {
        PRODUCTS.unshift(payload);
      }

      if (!saveProducts()) {
        if (existingIdx >= 0) {
          PRODUCTS[existingIdx] = previousProd;
        } else {
          PRODUCTS.shift();
        }
        showToast("Storage full! Please choose a preset or smaller image.");
        return;
      }

      showToast(existingIdx >= 0 ? `Updated "${name}"` : `Added "${name}" to catalog`);
      closeProductModal();
      renderProductsTable();
      renderDashboard();
    });

    // =========================================================
    // 5. Orders Workflow, Shipping Modal & Print Invoice/Label
    // =========================================================
    const orderStatusFilter = document.getElementById("admin-order-status-filter");
    const ordersTbody = document.getElementById("admin-orders-tbody");
    const printModal = document.getElementById("admin-print-modal");
    const printModalTitle = document.getElementById("print-modal-title");
    const printContent = document.getElementById("admin-print-content");

    const shipModal = document.getElementById("admin-ship-modal");
    const shipForm = document.getElementById("admin-ship-form");
    const shipOrderIdInput = document.getElementById("ship-order-id");
    const shipOrderMeta = document.getElementById("ship-order-meta");
    const shipCourierInput = document.getElementById("ship-courier");
    const shipAwbInput = document.getElementById("ship-awb");

    function openShipModal(order) {
      shipOrderIdInput.value = order.orderId;
      shipOrderMeta.textContent = `Order #${order.orderId} \u2022 ${(order.address && order.address.name) || "Customer"}`;
      shipCourierInput.value = order.courierName || "BlueDart Express";
      shipAwbInput.value = order.awb || `BD${Math.floor(100000000 + Math.random() * 899999999)}IN`;
      shipModal.hidden = false;
    }

    function closeShipModal() {
      shipModal.hidden = true;
    }

    document.getElementById("ship-close-btn").addEventListener("click", closeShipModal);
    document.getElementById("ship-cancel-btn").addEventListener("click", closeShipModal);

    shipForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const orderId = shipOrderIdInput.value;
      const courier = shipCourierInput.value;
      const awb = shipAwbInput.value.trim();
      if (!awb) {
        showToast("Please enter a valid Tracking ID / AWB number.");
        return;
      }
      shipOrderWithTracking(orderId, courier, awb);
      closeShipModal();
      renderOrdersTable();
      renderDashboard();
      showToast(`Order #${orderId} shipped via ${courier} \u2022 Tracking message sent!`);
    });

    function renderOrdersTable() {
      const orders = loadOrders();
      const filter = orderStatusFilter.value;
      const filtered = filter === "All" ? orders : orders.filter((o) => o.status === filter);

      ordersTbody.innerHTML = "";
      filtered.forEach((order) => {
        const status = order.status || "Placed";
        const slug = status.toLowerCase().replace(/\s+/g, "-");
        const custName = (order.address && order.address.name) || "Sitara Customer";
        const custCity = (order.address && order.address.city) || "India";
        const itemSummary = (order.items || []).map((i) => `${i.name} (${i.size} x${i.qty})`).join(", ");

        let stageActionHtml = "";
        if (status === "Needs confirmation") {
          stageActionHtml = `<button type="button" class="admin-mini-btn" data-act="confirm-cod" style="border-color:var(--maroon);color:var(--maroon);">Confirm COD</button>`;
        } else if (status === "Placed") {
          stageActionHtml = `<button type="button" class="admin-mini-btn" data-act="pack">Mark Packed</button>`;
        } else if (status === "Packed") {
          stageActionHtml = `<button type="button" class="admin-mini-btn" data-act="ship">Add Courier &amp; Ship</button>`;
        } else if (status === "Shipped") {
          stageActionHtml = `<button type="button" class="admin-mini-btn" data-act="deliver">Mark Delivered</button>`;
        } else if (status === "Delivered" && !order.reviewRequestSent) {
          stageActionHtml = `<button type="button" class="admin-mini-btn" data-act="sim-3d">Simulate +3d Review</button>`;
        }

        const invoiceMeta = order.invoiceNumber ? `<div class="checkout-mini-row__meta" style="color:#215e3e;">${order.invoiceNumber}</div>` : "";
        const trackingMeta = order.awb ? `<div class="checkout-mini-row__meta">${order.courierName} &bull; ${order.awb}</div>` : "";
        const reviewMeta = order.reviewRequestSent ? `<div class="checkout-mini-row__meta" style="color:var(--maroon);">3-Day Review Request Sent</div>` : "";

        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td><strong>#${order.orderId}</strong><br /><span class="checkout-mini-row__meta">${order.placedAt}</span>${invoiceMeta}${trackingMeta}</td>
          <td><strong>${custName}</strong><br /><span class="checkout-mini-row__meta">${custCity}</span></td>
          <td style="max-width:220px;">${itemSummary}${reviewMeta}</td>
          <td><strong>${formatRupees(order.total)}</strong><br /><span class="checkout-mini-row__meta">${order.paymentLabel || "Prepaid"}</span></td>
          <td><span class="status-badge status-badge--${slug}">${status}</span></td>
          <td>
            <div class="admin-actions-row">
              ${stageActionHtml}
              <button type="button" class="admin-mini-btn" data-act="invoice">Invoice</button>
              <button type="button" class="admin-mini-btn" data-act="label">Label</button>
            </div>
          </td>
        `;

        const confirmBtn = tr.querySelector('[data-act="confirm-cod"]');
        if (confirmBtn) {
          confirmBtn.addEventListener("click", () => {
            confirmCodOrder(order.orderId);
            renderOrdersTable();
            renderDashboard();
            showToast(`COD Order #${order.orderId} confirmed!`);
          });
        }
        const packBtn = tr.querySelector('[data-act="pack"]');
        if (packBtn) {
          packBtn.addEventListener("click", () => {
            const updated = markOrderPacked(order.orderId);
            renderOrdersTable();
            renderDashboard();
            if (updated) {
              showToast(`Order #${order.orderId} Packed & Invoice ${updated.invoiceNumber} generated!`);
              openPrintInvoice(updated);
            }
          });
        }
        const shipBtn = tr.querySelector('[data-act="ship"]');
        if (shipBtn) shipBtn.addEventListener("click", () => openShipModal(order));
        const deliverBtn = tr.querySelector('[data-act="deliver"]');
        if (deliverBtn) {
          deliverBtn.addEventListener("click", () => {
            markOrderDelivered(order.orderId);
            renderOrdersTable();
            renderDashboard();
            showToast(`Order #${order.orderId} Delivered! 7-day return window started.`);
          });
        }
        const simBtn = tr.querySelector('[data-act="sim-3d"]');
        if (simBtn) {
          simBtn.addEventListener("click", () => {
            simulateThreeDaysAfterDelivery(order.orderId);
            renderOrdersTable();
            renderDashboard();
            showToast(`3 days elapsed: Review request sent for #${order.orderId}!`);
          });
        }

        tr.querySelector('[data-act="invoice"]').addEventListener("click", () => openPrintInvoice(order));
        tr.querySelector('[data-act="label"]').addEventListener("click", () => openPrintLabel(order));
        ordersTbody.appendChild(tr);
      });
    }

    function openPrintInvoice(order) {
      const addr = order.address || { name: "Customer", line1: "India", city: "Jaipur", state: "Rajasthan", pincode: "302001", phone: "9876543210" };
      const invNo = order.invoiceNumber || `INV-${order.orderId}`;
      const rowsHtml = (order.items || [])
        .map((i) => `<tr><td>${i.name} (Size ${i.size})</td><td>6204</td><td>${i.qty}</td><td>${formatRupees(i.price)}</td><td><strong>${formatRupees(i.price * i.qty)}</strong></td></tr>`)
        .join("");

      printModalTitle.textContent = `Tax Invoice ${invNo}`;
      printContent.innerHTML = `
        <div class="print-sheet">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid var(--maroon);padding-bottom:12px;margin-bottom:14px;">
            <div><strong style="font-family:var(--font-serif);font-size:1.75rem;color:var(--maroon);">Sitara</strong><div style="font-size:0.75rem;color:var(--ink-muted);">Sitara Ethnic Wear Pvt. Ltd. &bull; Plot 42, C-Scheme, Jaipur 302001</div><div style="font-size:0.75rem;color:var(--ink-muted);">GSTIN: 08AABCS1429B1Z5</div></div>
            <div style="text-align:right;"><strong>TAX INVOICE (${invNo})</strong><br />Order: #${order.orderId}<br />Date: ${order.invoiceGeneratedAt || order.placedAt}</div>
          </div>
          <div style="margin-bottom:14px;"><strong>Billed &amp; Shipped To:</strong><br />${addr.name} &bull; +91 ${addr.phone}<br />${addr.line1}, ${addr.city}, ${addr.state} &ndash; ${addr.pincode}</div>
          <table class="admin-table" style="min-width:0;margin-bottom:14px;"><thead><tr><th>Item</th><th>HSN</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>${rowsHtml}</tbody></table>
          <div style="text-align:right;font-size:0.95rem;">Payment: ${order.paymentLabel || "Prepaid"} &bull; <strong>Grand Total (incl. GST): ${formatRupees(order.total)}</strong></div>
        </div>
      `;
      printModal.hidden = false;
    }

    function openPrintLabel(order) {
      const addr = order.address || { name: "Customer", line1: "India", city: "Jaipur", state: "Rajasthan", pincode: "302001", phone: "9876543210" };
      const isCod = /cod/i.test(order.paymentLabel || "");
      const awb = order.awb || "BD749201843IN";
      printModalTitle.textContent = `Shipping Label #${order.orderId}`;
      printContent.innerHTML = `
        <div class="shipping-label-box">
          <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #1f1916;padding-bottom:8px;margin-bottom:10px;">
            <strong style="font-family:var(--font-serif);font-size:1.5rem;">Sitara Express</strong>
            <span style="padding:3px 8px;border:1.5px solid #1f1916;font-weight:700;font-size:0.78rem;">${isCod ? `COD: ${formatRupees(order.total)}` : "PREPAID"}</span>
          </div>
          <div style="margin-bottom:10px;"><div style="font-size:0.72rem;text-transform:uppercase;font-weight:700;">Deliver To:</div><strong style="font-size:1rem;">${addr.name}</strong><br />${addr.line1}<br />${addr.city}, ${addr.state} &ndash; <strong>${addr.pincode}</strong><br />Ph: +91 ${addr.phone}</div>
          <div style="border-top:1px dashed #1f1916;padding-top:8px;"><div style="font-size:0.75rem;">Courier: <strong>${order.courierName || "BlueDart Express"}</strong> &bull; Wt: 0.5 kg</div><div class="barcode-bars" aria-hidden="true"></div><div style="text-align:center;font-weight:700;letter-spacing:0.12em;font-size:0.8rem;">${awb}</div></div>
          <div style="border-top:1px solid #1f1916;margin-top:10px;padding-top:6px;font-size:0.72rem;">Return Address: Sitara Atelier, Plot 42, C-Scheme, Jaipur 302001</div>
        </div>
      `;
      printModal.hidden = false;
    }

    document.getElementById("print-close-btn").addEventListener("click", () => (printModal.hidden = true));
    document.getElementById("print-cancel-btn").addEventListener("click", () => (printModal.hidden = true));
    document.getElementById("print-now-btn").addEventListener("click", () => window.print());
    orderStatusFilter.addEventListener("change", renderOrdersTable);

    // =========================================================
    // 6. Returns & Refunds
    // =========================================================
    const returnsTbody = document.getElementById("admin-returns-tbody");

    function renderReturnsTable() {
      const returns = loadReturns();
      returnsTbody.innerHTML = "";
      returns.forEach((ret, idx) => {
        const badgeClass =
          ret.status === "Refunded" || ret.status === "Exchanged"
            ? "status-badge status-badge--delivered"
            : "status-badge status-badge--placed";
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td><strong>${ret.requestId}</strong></td>
          <td>#${ret.orderId}<br /><span class="checkout-mini-row__meta">${ret.customer}</span></td>
          <td><strong>${ret.type}</strong><br /><span class="checkout-mini-row__meta">${ret.item} &bull; ${ret.reason}</span></td>
          <td><strong>${formatRupees(ret.amount)}</strong>${ret.restocked ? '<br /><span class="checkout-mini-row__meta" style="color:#215e3e;">Stock restored</span>' : ""}</td>
          <td><span class="${badgeClass}">${ret.status}</span></td>
          <td>
            <div class="admin-actions-row">
              ${ret.status === "Pending Pickup" ? '<button type="button" class="admin-mini-btn" data-act="approve">Approve Pickup</button>' : ""}
              ${ret.status !== "Refunded" && ret.status !== "Exchanged" ? '<button type="button" class="admin-mini-btn" data-act="complete">Complete &amp; Restock</button>' : ""}
            </div>
          </td>
        `;
        const appBtn = tr.querySelector('[data-act="approve"]');
        if (appBtn) {
          appBtn.addEventListener("click", () => {
            returns[idx].status = "Approved";
            saveReturns(returns);
            renderReturnsTable();
            showToast(`Pickup approved for ${ret.requestId}`);
          });
        }
        const compBtn = tr.querySelector('[data-act="complete"]');
        if (compBtn) {
          compBtn.addEventListener("click", () => {
            const res = completeReturnRequest(ret.requestId);
            renderReturnsTable();
            renderProductsTable();
            renderDashboard();
            if (res) showToast(`${res.ret.requestId} ${res.ret.status}${res.restockedUnits ? ` (+${res.restockedUnits} stock restored)` : ""}`);
          });
        }
        returnsTbody.appendChild(tr);
      });
    }

    // =========================================================
    // 7. Coupons & Sliders
    // =========================================================
    const couponsTbody = document.getElementById("admin-coupons-tbody");
    const couponForm = document.getElementById("admin-coupon-form");
    const bannersListEl = document.getElementById("admin-banners-list");
    const bannersForm = document.getElementById("admin-banners-form");

    function renderCouponsTable() {
      const coupons = loadCoupons();
      couponsTbody.innerHTML = "";
      Object.entries(coupons).forEach(([code, rule]) => {
        const isActive = rule.active !== false;
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td><strong>${code}</strong></td>
          <td>${rule.type === "percent" ? `${rule.value}% Off` : `${formatRupees(rule.value)} Flat Off`}</td>
          <td>${formatRupees(rule.minSubtotal || 0)}</td>
          <td><span class="stock-pill ${isActive ? "stock-pill--ok" : "stock-pill--low"}">${isActive ? "Active" : "Paused"}</span></td>
          <td>
            <div class="admin-actions-row">
              <button type="button" class="admin-mini-btn" data-act="toggle">${isActive ? "Pause" : "Activate"}</button>
              <button type="button" class="admin-mini-btn admin-mini-btn--danger" data-act="delete">Delete</button>
            </div>
          </td>
        `;
        tr.querySelector('[data-act="toggle"]').addEventListener("click", () => {
          coupons[code].active = !isActive;
          saveCoupons(coupons);
          renderCouponsTable();
          showToast(`Coupon ${code} ${coupons[code].active ? "activated" : "paused"}`);
        });
        tr.querySelector('[data-act="delete"]').addEventListener("click", () => {
          delete coupons[code];
          saveCoupons(coupons);
          renderCouponsTable();
          showToast(`Coupon ${code} deleted`);
        });
        couponsTbody.appendChild(tr);
      });
    }

    couponForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const code = document.getElementById("ac-code").value.trim().toUpperCase();
      const type = document.getElementById("ac-type").value;
      const value = Number(document.getElementById("ac-value").value);
      const minSubtotal = Math.max(0, Number(document.getElementById("ac-min").value) || 0);
      if (!code || !value) {
        showToast("Enter a coupon code and discount value.");
        return;
      }
      const coupons = loadCoupons();
      coupons[code] = { type, value, minSubtotal, label: type === "percent" ? `${value}% off` : `${formatRupees(value)} off`, active: true };
      saveCoupons(coupons);
      couponForm.reset();
      renderCouponsTable();
      showToast(`Coupon ${code} saved & live!`);
    });

    function renderBannerInputs() {
      const banners = loadBanners();
      bannersListEl.innerHTML = "";
      banners.forEach((b, i) => {
        const box = document.createElement("div");
        box.className = "banner-edit-card";
        box.innerHTML = `
          <div class="field" style="margin-bottom:8px;"><label class="field__label">Slide ${i + 1} Tag</label><input type="text" class="field__input" data-b-idx="${i}" data-b-field="tag" /></div>
          <div class="field" style="margin-bottom:8px;"><label class="field__label">Slide ${i + 1} Offer Text</label><input type="text" class="field__input" data-b-idx="${i}" data-b-field="text" /></div>
          <div class="field"><label class="field__label">Button Label</label><input type="text" class="field__input" data-b-idx="${i}" data-b-field="cta" /></div>
        `;
        box.querySelector('[data-b-field="tag"]').value = b.tag;
        box.querySelector('[data-b-field="text"]').value = b.text;
        box.querySelector('[data-b-field="cta"]').value = b.cta;
        bannersListEl.appendChild(box);
      });
    }

    bannersForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const banners = loadBanners();
      bannersListEl.querySelectorAll("input[data-b-idx]").forEach((inp) => {
        banners[Number(inp.dataset.bIdx)][inp.dataset.bField] = inp.value.trim();
      });
      try {
        window.localStorage.setItem(ADMIN_BANNERS_KEY, JSON.stringify(banners));
      } catch {
        // Ignore
      }
      showToast("Homepage offer slider banners published!");
    });

    document.getElementById("admin-reset-banners").addEventListener("click", () => {
      try {
        window.localStorage.removeItem(ADMIN_BANNERS_KEY);
      } catch {
        // Ignore
      }
      renderBannerInputs();
      showToast("Slider banners reset to default.");
    });

    // =========================================================
    // 8. Customers List
    // =========================================================
    const custSearch = document.getElementById("admin-cust-search");
    const custTbody = document.getElementById("admin-customers-tbody");

    function renderCustomersTable() {
      const orders = loadOrders();
      const map = new Map();
      [
        { name: "Ananya Sharma", phone: "9876543210", email: "ananya.sharma@sitara.in", city: "Jaipur", orders: 2, spend: 4298 },
        { name: "Priya Nair", phone: "9845012345", email: "priya.nair@example.com", city: "Bengaluru", orders: 1, spend: 1599 },
        { name: "Meera Kulkarni", phone: "9822098765", email: "meera.k@example.com", city: "Pune", orders: 1, spend: 1799 },
        { name: "Riya Malhotra", phone: "9811234567", email: "riya.m@example.com", city: "New Delhi", orders: 1, spend: 3299 }
      ].forEach((c) => map.set(c.phone, c));

      orders.forEach((o) => {
        if (!o.address || !o.address.phone) return;
        const key = o.address.phone;
        if (!map.has(key)) {
          map.set(key, {
            name: o.address.name,
            phone: key,
            email: o.contact && o.contact.includes("@") ? o.contact : "guest@sitara.in",
            city: o.address.city || "India",
            orders: 1,
            spend: Number(o.total || 0)
          });
        }
      });

      const query = (custSearch.value || "").trim().toLowerCase();
      const list = Array.from(map.values()).filter(
        (c) => !query || c.name.toLowerCase().includes(query) || c.city.toLowerCase().includes(query) || c.phone.includes(query)
      );

      custTbody.innerHTML = "";
      list.forEach((c) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td><strong>${c.name}</strong></td><td>+91 ${c.phone}<br /><span class="checkout-mini-row__meta">${c.email}</span></td><td>${c.city}</td><td>${c.orders}</td><td><strong>${formatRupees(c.spend)}</strong></td>`;
        custTbody.appendChild(tr);
      });
    }

    custSearch.addEventListener("input", renderCustomersTable);

    // =========================================================
    // 9. Admin Login Credentials & Backup/Reset
    // =========================================================
    const credUserInp = document.getElementById("cred-user");
    const credPassInp = document.getElementById("cred-pass");
    const customCreds = getStoredAuthOverrides();
    let sessionUser = "";
    try {
      sessionUser = window.sessionStorage.getItem(ADMIN_SESSION_USER_KEY) || "";
    } catch {
      // Ignore storage error
    }
    credUserInp.value = (customCreds && customCreds.username) || sessionUser || "";

    document.getElementById("admin-creds-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const u = credUserInp.value.trim();
      const p = credPassInp.value;
      if (u.length < 3 || p.length < 6) {
        showToast("Username must be 3+ chars and password 6+ chars.");
        return;
      }
      try {
        const userHash = await sha256Hex(`sitara-u:${u}`);
        const passHash = await sha256Hex(`sitara-p:${p}`);
        window.localStorage.setItem(ADMIN_AUTH_KEY, JSON.stringify({ username: u, userHash, passHash }));
        window.sessionStorage.setItem(ADMIN_SESSION_USER_KEY, u);
      } catch {
        showToast("Could not save new credentials.");
        return;
      }
      credPassInp.value = "";
      showToast("Admin username & password updated!");
    });

    document.getElementById("admin-export-json").addEventListener("click", () => {
      const backup = {
        cms: loadCms(),
        products: PRODUCTS,
        coupons: loadCoupons(),
        banners: loadBanners(),
        exportedAt: new Date().toISOString()
      };
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "sitara-site-backup.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Backup JSON downloaded!");
    });

    document.getElementById("admin-reset-cms").addEventListener("click", () => {
      resetCms();
      loadHeaderMenuFooterEditor();
      renderPageEditor();
      showToast("All pages, header, menu & footer reset to Sitara defaults.");
    });

    // Boot Dashboard Data
    renderDashboard();
    loadHeaderMenuFooterEditor();
    renderPageEditor();
    renderProductsTable();
    renderOrdersTable();
    renderReturnsTable();
    renderCouponsTable();
    renderBannerInputs();
    renderCustomersTable();
  }

  syncAuthView();
})();
