(() => {
  "use strict";

  const store = window.SitaraStore;
  if (!store) return;

  const {
    PRODUCTS,
    formatRupees,
    getProductById,
    getCartTotals,
    addToCart,
    removeCoupon,
    syncHeaderBadges,
    showToast,
    cart
  } = store;

  const LAST_ORDER_KEY = "sitara_last_order_v1";
  const EXPRESS_FEE = 149;

  // India Post Pincode -> City & State Lookup
  const PIN_PREFIX3 = {
    "110": { city: "New Delhi", state: "Delhi" },
    "122": { city: "Gurugram", state: "Haryana" },
    "141": { city: "Ludhiana", state: "Punjab" },
    "160": { city: "Chandigarh", state: "Chandigarh" },
    "201": { city: "Noida", state: "Uttar Pradesh" },
    "226": { city: "Lucknow", state: "Uttar Pradesh" },
    "248": { city: "Dehradun", state: "Uttarakhand" },
    "302": { city: "Jaipur", state: "Rajasthan" },
    "380": { city: "Ahmedabad", state: "Gujarat" },
    "395": { city: "Surat", state: "Gujarat" },
    "400": { city: "Mumbai", state: "Maharashtra" },
    "411": { city: "Pune", state: "Maharashtra" },
    "440": { city: "Nagpur", state: "Maharashtra" },
    "452": { city: "Indore", state: "Madhya Pradesh" },
    "462": { city: "Bhopal", state: "Madhya Pradesh" },
    "500": { city: "Hyderabad", state: "Telangana" },
    "530": { city: "Visakhapatnam", state: "Andhra Pradesh" },
    "560": { city: "Bengaluru", state: "Karnataka" },
    "600": { city: "Chennai", state: "Tamil Nadu" },
    "641": { city: "Coimbatore", state: "Tamil Nadu" },
    "682": { city: "Kochi", state: "Kerala" },
    "700": { city: "Kolkata", state: "West Bengal" },
    "751": { city: "Bhubaneswar", state: "Odisha" },
    "781": { city: "Guwahati", state: "Assam" },
    "800": { city: "Patna", state: "Bihar" },
    "834": { city: "Ranchi", state: "Jharkhand" }
  };

  function lookupPincode(pin) {
    if (!/^[1-9]\d{5}$/.test(pin)) return null;
    const p3 = pin.slice(0, 3);
    if (PIN_PREFIX3[p3]) return PIN_PREFIX3[p3];

    const p2 = Number(pin.slice(0, 2));
    if (p2 === 11) return { city: "New Delhi", state: "Delhi" };
    if (p2 >= 12 && p2 <= 13) return { city: "Gurugram", state: "Haryana" };
    if (p2 >= 14 && p2 <= 15) return { city: "Amritsar", state: "Punjab" };
    if (p2 === 16) return { city: "Chandigarh", state: "Chandigarh" };
    if (p2 === 17) return { city: "Shimla", state: "Himachal Pradesh" };
    if (p2 >= 18 && p2 <= 19) return { city: "Srinagar", state: "Jammu & Kashmir" };
    if (p2 >= 20 && p2 <= 28) return { city: "Lucknow", state: "Uttar Pradesh" };
    if (p2 >= 30 && p2 <= 34) return { city: "Jaipur", state: "Rajasthan" };
    if (p2 >= 36 && p2 <= 39) return { city: "Ahmedabad", state: "Gujarat" };
    if (p2 >= 40 && p2 <= 44) return { city: "Mumbai", state: "Maharashtra" };
    if (p2 >= 45 && p2 <= 48) return { city: "Indore", state: "Madhya Pradesh" };
    if (p2 === 49) return { city: "Raipur", state: "Chhattisgarh" };
    if (p2 === 50) return { city: "Hyderabad", state: "Telangana" };
    if (p2 >= 51 && p2 <= 53) return { city: "Vijayawada", state: "Andhra Pradesh" };
    if (p2 >= 56 && p2 <= 59) return { city: "Bengaluru", state: "Karnataka" };
    if (p2 >= 60 && p2 <= 64) return { city: "Chennai", state: "Tamil Nadu" };
    if (p2 >= 67 && p2 <= 69) return { city: "Kochi", state: "Kerala" };
    if (p2 >= 70 && p2 <= 74) return { city: "Kolkata", state: "West Bengal" };
    if (p2 >= 75 && p2 <= 77) return { city: "Bhubaneswar", state: "Odisha" };
    if (p2 === 78) return { city: "Guwahati", state: "Assam" };
    if (p2 >= 80 && p2 <= 85) return { city: "Patna", state: "Bihar" };
    return { city: "Mumbai", state: "Maharashtra" };
  }

  // DOM Elements
  const emptyEl = document.getElementById("checkout-empty");
  const activeEl = document.getElementById("checkout-active");
  const loadSampleBtn = document.getElementById("load-sample-btn");

  const steppers = [
    document.getElementById("stepper-1"),
    document.getElementById("stepper-2"),
    document.getElementById("stepper-3")
  ];
  const panels = [
    document.getElementById("step-panel-1"),
    document.getElementById("step-panel-2"),
    document.getElementById("step-panel-3")
  ];

  // Auth Mode Elements
  const modeGuestBtn = document.getElementById("mode-guest");
  const modeOtpBtn = document.getElementById("mode-otp");
  const guestFields = document.getElementById("guest-fields");
  const otpFields = document.getElementById("otp-fields");
  const guestEmailInput = document.getElementById("guest-email");
  const otpMobileInput = document.getElementById("otp-mobile");
  const sendOtpBtn = document.getElementById("send-otp-btn");
  const otpVerifyWrap = document.getElementById("otp-verify-wrap");
  const otpCodeInput = document.getElementById("otp-code");
  const verifyOtpBtn = document.getElementById("verify-otp-btn");
  const otpVerifiedBadge = document.getElementById("otp-verified-badge");

  // Address Form Elements
  const addressForm = document.getElementById("address-form");
  const addrName = document.getElementById("addr-name");
  const addrPhone = document.getElementById("addr-phone");
  const addrPincode = document.getElementById("addr-pincode");
  const hintPincode = document.getElementById("hint-pincode");
  const addrCity = document.getElementById("addr-city");
  const addrState = document.getElementById("addr-state");
  const addrLandmark = document.getElementById("addr-landmark");
  const addrLine1 = document.getElementById("addr-line1");
  const addrTypeBtns = Array.from(document.querySelectorAll(".addr-type-btn"));

  // Step 2 Delivery
  const step2Recap = document.getElementById("step2-address-recap");
  const deliveryCards = Array.from(document.querySelectorAll("[data-delivery]"));
  const stdDeliveryPrice = document.getElementById("std-delivery-price");
  const stdDeliveryEta = document.getElementById("std-delivery-eta");
  const expDeliveryEta = document.getElementById("exp-delivery-eta");
  const backTo1Btn = document.getElementById("back-to-1");
  const goTo3Btn = document.getElementById("go-to-3");

  // Step 3 Payment
  const paymentForm = document.getElementById("payment-form");
  const paymentCards = Array.from(document.querySelectorAll("[data-pay]"));
  const upiIdInput = document.getElementById("upi-id");
  const cardNumberInput = document.getElementById("card-number");
  const cardExpiryInput = document.getElementById("card-expiry");
  const cardCvvInput = document.getElementById("card-cvv");
  const bankSelect = document.getElementById("bank-select");
  const backTo2Btn = document.getElementById("back-to-2");

  // Side Order Summary
  const miniItemsEl = document.getElementById("checkout-items-mini");
  const coSubtotalEl = document.getElementById("co-subtotal");
  const coDiscountLabelEl = document.getElementById("co-discount-label");
  const coDiscountEl = document.getElementById("co-discount");
  const coShippingEl = document.getElementById("co-shipping");
  const coTotalEl = document.getElementById("co-total");

  // Checkout State
  const state = {
    step: 1,
    maxReachedStep: 1,
    authMode: "guest",
    otpSent: false,
    otpVerified: false,
    addressType: "Home",
    deliveryMethod: "standard",
    paymentMethod: "upi"
  };

  function setFieldError(inputEl, errorId, message) {
    const errEl = document.getElementById(errorId);
    if (inputEl) {
      inputEl.setAttribute("aria-invalid", message ? "true" : "false");
    }
    if (errEl) {
      errEl.textContent = message || "";
    }
  }

  function clearErrorOnInput(inputEl, errorId) {
    if (!inputEl) return;
    inputEl.addEventListener("input", () => setFieldError(inputEl, errorId, ""));
    inputEl.addEventListener("change", () => setFieldError(inputEl, errorId, ""));
  }

  clearErrorOnInput(guestEmailInput, "err-guest-email");
  clearErrorOnInput(otpMobileInput, "err-otp-mobile");
  clearErrorOnInput(otpCodeInput, "err-otp-code");
  clearErrorOnInput(addrName, "err-addr-name");
  clearErrorOnInput(addrPhone, "err-addr-phone");
  clearErrorOnInput(addrPincode, "err-addr-pincode");
  clearErrorOnInput(addrCity, "err-addr-city");
  clearErrorOnInput(addrState, "err-addr-state");
  clearErrorOnInput(addrLine1, "err-addr-line1");
  clearErrorOnInput(upiIdInput, "err-upi-id");
  clearErrorOnInput(cardNumberInput, "err-card-number");
  clearErrorOnInput(cardExpiryInput, "err-card-expiry");
  clearErrorOnInput(cardCvvInput, "err-card-cvv");
  clearErrorOnInput(bankSelect, "err-bank-select");

  // Compute ETA Dates
  function getFormattedEta(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short"
    });
  }

  // Render Side Summary
  function renderCheckoutSummary() {
    const hasItems = cart.length > 0;
    if (emptyEl) emptyEl.hidden = hasItems;
    if (activeEl) activeEl.hidden = !hasItems;
    if (!hasItems) return;

    const totals = getCartTotals();
    const deliveryFee = state.deliveryMethod === "express" ? EXPRESS_FEE : totals.shipping;
    const grandTotal = Math.max(0, totals.subtotal - totals.discount) + deliveryFee;

    if (miniItemsEl) {
      miniItemsEl.innerHTML = "";
      cart.forEach((item) => {
        const prod = getProductById(item.id);
        const row = document.createElement("div");
        row.className = "checkout-mini-row";
        row.innerHTML = `
          <img src="${prod.image}" alt="${item.name}" />
          <div>
            <div class="checkout-mini-row__name">${item.name}</div>
            <div class="checkout-mini-row__meta">Size ${item.size} &bull; ${item.colour || prod.colour} &bull; Qty ${item.qty}</div>
          </div>
          <strong>${formatRupees(item.price * item.qty)}</strong>
        `;
        miniItemsEl.appendChild(row);
      });
    }

    if (coSubtotalEl) coSubtotalEl.textContent = formatRupees(totals.subtotal);
    if (coDiscountLabelEl) {
      coDiscountLabelEl.textContent = totals.couponCode
        ? `Coupon (${totals.couponCode})`
        : "Coupon Discount";
    }
    if (coDiscountEl) {
      coDiscountEl.textContent =
        totals.discount > 0 ? `\u2212${formatRupees(totals.discount)}` : formatRupees(0);
    }
    if (coShippingEl) {
      coShippingEl.textContent = deliveryFee === 0 ? "FREE" : formatRupees(deliveryFee);
    }
    if (coTotalEl) coTotalEl.textContent = formatRupees(grandTotal);
    if (stdDeliveryPrice) {
      stdDeliveryPrice.textContent = totals.shipping === 0 ? "FREE" : formatRupees(totals.shipping);
    }
    if (stdDeliveryEta) {
      stdDeliveryEta.textContent = `Estimated by ${getFormattedEta(4)} \u2022 3\u20135 business days`;
    }
    if (expDeliveryEta) {
      expDeliveryEta.textContent = `Estimated by ${getFormattedEta(2)} \u2022 1\u20132 business days`;
    }
  }

  if (loadSampleBtn) {
    loadSampleBtn.addEventListener("click", () => {
      const sample = PRODUCTS.find((p) => p.id === "sitara-ks-01") || PRODUCTS[0];
      addToCart(sample, "M", 1, sample.colour);
      renderCheckoutSummary();
    });
  }

  // Stepper Navigation
  function goToStep(stepNum) {
    state.step = stepNum;
    if (stepNum > state.maxReachedStep) state.maxReachedStep = stepNum;

    panels.forEach((panel, idx) => {
      if (panel) panel.hidden = idx + 1 !== stepNum;
    });

    steppers.forEach((pill, idx) => {
      const s = idx + 1;
      if (!pill) return;
      pill.classList.toggle("is-active", s === stepNum);
      pill.classList.toggle("is-done", s < stepNum);
      pill.disabled = s > state.maxReachedStep;
    });

    if (stepNum === 2 && step2Recap) {
      const landmarkText = addrLandmark.value.trim() ? `, ${addrLandmark.value.trim()}` : "";
      step2Recap.innerHTML = `
        <div>
          <strong>${addrName.value.trim()}</strong> (${state.addressType})<br />
          ${addrLine1.value.trim()}${landmarkText}, ${addrCity.value.trim()}, ${addrState.value.trim()} &ndash; ${addrPincode.value.trim()}<br />
          Mobile: +91 ${addrPhone.value.trim()}
        </div>
        <button type="button" class="text-action-btn" id="recap-edit-addr">Change</button>
      `;
      step2Recap.querySelector("#recap-edit-addr").addEventListener("click", () => goToStep(1));
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  steppers.forEach((pill) => {
    if (!pill) return;
    pill.addEventListener("click", () => {
      const target = Number(pill.dataset.step);
      if (target <= state.maxReachedStep) goToStep(target);
    });
  });

  // Guest vs Mobile OTP
  function setAuthMode(mode) {
    state.authMode = mode;
    modeGuestBtn.classList.toggle("is-active", mode === "guest");
    modeOtpBtn.classList.toggle("is-active", mode === "otp");
    guestFields.hidden = mode !== "guest";
    otpFields.hidden = mode !== "otp";
  }

  if (modeGuestBtn) modeGuestBtn.addEventListener("click", () => setAuthMode("guest"));
  if (modeOtpBtn) modeOtpBtn.addEventListener("click", () => setAuthMode("otp"));

  if (sendOtpBtn) {
    sendOtpBtn.addEventListener("click", () => {
      const mobile = otpMobileInput.value.replace(/\D/g, "");
      otpMobileInput.value = mobile;
      if (!/^[6-9]\d{9}$/.test(mobile)) {
        setFieldError(otpMobileInput, "err-otp-mobile", "Enter a valid 10-digit Indian mobile number.");
        return;
      }
      state.otpSent = true;
      otpVerifyWrap.hidden = false;
      sendOtpBtn.textContent = "Resend OTP";
      showToast(`OTP 1234 sent to +91 ${mobile}`);
      otpCodeInput.focus();
    });
  }

  if (verifyOtpBtn) {
    verifyOtpBtn.addEventListener("click", () => {
      const code = otpCodeInput.value.trim();
      if (code !== "1234") {
        setFieldError(otpCodeInput, "err-otp-code", "Incorrect OTP. Please enter demo OTP 1234.");
        return;
      }
      state.otpVerified = true;
      otpVerifyWrap.hidden = true;
      otpVerifiedBadge.hidden = false;
      if (!addrPhone.value.trim()) addrPhone.value = otpMobileInput.value.trim();
      if (!addrName.value.trim()) addrName.value = "Ananya Sharma";
      if (!addrPincode.value.trim()) {
        addrPincode.value = "302001";
        triggerPincodeAutofill("302001");
      }
      showToast("Mobile verified!");
    });
  }

  // Pincode Autofill
  function triggerPincodeAutofill(pin) {
    const match = lookupPincode(pin);
    if (match) {
      addrCity.value = match.city;
      addrState.value = match.state;
      setFieldError(addrCity, "err-addr-city", "");
      setFieldError(addrState, "err-addr-state", "");
      if (hintPincode) {
        hintPincode.hidden = false;
        hintPincode.textContent = `Autofilled: ${match.city}, ${match.state}`;
      }
    } else if (hintPincode) {
      hintPincode.hidden = true;
    }
  }

  if (addrPincode) {
    addrPincode.addEventListener("input", () => {
      const digits = addrPincode.value.replace(/\D/g, "").slice(0, 6);
      addrPincode.value = digits;
      if (digits.length === 6) {
        if (/^[1-9]\d{5}$/.test(digits)) {
          triggerPincodeAutofill(digits);
        } else {
          setFieldError(addrPincode, "err-addr-pincode", "Enter a valid 6-digit Indian pincode.");
        }
      } else if (hintPincode) {
        hintPincode.hidden = true;
      }
    });
  }

  addrTypeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.addressType = btn.dataset.type || "Home";
      addrTypeBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
    });
  });

  // Step 1 Submit Validation
  if (addressForm) {
    addressForm.addEventListener("submit", (event) => {
      event.preventDefault();
      let firstInvalid = null;

      function fail(el, errId, msg) {
        setFieldError(el, errId, msg);
        if (!firstInvalid && el) firstInvalid = el;
      }

      if (state.authMode === "guest") {
        const email = guestEmailInput.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          fail(guestEmailInput, "err-guest-email", "Please enter a valid email address for order updates.");
        }
      } else if (!state.otpVerified) {
        const mobile = otpMobileInput.value.replace(/\D/g, "");
        if (!/^[6-9]\d{9}$/.test(mobile)) {
          fail(otpMobileInput, "err-otp-mobile", "Enter a valid 10-digit mobile number and verify OTP.");
        } else {
          fail(otpCodeInput, "err-otp-code", "Please click Send OTP and verify with 1234.");
          otpVerifyWrap.hidden = false;
        }
      }

      if (addrName.value.trim().length < 2) {
        fail(addrName, "err-addr-name", "Please enter your full name.");
      }

      const phoneDigits = addrPhone.value.replace(/\D/g, "");
      addrPhone.value = phoneDigits;
      if (!/^[6-9]\d{9}$/.test(phoneDigits)) {
        fail(addrPhone, "err-addr-phone", "Enter a valid 10-digit Indian mobile number.");
      }

      const pinDigits = addrPincode.value.replace(/\D/g, "");
      if (!/^[1-9]\d{5}$/.test(pinDigits)) {
        fail(addrPincode, "err-addr-pincode", "Enter a valid 6-digit Indian pincode.");
      }

      if (addrCity.value.trim().length < 2) {
        fail(addrCity, "err-addr-city", "City is required.");
      }

      if (addrState.value.trim().length < 2) {
        fail(addrState, "err-addr-state", "State is required.");
      }

      if (addrLine1.value.trim().length < 6) {
        fail(addrLine1, "err-addr-line1", "Enter your full house/flat number and street address.");
      }

      if (firstInvalid) {
        firstInvalid.focus();
        firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      goToStep(2);
    });
  }

  // Step 2 Delivery Selection
  deliveryCards.forEach((card) => {
    const radio = card.querySelector('input[type="radio"]');
    card.addEventListener("click", () => {
      state.deliveryMethod = card.dataset.delivery || "standard";
      if (radio) radio.checked = true;
      deliveryCards.forEach((c) => c.classList.toggle("is-selected", c === card));
      renderCheckoutSummary();
    });
  });

  if (backTo1Btn) backTo1Btn.addEventListener("click", () => goToStep(1));
  if (goTo3Btn) goTo3Btn.addEventListener("click", () => goToStep(3));
  if (backTo2Btn) backTo2Btn.addEventListener("click", () => goToStep(2));

  // Step 3 Payment Selection & Formatting
  paymentCards.forEach((card) => {
    const radio = card.querySelector('input[type="radio"]');
    const body = card.querySelector(".choice-card__body");
    card.addEventListener("click", () => {
      state.paymentMethod = card.dataset.pay || "upi";
      if (radio) radio.checked = true;
      paymentCards.forEach((c) => {
        const active = c === card;
        c.classList.toggle("is-selected", active);
        const b = c.querySelector(".choice-card__body");
        if (b) b.hidden = !active;
      });
      if (body) body.hidden = false;
    });
  });

  if (cardNumberInput) {
    cardNumberInput.addEventListener("input", () => {
      const digits = cardNumberInput.value.replace(/\D/g, "").slice(0, 16);
      cardNumberInput.value = digits.replace(/(.{4})/g, "$1 ").trim();
    });
  }

  if (cardExpiryInput) {
    cardExpiryInput.addEventListener("input", () => {
      const digits = cardExpiryInput.value.replace(/\D/g, "").slice(0, 4);
      cardExpiryInput.value = digits.length >= 3 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    });
  }

  if (paymentForm) {
    paymentForm.addEventListener("submit", (event) => {
      event.preventDefault();
      let firstInvalid = null;

      function fail(el, errId, msg) {
        setFieldError(el, errId, msg);
        if (!firstInvalid && el) firstInvalid = el;
      }

      if (state.paymentMethod === "upi") {
        const upi = upiIdInput.value.trim();
        if (!/^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(upi)) {
          fail(upiIdInput, "err-upi-id", "Enter a valid UPI ID (for example: ananya@okaxis).");
        }
      } else if (state.paymentMethod === "card") {
        const digits = cardNumberInput.value.replace(/\D/g, "");
        if (digits.length < 16) {
          fail(cardNumberInput, "err-card-number", "Enter a valid 16-digit card number.");
        }
        const exp = cardExpiryInput.value.trim();
        const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(exp);
        if (!match) {
          fail(cardExpiryInput, "err-card-expiry", "Enter expiry as MM/YY.");
        }
        const cvv = cardCvvInput.value.replace(/\D/g, "");
        if (cvv.length < 3 || cvv.length > 4) {
          fail(cardCvvInput, "err-card-cvv", "Enter 3 or 4 digit CVV.");
        }
      } else if (state.paymentMethod === "netbanking") {
        if (!bankSelect.value) {
          fail(bankSelect, "err-bank-select", "Please select your bank to continue.");
        }
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      // Build Confirmed Order
      const totals = getCartTotals();
      const deliveryFee = state.deliveryMethod === "express" ? EXPRESS_FEE : totals.shipping;
      const grandTotal = Math.max(0, totals.subtotal - totals.discount) + deliveryFee;
      const etaDays = state.deliveryMethod === "express" ? 2 : 4;

      const paymentLabels = {
        upi: `UPI (${upiIdInput.value.trim()})`,
        card: `Card ending in ${cardNumberInput.value.replace(/\D/g, "").slice(-4)}`,
        netbanking: `Net Banking (${bankSelect.value})`,
        cod: "Cash on Delivery (COD)"
      };

      const orderId = `SIT-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`;
      const orderRecord = {
        orderId,
        placedAt: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }),
        etaFormatted: getFormattedEta(etaDays),
        deliveryLabel: state.deliveryMethod === "express" ? "Express Air Dispatch (1\u20132 days)" : "Standard Delivery (3\u20135 days)",
        paymentMethod: state.paymentMethod,
        paymentLabel: paymentLabels[state.paymentMethod],
        subtotal: totals.subtotal,
        discount: totals.discount,
        shipping: deliveryFee,
        total: grandTotal,
        contact: state.authMode === "guest" ? guestEmailInput.value.trim() : `+91 ${otpMobileInput.value.trim()}`,
        address: {
          name: addrName.value.trim(),
          phone: addrPhone.value.trim(),
          line1: addrLine1.value.trim(),
          landmark: addrLandmark.value.trim(),
          city: addrCity.value.trim(),
          state: addrState.value.trim(),
          pincode: addrPincode.value.trim(),
          type: state.addressType
        },
        items: cart.map((item) => {
          const prod = getProductById(item.id);
          return {
            id: item.id,
            name: item.name,
            price: item.price,
            size: item.size,
            colour: item.colour || prod.colour,
            qty: item.qty,
            image: prod.image
          };
        })
      };

      store.placeSitaraOrder(orderRecord);
      try {
        window.localStorage.removeItem("sitara_cart_v1");
      } catch {
        // Ignore storage errors
      }
      cart.length = 0;
      removeCoupon();
      syncHeaderBadges(false);

      window.location.href = `confirmation.html?orderId=${encodeURIComponent(orderId)}`;
    });
  }

  renderCheckoutSummary();
})();
