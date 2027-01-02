/* ==========================================================================
   K-Glow Travel — App logic
   Pure vanilla JS. No build step, no external dependencies.
   - Region toggle & store routing
   - Concern filter + search
   - 3-step routine builder
   - Editorial fallback for picks without a live partner link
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
  var LANG_STORAGE_KEY = "kgg-lang";
  var SUPPORTED_LANGS = ["en", "ja"];
  var TRIP_PAGE_SIZE = 8;
  var TRIP_CATEGORIES = ["all", "stays", "spa", "tours", "esim"];
  var TRIP_REGIONS = ["all", "seoul", "busan", "jeju", "gangneung", "gyeongju", "jeonju", "suwon"];

  var VIEWS = ["home", "travel", "kbeauty", "about"];
  var LEGACY_ROUTES = {
    edit: "kbeauty",
    routine: "kbeauty",
    trip: "travel",
    curate: "about",
    faq: "about"
  };

  var state = {
    region: loadRegion(),
    lang: loadLang(),
    route: "home",
    filter: "All",
    query: "",
    quiz: { skin: null, concern: null },
    trip: { category: "all", region: "all", query: "", visible: TRIP_PAGE_SIZE }
  };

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

  /* ------------------------------------------------------------------- i18n */

  function i18nData() {
    return window.KGG_I18N || {};
  }

  function dict(lang) {
    var data = i18nData();
    return data[lang] || data.en || {};
  }

  function currentDict() {
    return dict(state.lang);
  }

  function enDict() {
    return dict("en");
  }

  function interpolate(str, params) {
    if (!params) return String(str);
    return String(str).replace(/\{(\w+)\}/g, function (match, name) {
      return Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match;
    });
  }

  function t(key, params) {
    var d = currentDict();
    var e = enDict();
    var value = d.ui && Object.prototype.hasOwnProperty.call(d.ui, key) ? d.ui[key] : undefined;
    if (value === undefined) {
      value = e.ui && Object.prototype.hasOwnProperty.call(e.ui, key) ? e.ui[key] : key;
    }
    return interpolate(value, params);
  }

  function htmlWithSite(str) {
    return String(str).replace(/\{\{site\}\}/g, esc(cfg.siteName));
  }

  function loadLang() {
    var fromQuery = null;
    try {
      fromQuery = new URLSearchParams(window.location.search).get("lang");
    } catch (err) {
      fromQuery = null;
    }
    if (fromQuery) {
      fromQuery = String(fromQuery).toLowerCase();
      if (SUPPORTED_LANGS.indexOf(fromQuery) !== -1) return fromQuery;
      if (fromQuery.indexOf("ja") === 0) return "ja";
      if (fromQuery.indexOf("en") === 0) return "en";
    }
    var saved = null;
    try {
      saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    } catch (err) {
      saved = null;
    }
    if (saved && SUPPORTED_LANGS.indexOf(saved) !== -1) return saved;
    return "en";
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (err) {
      /* storage unavailable — the switch still works for this page view */
    }
    try {
      var url = new URL(window.location.href);
      if (lang === "en") url.searchParams.delete("lang");
      else url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url.toString());
    } catch (err) {
      /* history unavailable */
    }
  }

  function labelOf(mapName, value) {
    var d = currentDict();
    var e = enDict();
    if (d[mapName] && Object.prototype.hasOwnProperty.call(d[mapName], value)) return d[mapName][value];
    if (e[mapName] && Object.prototype.hasOwnProperty.call(e[mapName], value)) return e[mapName][value];
    return value;
  }

  function localizeProduct(product) {
    var d = currentDict();
    var e = enDict();
    var loc = (d.products && d.products[product.id]) || {};
    var base = (e.products && e.products[product.id]) || {};
    return {
      id: product.id,
      brand: product.brand,
      name: product.name,
      category: loc.category || base.category || product.category,
      artLabel: loc.artLabel || base.artLabel || product.artLabel || product.category,
      ingredients: loc.ingredients || base.ingredients || product.ingredients,
      blurb: loc.blurb || base.blurb || product.blurb,
      bestFor: loc.bestFor || base.bestFor || product.bestFor,
      tags: product.tags,
      skinTypes: product.skinTypes,
      slot: product.slot,
      pack: product.pack,
      palette: product.palette
    };
  }

  function regionInfo(region) {
    var d = currentDict();
    var e = enDict();
    var loc = (d.regions && d.regions[region.id]) || {};
    var base = (e.regions && e.regions[region.id]) || {};
    return {
      label: loc.label || base.label || region.label,
      notice: loc.notice || base.notice || region.notice,
      noticeEditorial: loc.noticeEditorial || base.noticeEditorial || region.notice
    };
  }

  function storeNote(storeId, store) {
    var d = currentDict();
    var e = enDict();
    var loc = (d.stores && d.stores[storeId]) || {};
    var base = (e.stores && e.stores[storeId]) || {};
    return loc.note || base.note || (store && store.note) || "";
  }

  function tripItems() {
    var list = Array.isArray(window.KGG_TRAVEL_ITEMS) ? window.KGG_TRAVEL_ITEMS : [];
    return list.filter(function (item) {
      return item && item.id && item.url && !isUnsetLink(item.url);
    });
  }

  function tripItemText(item) {
    var ja = state.lang === "ja";
    return {
      badge: (ja && item.badge_ja) || item.badge || "",
      title: (ja && item.title_ja) || item.title_en || "",
      desc: (ja && item.desc_ja) || item.desc_en || "",
      cta: (ja && item.cta_ja) || item.cta_en || ""
    };
  }

  function tripLabel(kind, value, lang) {
    var d = lang ? dict(lang) : currentDict();
    var e = enDict();
    var key = "trip." + kind + "." + value;
    if (d.ui && Object.prototype.hasOwnProperty.call(d.ui, key)) return d.ui[key];
    if (e.ui && Object.prototype.hasOwnProperty.call(e.ui, key)) return e.ui[key];
    return value;
  }

  function tripPartnerName(partner) {
    if (partner === "yesim") return "Yesim";
    if (partner === "klook") return "Klook";
    return partner || "";
  }

  function uiValue(key) {
    var d = currentDict();
    var e = enDict();
    if (d.ui && Object.prototype.hasOwnProperty.call(d.ui, key)) return d.ui[key];
    if (e.ui && Object.prototype.hasOwnProperty.call(e.ui, key)) return e.ui[key];
    return null;
  }

  function isUnsetLink(url) {
    if (!url || typeof url !== "string") return true;
    var trimmed = url.trim();
    if (!trimmed || trimmed === "#") return true;
    if (trimmed === cfg.affiliatePlaceholder) return true;
    if (/^YOUR_[A-Z0-9_]+$/.test(trimmed)) return true;
    if (!/^https:\/\//i.test(trimmed)) return true;
    return false;
  }

  function getAffiliateLink(productId, storeId) {
    var map = cfg.affiliateLinks && cfg.affiliateLinks[productId];
    var url = map && map[storeId];
    return isUnsetLink(url) ? null : url.trim();
  }

  function activeStoreLinks(product) {
    var region = getRegion(state.region);
    return region.stores
      .map(function (storeId) {
        return {
          id: storeId,
          store: cfg.stores[storeId],
          url: getAffiliateLink(product.id, storeId)
        };
      })
      .filter(function (entry) {
        return !!entry.store && !!entry.url;
      });
  }

  /* True as soon as any K-beauty affiliate link in config.js is filled in.
     Until then the K-Beauty copy stays in honest editorial mode. */
  var kbeautyLiveCache = null;
  function anyKbeautyLinkLive() {
    if (kbeautyLiveCache !== null) return kbeautyLiveCache;
    var links = cfg.affiliateLinks || {};
    var live = false;
    for (var i = 0; i < cfg.products.length && !live; i++) {
      var map = links[cfg.products[i].id] || {};
      for (var storeId in map) {
        if (Object.prototype.hasOwnProperty.call(map, storeId) && !isUnsetLink(map[storeId])) {
          live = true;
          break;
        }
      }
    }
    kbeautyLiveCache = live;
    return live;
  }

  /* -------------------------------------------------------------- site name */

  function applySiteName() {
    $$("[data-site-name]").forEach(function (node) {
      node.textContent = cfg.siteName;
    });
    $$('[data-count="products"]').forEach(function (node) {
      node.textContent = String(cfg.products.length);
    });
    var d = currentDict();
    document.title =
      (d.meta && d.meta.title) || cfg.siteName + " — Curated K-Beauty & Korea Travel";
  }

  /* ---------------------------------------------------------- language switch */

  function applyStaticLanguage() {
    var editorialMode = !anyKbeautyLinkLive();
    $$("[data-i18n]").forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      if (editorialMode && node.hasAttribute("data-i18n-editorial")) {
        key = node.getAttribute("data-i18n-editorial");
      }
      var value = uiValue(key);
      if (value !== null) node.textContent = value;
    });

    $$("[data-i18n-html]").forEach(function (node) {
      var value = uiValue(node.getAttribute("data-i18n-html"));
      if (value !== null) node.innerHTML = htmlWithSite(value);
    });

    $$("[data-i18n-placeholder]").forEach(function (node) {
      var value = uiValue(node.getAttribute("data-i18n-placeholder"));
      if (value !== null) node.setAttribute("placeholder", value);
    });

    $$("[data-i18n-aria-label]").forEach(function (node) {
      var value = uiValue(node.getAttribute("data-i18n-aria-label"));
      if (value !== null) node.setAttribute("aria-label", value);
    });

    $$("[data-i18n-alt]").forEach(function (node) {
      var value = uiValue(node.getAttribute("data-i18n-alt"));
      if (value !== null) node.setAttribute("alt", value);
    });

    $$("[data-lang-btn]").forEach(function (btn) {
      btn.setAttribute(
        "aria-pressed",
        btn.getAttribute("data-lang-btn") === state.lang ? "true" : "false"
      );
    });

    var d = currentDict();
    var description = $('meta[name="description"]');
    if (description && d.meta && d.meta.description) description.setAttribute("content", d.meta.description);
    var ogTitle = $('meta[property="og:title"]');
    if (ogTitle && d.meta && d.meta.ogTitle) ogTitle.setAttribute("content", d.meta.ogTitle);
    var ogDescription = $('meta[property="og:description"]');
    if (ogDescription && d.meta && d.meta.ogDescription) {
      ogDescription.setAttribute("content", d.meta.ogDescription);
    }

    document.documentElement.lang = state.lang === "ja" ? "ja" : "en";
  }

  function applyLanguage(lang) {
    if (SUPPORTED_LANGS.indexOf(lang) === -1) lang = "en";
    state.lang = lang;
    applyStaticLanguage();
    applySiteName();
    renderRegionToggle();
    renderFilters();
    updateRegionUI();
    renderProducts();
    renderRoutine();
    renderTripControls();
    renderTrip();
    renderFeatured();
    renderAboutStores();
    updateHeroMeta();
    applyRouteTitle();
  }

  /* ------------------------------------------------------------ hash routing */

  function hashName() {
    return String(window.location.hash || "")
      .replace(/^#/, "")
      .toLowerCase();
  }

  function routeFromHash() {
    var h = hashName();
    if (!h || h === "top") return "home";
    if (VIEWS.indexOf(h) !== -1) return h;
    if (LEGACY_ROUTES[h]) return LEGACY_ROUTES[h];
    return null;
  }

  function showView(route) {
    $$(".view[data-view]").forEach(function (el) {
      el.hidden = el.getAttribute("data-view") !== route;
    });
    $$("[data-route]").forEach(function (link) {
      if (link.getAttribute("data-route") === route) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    document.body.setAttribute("data-view", route);
    state.route = route;
  }

  function applyRouteTitle() {
    var route = state.route || "home";
    var d = currentDict();
    var meta = d.meta || {};
    var titles = {
      home: meta.title,
      travel: meta.travelTitle,
      kbeauty: meta.kbeautyTitle,
      about: meta.aboutTitle
    };
    document.title = titles[route] || meta.title || cfg.siteName;
  }

  function scrollToTarget(el) {
    if (!el) return;
    var reduce =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    } catch (err) {
      el.scrollIntoView();
    }
  }

  function applyRoute() {
    var h = hashName();
    var route = routeFromHash();

    if (route === null) {
      /* In-page anchor such as the skip link or the footer disclosure */
      var anchor = document.getElementById(h);
      if (anchor) {
        var owner = anchor.closest ? anchor.closest(".view") : null;
        if (owner && owner.hidden) {
          showView(owner.getAttribute("data-view"));
          applyRouteTitle();
        }
        scrollToTarget(anchor);
      }
      return;
    }

    showView(route);
    applyRouteTitle();

    /* Legacy section links (#edit, #routine, #faq…) open their new page and scroll to the block */
    if (h && h !== route && LEGACY_ROUTES[h] && document.getElementById(h)) {
      var target = document.getElementById(h);
      window.setTimeout(function () {
        scrollToTarget(target);
      }, 60);
      return;
    }

    /* Let the browser finish its own hash jump, then snap to the top of the new page */
    window.scrollTo(0, 0);
    [60, 220, 480].forEach(function (delay) {
      window.setTimeout(function () {
        if (routeFromHash() === route) window.scrollTo(0, 0);
      }, delay);
    });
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
          esc(regionInfo(region).label) +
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
    var info = regionInfo(region);
    var textEl = $("#region-notice-text");
    if (textEl) {
      var live = anyKbeautyLinkLive();
      var prefix = t(live ? "region.prefix" : "region.prefixEditorial", { label: esc(info.label) });
      var notice = live ? info.notice : info.noticeEditorial || info.notice;
      textEl.innerHTML = prefix + esc(notice);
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
          esc(labelOf("filterLabels", tag)) +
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

      var lp = localizeProduct(product);
      var haystack = [
        lp.brand,
        lp.name,
        lp.category,
        lp.blurb,
        lp.bestFor,
        lp.tags.map(function (tag) {
          return tag + " " + labelOf("concernLabels", tag) + " " + labelOf("filterLabels", tag);
        }).join(" "),
        lp.skinTypes.map(function (skin) { return skin + " " + labelOf("skinLabels", skin); }).join(" "),
        lp.ingredients.join(" "),
        /* English source values stay searchable in either language */
        product.category,
        product.blurb,
        product.bestFor,
        product.ingredients.join(" "),
        product.skinTypes.join(" "),
        product.tags.join(" ")
      ]
        .join(" ")
        .toLowerCase();

      return tokens.every(function (token) {
        return haystack.indexOf(token) !== -1;
      });
    });
  }

  /* -------------------------------------------------- korea travel picks */

  function filteredTripItems() {
    var query = state.trip.query.trim().toLowerCase();
    var tokens = query ? query.split(/\s+/) : [];

    return tripItems().filter(function (item) {
      if (state.trip.category !== "all" && item.category !== state.trip.category) return false;
      if (state.trip.region !== "all" && item.region !== state.trip.region) return false;
      if (!tokens.length) return true;

      var haystack = [
        item.title_en,
        item.title_ja,
        item.desc_en,
        item.desc_ja,
        item.badge,
        item.badge_ja,
        item.category,
        item.region,
        item.partner,
        item.id,
        tripLabel("category", item.category, "en"),
        tripLabel("category", item.category, "ja"),
        tripLabel("region", item.region, "en"),
        tripLabel("region", item.region, "ja")
      ]
        .join(" ")
        .toLowerCase();

      return tokens.every(function (token) {
        return haystack.indexOf(token) !== -1;
      });
    });
  }

  function renderTripControls() {
    var tabs = $("#trip-tabs");
    if (tabs) {
      tabs.innerHTML = TRIP_CATEGORIES.map(function (cat) {
        return (
          '<button type="button" class="trip-tab" data-trip-category="' +
          esc(cat) +
          '" aria-pressed="' +
          (state.trip.category === cat ? "true" : "false") +
          '">' +
          esc(tripLabel("category", cat)) +
          "</button>"
        );
      }).join("");
    }

    var regions = $("#trip-regions");
    if (regions) {
      regions.innerHTML = TRIP_REGIONS.map(function (reg) {
        return (
          '<button type="button" class="chip trip-region-chip" data-trip-region="' +
          esc(reg) +
          '" aria-pressed="' +
          (state.trip.region === reg ? "true" : "false") +
          '">' +
          esc(tripLabel("region", reg)) +
          "</button>"
        );
      }).join("");
    }

    var input = $("#trip-search");
    if (input && input.value !== state.trip.query) input.value = state.trip.query;
  }

  function tripCardHtml(item, index) {
    var text = tripItemText(item);
    var number = String(index + 1).padStart(2, "0");
    var featured = item.featured
      ? '<span class="trip-featured">' + esc(t("trip.featured")) + "</span>"
      : "";
    var badges =
      '<span class="trip-card-badges">' +
      featured +
      '<span class="trip-ad" title="' +
      esc(t("trip.adTitle")) +
      '">#ad</span>' +
      '<span class="trip-partner">' +
      esc(tripPartnerName(item.partner)) +
      "</span>" +
      "</span>";
    var media = item.image
      ? '<div class="trip-media">' +
        '<img src="' +
        esc(item.image) +
        '" alt="' +
        esc(text.title) +
        '" width="1080" height="720" loading="lazy" decoding="async" />' +
        badges +
        '<span class="trip-num" aria-hidden="true">' +
        esc(number) +
        "</span>" +
        "</div>"
      : "";

    return (
      '<article class="trip-card" data-trip-card="' +
      esc(item.id) +
      '" data-category="' +
      esc(item.category) +
      '" data-region="' +
      esc(item.region) +
      '">' +
      media +
      '<div class="trip-body">' +
      (item.image
        ? ""
        : '<div class="trip-card-top">' +
          '<span class="trip-num" aria-hidden="true">' +
          esc(number) +
          "</span>" +
          badges +
          "</div>") +
      '<p class="trip-tag">' +
      esc(text.badge) +
      "</p>" +
      "<h3>" +
      esc(text.title) +
      "</h3>" +
      '<p class="trip-copy">' +
      esc(text.desc) +
      "</p>" +
      '<div class="trip-meta">' +
      '<span class="trip-meta-chip">' +
      esc(tripLabel("region", item.region)) +
      "</span>" +
      '<span class="trip-meta-chip">' +
      esc(tripLabel("category", item.category)) +
      "</span>" +
      "</div>" +
      '<a class="trip-link" href="' +
      esc(item.url) +
      '" target="_blank" rel="noopener noreferrer sponsored" data-trip="' +
      esc(item.id) +
      '">' +
      esc(text.cta) +
      "</a>" +
      "</div>" +
      "</article>"
    );
  }

  function renderTrip() {
    var grid = $("#trip-grid");
    if (!grid) return;

    var items = filteredTripItems();
    var shown = items.slice(0, state.trip.visible);

    grid.innerHTML = shown
      .map(function (item, index) {
        return tripCardHtml(item, index);
      })
      .join("");
    grid.hidden = items.length === 0;

    var empty = $("#trip-empty");
    if (empty) empty.hidden = items.length !== 0;

    var count = $("#trip-result-count");
    if (count) {
      count.textContent = items.length
        ? t("trip.count", { a: shown.length, b: items.length })
        : "";
    }

    var more = $("#trip-show-more");
    var remaining = items.length - shown.length;
    if (more) more.hidden = remaining <= 0;
    var moreCount = $("#trip-more-count");
    if (moreCount) {
      moreCount.textContent = remaining > 0 ? t("trip.remaining", { n: remaining }) : "";
    }

    var note = $("#trip-disclosure");
    if (note) {
      var d = currentDict();
      var e = enDict();
      note.textContent = (d.trip && d.trip.disclosure) || (e.trip && e.trip.disclosure) || "";
    }
  }

  function resetTripFilters() {
    state.trip.category = "all";
    state.trip.region = "all";
    state.trip.query = "";
    state.trip.visible = TRIP_PAGE_SIZE;
    renderTripControls();
    renderTrip();
  }

  /* ------------------------------------------------- home featured & about */

  function renderFeatured() {
    var grid = $("#featured-travel-grid");
    if (grid) {
      var featured = tripItems()
        .filter(function (item) {
          return item.featured;
        })
        .slice(0, 3);
      grid.innerHTML = featured
        .map(function (item, index) {
          return tripCardHtml(item, index);
        })
        .join("");
    }
    var all = $("#featured-all-label");
    if (all) all.textContent = t("home.featured.all", { n: tripItems().length });
  }

  function updateHeroMeta() {
    var el = $("#hero-meta-counts");
    if (el) {
      el.textContent = t("home.hero.meta2", {
        a: tripItems().length,
        b: cfg.products.length
      });
    }
  }

  function renderAboutStores() {
    var wrap = $("#store-guide");
    if (!wrap) return;
    wrap.innerHTML = cfg.regions
      .map(function (region) {
        var info = regionInfo(region);
        var stores = region.stores
          .map(function (storeId) {
            var store = cfg.stores[storeId];
            if (!store) return "";
            return (
              '<li class="store-row"><span class="store-row-name">' +
              esc(store.name) +
              '</span><span class="store-row-note">' +
              esc(storeNote(storeId, store)) +
              "</span></li>"
            );
          })
          .join("");
        return (
          '<article class="store-card">' +
          '<span class="store-card-kicker">' +
          esc(t(anyKbeautyLinkLive() ? "about.storesIn" : "about.storesInEditorial")) +
          "</span>" +
          '<h3 class="store-card-title">' +
          esc(info.label) +
          "</h3>" +
          '<ul class="store-list">' +
          stores +
          "</ul>" +
          "</article>"
        );
      })
      .join("");
  }

  /* ------------------------------------------------------ editorial photography */

  /* Unbranded AI editorial photography for the ten K-Beauty picks (3:2, 1080x720).
     No labels, logos, brand marks, text or faces — mood illustrations only. */
  var KB_EDITORIAL = {
    "cosrx-snail-96": {
      src: "assets/editorial/kb-cosrx-snail-96.jpg",
      alt: {
        en: "Clear glass bottle of bouncy transparent gel essence beside a glossy swirl and a glass dropper on dark charcoal marble",
        ja: "暗い大理石の上、透明でとろみのあるジェル状エッセンスが入った無地のガラス瓶と、光沢のある雫、ガラスのスポイト"
      }
    },
    "skin1004-centella-ampoule": {
      src: "assets/editorial/kb-skin1004-centella-ampoule.jpg",
      alt: {
        en: "Unbranded amber glass dropper bottle of golden ampoule with green centella leaves on dark marble",
        ja: "暗い大理石の上、黄金色のアンプルが入った無地のアンバーガラス製スポイト瓶と緑のツボクサの葉"
      }
    },
    "boj-relief-sun": {
      src: "assets/editorial/kb-boj-relief-sun.jpg",
      alt: {
        en: "Unbranded ivory squeeze tube with a smooth swipe of creamy lotion and a few rice grains on dark marble",
        ja: "暗い大理石の上、無地のアイボリーのチューブと、なめらかなクリームのスウォッチ、数粒の米"
      }
    },
    "anua-heartleaf-77": {
      src: "assets/editorial/kb-anua-heartleaf-77.jpg",
      alt: {
        en: "Frosted glass bottle of clear watery toner with fresh heartleaf leaves and a dark stone bowl on charcoal marble",
        ja: "暗い大理石の上、すりガラス瓶の透明な化粧水と、みずみずしいドクダミの葉、黒い石の器"
      }
    },
    "torriden-dive-in": {
      src: "assets/editorial/kb-torriden-dive-in.jpg",
      alt: {
        en: "Unbranded clear glass dropper bottle of watery serum with a glass pipette and a falling drop over rippling clear serum",
        ja: "暗い大理石の上、無地の透明ガラス製スポイト瓶と、スポイトから落ちる一滴、水面に広がる透明なセラム"
      }
    },
    "boj-glow-deep": {
      src: "assets/editorial/kb-boj-glow-deep.jpg",
      alt: {
        en: "Unbranded frosted dropper bottle of pale golden serum with a glowing golden swirl and scattered rice grains on dark marble",
        ja: "暗い大理石の上、淡い黄金色のセラムが入った無地のすりガラス製スポイト瓶と、輝く黄金色のスウォッチ、米"
      }
    },
    "cosrx-good-morning": {
      src: "assets/editorial/kb-cosrx-good-morning.jpg",
      alt: {
        en: "Unbranded clear pump bottle of transparent gel cleanser with a soft lather and a green tea tree sprig on dark marble",
        ja: "暗い大理石の上、無地の透明ポンプボトルに入ったジェル洗顔料と、やわらかな泡、緑のティーツリーの小枝"
      }
    },
    "banila-clean-it-zero": {
      src: "assets/editorial/kb-banila-clean-it-zero.jpg",
      alt: {
        en: "Open frosted glass jar of pale pink sherbet cleansing balm with a clear spatula and melting oil droplets on dark marble",
        ja: "暗い大理石の上、淡いピンクのシャーベット状クレンジングバームが入ったすりガラス瓶と、クリアなスパチュラ、溶け出すオイル"
      }
    },
    "etude-soonjung-2x": {
      src: "assets/editorial/kb-etude-soonjung-2x.jpg",
      alt: {
        en: "Open frosted glass jar of thick ivory moisturizer cream with a whipped peak and a rich cream swatch on dark marble",
        ja: "暗い大理石の上、濃厚なアイボリーの保湿クリームが入ったすりガラス瓶と、角の立つクリームのスウォッチ"
      }
    },
    "skin1004-hyalu-cica-sun": {
      src: "assets/editorial/kb-skin1004-hyalu-cica-sun.jpg",
      alt: {
        en: "Unbranded frosted pump bottle of milky sun serum with a glossy white ribbon and a green centella leaf on dark marble",
        ja: "暗い大理石の上、乳白色のUVセラムが入った無地のすりガラス製ポンプボトルと、白いリボン状のセラム、緑のツボクサの葉"
      }
    }
  };

  function kbEditorial(product) {
    var entry = product && KB_EDITORIAL[product.id];
    if (!entry) return null;
    return {
      src: entry.src,
      alt: entry.alt[state.lang] || entry.alt.en
    };
  }

  function kbImageHtml(product, decorative) {
    var art = kbEditorial(product);
    if (!art) return "";
    return (
      '<img src="' + esc(art.src) + '" alt="' + esc(decorative ? "" : art.alt) + '"' +
      ' width="1080" height="720" loading="lazy" decoding="async" />'
    );
  }

  /* ------------------------------------------------------------ store buttons */

  var ARROW_SVG =
    '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.2 8.8L8.8 3.2M4.6 3.2h4.2v4.2" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function editorialPickHtml(compact) {
    return (
      '<div class="editorial-pick' + (compact ? " editorial-pick--compact" : "") + '" role="note">' +
      '<span class="editorial-mark" aria-hidden="true">✦</span>' +
      '<span class="editorial-copy">' +
      '<span class="editorial-title">' + esc(t("editorial.title")) + "</span>" +
      '<span class="editorial-sub">' + esc(t("editorial.sub")) + "</span>" +
      "</span>" +
      "</div>"
    );
  }

  function storeButtonsHtml(product, options) {
    var compact = options && options.compact;
    var links = activeStoreLinks(product);

    if (!links.length) return editorialPickHtml(compact);

    return (
      '<div class="store-buttons' + (compact ? " store-buttons--compact" : "") + '">' +
      links
        .map(function (entry, index) {
          var cls =
            "store-btn" + (index === 0 ? " store-btn--primary" : "");
          var aria = t("store.aria", { store: entry.store.name, product: product.name });
          return (
            '<a class="' + cls + '" href="' + esc(entry.url) + '"' +
            ' data-product="' + esc(product.id) + '"' +
            ' data-store="' + esc(entry.id) + '"' +
            ' target="_blank" rel="sponsored nofollow noopener"' +
            ' title="' + esc(storeNote(entry.id, entry.store)) + '"' +
            ' aria-label="' + esc(aria) + '">' +
            '<span class="store-btn-label"><span class="store-btn-dot" aria-hidden="true"></span>' +
            esc(entry.store.name) +
            "</span>" +
            '<span class="store-cta">' + esc(t("store.checkPrice")) + " " + ARROW_SVG + "</span>" +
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
        return '<li class="chip-skin">' + esc(labelOf("skinLabels", item)) + "</li>";
      })
      .join("");
    var hasLiveLink = activeStoreLinks(product).length > 0;

    return (
      '<article class="pcard" style="--i:' + (index % 9) + '" data-palette="' + esc(product.palette) + '" data-product-card="' + esc(product.id) + '" aria-labelledby="title-' + esc(product.id) + '">' +
      '<div class="pcard-art">' +
      kbImageHtml(product) +
      '<span class="pcard-cat">' + esc(product.category) + "</span>" +
      (hasLiveLink
        ? '<span class="pcard-ad" title="' + esc(t("card.adTitle")) + '">#ad</span>'
        : "") +
      "</div>" +
      '<div class="pcard-body">' +
      '<span class="pcard-brand">' + esc(product.brand) + " · " + number + "</span>" +
      '<h3 class="pcard-title" id="title-' + esc(product.id) + '">' + esc(product.name) + "</h3>" +
      '<p class="pcard-blurb">' + esc(product.blurb) + "</p>" +
      '<p class="pcard-best"><strong>' + esc(t("card.bestFor")) + '</strong> ' + esc(product.bestFor) + "</p>" +
      '<div class="pcard-block">' +
      '<span class="pcard-label">' + esc(t("card.keyIngredients")) + "</span>" +
      '<ul class="chips">' + ingredients + "</ul>" +
      "</div>" +
      '<div class="pcard-block">' +
      '<span class="pcard-label">' + esc(t("card.skinTypes")) + "</span>" +
      '<ul class="chips">' + skin + "</ul>" +
      "</div>" +
      '<div class="pcard-buy">' +
      (hasLiveLink
        ? '<div class="buy-head"><span>' + esc(t("card.shopAt")) + '</span><span class="ad-tag">' + esc(t("card.adTag")) + "</span></div>" +
          storeButtonsHtml(product) +
          '<p class="pcard-price-note">' + esc(t("card.priceNoteLive")) + "</p>"
        : storeButtonsHtml(product)) +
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
        return productCardHtml(localizeProduct(product), cfg.products.indexOf(product));
      })
      .join("");

    grid.hidden = list.length === 0;
    if (empty) empty.hidden = list.length !== 0;

    if (count) {
      if (!state.query.trim() && state.filter === "All") {
        count.textContent = t("count.all", { n: total });
      } else if (list.length === 0) {
        count.textContent = t("count.none");
      } else {
        var scope = state.filter === "All" ? t("count.scopeAll") : labelOf("filterLabels", state.filter);
        count.textContent = t("count.filtered", { a: list.length, b: total, scope: scope });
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
      { label: t("step.1"), product: step1, role: "cleanse" },
      { label: t("step.2"), product: step2, role: "treat" },
      {
        label: (step3 && step3.tags.indexOf("Sun Care") !== -1 ? t("step.3protect") : t("step.3seal")),
        product: step3,
        role: "seal"
      }
    ];
  }

  function stepWhy(product, skinType, concern) {
    var ingredients = product.ingredients
      .slice(0, 3)
      .join(state.lang === "ja" ? "・" : ", ");
    var skin = labelOf("skinInline", skinType);
    var concernText = labelOf("concernInline", concern);

    if (product.tags.indexOf(concern) !== -1) {
      return t("routine.whyFocus", { concern: concernText, skin: skin, ingredients: ingredients });
    }
    return t("routine.whyPlain", { skin: skin, ingredients: ingredients });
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
      '<span class="step-thumb">' + kbImageHtml(product, true) + "</span>" +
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
      var missing = !skin ? t("routine.missingSkin") : t("routine.missingConcern");
      result.innerHTML =
        '<div class="result-placeholder">' +
        '<span class="result-placeholder-icon" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24"><path d="M12 3c1.8 3.6 2.1 5.7 0 8.1-2.1-2.4-1.8-4.5 0-8.1zM12 21c-1.8-3.6-2.1-5.7 0-8.1 2.1 2.4 1.8 4.5 0 8.1zM3 12c3.6-1.8 5.7-2.1 8.1 0-2.4 2.1-4.5 1.8-8.1 0zM21 12c-3.6 1.8-5.7 2.1-8.1 0 2.4-2.1 4.5-1.8 8.1 0z" fill="currentColor"/></svg>' +
        "</span>" +
        "<h3>" + esc(skin ? t("routine.oneMore") : t("routine.placeholderTitle")) + "</h3>" +
        "<p>" + esc(missing) + "</p>" +
        "</div>";
      return;
    }

    var routine = buildRoutine(skin, concern).map(function (step) {
      return {
        label: step.label,
        product: step.product ? localizeProduct(step.product) : null,
        role: step.role
      };
    });
    var last = routine[2].product;
    var isSunscreen = last && last.tags.indexOf("Sun Care") !== -1;
    var tip;

    if (isSunscreen) {
      tip = t("routine.tipSun");
    } else if (skin === "Oily" || skin === "Combination") {
      tip = t("routine.tipOily");
    } else {
      tip = t("routine.tipDefault");
    }

    var skinLabel = labelOf("skinLabels", skin);
    var concernLabel = labelOf("concernLabels", concern);

    result.innerHTML =
      '<div class="result-head">' +
      '<p class="result-kicker">' + esc(t("routine.kicker")) + "</p>" +
      '<h3 class="result-title">' + esc(t("routine.titleResult", { skin: labelOf("skinInline", skin) })) + "</h3>" +
      '<div class="result-tags">' +
      '<span class="result-tag">' + esc(t("routine.tagSkin", { skin: skinLabel })) + "</span>" +
      '<span class="result-tag result-tag--focus">' + esc(t("routine.tagFocus", { concern: concernLabel })) + "</span>" +
      "</div>" +
      "</div>" +
      routine
        .map(function (step) {
          return routineStepHtml(step, skin, concern);
        })
        .join("") +
      '<p class="routine-basis"><strong>' + esc(t("routine.howLabel")) + "</strong> " +
      esc(t("routine.howBody", { concern: concernLabel, skin: skinLabel })) +
      " " +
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

  /* ------------------------------------------------------------------- wiring */

  function wireEvents() {
    window.addEventListener("hashchange", function () {
      applyRoute();
    });

    var nav = $("#main-nav");
    if (nav) {
      nav.addEventListener("click", function (event) {
        var link = event.target.closest("a[data-route]");
        if (!link) return;
        if (link.getAttribute("data-route") === state.route) {
          event.preventDefault();
          window.scrollTo(0, 0);
        }
      });
    }

    var toggle = $("#region-toggle");
    if (toggle) {
      toggle.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-region-btn]");
        if (btn) setRegion(btn.dataset.regionBtn);
      });
    }

    var langToggle = $("#lang-toggle");
    if (langToggle) {
      langToggle.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-lang-btn]");
        if (!btn) return;
        var lang = btn.getAttribute("data-lang-btn");
        if (!lang || lang === state.lang) return;
        saveLang(lang);
        applyLanguage(lang);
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

    var tripTabs = $("#trip-tabs");
    if (tripTabs) {
      tripTabs.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-trip-category]");
        if (!btn) return;
        state.trip.category = btn.getAttribute("data-trip-category");
        state.trip.visible = TRIP_PAGE_SIZE;
        renderTripControls();
        renderTrip();
      });
    }

    var tripRegions = $("#trip-regions");
    if (tripRegions) {
      tripRegions.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-trip-region]");
        if (!btn) return;
        state.trip.region = btn.getAttribute("data-trip-region");
        state.trip.visible = TRIP_PAGE_SIZE;
        renderTripControls();
        renderTrip();
      });
    }

    var tripInput = $("#trip-search");
    if (tripInput) {
      tripInput.addEventListener("input", function () {
        state.trip.query = tripInput.value;
        state.trip.visible = TRIP_PAGE_SIZE;
        renderTrip();
      });
    }

    var tripMore = $("#trip-show-more");
    if (tripMore) {
      tripMore.addEventListener("click", function () {
        state.trip.visible += TRIP_PAGE_SIZE;
        renderTrip();
      });
    }

    var tripClear = $("#trip-clear-filters");
    if (tripClear) {
      tripClear.addEventListener("click", function () {
        resetTripFilters();
        if (tripInput) tripInput.focus();
      });
    }

    /* If the user changes their mind on a country/region, re-render is immediate */
    window.addEventListener("storage", function (event) {
      if (event.key === STORAGE_KEY && event.newValue) {
        setRegion(event.newValue);
      } else if (
        event.key === LANG_STORAGE_KEY &&
        event.newValue &&
        SUPPORTED_LANGS.indexOf(event.newValue) !== -1 &&
        event.newValue !== state.lang
      ) {
        applyLanguage(event.newValue);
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

  function renderContact() {
    var row = $("#contact-email-row");
    var link = $("#contact-email");
    if (!row || !link) return;
    var email = (cfg.contactEmail || "").trim();
    if (!email) {
      row.hidden = true;
      return;
    }
    link.href = "mailto:" + email;
    link.textContent = email;
    row.hidden = false;
  }

  function init() {
    wireQuiz();
    wireEvents();
    applyLanguage(state.lang);
    applyRoute();
    renderContact();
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
