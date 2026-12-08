(function () {
  const $ = (id) => document.getElementById(id);
  const money = (n) => STORE.currency + " " + Number(n).toLocaleString("en-IN");
  const digits = (s) => String(s).replace(/[^\d]/g, "");
  const telHref = "tel:+" + digits(STORE.whatsapp);

  // ---- Fill store info ----
  document.title = STORE.name;
  $("storeName").textContent = STORE.name;
  $("address").textContent = STORE.address;
  $("hours").textContent = STORE.hours;
  $("phoneLink").textContent = STORE.phone;
  $("phoneLink").href = telHref;
  $("fbLink").href = STORE.facebook;
  $("igLink").href = STORE.instagram;
  $("callTop").href = telHref;
  $("footerText").textContent = "© " + new Date().getFullYear() + " " + STORE.name;
  $("waTop").href = "https://wa.me/" + digits(STORE.whatsapp) +
    "?text=" + encodeURIComponent("Hello! I have a question about your shoes.");

  // ---- Filters setup ----
  const cats = [...new Set(PRODUCTS.map((p) => p.category))].sort();
  cats.forEach((c) => $("category").insertAdjacentHTML("beforeend", `<option>${c}</option>`));
  const sizes = [...new Set(PRODUCTS.flatMap((p) => p.sizes))].sort((a, b) => a - b);
  sizes.forEach((s) => $("size").insertAdjacentHTML("beforeend", `<option>${s}</option>`));

  function placeholder(name) {
    return `<div class="ph">👟<span>${name}</span></div>`;
  }
  function imgHtml(p) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy"
      onerror="this.outerHTML='${placeholder(p.name).replace(/'/g, "&#39;")}'">`;
  }

  // ---- Render grid ----
  function render() {
    const q = $("search").value.trim().toLowerCase();
    const cat = $("category").value;
    const size = $("size").value;
    const sort = $("sort").value;

    let list = PRODUCTS.filter((p) =>
      (!q || (p.name + " " + p.category + " " + p.description).toLowerCase().includes(q)) &&
      (!cat || p.category === cat) &&
      (!size || p.sizes.map(String).includes(size))
    );
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);

    $("grid").innerHTML = list.map((p) => `
      <article class="card" data-id="${p.id}" tabindex="0">
        <div class="thumb">${imgHtml(p)}${p.inStock ? "" : '<span class="badge">Sold out</span>'}</div>
        <div class="body">
          <h4>${p.name}</h4>
          <p class="cat">${p.category}</p>
          <p class="price">${money(p.price)}</p>
        </div>
      </article>`).join("");
    $("empty").hidden = list.length > 0;
    $("count").textContent = list.length + " shoe" + (list.length === 1 ? "" : "s");
  }

  ["search", "category", "size", "sort"].forEach((id) => $(id).addEventListener("input", render));

  $("grid").addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) openModal(PRODUCTS.find((p) => p.id == card.dataset.id));
  });
  $("grid").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const card = e.target.closest(".card");
      if (card) openModal(PRODUCTS.find((p) => p.id == card.dataset.id));
    }
  });

  // ---- Product popup ----
  let current, pickedSize = null, pickedColor = null;

  function openModal(p) {
    current = p;
    pickedSize = null;
    pickedColor = p.colors.length === 1 ? p.colors[0] : null;
    $("mImg").innerHTML = imgHtml(p);
    $("mName").textContent = p.name;
    $("mPrice").textContent = money(p.price);
    $("mDesc").textContent = p.description;
    $("mError").hidden = true;

    $("mSizes").innerHTML = p.sizes.map((s) => `<button class="chip" data-size="${s}">${s}</button>`).join("");
    $("mColors").innerHTML = p.colors.map((c) =>
      `<button class="chip${pickedColor === c ? " on" : ""}" data-color="${c}">${c}</button>`).join("");

    $("mCall").href = telHref;
    const wa = $("mWa");
    wa.classList.toggle("disabled", !p.inStock);
    wa.textContent = p.inStock ? "Order on WhatsApp" : "Sold out";

    $("modal").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    $("modal").hidden = true;
    document.body.style.overflow = "";
  }

  $("close").addEventListener("click", closeModal);
  $("modal").addEventListener("click", (e) => { if (e.target === $("modal")) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  $("mSizes").addEventListener("click", (e) => {
    const b = e.target.closest("[data-size]");
    if (!b) return;
    pickedSize = b.dataset.size;
    [...$("mSizes").children].forEach((c) => c.classList.toggle("on", c === b));
    $("mError").hidden = true;
  });
  $("mColors").addEventListener("click", (e) => {
    const b = e.target.closest("[data-color]");
    if (!b) return;
    pickedColor = b.dataset.color;
    [...$("mColors").children].forEach((c) => c.classList.toggle("on", c === b));
    $("mError").hidden = true;
  });

  $("mWa").addEventListener("click", (e) => {
    if (!current.inStock) { e.preventDefault(); return; }
    if (!pickedSize || !pickedColor) {
      e.preventDefault();
      $("mError").textContent = "Please choose a " + (!pickedSize ? "size" : "color") + " first.";
      $("mError").hidden = false;
      return;
    }
    const msg =
      `Hello ${STORE.name}! I want to order:\n` +
      `Shoe: ${current.name}\nSize: ${pickedSize}\nColor: ${pickedColor}\n` +
      `Price: ${money(current.price)}\n\nPlease confirm availability and delivery.`;
    $("mWa").href = "https://wa.me/" + digits(STORE.whatsapp) + "?text=" + encodeURIComponent(msg);
  });

  render();

  // ---- Install as app (PWA) ----
  let deferred;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e;
    $("installBtn").hidden = false;
  });
  $("installBtn").addEventListener("click", async () => {
    if (!deferred) return;
    deferred.prompt();
    await deferred.userChoice;
    deferred = null;
    $("installBtn").hidden = true;
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
