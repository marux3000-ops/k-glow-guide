/* ==========================================================================
   K-Glow Guide — App logic
   Pure vanilla JS. No build step, no external dependencies.
   - Region toggle & store routing
   - Concern filter + search
   - 3-step routine builder
   - Placeholder-link handling (toast) & demo-mode notice
   ========================================================================== */

(function () {
  "use strict";

  /* Enables the gentle scroll-reveal styles; without JS everything stays visible */
  document.documentElement.classList.add("js");

  var cfg = window.KGG_CONFIG;

  if (!cfg) {
    console.error("KGG_CONFIG is missing. Load config.js before app.js.");
    return;
  }

  var STORAGE_KEY = "kgg-region";

  var state = {
    region: loadRegion(),
    filter: "All",
    query: "",
    quiz: { skin: null, concern: null }
  };

  var toastTimer = null;

  /* ------------------------------------------------------------------ utils */

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $$(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function getRegion(id) {
    for (var i = 0; i < cfg.regions.length; i++) {
      if (cfg.regions[i].id === id) return cfg.regions[i];
    }
    return cfg.regions[0];
  }

  function loadRegion() {
    var saved = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch (err) {
      saved = null;
    }
    if (saved && getRegion(saved).id === saved) return saved;
    return getRegion(cfg.defaultRegion || "us").id;
  }

  function saveRegion(id) {
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch (err) {
      /* storage unavailable — selection still works for this page view */
    }
  }

  function getProduct(id) {
    for (var i = 0; i < cfg.products.length; i++) {
      if (cfg.products[i].id === id) return cfg.products[i];
    }
    return null;
  }

  function isUnsetLink(url) {
    if (!url || typeof url !== "string") return true;
    var trimmed = url.trim();
    if (!trimmed || trimmed === "#") return true;
    if (trimmed === cfg.affiliatePlaceholder) return true;
    if (/^YOUR_[A-Z0-9_]+$/.test(trimmed)) return true;
    return false;
  }

  function getAffiliateLink(productId, storeId) {
    var map = cfg.affiliateLinks && cfg.affiliateLinks[productId];
    var url = map && map[storeId];
    return isUnsetLink(url) ? null : url.trim();
  }

  /* -------------------------------------------------------------- site name */

  function applySiteName() {
    $$("[data-site-name]").forEach(function (node) {
      node.textContent = cfg.siteName;
    });
    $$('[data-count="products"]').forEach(function (node) {
      node.textContent = String(cfg.products.length);
    });
    document.title = cfg.siteName + " — Curated K-Beauty & Regional Store Guide";
    var ogTitle = $('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", cfg.siteName + " — Curated K-Beauty & Regional Store Guide");
    }
  }

  /* ----------------------------------------------------------- region toggle */

  function renderRegionToggle() {
    var wrap = $("#region-toggle");
    if (!wrap) return;

    wrap.innerHTML = cfg.regions
      .map(function (region) {
        return (
          '<button type="button" class="region-btn" data-region-btn="' +
          esc(region.id) +
          '" aria-pressed="' +
          (region.id === state.region ? "true" : "false") +
          '">' +
          esc(region.label) +
          "</button>"
        );
      })
      .join("");
  }

  function updateRegionUI() {
    $$("[data-region-btn]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.dataset.regionBtn === state.region ? "true" : "false");
    });
    renderRegionNotice();
  }

  function setRegion(id) {
    var region = getRegion(id);
    if (!region) return;
    state.region = region.id;
    saveRegion(region.id);
    updateRegionUI();
    renderProducts();
    renderRoutine();
  }

  function renderRegionNotice() {
    var region = getRegion(state.region);
    var textEl = $("#region-notice-text");
    if (textEl) {
      textEl.innerHTML =
        "<strong>Shopping from " + esc(region.label) + ".</strong> " + esc(region.notice);
    }

    var demoEl = $("#demo-note");
    if (demoEl) {
      var total = 0;
      var unset = 0;
      cfg.products.forEach(function (product) {
        Object.keys(cfg.stores).forEach(function (storeId) {
          total += 1;
          if (!getAffiliateLink(product.id, storeId)) unset += 1;
        });
      });
      if (unset > 0) {
        demoEl.hidden = false;
        demoEl.innerHTML =
          "Preview mode: " +
          unset +
          " of " +
          total +
          " affiliate links are still placeholders. Replace <code>" +
          esc(cfg.affiliatePlaceholder) +
          "</code> in <code>config.js</code> → <code>affiliateLinks</code> to go live.";
      } else {
        demoEl.hidden = true;
        demoEl.textContent = "";
      }
    }
  }

  /* -------------------------------------------------------- filters & search */

  function renderFilters() {
    var wrap = $("#filter-chips");
    if (!wrap) return;

    wrap.innerHTML = cfg.filters
      .map(function (tag) {
        return (
          '<button type="button" class="chip" data-filter="' +
          esc(tag) +
          '" aria-pressed="' +
          (tag === state.filter ? "true" : "false") +
          '">' +
          esc(tag) +
          "</button>"
        );
      })
      .join("");
  }

  function updateFilterUI() {
    $$("[data-filter]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.dataset.filter === state.filter ? "true" : "false");
    });
    var input = $("#search-input");
    if (input && input.value !== state.query) input.value = state.query;
  }

  function filteredProducts() {
    var query = state.query.trim().toLowerCase();
    var tokens = query ? query.split(/\s+/) : [];

    return cfg.products.filter(function (product) {
      var matchesFilter = state.filter === "All" || product.tags.indexOf(state.filter) !== -1;
      if (!matchesFilter) return false;
      if (!tokens.length) return true;

      var haystack = [
        product.brand,
        product.name,
        product.category,
        product.blurb,
        product.bestFor,
        product.tags.join(" "),
        product.skinTypes.join(" "),
        product.ingredients.join(" ")
      ]
        .join(" ")
        .toLowerCase();

      return tokens.every(function (token) {
        return haystack.indexOf(token) !== -1;
      });
    });
  }

  /* -------------------------------------------------- trip essentials */

  function renderTrip() {
    var grid = $("#trip-grid");
    var trip = cfg.tripEssentials;
    if (!grid || !trip || !trip.cards || !trip.cards.length) return;

    grid.innerHTML = trip.cards
      .map(function (card) {
        if (!card.url || isUnsetLink(card.url)) return "";
        return (
          '<article class="trip-card">' +
          '<div class="trip-card-top">' +
          '<span class="trip-num" aria-hidden="true">' +
          esc(card.num) +
          "</span>" +
          '<span class="trip-partner">' +
          esc(card.partner) +
          "</span>" +
          "</div>" +
          '<p class="trip-tag">' +
          esc(card.tag) +
          "</p>" +
          "<h3>" +
          esc(card.title) +
          "</h3>" +
          '<p class="trip-copy">' +
          esc(card.copy) +
          "</p>" +
          '<a class="trip-link" href="' +
          esc(card.url) +
          '" target="_blank" rel="noopener noreferrer sponsored" data-trip="' +
          esc(card.id) +
          '">' +
          esc(card.cta) +
          "</a>" +
          "</article>"
        );
      })
      .join("");

    var note = $("#trip-disclosure");
    if (note && trip.disclosure) note.textContent = trip.disclosure;
  }

  /* ------------------------------------------------------------ illustration */

  function packArt(product) {
    var label = esc(product.artLabel || product.category);
    var decor =
      '<circle cx="160" cy="92" r="98" fill="var(--art-blob)" opacity=".26"/>' +
      '<circle cx="160" cy="92" r="72" fill="var(--art-blob)" opacity=".7"/>' +
      '<circle cx="160" cy="92" r="74" fill="none" stroke="var(--art-accent)" stroke-width=".6" opacity=".3"/>' +
      '<circle cx="160" cy="92" r="53" fill="none" stroke="var(--art-ring)" stroke-width="1" opacity=".85"/>' +
      '<ellipse cx="160" cy="151" rx="56" ry="8" fill="var(--art-shadow)"/>' +
      '<path d="M44 40l2.2 5.4 5.4 2.2-5.4 2.2L44 55.2l-2.2-5.4-5.4-2.2 5.4-2.2z" fill="var(--art-accent)" opacity=".7"/>' +
      '<path d="M274 62l1.8 4.4 4.4 1.8-4.4 1.8-1.8 4.4-1.8-4.4-4.4-1.8 4.4-1.8z" fill="var(--art-accent)" opacity=".55"/>' +
      '<circle cx="64" cy="112" r="2.4" fill="var(--art-accent)" opacity=".5"/>' +
      '<circle cx="262" cy="106" r="2" fill="var(--art-accent)" opacity=".45"/>';

    var shape = "";

    if (product.pack === "dropper") {
      shape =
        '<rect x="150" y="22" width="20" height="26" rx="10" fill="var(--art-cap-dark)"/>' +
        '<rect x="144" y="46" width="32" height="11" rx="3" fill="var(--art-cap)"/>' +
        '<rect x="152" y="57" width="16" height="17" rx="2" fill="var(--art-stroke)" opacity=".55"/>' +
        '<path d="M136 80c0-5 3-8 8-8h32c5 0 8 3 8 8v58c0 6-4 10-10 10h-28c-6 0-10-4-10-10z" fill="var(--art-body)" stroke="var(--art-stroke)" stroke-width="1.5"/>' +
        '<rect x="141" y="78" width="7" height="60" rx="3.5" fill="#ffffff" opacity=".5"/>' +
        '<rect x="142" y="92" width="36" height="36" rx="5" fill="var(--art-label)"/>' +
        '<text x="160" y="108" text-anchor="middle" class="art-text">' + label + "</text>" +
        '<line x1="151" y1="116" x2="169" y2="116" stroke="var(--art-ink)" stroke-width="1" opacity=".3"/>';
    } else if (product.pack === "tube") {
      shape =
        '<rect x="138" y="28" width="44" height="9" rx="2" fill="var(--art-cap-dark)"/>' +
        '<path d="M137 39h46l3 77c0 8-6 14-14 14h-24c-8 0-14-6-14-14z" fill="var(--art-body)" stroke="var(--art-stroke)" stroke-width="1.5"/>' +
        '<rect x="141" y="46" width="7" height="62" rx="3.5" fill="#ffffff" opacity=".5"/>' +
        '<rect x="143" y="82" width="34" height="36" rx="5" fill="var(--art-label)"/>' +
        '<text x="160" y="97" text-anchor="middle" class="art-text">' + label + "</text>" +
        '<circle cx="160" cy="107" r="3.2" fill="none" stroke="var(--art-ink)" stroke-width="1" opacity=".45"/>' +
        '<path d="M160 101v-2M160 115v-2M154 107h-2M168 107h-2" stroke="var(--art-ink)" stroke-width="1" opacity=".4" stroke-linecap="round"/>' +
        '<rect x="145" y="128" width="30" height="18" rx="5" fill="var(--art-cap)"/>';
    } else if (product.pack === "pump") {
      shape =
        '<rect x="170" y="42" width="18" height="8" rx="3" fill="var(--art-cap-dark)"/>' +
        '<rect x="146" y="34" width="30" height="12" rx="4" fill="var(--art-cap-dark)"/>' +
        '<rect x="152" y="46" width="18" height="18" rx="2" fill="var(--art-cap)"/>' +
        '<rect x="130" y="62" width="60" height="86" rx="13" fill="var(--art-body)" stroke="var(--art-stroke)" stroke-width="1.5"/>' +
        '<rect x="136" y="70" width="8" height="68" rx="4" fill="#ffffff" opacity=".5"/>' +
        '<rect x="139" y="86" width="42" height="40" rx="5" fill="var(--art-label)"/>' +
        '<text x="160" y="103" text-anchor="middle" class="art-text">' + label + "</text>" +
        '<line x1="150" y1="111" x2="170" y2="111" stroke="var(--art-ink)" stroke-width="1" opacity=".3"/>';
    } else if (product.pack === "jar") {
      shape =
        '<rect x="118" y="70" width="84" height="28" rx="9" fill="var(--art-cap-dark)"/>' +
        '<rect x="124" y="96" width="72" height="52" rx="13" fill="var(--art-body)" stroke="var(--art-stroke)" stroke-width="1.5"/>' +
        '<rect x="130" y="102" width="8" height="38" rx="4" fill="#ffffff" opacity=".5"/>' +
        '<rect x="140" y="108" width="40" height="24" rx="5" fill="var(--art-label)"/>' +
        '<text x="160" y="123" text-anchor="middle" class="art-text">' + label + "</text>";
    } else {
      /* bottle (default) */
      shape =
        '<rect x="148" y="38" width="24" height="20" rx="3" fill="var(--art-cap)"/>' +
        '<rect x="140" y="24" width="40" height="17" rx="4" fill="var(--art-cap-dark)"/>' +
        '<rect x="134" y="54" width="52" height="94" rx="11" fill="var(--art-body)" stroke="var(--art-stroke)" stroke-width="1.5"/>' +
        '<rect x="139" y="61" width="8" height="78" rx="4" fill="#ffffff" opacity=".5"/>' +
        '<rect x="142" y="86" width="36" height="42" rx="6" fill="var(--art-label)"/>' +
        '<text x="160" y="103" text-anchor="middle" class="art-text">' + label + "</text>" +
        '<line x1="149" y1="111" x2="171" y2="111" stroke="var(--art-ink)" stroke-width="1" opacity=".35"/>' +
        '<line x1="153" y1="117" x2="167" y2="117" stroke="var(--art-ink)" stroke-width="1" opacity=".25"/>';
    }

    return (
      '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">' +
      decor +
      shape +
      "</svg>"
    );
  }

  /* ------------------------------------------------------------ store buttons */

  var ARROW_SVG =
    '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.2 8.8L8.8 3.2M4.6 3.2h4.2v4.2" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function storeButtonsHtml(product, options) {
    var region = getRegion(state.region);
    var compact = options && options.compact;
    var stores = region.stores
      .map(function (storeId) {
        return { id: storeId, store: cfg.stores[storeId] };
      })
      .filter(function (entry) {
        return !!entry.store;
      });

    return (
      '<div class="store-buttons' + (compact ? " store-buttons--compact" : "") + '">' +
      stores
        .map(function (entry, index) {
          var url = getAffiliateLink(product.id, entry.id);
          var unset = !url;
          var cls =
            "store-btn" +
            (index === 0 ? " store-btn--primary" : "") +
            (unset ? " is-unset" : "");
          var href = unset ? "#" : esc(url);
          var aria =
            entry.store.name +
            " — check current price for " +
            product.name +
            " (opens in a new tab)";
          return (
            '<a class="' + cls + '" href="' + href + '"' +
            ' data-product="' + esc(product.id) + '"' +
            ' data-store="' + esc(entry.id) + '"' +
            (unset ? ' data-unset="1"' : "") +
            ' target="_blank" rel="sponsored nofollow noopener"' +
            ' title="' + esc(entry.store.note || "") + '"' +
            ' aria-label="' + esc(aria) + '">' +
            '<span class="store-btn-label"><span class="store-btn-dot" aria-hidden="true"></span>' +
            esc(entry.store.name) +
            "</span>" +
            '<span class="store-cta">Check price ' + ARROW_SVG + "</span>" +
            "</a>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  /* -------------------------------------------------------------- product grid */

  function productCardHtml(product, index) {
    var number = String(index + 1).padStart(2, "0");
    var ingredients = product.ingredients
      .map(function (item) {
        return '<li class="chip-ing">' + esc(item) + "</li>";
      })
      .join("");
    var skin = product.skinTypes
      .map(function (item) {
        return '<li class="chip-skin">' + esc(item) + "</li>";
      })
      .join("");

    return (
      '<article class="pcard" style="--i:' + (index % 9) + '" data-palette="' + esc(product.palette) + '" data-product-card="' + esc(product.id) + '" aria-labelledby="title-' + esc(product.id) + '">' +
      '<div class="pcard-art">' +
      packArt(product) +
      '<span class="pcard-cat">' + esc(product.category) + "</span>" +
      '<span class="pcard-ad" title="Affiliate links — we may earn a commission">#ad</span>' +
      "</div>" +
      '<div class="pcard-body">' +
      '<span class="pcard-brand">' + esc(product.brand) + " · " + number + "</span>" +
      '<h3 class="pcard-title" id="title-' + esc(product.id) + '">' + esc(product.name) + "</h3>" +
      '<p class="pcard-blurb">' + esc(product.blurb) + "</p>" +
      '<p class="pcard-best"><strong>Best for:</strong> ' + esc(product.bestFor) + "</p>" +
      '<div class="pcard-block">' +
      '<span class="pcard-label">Key ingredients</span>' +
      '<ul class="chips">' + ingredients + "</ul>" +
      "</div>" +
      '<div class="pcard-block">' +
      '<span class="pcard-label">Skin types</span>' +
      '<ul class="chips">' + skin + "</ul>" +
      "</div>" +
      '<div class="pcard-buy">' +
      '<div class="buy-head"><span>Shop at</span><span class="ad-tag">#ad · affiliate link</span></div>' +
      storeButtonsHtml(product) +
      '<p class="pcard-price-note">Current price, sizes and stock are confirmed on the store page.</p>' +
      "</div>" +
      "</div>" +
      "</article>"
    );
  }

  function renderProducts() {
    var grid = $("#product-grid");
    var empty = $("#empty-state");
    var count = $("#result-count");
    if (!grid) return;

    var list = filteredProducts();
    var total = cfg.products.length;

    grid.innerHTML = list
      .map(function (product) {
        return productCardHtml(product, cfg.products.indexOf(product));
      })
      .join("");

    grid.hidden = list.length === 0;
    if (empty) empty.hidden = list.length !== 0;

    if (count) {
      if (!state.query.trim() && state.filter === "All") {
        count.textContent = "Showing all " + total + " picks";
      } else if (list.length === 0) {
        count.textContent = "No picks found";
      } else {
        var scope = state.filter === "All" ? "all concerns" : state.filter;
        count.textContent = "Showing " + list.length + " of " + total + " picks · " + scope;
      }
    }
  }

  /* ------------------------------------------------------------ routine quiz */

  function pickBest(list, skinType, concern) {
    var best = null;
    var bestScore = -1;

    list.forEach(function (product, index) {
      var score = 0;
      if (product.tags.indexOf(concern) !== -1) score += 5;
      if (product.skinTypes.indexOf(skinType) !== -1) score += 3;
      if (skinType === "Sensitive" && product.id === "skin1004-centella-ampoule") score += 1;
      if (score > bestScore) {
        bestScore = score;
        best = product;
      }
      /* ties keep the earlier product in the edit (stable) */
      void index;
    });

    return best;
  }

  function buildRoutine(skinType, concern) {
    var cleansers = cfg.products.filter(function (p) { return p.slot === "cleanse"; });
    var treatments = cfg.products.filter(function (p) { return p.slot === "treat"; });
    var sealers = cfg.products.filter(function (p) { return p.slot === "seal"; });
    var sunscreens = sealers.filter(function (p) { return p.tags.indexOf("Sun Care") !== -1; });
    var cream = getProduct("etude-soonjung-2x");
    var lightSun = getProduct("skin1004-hyalu-cica-sun");

    var step1 = pickBest(cleansers, skinType, concern);
    var step2 = pickBest(treatments, skinType, concern);
    var step3;

    if (concern === "Sun Care") {
      step3 = pickBest(sunscreens, skinType, concern);
    } else if (skinType === "Oily" || skinType === "Combination") {
      step3 = concern === "Barrier Care" && cream ? cream : lightSun || pickBest(sealers, skinType, concern);
    } else {
      step3 = cream || pickBest(sealers, skinType, concern);
    }

    return [
      { label: "Step 1 · Cleanse", product: step1, role: "cleanse" },
      { label: "Step 2 · Treat", product: step2, role: "treat" },
      {
        label: (step3 && step3.tags.indexOf("Sun Care") !== -1 ? "Step 3 · Protect" : "Step 3 · Seal"),
        product: step3,
        role: "seal"
      }
    ];
  }

  function stepWhy(product, skinType, concern) {
    var ingredients = product.ingredients.slice(0, 3).join(", ");
    var skin = skinType.toLowerCase();

    if (product.tags.indexOf(concern) !== -1) {
      return (
        "Chosen for your " + concern.toLowerCase() + " focus and " + skin +
        " skin — built around " + ingredients + "."
      );
    }
    return "Fits " + skin + " skin — built around " + ingredients + ".";
  }

  function routineStepHtml(step, skinType, concern) {
    var product = step.product;
    if (!product) return "";

    var ing = product.ingredients
      .slice(0, 3)
      .map(function (item) {
        return '<li class="chip-ing">' + esc(item) + "</li>";
      })
      .join("");

    return (
      '<article class="routine-step" data-palette="' + esc(product.palette) + '">' +
      '<div class="step-rail" aria-hidden="true">' +
      '<span class="step-num">' + esc(step.label.replace(/\D/g, "")) + "</span>" +
      '<span class="step-thumb">' + packArt(product) + "</span>" +
      "</div>" +
      '<div class="step-body">' +
      '<p class="step-label">' + esc(step.label) + "</p>" +
      '<p class="step-brand">' + esc(product.brand) + " · " + esc(product.category) + "</p>" +
      '<h4 class="step-name">' + esc(product.name) + "</h4>" +
      '<p class="step-why">' + esc(stepWhy(product, skinType, concern)) + "</p>" +
      '<ul class="step-ing">' + ing + "</ul>" +
      storeButtonsHtml(product, { compact: true }) +
      "</div>" +
      "</article>"
    );
  }

  function renderRoutine() {
    var result = $("#routine-result");
    var resetBtn = $("#quiz-reset");
    if (!result) return;

    var skin = state.quiz.skin;
    var concern = state.quiz.concern;

    if (resetBtn) resetBtn.hidden = !(skin || concern);

    if (!skin || !concern) {
      var missing = !skin
        ? "Pick your skin type to get started."
        : "Now choose what you'd like to focus on.";
      result.innerHTML =
        '<div class="result-placeholder">' +
        '<span class="result-placeholder-icon" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24"><path d="M12 3c1.8 3.6 2.1 5.7 0 8.1-2.1-2.4-1.8-4.5 0-8.1zM12 21c-1.8-3.6-2.1-5.7 0-8.1 2.1 2.4 1.8 4.5 0 8.1zM3 12c3.6-1.8 5.7-2.1 8.1 0-2.4 2.1-4.5 1.8-8.1 0zM21 12c-3.6 1.8-5.7 2.1-8.1 0 2.4-2.1 4.5-1.8 8.1 0z" fill="currentColor"/></svg>' +
        "</span>" +
        "<h3>" + (skin ? "One more question" : "Your 3-step routine will appear here") + "</h3>" +
        "<p>" + esc(missing) + "</p>" +
        "</div>";
      return;
    }

    var routine = buildRoutine(skin, concern);
    var last = routine[2].product;
    var isSunscreen = last && last.tags.indexOf("Sun Care") !== -1;
    var tip;

    if (isSunscreen) {
      tip = "Tip: reapply SPF every two hours in direct sun, and patch-test any new product first.";
    } else if (skin === "Oily" || skin === "Combination") {
      tip =
        "Tip: this routine finishes with a lightweight sun serum. In the evening, swap step 3 for a light moisturizer if your skin feels tight.";
    } else {
      tip = "Tip: in the morning, follow step 3 with a broad-spectrum sunscreen. Patch-test new products first.";
    }

    result.innerHTML =
      '<div class="result-head">' +
      '<p class="result-kicker">Your match</p>' +
      '<h3 class="result-title">The 3-step routine for ' + esc(skin.toLowerCase()) + " skin</h3>" +
      '<div class="result-tags">' +
      '<span class="result-tag">' + esc(skin) + " skin</span>" +
      '<span class="result-tag result-tag--focus">' + esc(concern) + " focus</span>" +
      "</div>" +
      "</div>" +
      routine
        .map(function (step) {
          return routineStepHtml(step, skin, concern);
        })
        .join("") +
      '<p class="routine-basis"><strong>How we matched:</strong> we scored each pick for your focus (' +
      esc(concern) +
      ") and then your skin type (" +
      esc(skin) +
      "). " +
      esc(tip) +
      "</p>";
  }

  function wireQuiz() {
    $$(".quiz-option").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var group = btn.closest(".quiz-options");
        if (!group) return;
        var key = group.id === "quiz-skin" ? "skin" : "concern";
        state.quiz[key] = btn.dataset.value;

        $$(".quiz-option", group).forEach(function (other) {
          other.setAttribute("aria-pressed", other === btn ? "true" : "false");
        });

        renderRoutine();
      });
    });

    var reset = $("#quiz-reset");
    if (reset) {
      reset.addEventListener("click", function () {
        state.quiz.skin = null;
        state.quiz.concern = null;
        $$(".quiz-option").forEach(function (btn) {
          btn.setAttribute("aria-pressed", "false");
        });
        renderRoutine();
      });
    }
  }

  /* ------------------------------------------------------------------- toast */

  function showToast(message) {
    var toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("show");
    }, 3600);
  }

  /* ------------------------------------------------------------------- wiring */

  function wireEvents() {
    var toggle = $("#region-toggle");
    if (toggle) {
      toggle.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-region-btn]");
        if (btn) setRegion(btn.dataset.regionBtn);
      });
    }

    var chips = $("#filter-chips");
    if (chips) {
      chips.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-filter]");
        if (!btn) return;
        state.filter = btn.dataset.filter;
        updateFilterUI();
        renderProducts();
      });
    }

    var input = $("#search-input");
    if (input) {
      input.addEventListener("input", function () {
        state.query = input.value;
        renderProducts();
      });
    }

    var clear = $("#clear-filters");
    if (clear) {
      clear.addEventListener("click", function () {
        state.filter = "All";
        state.query = "";
        updateFilterUI();
        renderProducts();
        if (input) input.focus();
      });
    }

    /* Placeholder affiliate links → show a helpful toast instead of navigating */
    document.addEventListener("click", function (event) {
      var link = event.target.closest(".store-btn");
      if (!link) return;
      if (link.dataset.unset === "1") {
        event.preventDefault();
        var product = getProduct(link.dataset.product);
        var store = cfg.stores[link.dataset.store];
        showToast(
          "Preview link — " +
            (store ? store.name : "this store") +
            " is not set for “" +
            (product ? product.name : "this product") +
            "” yet. Add your real affiliate URL in config.js → affiliateLinks."
        );
      }
    });

    /* If the user changes their mind on a country/region, re-render is immediate */
    window.addEventListener("storage", function (event) {
      if (event.key === STORAGE_KEY && event.newValue) {
        setRegion(event.newValue);
      }
    });
  }

  /* ------------------------------------------------------------------ reveal */

  function setupReveal() {
    var items = $$(".reveal");
    if (!items.length) return;

    var reduceMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("in");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* --------------------------------------------------------------------- init */

  function init() {
    applySiteName();
    renderRegionToggle();
    renderFilters();
    updateRegionUI();
    renderProducts();
    renderRoutine();
    renderTrip();
    wireQuiz();
    wireEvents();
    setupReveal();

    var year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());

    var amazon = $("#amazon-disclosure");
    if (amazon) {
      if (cfg.amazonAssociateDisclosure && cfg.amazonAssociateDisclosure.trim()) {
        amazon.textContent = cfg.amazonAssociateDisclosure;
      } else {
        amazon.hidden = true;
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
