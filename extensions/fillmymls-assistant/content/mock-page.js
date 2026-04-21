(function () {
  if (window.__fmmAssistantMounted) return;
  window.__fmmAssistantMounted = true;

  const STORAGE_BASE = "fmm_api_base";
  const STORAGE_TOKEN = "fmm_api_token";

  function defaultBase() {
    return `${window.location.protocol}//${window.location.host}`;
  }

  function getStorage(keys) {
    return new Promise((resolve) => {
      chrome.storage.local.get(keys, resolve);
    });
  }

  function setStorage(obj) {
    return new Promise((resolve) => {
      chrome.storage.local.set(obj, resolve);
    });
  }

  function setField(path, value) {
    const el = document.querySelector(`[data-fmm-path="${CSS.escape(path)}"]`);
    if (!el) return;
    const str = value === null || value === undefined ? "" : String(value);
    el.value = str;
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }

  async function apiFetch(path, opts) {
    const stored = await getStorage([STORAGE_BASE, STORAGE_TOKEN]);
    const base = (stored[STORAGE_BASE] || defaultBase()).replace(/\/$/, "");
    const token = stored[STORAGE_TOKEN] || "";
    const url = `${base}${path}`;
    const headers = { ...(opts?.headers || {}) };
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetch(url, { ...opts, headers });
    const text = await res.text();
    let data;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = { error: text };
    }
    if (!res.ok) {
      const msg = (data && data.error) || res.statusText || "Request failed";
      throw new Error(msg);
    }
    return data;
  }

  const root = document.createElement("div");
  root.id = "fmm-assistant-panel";
  root.setAttribute(
    "style",
    [
      "position:fixed",
      "top:0",
      "right:0",
      "width:min(380px,100vw)",
      "height:100vh",
      "z-index:2147483646",
      "box-shadow:-4px 0 24px rgba(15,23,42,0.12)",
      "background:#0f172a",
      "color:#f8fafc",
      "font:14px/1.45 system-ui,-apple-system,sans-serif",
      "display:flex",
      "flex-direction:column",
      "padding:16px",
      "gap:12px",
      "overflow:auto",
    ].join(";"),
  );

  const title = document.createElement("div");
  title.textContent = "FillMyMLS";
  title.style.fontWeight = "600";
  title.style.fontSize = "16px";

  const help = document.createElement("p");
  help.textContent =
    "API base defaults to this site. Paste an API key from /settings/extension, then load your listings.";
  help.style.margin = "0";
  help.style.opacity = "0.85";

  const baseInput = document.createElement("input");
  baseInput.type = "text";
  baseInput.placeholder = "API base URL";
  baseInput.style.width = "100%";
  baseInput.style.boxSizing = "border-box";
  baseInput.style.padding = "8px 10px";
  baseInput.style.borderRadius = "8px";
  baseInput.style.border = "1px solid #334155";
  baseInput.style.background = "#1e293b";
  baseInput.style.color = "#f8fafc";

  const tokenInput = document.createElement("input");
  tokenInput.type = "password";
  tokenInput.placeholder = "API key (fml_live_…)";
  tokenInput.autocomplete = "off";
  tokenInput.style.width = "100%";
  tokenInput.style.boxSizing = "border-box";
  tokenInput.style.padding = "8px 10px";
  tokenInput.style.borderRadius = "8px";
  tokenInput.style.border = "1px solid #334155";
  tokenInput.style.background = "#1e293b";
  tokenInput.style.color = "#f8fafc";

  const saveBtn = document.createElement("button");
  saveBtn.textContent = "Save connection";
  saveBtn.style.padding = "10px 14px";
  saveBtn.style.borderRadius = "999px";
  saveBtn.style.border = "none";
  saveBtn.style.background = "#2563eb";
  saveBtn.style.color = "#fff";
  saveBtn.style.fontWeight = "600";
  saveBtn.style.cursor = "pointer";

  const status = document.createElement("div");
  status.style.fontSize = "13px";
  status.style.opacity = "0.9";
  status.style.minHeight = "1.2em";

  const select = document.createElement("select");
  select.style.width = "100%";
  select.style.padding = "8px 10px";
  select.style.borderRadius = "8px";

  const loadBtn = document.createElement("button");
  loadBtn.textContent = "Refresh listings";
  loadBtn.style.padding = "10px 14px";
  loadBtn.style.borderRadius = "999px";
  loadBtn.style.border = "1px solid #475569";
  loadBtn.style.background = "transparent";
  loadBtn.style.color = "#e2e8f0";
  loadBtn.style.fontWeight = "600";
  loadBtn.style.cursor = "pointer";

  const applyBtn = document.createElement("button");
  applyBtn.textContent = "Apply draft to form";
  applyBtn.style.padding = "10px 14px";
  applyBtn.style.borderRadius = "999px";
  applyBtn.style.border = "none";
  applyBtn.style.background = "#0ea5e9";
  applyBtn.style.color = "#0f172a";
  applyBtn.style.fontWeight = "600";
  applyBtn.style.cursor = "pointer";

  root.append(title, help, baseInput, tokenInput, saveBtn, status, select, loadBtn, applyBtn);
  document.documentElement.appendChild(root);

  getStorage([STORAGE_BASE, STORAGE_TOKEN]).then((s) => {
    baseInput.value = s[STORAGE_BASE] || defaultBase();
    tokenInput.value = s[STORAGE_TOKEN] || "";
  });

  saveBtn.addEventListener("click", async () => {
    status.textContent = "Saving…";
    await setStorage({
      [STORAGE_BASE]: baseInput.value.trim() || defaultBase(),
      [STORAGE_TOKEN]: tokenInput.value.trim(),
    });
    status.textContent = "Saved.";
  });

  async function refreshListings() {
    status.textContent = "Loading listings…";
    select.innerHTML = "";
    const opt0 = document.createElement("option");
    opt0.value = "";
    opt0.textContent = "Choose a listing…";
    select.appendChild(opt0);
    try {
      const data = await apiFetch("/api/extension/v1/listings");
      for (const row of data.listings || []) {
        const o = document.createElement("option");
        o.value = row.id;
        o.textContent = `${row.street} — ${row.status}`;
        select.appendChild(o);
      }
      status.textContent = "Listings loaded.";
    } catch (e) {
      status.textContent = e.message || String(e);
    }
  }

  loadBtn.addEventListener("click", refreshListings);

  applyBtn.addEventListener("click", async () => {
    const id = select.value;
    if (!id) {
      status.textContent = "Pick a listing first.";
      return;
    }
    status.textContent = "Loading draft…";
    try {
      const data = await apiFetch(`/api/extension/v1/listings/${id}/draft`);
      const listing = data.listing;
      const draft = data.fieldDraft || data.mlsFieldDraft;

      setField("address.street", listing.street);
      setField("address.city", listing.city);
      setField("address.state", listing.state);
      setField("address.zip", listing.zip);

      if (draft && draft.property) {
        const p = draft.property;
        setField("property.beds", p.beds);
        setField("property.baths", p.baths);
        setField("property.livingAreaSqft", p.livingAreaSqft);
        setField("property.yearBuilt", p.yearBuilt);
        setField("property.levels", p.levels);
        setField("property.garageSpaces", p.garageSpaces);
      }
      const pub = draft && draft.remarks ? draft.remarks.publicRemarksSuggestion || "" : "";
      setField("remarks.publicRemarksSuggestion", pub);

      status.textContent = "Applied. Review fields before submitting anywhere.";
    } catch (e) {
      status.textContent = e.message || String(e);
    }
  });

  document.body.style.paddingRight = "min(380px,100vw)";

  refreshListings().catch(() => {});
})();
