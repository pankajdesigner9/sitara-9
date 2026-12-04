(() => {
  "use strict";

  const store = window.SitaraStore;
  if (!store) return;

  const { formatRupees, getProductById, showToast } = store;
  const ORDERS_KEY = "sitara_orders_v1";

  const STAGES = [
    { key: "Placed", label: "Order Placed", desc: "Order confirmed & payment verified" },
    { key: "Packed", label: "Packed", desc: "Quality checked & packed at Jaipur Atelier" },
    { key: "Shipped", label: "Shipped", desc: "Handed over to courier partner" },
    { key: "Out for Delivery", label: "Out for Delivery", desc: "Courier agent is on the way to you" },
    { key: "Delivered", label: "Delivered", desc: "Package delivered safely" }
  ];

  const SAMPLE_ORDERS = {
    "Placed": {
      orderId: "SIT-2611-8412",
      placedAt: "26 Nov 2026, 11:20 AM",
      etaFormatted: "30 Nov 2026",
      status: "Placed",
      courierName: "BlueDart Express",
      awb: "BD749201843IN",
      trackingUrl: "https://www.bluedart.com/tracking?awb=BD749201843IN",
      total: 2499,
      customerName: "Ananya Sharma",
      address: { name: "Ananya Sharma", line1: "402 Lotus Residency, MI Road", city: "Jaipur", state: "Rajasthan", pincode: "302001", phone: "9876543210" },
      items: [{ id: "sitara-ks-01", name: "Gulbahar Chanderi 3-Piece Kurti Set", price: 2499, size: "M", colour: "Deep Maroon", qty: 1, image: "images/kurti-set-maroon.jpg" }]
    },
    "Packed": {
      orderId: "SIT-2511-5390",
      placedAt: "25 Nov 2026, 04:45 PM",
      etaFormatted: "29 Nov 2026",
      status: "Packed",
      courierName: "Delhivery Air",
      awb: "DL902184712IN",
      trackingUrl: "https://www.delhivery.com/track/package/DL902184712IN",
      total: 3299,
      customerName: "Ananya Sharma",
      address: { name: "Ananya Sharma", line1: "402 Lotus Residency, MI Road", city: "Jaipur", state: "Rajasthan", pincode: "302001", phone: "9876543210" },
      items: [{ id: "sitara-pf-01", name: "Chandni Velvet Zardozi Festive Kurti", price: 3299, size: "M", colour: "Royal Wine", qty: 1, image: "images/party-velvet.jpg" }]
    },
    "Shipped": {
      orderId: "SIT-2311-1904",
      placedAt: "23 Nov 2026, 09:15 AM",
      etaFormatted: "27 Nov 2026",
      status: "Shipped",
      courierName: "BlueDart Express",
      awb: "BD749201843IN",
      trackingUrl: "https://www.bluedart.com/tracking?awb=BD749201843IN",
      total: 1599,
      customerName: "Ananya Sharma",
      address: { name: "Ananya Sharma", line1: "402 Lotus Residency, MI Road", city: "Jaipur", state: "Rajasthan", pincode: "302001", phone: "9876543210" },
      items: [{ id: "sitara-aa-02", name: "Noorani Zari Yoke A-Line Kurti", price: 1599, size: "L", colour: "Antique Gold", qty: 1, image: "images/gold-aline.jpg" }]
    },
    "Out for Delivery": {
      orderId: "SIT-2111-6208",
      placedAt: "21 Nov 2026, 01:10 PM",
      etaFormatted: "Today by 7:00 PM",
      status: "Out for Delivery",
      courierName: "Delhivery Express",
      awb: "DL884120931IN",
      trackingUrl: "https://www.delhivery.com/track/package/DL884120931IN",
      total: 1399,
      customerName: "Priya Nair",
      address: { name: "Priya Nair", line1: "18 Indiranagar 12th Main", city: "Bengaluru", state: "Karnataka", pincode: "560038", phone: "9845012345" },
      items: [{ id: "sitara-ps-01", name: "Ananya Comfort-Fit Floral Cotton Kurti", price: 1399, size: "XXL", colour: "Plum Berry", qty: 1, image: "images/plus-size-plum.jpg" }]
    },
    "Delivered": {
      orderId: "SIT-1811-7741",
      placedAt: "18 Nov 2026, 02:30 PM",
      etaFormatted: "Delivered 23 Nov 2026",
      status: "Delivered",
      courierName: "BlueDart Express",
      awb: "BD612093418IN",
      trackingUrl: "https://www.bluedart.com/tracking?awb=BD612093418IN",
      total: 1799,
      customerName: "Meera Kulkarni",
      address: { name: "Meera Kulkarni", line1: "72 Prabhat Road, Deccan", city: "Pune", state: "Maharashtra", pincode: "411004", phone: "9822098765" },
      items: [{ id: "sitara-aa-01", name: "Ruhani Flared Mulmul Anarkali Kurti", price: 1799, size: "M", colour: "Rosewood Maroon", qty: 1, image: "images/anarkali-mulmul.jpg" }]
    }
  };

  function getStoredOrders() {
    try {
      const raw = window.localStorage.getItem(ORDERS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function findOrderById(id) {
    const clean = String(id || "").trim().toUpperCase();
    const stored = getStoredOrders();
    const fromStore = stored.find((o) => String(o.orderId).toUpperCase() === clean);
    if (fromStore) {
      return {
        ...SAMPLE_ORDERS[fromStore.status || "Placed"],
        ...fromStore,
        courierName: fromStore.courierName || "BlueDart Express",
        awb: fromStore.awb || "BD749201843IN",
        trackingUrl: fromStore.trackingUrl || "https://www.bluedart.com/tracking?awb=BD749201843IN"
      };
    }
    return Object.values(SAMPLE_ORDERS).find((o) => o.orderId.toUpperCase() === clean) || null;
  }

  function resolveInitialOrder() {
    const params = new URLSearchParams(window.location.search);
    const paramId = params.get("orderId");
    if (paramId) {
      const found = findOrderById(paramId);
      if (found) return found;
    }
    return SAMPLE_ORDERS["Shipped"];
  }

  // DOM References
  const lookupForm = document.getElementById("track-lookup-form");
  const lookupInput = document.getElementById("track-order-input");
  const lookupErr = document.getElementById("err-track-id");
  const quickPickBtns = Array.from(document.querySelectorAll("[data-sample-stage]"));

  const trOrderId = document.getElementById("tr-order-id");
  const trOrderMeta = document.getElementById("tr-order-meta");
  const trStatusBadge = document.getElementById("tr-status-badge");
  const visualTimeline = document.getElementById("visual-timeline");

  const courierBox = document.getElementById("courier-box");
  const trCourierName = document.getElementById("tr-courier-name");
  const trAwbCode = document.getElementById("tr-awb-code");
  const trCourierLink = document.getElementById("tr-courier-link");

  const trItemsList = document.getElementById("tr-items-list");
  const trAddress = document.getElementById("tr-address");

  const tplModeBtns = Array.from(document.querySelectorAll("[data-tpl-mode]"));
  const templatesGrid = document.getElementById("templates-grid");

  let activeOrder = resolveInitialOrder();
  let templateMode = "live"; // "live" | "vars"

  function renderOrderTracker() {
    const status = activeOrder.status || "Placed";
    const activeIdx = Math.max(
      0,
      STAGES.findIndex((s) => s.key.toLowerCase() === status.toLowerCase())
    );

    if (lookupInput) lookupInput.value = activeOrder.orderId;
    if (trOrderId) trOrderId.textContent = `Order #${activeOrder.orderId}`;
    if (trOrderMeta) {
      trOrderMeta.textContent = `Placed on ${activeOrder.placedAt} \u2022 ${activeOrder.etaFormatted}`;
    }

    if (trStatusBadge) {
      const slug =
        status === "Out for Delivery"
          ? "shipped"
          : status.toLowerCase().replace(/\s+/g, "-");
      trStatusBadge.className = `status-badge status-badge--${slug}`;
      trStatusBadge.textContent = status;
    }

    // Visual 5-Stage Timeline
    if (visualTimeline) {
      visualTimeline.innerHTML = "";
      STAGES.forEach((stage, idx) => {
        const isDone = idx < activeIdx || (idx === STAGES.length - 1 && activeIdx === STAGES.length - 1);
        const isCurrent = idx === activeIdx && !isDone;
        const li = document.createElement("li");
        li.className = `vt-step ${isDone ? "is-done" : isCurrent ? "is-current" : "is-pending"}`;

        let desc = stage.desc;
        if (stage.key === "Shipped" && activeIdx >= 2) {
          desc = `Shipped via ${activeOrder.courierName} (${activeOrder.awb})`;
        }

        const timeText = isDone
          ? "Completed"
          : isCurrent
          ? "Current Stage"
          : "Upcoming";

        li.innerHTML = `
          <span class="vt-step__node" aria-hidden="true">${isDone ? "&#10003;" : idx + 1}</span>
          <div>
            <h3 class="vt-step__title">${stage.label}</h3>
            <p class="vt-step__desc">${desc}</p>
            <span class="vt-step__time">${timeText}</span>
          </div>
        `;
        visualTimeline.appendChild(li);
      });
    }

    // Courier Box (shown from Shipped stage onward)
    if (courierBox) {
      const showCourier = activeIdx >= 2;
      courierBox.hidden = !showCourier;
      if (showCourier) {
        trCourierName.textContent = `Courier Partner: ${activeOrder.courierName}`;
        trAwbCode.textContent = `Tracking Number (AWB): ${activeOrder.awb}`;
        trCourierLink.href = activeOrder.trackingUrl;
      }
    }

    // Items
    if (trItemsList) {
      trItemsList.innerHTML = "";
      (activeOrder.items || []).forEach((item) => {
        const prod = getProductById(item.id);
        const row = document.createElement("div");
        row.className = "checkout-mini-row";
        row.innerHTML = `
          <img src="${item.image || prod.image}" alt="${item.name}" />
          <div>
            <div class="checkout-mini-row__name">${item.name}</div>
            <div class="checkout-mini-row__meta">Size ${item.size} &bull; ${item.colour || prod.colour} &bull; Qty ${item.qty}</div>
          </div>
          <strong>${formatRupees(item.price * item.qty)}</strong>
        `;
        trItemsList.appendChild(row);
      });
    }

    // Address
    if (trAddress) {
      const addr = activeOrder.address || {
        name: "Ananya Sharma",
        line1: "402 Lotus Residency, MI Road",
        city: "Jaipur",
        state: "Rajasthan",
        pincode: "302001",
        phone: "9876543210"
      };
      trAddress.innerHTML = `
        <strong>${addr.name}</strong><br />
        ${addr.line1}<br />
        ${addr.city}, ${addr.state} &ndash; ${addr.pincode}<br />
        Mobile: +91 ${addr.phone}
      `;
    }

    renderTemplates();
  }

  // =========================================================
  // WhatsApp & Email Message Templates
  // =========================================================
  function fillTemplate(str, vars) {
    if (templateMode === "vars") return str;
    return str.replace(/\{\{(\w+)\}\}/g, (_, key) => (vars[key] !== undefined ? vars[key] : `{{${key}}}`));
  }

  function renderTemplates() {
    if (!templatesGrid) return;

    const firstItem = (activeOrder.items && activeOrder.items[0]) || { name: "Gulbahar Chanderi 3-Piece Kurti Set" };
    const vars = {
      customer_name: activeOrder.customerName || (activeOrder.address && activeOrder.address.name) || "Ananya Sharma",
      order_id: activeOrder.orderId,
      item_name: firstItem.name,
      order_total: formatRupees(activeOrder.total || 2499),
      eta_date: activeOrder.etaFormatted || "30 Nov 2026",
      courier_name: activeOrder.courierName || "BlueDart Express",
      awb_number: activeOrder.awb || "BD749201843IN",
      tracking_link: `https://sitara.in/track?orderId=${activeOrder.orderId}`,
      review_link: `https://sitara.in/product?id=${firstItem.id || "sitara-ks-01"}#pdp-reviews`
    };

    const TEMPLATE_SPECS = [
      {
        title: "1. Order Confirmation",
        timing: "Trigger: Immediately on checkout",
        whatsapp:
          `Namaste {{customer_name}}! \u2728\nThank you for shopping with *Sitara*.\n\nYour order *#{{order_id}}* ({{item_name}}) for *{{order_total}}* is confirmed!\n\n\uD83D\uDCE6 Est. Delivery: *{{eta_date}}*\n\uD83D\uDD17 Track anytime: {{tracking_link}}\n\nWe\u2019ll message you as soon as your kurti leaves our Jaipur atelier.`,
        emailSubject: "Sitara Order Confirmed \u2014 #{{order_id}}",
        emailBody:
          `Namaste {{customer_name}},\n\nThank you for choosing Sitara. We are delighted to confirm your order #{{order_id}}.\n\nOrder Summary:\n- Item: {{item_name}}\n- Total Paid: {{order_total}}\n- Estimated Delivery: {{eta_date}}\n\nTrack your order live here:\n{{tracking_link}}\n\nWarm regards,\nTeam Sitara Ethnic Wear`
      },
      {
        title: "2. Order Shipped (with Tracking Link)",
        timing: "Trigger: When parcel is handed to courier",
        whatsapp:
          `Good news, {{customer_name}}! \uD83D\uDE9A\nYour Sitara order *#{{order_id}}* has been shipped via *{{courier_name}}*.\n\n\uD83D\uDD22 AWB Number: {{awb_number}}\n\uD83D\uDCC5 Expected Delivery: *{{eta_date}}*\n\uD83D\uDD17 Live Tracking: {{tracking_link}}\n\nThank you for wearing Sitara!`,
        emailSubject: "Your Sitara Order #{{order_id}} Has Shipped via {{courier_name}}",
        emailBody:
          `Namaste {{customer_name}},\n\nYour Sitara parcel (#{{order_id}}) is on its way!\n\nShipment Details:\n- Courier Partner: {{courier_name}}\n- Tracking Number (AWB): {{awb_number}}\n- Estimated Arrival: {{eta_date}}\n\nTrack your package in real time:\n{{tracking_link}}\n\nWarm regards,\nTeam Sitara Ethnic Wear`
      },
      {
        title: "3. Order Delivered",
        timing: "Trigger: Upon courier delivery confirmation",
        whatsapp:
          `Delivered! \uD83C\uDF89\nNamaste {{customer_name}}, your Sitara order *#{{order_id}}* ({{item_name}}) has been delivered.\n\nWe hope you love the fabric and fit! Need a size swap? Sitara offers a free 7-day return & exchange window in My Account.\n\nTag *@sitara.ethnic* with *#SitaraInYou*!`,
        emailSubject: "Delivered: Your Sitara Order #{{order_id}}",
        emailBody:
          `Namaste {{customer_name}},\n\nYour Sitara order #{{order_id}} ({{item_name}}) has been delivered.\n\nWe hope your kurti brings effortless grace to your wardrobe. If you need a size exchange or return, you can raise a hassle-free request within 7 days of delivery from your My Account page.\n\nWarm regards,\nTeam Sitara Ethnic Wear`
      },
      {
        title: "4. Review Request (3 Days After Delivery)",
        timing: "Trigger: 3 days post-delivery",
        whatsapp:
          `Namaste {{customer_name}} \uD83C\uDF38\nHow are you loving your *{{item_name}}*?\n\nShare a quick photo or star rating to help fellow Sitara shoppers pick their perfect fit:\n\u2B50 Leave a review: {{review_link}}\n\nAs a thank you, enjoy *10% off* your next order with code *FESTIVE10*.`,
        emailSubject: "How did your {{item_name}} fit? Share a review & get 10% off",
        emailBody:
          `Namaste {{customer_name}},\n\nIt\u2019s been 3 days since your {{item_name}} (Order #{{order_id}}) arrived, and we\u2019d love to hear your thoughts on the fabric, colour, and fit.\n\nWrite a quick review or upload a photo here:\n{{review_link}}\n\nUse code FESTIVE10 for 10% off your next Sitara kurti.\n\nWarm regards,\nTeam Sitara Ethnic Wear`
      }
    ];

    templatesGrid.innerHTML = "";

    TEMPLATE_SPECS.forEach((spec) => {
      const waText = fillTemplate(spec.whatsapp, vars);
      const emailSub = fillTemplate(spec.emailSubject, vars);
      const emailBody = fillTemplate(spec.emailBody, vars);

      const card = document.createElement("article");
      card.className = "tpl-card";
      card.innerHTML = `
        <div class="tpl-card__head">
          <h3 class="tpl-card__title">${spec.title}</h3>
          <span class="tpl-card__timing">${spec.timing}</span>
        </div>
        <div class="tpl-channels">
          <div class="tpl-channel">
            <div class="tpl-channel__head">
              <span class="channel-pill channel-pill--wa">WhatsApp</span>
              <button type="button" class="text-action-btn" data-copy="wa">Copy Message</button>
            </div>
            <pre class="tpl-preview tpl-preview--wa"></pre>
          </div>
          <div class="tpl-channel">
            <div class="tpl-channel__head">
              <span class="channel-pill channel-pill--email">Email</span>
              <button type="button" class="text-action-btn" data-copy="email">Copy Email</button>
            </div>
            <div class="tpl-subject"></div>
            <pre class="tpl-preview"></pre>
          </div>
        </div>
      `;

      const preWa = card.querySelector(".tpl-preview--wa");
      const subEl = card.querySelector(".tpl-subject");
      const preEmail = card.querySelectorAll(".tpl-preview")[1];

      preWa.textContent = waText;
      subEl.textContent = `Subject: ${emailSub}`;
      preEmail.textContent = emailBody;

      card.querySelector('[data-copy="wa"]').addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(waText);
        } catch {
          // Ignore clipboard errors
        }
        showToast(`Copied WhatsApp template: ${spec.title}`);
      });

      card.querySelector('[data-copy="email"]').addEventListener("click", async () => {
        const fullEmail = `Subject: ${emailSub}\n\n${emailBody}`;
        try {
          await navigator.clipboard.writeText(fullEmail);
        } catch {
          // Ignore clipboard errors
        }
        showToast(`Copied Email template: ${spec.title}`);
      });

      templatesGrid.appendChild(card);
    });
  }

  // Events
  if (lookupForm && lookupInput) {
    lookupForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const val = lookupInput.value.trim();
      if (!val) {
        if (lookupErr) lookupErr.textContent = "Please enter an Order ID (e.g. SIT-2311-1904).";
        return;
      }
      const match = findOrderById(val);
      if (!match) {
        if (lookupErr) lookupErr.textContent = `Order "${val}" was not found. Try SIT-2311-1904 or pick a stage below.`;
        return;
      }
      if (lookupErr) lookupErr.textContent = "";
      activeOrder = match;
      renderOrderTracker();
    });

    lookupInput.addEventListener("input", () => {
      if (lookupErr) lookupErr.textContent = "";
    });
  }

  quickPickBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const stage = btn.dataset.sampleStage;
      if (SAMPLE_ORDERS[stage]) {
        activeOrder = SAMPLE_ORDERS[stage];
        if (lookupErr) lookupErr.textContent = "";
        renderOrderTracker();
      }
    });
  });

  tplModeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      templateMode = btn.dataset.tplMode || "live";
      tplModeBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderTemplates();
    });
  });

  renderOrderTracker();
})();
