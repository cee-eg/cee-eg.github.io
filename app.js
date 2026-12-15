(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const money = (n) => `${STORE.currency} ${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const discount = (p) => (p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const media = (p, cls = "") =>
    p.image
      ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" class="${cls}">` +
        (p.hoverImage ? `<img src="${esc(p.hoverImage)}" alt="" loading="lazy" class="img-hover">` : "")
      : `<div class="placeholder">CEE</div>`;

  const priceHtml = (p) =>
    `<strong>${money(p.price)}</strong>${p.oldPrice ? `<span class="price-old">${money(p.oldPrice)}</span>` : ""}`;

  // ---------- Products ----------
  let activeFilter = "all";
  const liveCollections = () => COLLECTIONS.filter((c) => PRODUCTS.some((p) => p.collection === c.id));

  function renderFilters() {
    const items = [{ id: "all", name: "All" }, ...liveCollections()];
    $("#filters").innerHTML = items
      .map((c) => `<button class="chip ${c.id === activeFilter ? "is-active" : ""}" data-filter="${c.id}">${esc(c.name)}</button>`)
      .join("");
  }

  function renderProducts() {
    const list = activeFilter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.collection === activeFilter);
    $("#productGrid").innerHTML = list
      .map(
        (p) => `
      <article class="card">
        <div class="card__media" data-view="${p.id}">
          ${discount(p) ? `<span class="badge">-${discount(p)}%</span>` : ""}
          ${media(p)}
          <button class="card__quick" data-view="${p.id}">Quick add</button>
        </div>
        <a href="#" class="card__name" data-view="${p.id}">${esc(p.name)}</a>
        ${p.fit ? `<span class="fit">${esc(p.fit)}</span>` : ""}
        <div class="card__price">${priceHtml(p)}</div>
      </article>`
      )
      .join("");
  }

  function renderCollections() {
    $("#collectionGrid").innerHTML = COLLECTIONS.map((c) => {
      const items = PRODUCTS.filter((p) => p.collection === c.id);
      const cover = items.find((p) => p.image);
      if (!items.length) {
        return `<div class="collection collection--soon">
        <span class="collection__count">Coming soon</span>
        <span class="collection__name">${esc(c.name)}</span>
      </div>`;
      }
      return `<a href="#shop" class="collection" data-filter="${c.id}">
        ${cover ? `<img src="${esc(cover.image)}" alt="" loading="lazy" class="collection__img">` : ""}
        <span class="collection__count">${items.length} items</span>
        <span class="collection__name">${esc(c.name)}</span>
      </a>`;
    }).join("");
  }

  // ---------- Overlays ----------
  const overlay = $("#overlay");
  function open(id) {
    closeAll();
    $("#" + id).classList.add("is-open");
    $("#" + id).setAttribute("aria-hidden", "false");
    overlay.classList.add("is-open");
    document.body.classList.add("no-scroll");
  }
  function closeAll() {
    document.querySelectorAll(".drawer.is-open, .modal.is-open").forEach((el) => {
      el.classList.remove("is-open");
      el.setAttribute("aria-hidden", "true");
    });
    overlay.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
  }

  // ---------- Product view ----------
  let selected = { size: null, color: null };

  function viewProduct(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    selected = { size: p.sizes[0] || null, color: p.colors[0] || null };
    const opts = (label, key, values) =>
      values.length
        ? `<div><p class="opt-label">${label}</p><div class="opts">${values
            .map((v) => `<button class="opt ${selected[key] === v ? "is-active" : ""}" data-opt="${key}" data-val="${esc(v)}">${esc(v)}</button>`)
            .join("")}</div></div>`
        : "";
    const gallery = p.gallery && p.gallery.length ? p.gallery : p.image ? [p.image] : [];
    $("#productBody").innerHTML = `
      <div>
        <div class="pd__media">${discount(p) ? `<span class="badge">-${discount(p)}%</span>` : ""}${gallery.length ? `<img src="${esc(gallery[0])}" alt="${esc(p.name)}" id="pdMain">` : `<div class="placeholder">CEE</div>`}</div>
        ${gallery.length > 1 ? `<div class="pd__thumbs">${gallery.map((g, i) => `<button class="pd__thumb ${i === 0 ? "is-active" : ""}" data-thumb="${esc(g)}"><img src="${esc(g)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
      </div>
      <div class="pd__info">
        <h2 class="pd__name">${esc(p.name)}</h2>
        <div class="pd__price">${priceHtml(p)}</div>
        ${p.fit ? `<span class="fit">${esc(p.fit)}</span>` : ""}
        ${opts("Size", "size", p.sizes)}
        ${opts("Color", "color", p.colors)}
        <button class="btn btn--light btn--block" data-add="${p.id}">Add to cart</button>
      </div>`;
    open("product");
  }

  // ---------- Cart ----------
  const CART_KEY = "cee-cart";
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} };
  const lineKey = (l) => `${l.id}|${l.size}|${l.color}`;

  function addToCart(id) {
    const line = { id, size: selected.size, color: selected.color, qty: 1 };
    const existing = cart.find((l) => lineKey(l) === lineKey(line));
    existing ? existing.qty++ : cart.push(line);
    save();
    renderCart();
    closeAll();
    toast("Added to cart");
  }

  function renderCart() {
    const lines = cart.map((l) => ({ ...l, p: PRODUCTS.find((p) => p.id === l.id) })).filter((l) => l.p);
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const total = lines.reduce((n, l) => n + l.qty * l.p.price, 0);
    $("#cartCount").textContent = count;
    $("#cartTotal").textContent = money(total);
    $("#checkoutBtn").disabled = !count;
    $("#cartItems").innerHTML = lines.length
      ? lines
          .map(
            (l, i) => `
        <div class="cart-item">
          <div class="cart-item__img">${l.p.image ? `<img src="${esc(l.p.image)}" alt="">` : `<div class="placeholder">CEE</div>`}</div>
          <div>
            <div class="cart-item__name">${esc(l.p.name)}</div>
            <div class="cart-item__meta">${[l.size, l.color].filter(Boolean).map(esc).join(" / ")}</div>
            <div class="qty"><button data-qty="${i}" data-d="-1" aria-label="Less">−</button><span>${l.qty}</span><button data-qty="${i}" data-d="1" aria-label="More">+</button></div>
          </div>
          <div class="cart-item__side"><strong>${money(l.qty * l.p.price)}</strong><button class="cart-item__remove" data-remove="${i}">Remove</button></div>
        </div>`
          )
          .join("")
      : `<p class="cart__empty">Your cart is empty.</p>`;
  }

  function checkout() {
    const lines = cart.map((l) => ({ ...l, p: PRODUCTS.find((p) => p.id === l.id) })).filter((l) => l.p);
    if (!lines.length) return;
    const total = lines.reduce((n, l) => n + l.qty * l.p.price, 0);
    $("#coSummary").innerHTML =
      lines.map((l) => `<div><span>${esc(l.p.name)} (${[l.size, l.color].filter(Boolean).map(esc).join(" / ")}) x${l.qty}</span><span>${money(l.qty * l.p.price)}</span></div>`).join("") +
      `<div class="co__total"><span>Total</span><span>${money(total)}</span></div>`;
    $("#coDemo").hidden = !!STORE.orderEndpoint;
    $("#coError").hidden = true;
    $("#coForm").hidden = false;
    $("#coDone").hidden = true;
    open("checkout");
  }

  async function subscribe(e) {
    e.preventDefault();
    const form = e.target, btn = form.querySelector("button");
    const email = form.email.value.trim();
    btn.disabled = true; btn.textContent = "Sending...";
    try {
      const r = await fetch(STORE.orderEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ access_key: STORE.accessKey, subject: "New Cee subscriber", from_name: "Cee Store", email }) });
      const res = await r.json().catch(() => ({}));
      if (!r.ok || res.success === false) throw new Error("bad response");
      form.reset(); btn.textContent = "Subscribed";
    } catch (x) {
      btn.textContent = "Try again";
    }
    btn.disabled = false;
  }

  async function submitOrder(e) {
    e.preventDefault();
    const form = e.target;
    let ok = true;
    form.querySelectorAll("input[required], textarea[required]").forEach((f) => {
      const bad = !f.value.trim() || (f.name === "phone" && !/^[0-9+\s-]{8,}$/.test(f.value.trim()));
      f.closest(".field").classList.toggle("is-bad", bad);
      if (bad) ok = false;
    });
    const em = form.querySelector('[name="email"]');
    const emBad = !!em.value.trim() && !/^\S+@\S+\.\S+$/.test(em.value.trim());
    em.closest(".field").classList.toggle("is-bad", emBad);
    if (emBad) ok = false;
    const err = $("#coError");
    if (!ok) { err.textContent = "Please fill in the highlighted fields."; err.hidden = false; return; }
    err.hidden = true;
    const lines = cart.map((l) => ({ ...l, p: PRODUCTS.find((p) => p.id === l.id) })).filter((l) => l.p);
    const order = {
      ref: "CEE-" + Date.now().toString(36).toUpperCase(),
      createdAt: new Date().toISOString(),
      customer: Object.fromEntries(new FormData(form).entries()),
      items: lines.map((l) => ({ name: l.p.name, size: l.size, color: l.color, qty: l.qty, price: l.p.price })),
      total: lines.reduce((n, l) => n + l.qty * l.p.price, 0),
      currency: STORE.currency,
      payment: "Cash on delivery",
    };
    const btn = $("#coSubmit");
    btn.disabled = true; btn.textContent = "Sending...";
    try {
      if (STORE.orderEndpoint) {
        const c = order.customer;
        const flat = {
          access_key: STORE.accessKey,
          subject: `New Cee order ${order.ref} - ${order.total} ${order.currency}`,
          from_name: "Cee Store",
          order: order.ref,
          name: c.name,
          phone: c.phone,
          customer_email: c.email || "-",
          city: c.city,
          address: c.address,
          notes: c.notes || "-",
          items: order.items.map((i) => `${i.name} (${[i.size, i.color].filter(Boolean).join(" / ")}) x${i.qty}`).join(" | "),
          total: `${order.total} ${order.currency}`,
          payment: order.payment,
        };
        if (c.email) flat.email = c.email;
        const r = await fetch(STORE.orderEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(flat) });
        const res = await r.json().catch(() => ({}));
        if (!r.ok || res.success === false) throw new Error("bad response");
      } else {
        try { const all = JSON.parse(localStorage.getItem("cee-orders")) || []; all.push(order); localStorage.setItem("cee-orders", JSON.stringify(all)); } catch (x) {}
      }
      cart = []; save(); renderCart();
      $("#coRef").textContent = "Order number: " + order.ref;
      form.hidden = true; form.reset();
      $("#coDone").hidden = false;
    } catch (x) {
      err.textContent = "Could not send your order. Please try again.";
      err.hidden = false;
    } finally {
      btn.disabled = false; btn.textContent = "Place order · Cash on delivery";
    }
  }

  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-show"), 1800);
  }

  // ---------- Events ----------
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-open],[data-close],[data-view],[data-filter],[data-opt],[data-add],[data-qty],[data-remove],[data-thumb]");
    if (!t) return;
    if (t.dataset.thumb) {
      $("#pdMain").src = t.dataset.thumb;
      t.parentElement.querySelectorAll(".pd__thumb").forEach((b) => b.classList.toggle("is-active", b === t));
      return;
    }
    if (t.dataset.open) return open(t.dataset.open);
    if (t.hasAttribute("data-close")) return closeAll();
    if (t.dataset.view) { e.preventDefault(); return viewProduct(Number(t.dataset.view)); }
    if (t.dataset.filter) { activeFilter = t.dataset.filter; renderFilters(); renderProducts(); return; }
    if (t.dataset.opt) {
      selected[t.dataset.opt] = t.dataset.val;
      t.parentElement.querySelectorAll(".opt").forEach((b) => b.classList.toggle("is-active", b === t));
      return;
    }
    if (t.dataset.add) return addToCart(Number(t.dataset.add));
    if (t.dataset.qty !== undefined) {
      const l = cart[Number(t.dataset.qty)];
      l.qty += Number(t.dataset.d);
      if (l.qty < 1) cart.splice(Number(t.dataset.qty), 1);
      save(); return renderCart();
    }
    if (t.dataset.remove !== undefined) { cart.splice(Number(t.dataset.remove), 1); save(); return renderCart(); }
  });
  overlay.addEventListener("click", closeAll);
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeAll());
  $("#checkoutBtn").addEventListener("click", checkout);
  $("#coForm").addEventListener("submit", submitOrder);
  $("#newsletter").addEventListener("submit", subscribe);
  $("#year").textContent = new Date().getFullYear();

  renderFilters();
  renderProducts();
  renderCollections();
  renderCart();
})();
