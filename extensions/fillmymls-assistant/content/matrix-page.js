/**
 * FillMyMLS sidebar on live Matrix (las.mlsmatrix.com). Uses mappings/matrix-las-v1.json.
 * Set API base to your production FillMyMLS URL (e.g. https://www.fillmymls.com) if not using localhost.
 */
(function () {
  if (window.__fmmMatrixAssistantMounted) return;

  var path = location.pathname || "";
  var href = location.href || "";
  var isListingInput =
    /\/Matrix\/Input\//i.test(path) || /PopulateInputForm/i.test(href);
  if (!isListingInput) {
    return;
  }

  window.__fmmMatrixAssistantMounted = true;

  var FMM = window.__FMM;
  if (!FMM) {
    console.error("[FillMyMLS] mapping-core.js must load before matrix-page.js");
    return;
  }

  var MAPPING_URL = chrome.runtime.getURL("mappings/matrix-las-v1.json");

  const STORAGE_BASE = "fmm_api_base";
  const STORAGE_TOKEN = "fmm_api_token";

  function defaultBase() {
    return "https://www.fillmymls.com";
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

  async function loadMapping() {
    const res = await fetch(MAPPING_URL);
    if (!res.ok) throw new Error("Failed to load mapping file");
    return res.json();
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
  root.id = "fmm-assistant-panel-matrix";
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
  title.textContent = "FillMyMLS · Matrix";
  title.style.fontWeight = "600";
  title.style.fontSize = "16px";

  const help = document.createElement("p");
  help.innerHTML =
    "Host: <strong>las.mlsmatrix.com</strong>. Set API base to your FillMyMLS site + extension key. Edit <code style=font-size:11px>matrix-las-v1.json</code> with CSS selectors from this page (DevTools), reload extension.";
  help.style.margin = "0";
  help.style.opacity = "0.85";

  const baseInput = document.createElement("input");
  baseInput.type = "text";
  baseInput.placeholder = "API base (https://www.fillmymls.com)";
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
  applyBtn.textContent = "Apply draft (mapping)";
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
    status.textContent = "Loading draft & mapping…";
    try {
      const [mapping, data] = await Promise.all([loadMapping(), apiFetch(`/api/extension/v1/listings/${id}/draft`)]);
      const listing = data.listing;
      const draft = data.fieldDraft || data.mlsFieldDraft;
      const context = FMM.buildApplyContext(listing, draft);
      const fields = mapping.fields || [];
      if (fields.length === 0) {
        status.textContent =
          "No field mappings yet — edit mappings/matrix-las-v1.json with selectors from this page, then reload the extension.";
        return;
      }
      const result = FMM.applyFieldMapping(fields, context);
      const label = mapping.name || mapping.id || "mapping";
      status.textContent = `${label}: filled ${result.filled}, skipped ${result.skipped}. Review before submitting in Matrix.`;
      if (result.missingSelectors.length) {
        console.warn("[FillMyMLS] Missing selectors:", result.missingSelectors);
      }
    } catch (e) {
      status.textContent = e.message || String(e);
    }
  });

  document.body.style.paddingRight = "min(380px,100vw)";

  refreshListings().catch(() => {});
})();
