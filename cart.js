(() => {
  "use strict";

  const store = window.SitaraStore;
  if (!store) return;

  const {
    FREE_SHIPPING_THRESHOLD,
    formatRupees,
    getProductById,
    updateCartQty,
    removeFromCart,
    moveCartItemToWishlist,
    applyCoupon,
    removeCoupon,
    getCartTotals,
    onCartChange,
    showToast,
    cart
  } = store;

  const countEl = document.getElementById("cart-page-count");
  const emptyEl = document.getElementById("cart-empty");
  const filledEl = document.getElementById("cart-filled");
  const itemsListEl = document.getElementById("cart-items-list");

  const shippingTextEl = document.getElementById("cart-shipping-text");
  const shippingFillEl = document.getElementById("cart-shipping-fill");

  const couponForm = document.getElementById("coupon-form");
  const couponInput = document.getElementById("coupon-input");
  const couponFeedback = document.getElementById("coupon-feedback");
  const couponAppliedWrap = document.getElementById("coupon-applied-wrap");
  const couponHints = Array.from(document.querySelectorAll(".coupon-hint-btn"));

  const subtotalEl = document.getElementById("summary-subtotal");
  const discountLabelEl = document.getElementById("summary-discount-label");
  const discountEl = document.getElementById("summary-discount");
  const shippingEl = document.getElementById("summary-shipping");
  const totalEl = document.getElementById("summary-total");
  const savingsNoteEl = document.getElementById("summary-savings-note");
  const checkoutBtn = document.getElementById("checkout-btn");

  function renderCartPage() {
    const totals = getCartTotals();

    if (countEl) {
      countEl.textContent = `${totals.itemCount} ${totals.itemCount === 1 ? "item" : "items"}`;
    }

    const isEmpty = cart.length === 0;
    if (emptyEl) emptyEl.hidden = !isEmpty;
    if (filledEl) filledEl.hidden = isEmpty;

    if (isEmpty) return;

    // Free Shipping Progress Bar
    if (shippingFillEl) {
      shippingFillEl.style.width = `${totals.shippingProgress}%`;
    }
    if (shippingTextEl) {
      if (totals.qualifiesFreeShipping) {
        shippingTextEl.innerHTML = `<strong>Unlocked!</strong> You qualify for FREE Pan-India Shipping.`;
      } else {
        shippingTextEl.innerHTML = `Add <strong>${formatRupees(totals.amountForFreeShipping)}</strong> more for free shipping (orders above ${formatRupees(FREE_SHIPPING_THRESHOLD)})`;
      }
    }

    // Cart Items List
    if (itemsListEl) {
      itemsListEl.innerHTML = "";
      cart.forEach((item, index) => {
        const prod = getProductById(item.id);
        const detailUrl = `product.html?id=${encodeURIComponent(item.id)}`;
        const lineTotal = item.price * item.qty;
        const lineMrp = (prod && prod.mrp > item.price ? prod.mrp : item.price) * item.qty;

        const card = document.createElement("article");
        card.className = "cart-item";
        card.innerHTML = `
          <a href="${detailUrl}" class="cart-item__img">
            <img src="${prod.image}" alt="${item.name}" />
          </a>
          <div class="cart-item__body">
            <div class="cart-item__top">
              <div>
                <div class="cart-item__cat">${prod.category}</div>
                <h2 class="cart-item__title"><a href="${detailUrl}">${item.name}</a></h2>
              </div>
              <div class="cart-item__price-col">
                <div class="cart-item__price">${formatRupees(lineTotal)}</div>
                ${lineMrp > lineTotal ? `<div class="cart-item__mrp">${formatRupees(lineMrp)}</div>` : ""}
              </div>
            </div>

            <div class="cart-item__specs">
              <span>Size: <strong>${item.size}</strong></span>
              <span>Colour: <strong>${item.colour || prod.colour}</strong></span>
              <span>Fabric: <strong>${prod.fabric}</strong></span>
            </div>

            <div class="cart-item__bottom">
              <div class="qty-stepper" aria-label="Quantity for ${item.name}">
                <button type="button" class="qty-stepper__btn" data-act="dec" aria-label="Decrease quantity">&minus;</button>
                <span class="qty-stepper__val">${item.qty}</span>
                <button type="button" class="qty-stepper__btn" data-act="inc" aria-label="Increase quantity">+</button>
              </div>
            </div>

            <div class="cart-item__actions">
              <button type="button" class="text-action-btn" data-act="wishlist">Move to Wishlist</button>
              <button type="button" class="text-action-btn" data-act="remove">Remove</button>
            </div>
          </div>
        `;

        card.querySelector('[data-act="dec"]').addEventListener("click", () => updateCartQty(index, -1));
        card.querySelector('[data-act="inc"]').addEventListener("click", () => updateCartQty(index, 1));
        card.querySelector('[data-act="remove"]').addEventListener("click", () => removeFromCart(index));
        card.querySelector('[data-act="wishlist"]').addEventListener("click", () => moveCartItemToWishlist(index));
        itemsListEl.appendChild(card);
      });
    }

    // Coupon Pill
    if (couponAppliedWrap) {
      if (totals.couponCode) {
        couponAppliedWrap.hidden = false;
        couponAppliedWrap.innerHTML = `
          <span class="coupon-applied-pill">
            <span>Applied: ${totals.couponCode}</span>
            <button type="button" class="text-action-btn" id="remove-coupon-btn" aria-label="Remove coupon">&times;</button>
          </span>
        `;
        couponAppliedWrap.querySelector("#remove-coupon-btn").addEventListener("click", () => {
          removeCoupon();
          if (couponFeedback) couponFeedback.hidden = true;
          showToast("Coupon removed");
        });
      } else {
        couponAppliedWrap.hidden = true;
        couponAppliedWrap.innerHTML = "";
      }
    }

    // Price Summary
    if (subtotalEl) subtotalEl.textContent = formatRupees(totals.subtotal);
    if (discountLabelEl) {
      discountLabelEl.textContent = totals.couponCode
        ? `Coupon Discount (${totals.couponCode})`
        : "Coupon Discount";
    }
    if (discountEl) {
      discountEl.textContent = totals.discount > 0 ? `\u2212${formatRupees(totals.discount)}` : formatRupees(0);
    }
    if (shippingEl) {
      shippingEl.textContent = totals.shipping === 0 ? "FREE" : formatRupees(totals.shipping);
    }
    if (totalEl) totalEl.textContent = formatRupees(totals.total);

    const totalSaved = totals.mrpSavings + totals.discount;
    if (savingsNoteEl) {
      if (totalSaved > 0) {
        savingsNoteEl.hidden = false;
        savingsNoteEl.textContent = `You are saving ${formatRupees(totalSaved)} on this order!`;
      } else {
        savingsNoteEl.hidden = true;
      }
    }
  }

  function handleCouponSubmit(code) {
    const res = applyCoupon(code);
    if (couponFeedback) {
      couponFeedback.hidden = false;
      couponFeedback.classList.toggle("is-error", !res.ok);
      couponFeedback.textContent = res.message;
    }
    if (res.ok && couponInput) {
      couponInput.value = "";
    }
  }

  if (couponForm && couponInput) {
    couponForm.addEventListener("submit", (event) => {
      event.preventDefault();
      handleCouponSubmit(couponInput.value);
    });
  }

  couponHints.forEach((btn) => {
    btn.addEventListener("click", () => {
      const code = btn.dataset.code || "";
      if (couponInput) couponInput.value = code;
      handleCouponSubmit(code);
    });
  });

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      window.location.href = "checkout.html";
    });
  }

  onCartChange(renderCartPage);
  renderCartPage();
})();
