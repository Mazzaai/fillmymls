/**
 * Shared draft → DOM apply logic for FillMyMLS extension (mock MLS + future Matrix).
 * Exposes window.__FMM for content scripts loaded after this file.
 */
(function (global) {
  function deepGet(obj, path) {
    if (!path || !obj) return undefined;
    return path.split(".").reduce(function (acc, key) {
      return acc == null ? acc : acc[key];
    }, obj);
  }

  /**
   * Normalized context for draftPath lookups (matches FillMyMLS API draft shape).
   */
  function buildApplyContext(listing, fieldDraft) {
    var draft = fieldDraft || {};
    return {
      listing: listing || {},
      address: {
        street: listing && listing.street,
        city: listing && listing.city,
        state: listing && listing.state,
        zip: listing && listing.zip,
      },
      property: draft.property || {},
      features: draft.features || {},
      utilities: draft.utilities || {},
      remarks: draft.remarks || {},
      meta: draft.meta || {},
    };
  }

  function coerceValue(value) {
    if (value === null || value === undefined) return "";
    if (typeof value === "object") return JSON.stringify(value);
    return String(value);
  }

  function setElementValue(el, value) {
    var str = coerceValue(value);
    if (el.tagName === "SELECT") {
      el.value = str;
      if (el.value !== str && str !== "") {
        var opt = Array.prototype.find.call(el.options, function (o) {
          return o.value === str || o.textContent.trim() === str;
        });
        if (opt) el.value = opt.value;
      }
    } else if (el.type === "checkbox") {
      el.checked = str === "true" || str === "1";
    } else {
      el.value = str;
    }
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }

  /**
   * @param {Array<{ draftPath: string, selector: string }>} fields
   * @param {object} context - from buildApplyContext
   * @returns {{ filled: number, skipped: number, missingSelectors: string[] }}
   */
  function applyFieldMapping(fields, context) {
    var filled = 0;
    var skipped = 0;
    var missingSelectors = [];
    for (var i = 0; i < fields.length; i++) {
      var rule = fields[i];
      var el = document.querySelector(rule.selector);
      if (!el) {
        missingSelectors.push(rule.selector);
        skipped++;
        continue;
      }
      var v = deepGet(context, rule.draftPath);
      setElementValue(el, v);
      filled++;
    }
    return { filled: filled, skipped: skipped, missingSelectors: missingSelectors };
  }

  global.__FMM = {
    deepGet: deepGet,
    buildApplyContext: buildApplyContext,
    applyFieldMapping: applyFieldMapping,
    setElementValue: setElementValue,
  };
})(typeof window !== "undefined" ? window : self);
