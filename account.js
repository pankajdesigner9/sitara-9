(() => {
  "use strict";

  const store = window.SitaraStore;
  if (!store) return;

  const {
    PRODUCTS,
    formatRupees,
    getProductById,
    addToCart,
    syncHeaderBadges,
    showToast,
    wishlist
  } = store;

  const USER_KEY = "sitara_user_v1";
  const ORDERS_KEY = "sitara_orders_v1";
  const ADDRESSES_KEY = "sitara_addresses_v1";

  // Pincode Lookup for Saved Addresses
  const PIN_PREFIX3 = {
    "110": { city: "New Delhi", state: "Delhi" },
    "122": { city: "Gurugram", state: "Haryana" },
    "160": { city: "Chandigarh", state: "Chandigarh" },
    "201": { city: "Noida", state: "Uttar Pradesh" },
    "226": { city: "Lucknow", state: "Uttar Pradesh" },
    "302": { city: "Jaipur", state: "Rajasthan" },
    "380": { city: "Ahmedabad", state: "Gujarat" },
    "400": { city: "Mumbai", state: "Maharashtra" },
    "411": { city: "Pune", state: "Maharashtra" },
    "500": { city: "Hyderabad", state: "Telangana" },
    "560": { city: "Bengaluru", state: "Karnataka" },
    "600": { city: "Chennai", state: "Tamil Nadu" },
    "682": { city: "Kochi", state: "Kerala" },
    "700": { city: "Kolkata", state: "West Bengal" }
  };

  function lookupPin(pin) {
    if (!/^[1-9]\d{5}$/.test(pin)) return null;
    if (PIN_PREFIX3[pin.slice(0, 3)]) return PIN_PREFIX3[pin.slice(0, 3)];
    const p2 = Number(pin.slice(0, 2));
    if (p2 === 11) return { city: "New Delhi", state: "Delhi" };
    if (p2 >= 30 && p2 <= 34) return { city: "Jaipur", state: "Rajasthan" };
    if (p2 >= 36 && p2 <= 39) return { city: "Ahmedabad", state: "Gujarat" };
    if (p2 >= 40 && p2 <= 44) return { city: "Mumbai", state: "Maharashtra" };
    if (p2 >= 50 && p2 <= 53) return { city: "Hyderabad", state: "Telangana" };
    if (p2 >= 56 && p2 <= 59) return { city: "Bengaluru", state: "Karnataka" };
    if (p2 >= 60 && p2 <= 64) return { city: "Chennai", state: "Tamil Nadu" };
    if (p2 >= 70 && p2 <= 74) return { city: "Kolkata", state: "West Bengal" };
    return { city: "Mumbai", state: "Maharashtra" };
  }

  // Storage Helpers
  function loadUser() {
    try {
      const raw = window.localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveUser(user) {
    try {
      if (user) window.localStorage.setItem(USER_KEY, JSON.stringify(user));
      else window.localStorage.removeItem(USER_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  function getSeededOrders() {
    return [
      {
        orderId: "SIT-2611-8412",
        placedAt: "26 Nov 2026, 11:20 AM",
        etaFormatted: "30 Nov 2026",
        status: "Placed",
        daysSinceDelivery: null,
        paymentLabel: "UPI (ananya@okaxis)",
        total: 2499,
        items: [
          {
            id: "sitara-ks-01",
            name: "Gulbahar Chanderi 3-Piece Kurti Set",
            price: 2499,
            size: "M",
            colour: "Deep Maroon",
            qty: 1,
            image: "images/kurti-set-maroon.jpg"
          }
        ]
      },
      {
        orderId: "SIT-2511-5390",
        placedAt: "25 Nov 2026, 04:45 PM",
        etaFormatted: "29 Nov 2026",
        status: "Packed",
        daysSinceDelivery: null,
        paymentLabel: "Card ending in 9044",
        total: 3299,
        items: [
          {
            id: "sitara-pf-01",
            name: "Chandni Velvet Zardozi Festive Kurti",
            price: 3299,
            size: "M",
            colour: "Royal Wine",
            qty: 1,
            image: "images/party-velvet.jpg"
          }
        ]
      },
      {
        orderId: "SIT-2311-1904",
        placedAt: "23 Nov 2026, 09:15 AM",
        etaFormatted: "27 Nov 2026",
        status: "Shipped",
        daysSinceDelivery: null,
        paymentLabel: "Cash on Delivery (COD)",
        total: 1599,
        items: [
          {
            id: "sitara-aa-02",
            name: "Noorani Zari Yoke A-Line Kurti",
            price: 1599,
            size: "L",
            colour: "Antique Gold",
            qty: 1,
            image: "images/gold-aline.jpg"
          }
        ]
      },
      {
        orderId: "SIT-1811-7741",
        placedAt: "18 Nov 2026, 02:30 PM",
        etaFormatted: "Delivered 23 Nov 2026",
        status: "Delivered",
        daysSinceDelivery: 3,
        paymentLabel: "UPI",
        total: 1799,
        items: [
          {
            id: "sitara-aa-01",
            name: "Ruhani Flared Mulmul Anarkali Kurti",
            price: 1799,
            size: "M",
            colour: "Rosewood Maroon",
            qty: 1,
            image: "images/anarkali-mulmul.jpg"
          }
        ]
      },
      {
        orderId: "SIT-0911-3120",
        placedAt: "09 Nov 2026, 06:10 PM",
        etaFormatted: "Delivered 14 Nov 2026",
        status: "Delivered",
        daysSinceDelivery: 12,
        paymentLabel: "Net Banking (HDFC)",
        total: 899,
        items: [
          {
            id: "sitara-dc-01",
            name: "Meera Indigo Block-Print Cotton Kurti",
            price: 899,
            size: "M",
            colour: "Indigo Maroon",
            qty: 1,
            image: "images/daily-cotton.jpg"
          }
        ]
      }
    ];
  }

  function loadOrders() {
    return store.loadOrders();
  }

  function saveOrders(list) {
    store.saveOrders(list);
  }

  function loadAddresses(user) {
    try {
      const raw = window.localStorage.getItem(ADDRESSES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback below
    }
    const defaults = [
      {
        id: "addr-1",
        name: user ? user.name : "Ananya Sharma",
        phone: user ? user.mobile : "9876543210",
        line1: "402 Lotus Residency, MI Road",
        city: "Jaipur",
        state: "Rajasthan",
        pincode: "302001",
        type: "Home",
        isDefault: true
      },
      {
        id: "addr-2",
        name: user ? user.name : "Ananya Sharma",
        phone: user ? user.mobile : "9876543210",
        line1: "Level 4, WeWork Residency Road",
        city: "Bengaluru",
        state: "Karnataka",
        pincode: "560025",
        type: "Work",
        isDefault: false
      }
    ];
    saveAddresses(defaults);
    return defaults;
  }

  function saveAddresses(list) {
    try {
      window.localStorage.setItem(ADDRESSES_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage errors
    }
  }

  // DOM References
  const authView = document.getElementById("account-auth-view");
  const dashboardView = document.getElementById("account-dashboard");

  const authTabLogin = document.getElementById("auth-tab-login");
  const authTabRegister = document.getElementById("auth-tab-register");
  const registerExtraFields = document.getElementById("register-extra-fields");
  const accountAuthForm = document.getElementById("account-auth-form");
  const regNameInput = document.getElementById("reg-name");
  const regEmailInput = document.getElementById("reg-email");
  const authMobileInput = document.getElementById("auth-mobile");
  const authOtpStep = document.getElementById("auth-otp-step");
  const authOtpInput = document.getElementById("auth-otp");
  const authSubmitBtn = document.getElementById("auth-submit-btn");

  const dashGreeting = document.getElementById("dash-greeting");
  const dashSub = document.getElementById("dash-sub");
  const logoutBtn = document.getElementById("logout-btn");
  const navBtns = Array.from(document.querySelectorAll(".account-nav__btn"));
  const navWishCount = document.getElementById("nav-wish-count");

  const panels = {
    orders: document.getElementById("panel-orders"),
    profile: document.getElementById("panel-profile"),
    addresses: document.getElementById("panel-addresses"),
    wishlist: document.getElementById("panel-wishlist")
  };

  // Profile Form
  const profileForm = document.getElementById("profile-form");
  const profName = document.getElementById("prof-name");
  const profMobile = document.getElementById("prof-mobile");
  const profEmail = document.getElementById("prof-email");
  const profSize = document.getElementById("prof-size");

  // Orders & Addresses & Wishlist Containers
  const ordersListEl = document.getElementById("orders-list");
  const addressesGridEl = document.getElementById("saved-addresses-grid");
  const wishlistGridEl = document.getElementById("account-wishlist-grid");

  // Add Address Form
  const toggleAddAddrBtn = document.getElementById("toggle-add-addr-btn");
  const cancelAddAddrBtn = document.getElementById("cancel-add-addr-btn");
  const newAddrForm = document.getElementById("new-addr-form");
  const naName = document.getElementById("na-name");
  const naPhone = document.getElementById("na-phone");
  const naPin = document.getElementById("na-pin");
  const naCity = document.getElementById("na-city");
  const naState = document.getElementById("na-state");
  const naType = document.getElementById("na-type");
  const naLine1 = document.getElementById("na-line1");

  // Return / Exchange Modal
  const returnModal = document.getElementById("return-modal");
  const closeReturnModalBtn = document.getElementById("close-return-modal");
  const cancelReturnBtn = document.getElementById("cancel-return-btn");
  const returnOrderMeta = document.getElementById("return-order-meta");
  const returnForm = document.getElementById("return-form");
  const retType = document.getElementById("ret-type");
  const retSizeWrap = document.getElementById("ret-size-wrap");
  const retNewSize = document.getElementById("ret-new-size");
  const retReason = document.getElementById("ret-reason");
  const retNotes = document.getElementById("ret-notes");

  // State
  let currentUser = loadUser();
  let authMode = "login";
  let otpSent = false;
  let activeReturnOrderId = null;

  function resolveInitialTab() {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get("tab");
    return panels[tab] ? tab : "orders";
  }

  let activeTab = resolveInitialTab();

  function setError(input, errId, msg) {
    if (input) input.setAttribute("aria-invalid", msg ? "true" : "false");
    const el = document.getElementById(errId);
    if (el) el.textContent = msg || "";
  }

  function clearOnInput(input, errId) {
    if (!input) return;
    input.addEventListener("input", () => setError(input, errId, ""));
    input.addEventListener("change", () => setError(input, errId, ""));
  }

  [
    [regNameInput, "err-reg-name"],
    [regEmailInput, "err-reg-email"],
    [authMobileInput, "err-auth-mobile"],
    [authOtpInput, "err-auth-otp"],
    [profName, "err-prof-name"],
    [profEmail, "err-prof-email"],
    [naName, "err-na-name"],
    [naPhone, "err-na-phone"],
    [naPin, "err-na-pin"],
    [naCity, "err-na-city"],
    [naState, "err-na-state"],
    [naLine1, "err-na-line1"],
    [retReason, "err-ret-reason"]
  ].forEach(([el, id]) => clearOnInput(el, id));

  // =========================================================
  // 1. Login / Register with Mobile OTP
  // =========================================================
  function setAuthMode(mode) {
    authMode = mode;
    otpSent = false;
    authTabLogin.classList.toggle("is-active", mode === "login");
    authTabRegister.classList.toggle("is-active", mode === "register");
    registerExtraFields.hidden = mode !== "register";
    authOtpStep.hidden = true;
    authSubmitBtn.textContent = "Send OTP";
  }

  if (authTabLogin) authTabLogin.addEventListener("click", () => setAuthMode("login"));
  if (authTabRegister) authTabRegister.addEventListener("click", () => setAuthMode("register"));

  if (accountAuthForm) {
    accountAuthForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const mobile = authMobileInput.value.replace(/\D/g, "");
      authMobileInput.value = mobile;

      if (authMode === "register") {
        if (regNameInput.value.trim().length < 2) {
          setError(regNameInput, "err-reg-name", "Please enter your full name.");
          regNameInput.focus();
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regEmailInput.value.trim())) {
          setError(regEmailInput, "err-reg-email", "Please enter a valid email address.");
          regEmailInput.focus();
          return;
        }
      }

      if (!/^[6-9]\d{9}$/.test(mobile)) {
        setError(authMobileInput, "err-auth-mobile", "Enter a valid 10-digit Indian mobile number.");
        authMobileInput.focus();
        return;
      }

      if (!otpSent) {
        otpSent = true;
        authOtpStep.hidden = false;
        authSubmitBtn.textContent = authMode === "register" ? "Verify & Create Account" : "Verify & Login";
        showToast(`OTP 1234 sent to +91 ${mobile}`);
        authOtpInput.focus();
        return;
      }

      if (authOtpInput.value.trim() !== "1234") {
        setError(authOtpInput, "err-auth-otp", "Invalid OTP. Enter demo OTP 1234.");
        authOtpInput.focus();
        return;
      }

      currentUser = {
        name: authMode === "register" ? regNameInput.value.trim() : "Ananya Sharma",
        email: authMode === "register" ? regEmailInput.value.trim() : "ananya.sharma@sitara.in",
        mobile,
        preferredSize: "M"
      };
      saveUser(currentUser);
      showToast(`Welcome, ${currentUser.name}!`);
      renderView();
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      currentUser = null;
      otpSent = false;
      saveUser(null);
      setAuthMode("login");
      showToast("Signed out of your Sitara account");
      renderView();
    });
  }

  // =========================================================
  // 2. Dashboard Tabs
  // =========================================================
  function switchTab(tabName) {
    activeTab = panels[tabName] ? tabName : "orders";
    navBtns.forEach((btn) => {
      const active = btn.dataset.tab === activeTab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    Object.entries(panels).forEach(([key, panel]) => {
      if (panel) panel.hidden = key !== activeTab;
    });
  }

  navBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchTab(btn.dataset.tab);
    });
  });

  // =========================================================
  // 3. Profile Details
  // =========================================================
  function renderProfile() {
    if (!currentUser) return;
    const firstName = currentUser.name.split(" ")[0] || currentUser.name;
    if (dashGreeting) dashGreeting.textContent = `Namaste, ${firstName}`;
    if (dashSub) dashSub.textContent = `+91 ${currentUser.mobile} \u2022 ${currentUser.email}`;

    if (profName) profName.value = currentUser.name;
    if (profMobile) profMobile.value = `+91 ${currentUser.mobile}`;
    if (profEmail) profEmail.value = currentUser.email;
    if (profSize) profSize.value = currentUser.preferredSize || "M";
  }

  if (profileForm) {
    profileForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (profName.value.trim().length < 2) {
        setError(profName, "err-prof-name", "Full name must be at least 2 characters.");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profEmail.value.trim())) {
        setError(profEmail, "err-prof-email", "Enter a valid email address.");
        return;
      }

      currentUser.name = profName.value.trim();
      currentUser.email = profEmail.value.trim();
      currentUser.preferredSize = profSize.value;
      saveUser(currentUser);
      renderProfile();
      showToast("Profile details updated");
    });
  }

  // =========================================================
  // 4. My Orders + Return / Exchange Request (Valid 7 Days)
  // =========================================================
  function renderOrders() {
    if (!ordersListEl) return;
    store.runLifecycleAutomations();
    const orders = loadOrders();
    const messages = store.loadCustomerMessages();
    ordersListEl.innerHTML = "";

    if (messages.length > 0) {
      const msgBox = document.createElement("div");
      msgBox.className = "admin-alerts-panel";
      msgBox.style.marginBottom = "14px";
      msgBox.innerHTML = `
        <div style="font-size:0.78rem;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:var(--maroon);margin-bottom:8px;">
          Recent WhatsApp &amp; Email Updates (${messages.length})
        </div>
        <div class="msg-feed-list">
          ${messages
            .slice(0, 3)
            .map(
              (m) => `
            <div class="msg-feed-item" style="background:#ffffff;">
              <div class="msg-feed-item__head">
                <strong>${m.event} &bull; #${m.orderId}</strong>
                <span class="checkout-mini-row__meta">${m.sentAt}</span>
              </div>
              <div>${m.whatsappText}</div>
            </div>`
            )
            .join("")}
        </div>
      `;
      ordersListEl.appendChild(msgBox);
    }

    orders.forEach((order) => {
      const status = order.status || "Placed";
      const slug = status.toLowerCase().replace(/\s+/g, "-");
      const badgeClass = `status-badge status-badge--${slug}`;
      const isDelivered = status === "Delivered";
      const daysSince = store.getDaysSinceDelivery(order);
      const daysLeft = Math.max(0, 7 - daysSince);
      const within7Days = isDelivered && daysSince <= 7;

      const itemsHtml = (order.items || [])
        .map((item) => {
          const prod = getProductById(item.id);
          return `
            <div class="checkout-mini-row">
              <img src="${item.image || prod.image}" alt="${item.name}" />
              <div>
                <div class="checkout-mini-row__name">
                  <a href="product.html?id=${encodeURIComponent(item.id)}">${item.name}</a>
                </div>
                <div class="checkout-mini-row__meta">Size ${item.size} &bull; ${item.colour || prod.colour} &bull; Qty ${item.qty}</div>
              </div>
              <strong>${formatRupees(item.price * item.qty)}</strong>
            </div>
          `;
        })
        .join("");

      let returnActionHtml = "";
      if (order.returnRequest) {
        returnActionHtml = `<span class="order-return-pill">${order.returnRequest.type} Requested (${order.returnRequest.requestId})</span>`;
      } else if (within7Days) {
        returnActionHtml = `<button type="button" class="btn btn--outline" style="min-height:36px;padding:0 16px;font-size:0.78rem;" data-return-order="${order.orderId}">Return / Exchange (${daysLeft}d left)</button>`;
      } else if (isDelivered) {
        returnActionHtml = `<span class="order-return-note">Delivered ${daysSince} days ago &bull; 7-day return window closed</span>`;
      } else if (status === "Needs confirmation") {
        returnActionHtml = `<span class="order-return-note">COD verification pending with Sitara</span>`;
      } else {
        returnActionHtml = `<span class="order-return-note">${order.etaFormatted ? `Est. ${order.etaFormatted}` : "In progress"}</span>`;
      }

      const card = document.createElement("article");
      card.className = "order-card";
      card.innerHTML = `
        <div class="order-card__head">
          <div>
            <div class="order-card__id">Order #${order.orderId}</div>
            <div class="order-card__date">Placed on ${order.placedAt} &bull; ${order.paymentLabel || "Prepaid"}</div>
          </div>
          <span class="${badgeClass}">${status}</span>
        </div>
        <div class="order-card__body">
          ${itemsHtml}
          <div class="order-card__foot">
            <div>
              <span style="font-size:0.8rem;color:var(--ink-muted);">Total Paid: </span>
              <strong style="color:var(--maroon-dark);">${formatRupees(order.total)}</strong>
            </div>
            <div class="order-card__actions">
              ${returnActionHtml}
              <a href="track.html?orderId=${encodeURIComponent(order.orderId)}" class="text-action-btn">Track Order</a>
            </div>
          </div>
        </div>
      `;

      const retBtn = card.querySelector("[data-return-order]");
      if (retBtn) {
        retBtn.addEventListener("click", () => openReturnModal(order));
      }
      ordersListEl.appendChild(card);
    });
  }

  function openReturnModal(order) {
    if (!returnModal) return;
    activeReturnOrderId = order.orderId;
    if (returnOrderMeta) {
      returnOrderMeta.textContent = `Order #${order.orderId} \u2022 Delivered ${order.daysSinceDelivery} days ago (Eligible under Sitara 7-day Return/Exchange Policy)`;
    }
    if (retType) retType.value = "Exchange Size";
    if (retSizeWrap) retSizeWrap.hidden = false;
    if (retReason) retReason.value = "";
    if (retNotes) retNotes.value = "";
    setError(retReason, "err-ret-reason", "");
    returnModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeReturnModal() {
    if (!returnModal) return;
    returnModal.hidden = true;
    document.body.style.overflow = "";
    activeReturnOrderId = null;
  }

  if (retType && retSizeWrap) {
    retType.addEventListener("change", () => {
      retSizeWrap.hidden = retType.value !== "Exchange Size";
    });
  }

  if (closeReturnModalBtn) closeReturnModalBtn.addEventListener("click", closeReturnModal);
  if (cancelReturnBtn) cancelReturnBtn.addEventListener("click", closeReturnModal);
  if (returnModal) {
    returnModal.addEventListener("click", (event) => {
      if (event.target === returnModal) closeReturnModal();
    });
  }

  if (returnForm) {
    returnForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!retReason.value) {
        setError(retReason, "err-ret-reason", "Please choose a reason for your request.");
        retReason.focus();
        return;
      }

      const requestId = store.createReturnRequest(activeReturnOrderId, {
        type: retType.value,
        newSize: retType.value === "Exchange Size" ? retNewSize.value : null,
        reason: retReason.value,
        notes: retNotes.value.trim()
      });
      if (requestId) {
        showToast(`${retType.value} request ${requestId} submitted! Pickup scheduled within 48 hours.`);
      }
      closeReturnModal();
      renderOrders();
    });
  }

  // =========================================================
  // 5. Saved Addresses
  // =========================================================
  function renderAddresses() {
    if (!addressesGridEl) return;
    const addresses = loadAddresses(currentUser);
    addressesGridEl.innerHTML = "";

    addresses.forEach((addr, index) => {
      const card = document.createElement("div");
      card.className = addr.isDefault ? "saved-addr-card is-default" : "saved-addr-card";
      card.innerHTML = `
        <div>
          <div class="saved-addr-card__tags">
            <span class="saved-addr-tag">${addr.type}</span>
            ${addr.isDefault ? '<span class="saved-addr-tag saved-addr-tag--default">Default</span>' : ""}
          </div>
          <strong>${addr.name}</strong>
          <p style="margin:6px 0 0;font-size:0.84rem;line-height:1.5;color:var(--ink-muted);">
            ${addr.line1}<br />
            ${addr.city}, ${addr.state} &ndash; ${addr.pincode}<br />
            Mobile: +91 ${addr.phone}
          </p>
        </div>
        <div style="display:flex;gap:14px;">
          ${!addr.isDefault ? '<button type="button" class="text-action-btn" data-act="default">Set as Default</button>' : ""}
          <button type="button" class="text-action-btn" data-act="delete">Delete</button>
        </div>
      `;

      const defBtn = card.querySelector('[data-act="default"]');
      if (defBtn) {
        defBtn.addEventListener("click", () => {
          addresses.forEach((a, i) => {
            a.isDefault = i === index;
          });
          saveAddresses(addresses);
          renderAddresses();
          showToast("Default address updated");
        });
      }

      card.querySelector('[data-act="delete"]').addEventListener("click", () => {
        addresses.splice(index, 1);
        if (addresses.length > 0 && !addresses.some((a) => a.isDefault)) {
          addresses[0].isDefault = true;
        }
        saveAddresses(addresses);
        renderAddresses();
        showToast("Address removed");
      });

      addressesGridEl.appendChild(card);
    });
  }

  if (toggleAddAddrBtn && newAddrForm) {
    toggleAddAddrBtn.addEventListener("click", () => {
      newAddrForm.hidden = !newAddrForm.hidden;
    });
  }
  if (cancelAddAddrBtn && newAddrForm) {
    cancelAddAddrBtn.addEventListener("click", () => {
      newAddrForm.hidden = true;
    });
  }

  if (naPin) {
    naPin.addEventListener("input", () => {
      const digits = naPin.value.replace(/\D/g, "").slice(0, 6);
      naPin.value = digits;
      if (digits.length === 6) {
        const res = lookupPin(digits);
        if (res) {
          naCity.value = res.city;
          naState.value = res.state;
        }
      }
    });
  }

  if (newAddrForm) {
    newAddrForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (naName.value.trim().length < 2) {
        setError(naName, "err-na-name", "Enter recipient name.");
        return;
      }
      const phone = naPhone.value.replace(/\D/g, "");
      if (!/^[6-9]\d{9}$/.test(phone)) {
        setError(naPhone, "err-na-phone", "Enter valid 10-digit phone.");
        return;
      }
      const pin = naPin.value.replace(/\D/g, "");
      if (!/^[1-9]\d{5}$/.test(pin)) {
        setError(naPin, "err-na-pin", "Enter valid 6-digit pincode.");
        return;
      }
      if (!naCity.value.trim()) {
        setError(naCity, "err-na-city", "City is required.");
        return;
      }
      if (!naState.value.trim()) {
        setError(naState, "err-na-state", "State is required.");
        return;
      }
      if (naLine1.value.trim().length < 5) {
        setError(naLine1, "err-na-line1", "Enter street / flat address.");
        return;
      }

      const addresses = loadAddresses(currentUser);
      addresses.push({
        id: `addr-${Date.now()}`,
        name: naName.value.trim(),
        phone,
        line1: naLine1.value.trim(),
        city: naCity.value.trim(),
        state: naState.value.trim(),
        pincode: pin,
        type: naType.value,
        isDefault: addresses.length === 0
      });
      saveAddresses(addresses);
      newAddrForm.reset();
      newAddrForm.hidden = true;
      renderAddresses();
      showToast("New address saved");
    });
  }

  // =========================================================
  // 6. Wishlist Tab
  // =========================================================
  function renderWishlist() {
    if (navWishCount) navWishCount.textContent = String(wishlist.size);
    if (!wishlistGridEl) return;
    wishlistGridEl.innerHTML = "";

    const savedProducts = Array.from(wishlist)
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter(Boolean);

    if (savedProducts.length === 0) {
      wishlistGridEl.innerHTML = `
        <div class="cart-empty" style="grid-column:1/-1;margin:0;padding:36px 20px;">
          <h3 class="cart-empty__title" style="font-size:1.5rem;">Your wishlist is empty</h3>
          <p class="cart-empty__text" style="margin-bottom:18px;">
            Tap the heart icon on any Sitara kurti to save it here for later.
          </p>
          <a href="category.html" class="btn btn--primary">Explore Kurtis</a>
        </div>
      `;
      return;
    }

    savedProducts.forEach((product) => {
      const chosenSize = product.sizes.includes("M") ? "M" : product.sizes[0];
      const detailUrl = `product.html?id=${encodeURIComponent(product.id)}`;
      const card = document.createElement("article");
      card.className = "wish-card";
      card.innerHTML = `
        <a href="${detailUrl}" class="wish-card__img">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
        </a>
        <div>
          <div class="cart-item__cat">${product.fabric}</div>
          <h3 class="cart-item__title" style="font-size:1.1rem;">
            <a href="${detailUrl}">${product.name}</a>
          </h3>
          <div style="font-weight:600;color:var(--maroon-dark);">${formatRupees(product.price)}</div>
          <div class="wish-card__actions">
            <button type="button" class="btn btn--primary" style="min-height:34px;padding:0 14px;font-size:0.75rem;" data-act="move">
              Move to Cart
            </button>
            <button type="button" class="text-action-btn" data-act="remove">Remove</button>
          </div>
        </div>
      `;

      card.querySelector('[data-act="move"]').addEventListener("click", () => {
        wishlist.delete(product.id);
        try {
          window.localStorage.setItem("sitara_wishlist_v1", JSON.stringify(Array.from(wishlist)));
        } catch {
          // Ignore storage error
        }
        addToCart(product, chosenSize, 1, product.colour);
        syncHeaderBadges(true);
        renderWishlist();
      });

      card.querySelector('[data-act="remove"]').addEventListener("click", () => {
        wishlist.delete(product.id);
        try {
          window.localStorage.setItem("sitara_wishlist_v1", JSON.stringify(Array.from(wishlist)));
        } catch {
          // Ignore storage error
        }
        syncHeaderBadges(false);
        renderWishlist();
        showToast(`Removed "${product.name}" from wishlist`);
      });

      wishlistGridEl.appendChild(card);
    });
  }

  // Render Account Page View
  function renderView() {
    const signedIn = Boolean(currentUser);
    if (authView) authView.hidden = signedIn;
    if (dashboardView) dashboardView.hidden = !signedIn;

    if (signedIn) {
      switchTab(activeTab);
      renderProfile();
      renderOrders();
      renderAddresses();
      renderWishlist();
    }
  }

  renderView();
})();
