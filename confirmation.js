(() => {
  "use strict";

  const store = window.SitaraStore;
  if (!store) return;

  const { formatRupees, PRODUCTS } = store;
  const LAST_ORDER_KEY = "sitara_last_order_v1";

  function loadOrder() {
    try {
      const raw = window.localStorage.getItem(LAST_ORDER_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // Fallback below
    }

    const params = new URLSearchParams(window.location.search);
    const sample = PRODUCTS[0];
    return {
      orderId: params.get("orderId") || "SIT-2611-4829",
      placedAt: "Just now",
      etaFormatted: "3\u20135 Business Days",
      deliveryLabel: "Standard Pan-India Delivery",
      paymentLabel: "UPI",
      total: sample.price,
      address: {
        name: "Ananya Sharma",
        phone: "9876543210",
        line1: "402 Lotus Residency, MI Road",
        city: "Jaipur",
        state: "Rajasthan",
        pincode: "302001",
        type: "Home"
      },
      items: [
        {
          id: sample.id,
          name: sample.name,
          price: sample.price,
          size: "M",
          colour: sample.colour,
          qty: 1,
          image: sample.image
        }
      ]
    };
  }

  const order = loadOrder();

  const orderIdEl = document.getElementById("confirm-order-id");
  const etaEl = document.getElementById("confirm-eta");
  const paymentEl = document.getElementById("confirm-payment");
  const totalEl = document.getElementById("confirm-total");
  const addressEl = document.getElementById("confirm-address");
  const itemsEl = document.getElementById("confirm-items");
  const trackBtn = document.getElementById("track-order-btn");
  const trackTimeline = document.getElementById("track-timeline");
  const trackPlacedTime = document.getElementById("track-placed-time");
  const trackEtaNote = document.getElementById("track-eta-note");

  const confirmHeading = document.getElementById("confirm-heading");
  const confirmSubtitle = document.getElementById("confirm-subtitle");
  if (order.status === "Needs confirmation") {
    if (confirmHeading) confirmHeading.textContent = "COD Order Received \u2014 Needs Confirmation";
    if (confirmSubtitle) {
      confirmSubtitle.textContent =
        "Your Cash on Delivery order has been saved. Our Jaipur team will confirm it shortly via WhatsApp & Email.";
    }
  }

  if (orderIdEl) orderIdEl.textContent = order.orderId;
  if (etaEl) etaEl.textContent = order.etaFormatted;
  if (paymentEl) paymentEl.textContent = order.paymentLabel;
  if (totalEl) totalEl.textContent = formatRupees(order.total);

  if (addressEl && order.address) {
    const landmark = order.address.landmark ? `, ${order.address.landmark}` : "";
    addressEl.innerHTML = `
      <strong>${order.address.name}</strong> (${order.address.type || "Home"})<br />
      ${order.address.line1}${landmark}, ${order.address.city}, ${order.address.state} &ndash; ${order.address.pincode}<br />
      Mobile: +91 ${order.address.phone}
    `;
  }

  if (itemsEl && Array.isArray(order.items)) {
    itemsEl.innerHTML = "";
    order.items.forEach((item) => {
      const row = document.createElement("div");
      row.className = "checkout-mini-row";
      row.innerHTML = `
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <div class="checkout-mini-row__name">${item.name}</div>
          <div class="checkout-mini-row__meta">Size ${item.size} &bull; ${item.colour} &bull; Qty ${item.qty}</div>
        </div>
        <strong>${formatRupees(item.price * item.qty)}</strong>
      `;
      itemsEl.appendChild(row);
    });
  }

  if (trackPlacedTime) trackPlacedTime.textContent = order.placedAt || "Just now";
  if (trackEtaNote) trackEtaNote.textContent = `Expected arrival: ${order.etaFormatted}`;

  if (trackBtn && trackTimeline) {
    trackBtn.addEventListener("click", () => {
      window.location.href = `track.html?orderId=${encodeURIComponent(order.orderId)}`;
    });
  }
})();
