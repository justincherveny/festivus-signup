(function () {
  const cfg = window.FESTIVUS || {};
  const modal = document.getElementById("modal");
  const frame = document.getElementById("frame");
  const title = document.getElementById("modal-title");
  const newtab = document.getElementById("newtab");

  function formLink(cat) {
    const u = new URL(cfg.formUrl);
    u.searchParams.set("usp", "pp_url");
    if (cfg.categoryEntry) u.searchParams.set(cfg.categoryEntry, cat);
    return u.toString();
  }

  document.querySelectorAll("[data-signup]").forEach(btn => {
    btn.addEventListener("click", () => {
      const cat = btn.closest(".sheet").dataset.cat;
      if (!cfg.formUrl) { alert("Sign-ups aren't switched on yet. Check back soon!"); return; }
      const url = formLink(cat);
      title.textContent = "Sign up: " + cat;
      frame.src = url + "&embedded=true";
      newtab.href = url;
      modal.hidden = false;
    });
  });
  function close() { modal.hidden = true; frame.src = "about:blank"; loadList(); }
  document.getElementById("close").onclick = close;
  modal.addEventListener("click", e => { if (e.target === modal) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) close(); });

  // Minimal CSV parser (handles quoted fields and commas/newlines inside quotes)
  function parseCSV(t) {
    const rows = []; let row = [], f = "", q = false;
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if (q) {
        if (c === '"' && t[i + 1] === '"') { f += '"'; i++; }
        else if (c === '"') q = false;
        else f += c;
      } else if (c === '"') q = true;
      else if (c === ",") { row.push(f); f = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && t[i + 1] === "\n") i++;
        row.push(f); rows.push(row); row = []; f = "";
      } else f += c;
    }
    if (f || row.length) { row.push(f); rows.push(row); }
    return rows;
  }

  function render(entries) {
    document.querySelectorAll(".sheet").forEach(sheet => {
      const ul = sheet.querySelector(".list");
      const mine = entries.filter(e => e.cat === sheet.dataset.cat);
      ul.textContent = "";
      if (!mine.length) {
        const li = document.createElement("li"); li.className = "muted";
        li.textContent = "No one yet. Be the first!"; ul.appendChild(li); return;
      }
      mine.forEach(e => {
        const li = document.createElement("li");
        const n = document.createElement("span"); n.textContent = e.name;
        li.appendChild(n);
        if (e.detail) { const s = document.createElement("small"); s.textContent = e.detail; li.appendChild(s); }
        ul.appendChild(li);
      });
    });
  }

  function loadList() {
    if (!cfg.csvUrl) {
      document.querySelectorAll(".list").forEach(ul => { ul.innerHTML = '<li class="muted">No one yet. Be the first!</li>'; });
      return;
    }
    fetch(cfg.csvUrl + (cfg.csvUrl.includes("?") ? "&" : "?") + "t=" + Date.now())
      .then(r => r.text())
      .then(t => {
        const rows = parseCSV(t).slice(1); // skip header
        // Columns: Timestamp, Name, Category, Details (optional)
        render(rows.filter(r => r[1] && r[2]).map(r => ({ name: r[1].trim(), cat: r[2].trim(), detail: (r[3] || "").trim() })));
      })
      .catch(() => {
        document.querySelectorAll(".list").forEach(ul => { ul.innerHTML = '<li class="muted">Couldn\'t load the list right now.</li>'; });
      });
  }
  loadList();

  // Optional card artwork: drop images/<data-img>.(jpg|jpeg|png|webp) and it appears automatically.
  document.querySelectorAll(".sheet[data-img]").forEach(sheet => {
    const box = sheet.querySelector(".art");
    const exts = ["jpg", "jpeg", "png", "webp"];
    (function tryNext(i) {
      if (i >= exts.length) return;
      const img = new Image();
      img.alt = "";
      img.onload = () => { if (img.naturalHeight > img.naturalWidth) box.classList.add("portrait"); box.appendChild(img); box.hidden = false; };
      img.onerror = () => tryNext(i + 1);
      img.src = "images/" + sheet.dataset.img + "." + exts[i];
    })(0);
  });
})();
