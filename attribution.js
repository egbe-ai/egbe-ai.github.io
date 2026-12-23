/* Sign-up attribution, only with consent (see consent.js; outside the EEA/UK consent is assumed).
   Every link to the dashboard then carries this visit's campaign tags (utm_*, ad click IDs) and
   the site that sent the visitor (egbe_ref), so the sign-up is credited to the visit that led to
   it. The first visit that brought any tag or referring site is also kept in a cookie for egbe.ai
   and its subdomains, together with the visitor ID. The dashboard reads it at sign-in, which also
   covers a founder whose agent opens the sign-in page, and a returning visitor's links fall back
   to it. Without consent links stay as they are and nothing is stored or read back. */
(function () {
  var COOKIE = "egbe_first_touch";
  var PUBLIC_ENTRY_COOKIE = "egbe_first_public_entry";
  var HANDOFF = "egbe_entry";
  var KEEP_FOR = 180 * 24 * 60 * 60; // seconds, as long as a consent choice
  var HANDOFF_AGE = 10 * 60 * 1000;
  var MAX_HANDOFF_QUERY_LENGTH = 6200;
  var MAX_DESTINATION_LENGTH = 7500;
  var PUBLIC_SURFACES = { "https://egbe.ai": "website", "https://docs.egbe.ai": "docs" };
  // Fill only for verified published links. Mirror the approved tuple in Dashboard.
  var EDITORIAL_PLACEMENTS = [];
  var editorialArrival = JSON.parse(document.currentScript?.dataset.egbeEditorial || "null");
  document.currentScript?.removeAttribute("data-egbe-editorial");
  var TAGS = [
    "utm_campaign",
    "gclid",
    "fbclid",
    "msclkid",
    "ttclid",
    "utm_source",
    "utm_medium",
    "utm_content",
    "utm_term",
  ];
  var DASHBOARD = 'a[href^="https://dashboard.egbe.ai"]';
  var consented = false;
  var remembered = null;
  var rememberedConsentTime = null;
  var observedPublicConsentTime = null;

  // Egbe's own sites (egbe.ai, docs, dashboard) never count as where a visitor came from.
  function ownHost(host) {
    return (
      host === "egbe.ai" ||
      /\.egbe\.ai$/.test(host) ||
      host === location.hostname
    );
  }

  function externalHost(host) {
    return typeof host === "string" && host.length <= 150 &&
      /^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(host) && !ownHost(host) &&
      !/(^|\.)accounts\.google\.[a-z.]+$/.test(host) ? host : "";
  }

  var BLOG_PAGINATION = /^\/blog\/page\/(?:[2-9]|[1-9][0-9]+)\/?$/;

  function publicPath(path) {
    if (typeof path !== "string" || path.length > 200) return "";
    if (path === "/") return path;
    if (BLOG_PAGINATION.test(path)) return path.replace(/\/$/, "");
    if (/^\/solutions(?:\/(?:reddit-marketing|free-tools|tiktok-reels|youtube-videos|x-threads|seo-content|google-search-ads|ad-spend|meta-ads|reddit-ads|openai-ads|campaign-landing-pages|linkedin-ads|channel-research|competitor-ads|customer-reviews|keyword-research|market-expansion|competitor-monitoring|growth-review))?\/?$/.test(path)) return path.replace(/\/$/, "");
    // Keep tool entries limited to the public catalog and published calculators.
    if (/^\/tools(?:\/(?:google-ads-budget-calculator|free-trial-payback-calculator))?\/?$/.test(path)) return path.replace(/\/$/, "");
    return /^\/(?:blog|start|agents|concepts|guides|infrastructure|events|reference)(?:\/[a-z][a-z0-9]*(?:-[a-z0-9]+)*)*\/?$/.test(path)
      ? path.replace(/\/$/, "") : "";
  }

  function canonicalEntry() {
    try {
      var canonical = new URL(document.querySelector('link[rel="canonical"]')?.href || "");
      var path = publicPath(canonical.pathname);
      if (!path || canonical.protocol !== "https:" || !ownHost(canonical.hostname) ||
        canonical.search || canonical.hash || path !== publicPath(location.pathname)) return null;
      // Docs can forward a Website entry, but a numbered blog page can only originate on Website.
      if (BLOG_PAGINATION.test(path) &&
        (canonical.origin !== "https://egbe.ai" || location.origin !== canonical.origin)) return null;
      return { path: path, surface: canonical.origin === location.origin ? PUBLIC_SURFACES[location.origin] : null };
    } catch (e) { return null; }
  }

  function thisVisit() {
    var touch = {};
    try {
      var params = new URLSearchParams(location.search);
      TAGS.forEach(function (name) {
        var value = (params.get(name) || "").trim();
        if (value) touch[name] = value.slice(0, 200);
      });
    } catch (e) {}
    try {
      var referrer = new URL(document.referrer);
      var host = externalHost(referrer.hostname.toLowerCase().replace(/^www\./, ""));
      if (host && /^https?:$/.test(referrer.protocol) && !referrer.username && !referrer.password) touch.egbe_ref = host;
    } catch (e) {}
    return touch;
  }

  var empty = function (touch) {
    return !touch || Object.keys(touch).length === 0;
  };
  var hasTags = function (touch) {
    return TAGS.some(function (name) {
      return touch && touch[name];
    });
  };

  function mayUseAttribution() {
    return consented && window.egbeAttributionDecision?.() !== "denied" &&
      window.egbeWebsiteTrackingAllowed?.() !== false;
  }

  function canHandoff() {
    return mayUseAttribution() && window.egbeHasSharedAttributionConsent?.() === true;
  }

  function localFirstTouch() {
    return rememberedConsentTime === (window.egbeAttributionConsentTime?.() || null) && mayUseAttribution() && freshTouch(remembered)
      ? remembered : null;
  }

  function freshTouch(touch) {
    var refusedAt = window.egbeLatestAttributionRefusalTime?.() || 0;
    return touch && (!refusedAt || Date.parse(touch.seen_at) > refusedAt);
  }

  function campaignTags(values) {
    var tags = {};
    TAGS.forEach(function (name) {
      var value = typeof values?.[name] === "string" ? values[name].trim() : "";
      if (value && value.length <= 200 && !/[\x00-\x1f\x7f]/.test(value)) tags[name] = value;
    });
    return tags;
  }

  function fitsHandoff(raw) {
    return raw.length <= MAX_HANDOFF_QUERY_LENGTH &&
      new URLSearchParams({ [HANDOFF]: raw }).toString().length <= MAX_HANDOFF_QUERY_LENGTH;
  }

  function incomingEntry() {
    if (!canHandoff() || location.hostname !== "docs.egbe.ai" || visit.egbe_ref) return null;
    try {
      var raw = new URLSearchParams(location.search).get(HANDOFF);
      if (!raw || !fitsHandoff(raw)) return null;
      var entry = JSON.parse(raw);
      var now = Date.now();
      var seen = Date.parse(entry.seen_at);
      var landing = publicPath(entry.landing_path);
      var host = externalHost(entry.egbe_ref);
      var tags = campaignTags(entry.tags);
      if (!landing || (!host && empty(tags)) || !freshTouch(entry) || !(seen <= entry.sent_at && seen > now - KEEP_FOR * 1000) ||
        !Number.isSafeInteger(entry.sent_at) || entry.sent_at > now || now - entry.sent_at > HANDOFF_AGE) return null;
      return { ...tags, landing_path: landing, ...(host ? { egbe_ref: host } : {}), seen_at: new Date(seen).toISOString() };
    } catch (e) { return null; }
  }

  function stored(name = COOKIE) {
    if (!mayUseAttribution()) return null;
    try {
      var pair = document.cookie.split("; ").filter(function (part) {
        return part.indexOf(name + "=") === 0;
      })[0];
      if (!pair) return null;
      var touch = JSON.parse(decodeURIComponent(pair.slice(name.length + 1)));
      return typeof touch === "object" && freshTouch(touch) ? touch : null;
    } catch (e) {
      return null;
    }
  }

  // The cookie never outlives the consent choice that allowed it (consent.js
  // asks again after KEEP_FOR); consent assumed outside the EEA/UK lasts KEEP_FOR.
  function consentLeft() {
    var at = window.egbeAttributionConsentTime?.();
    return at ? Math.floor(KEEP_FOR - (Date.now() - at) / 1000) : KEEP_FOR;
  }

  // `exp` (epoch ms) is set when the first touch is kept, so rewriting the
  // cookie (to add the visitor ID) never extends its life.
  function store(touch, name = COOKIE) {
    var left = consentLeft();
    if (typeof touch.exp === "number") left = Math.min(left, Math.floor((touch.exp - Date.now()) / 1000));
    else {
      var firstSeen = Date.parse(touch.seen_at);
      if (Number.isFinite(firstSeen)) left = Math.min(left, Math.floor((firstSeen - Date.now()) / 1000) + KEEP_FOR);
      touch.exp = Date.now() + left * 1000;
    }
    if (left <= 0) return;
    var domain = /(^|\.)egbe\.ai$/.test(location.hostname)
      ? "; Domain=.egbe.ai"
      : "";
    var secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie =
      name +
      "=" +
      encodeURIComponent(JSON.stringify(touch)) +
      domain +
      "; Path=/; Max-Age=" +
      left +
      "; SameSite=Lax" +
      secure;
  }

  var visit = thisVisit();

  function paidArrival() {
    return Boolean(visit.gclid || visit.fbclid || visit.msclkid || visit.ttclid ||
      /^(?:cpc|ppc|cpm|cpv|paidsearch|paidsocial|paid(?:[-_][a-z0-9]+)*)$/i.test(visit.utm_medium || ""));
  }

  function editorialSignal(path, seenAt) {
    if (!editorialArrival || !path || !visit.egbe_ref || !document.referrer.startsWith("https://") ||
      location.origin !== "https://egbe.ai" || location.search || location.hash ||
      !(/^\/blog\/[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(path) || path === "/tools/google-ads-budget-calculator")) return null;
    var [id, pathname, arrivedAt] = editorialArrival;
    if (location.pathname !== pathname || !(arrivedAt > (window.egbeLatestAttributionRefusalTime?.() || 0))) return null;
    var placements = EDITORIAL_PLACEMENTS.filter(function (placement) { return placement.id === id; });
    if (placements.length !== 1) return null;
    var approved = placements[0];
    return approved.landingPath === path && approved.publisherHost === visit.egbe_ref &&
      arrivedAt >= Date.parse(approved.verifiedFrom) &&
      (!approved.verifiedUntil || Date.parse(seenAt) < Date.parse(approved.verifiedUntil)) ? id : null;
  }

  function entrySignal(path, seenAt) {
    var params = new URLSearchParams(location.search);
    if (TAGS.some(function (name) { return params.getAll(name).length > 1; })) return null;
    var click = ["gclid", "msclkid", "ttclid", "fbclid"].filter(function (name) {
      return params.has(name);
    });
    if (click.length) {
      var ads = { gclid: "google_ads", msclkid: "bing_ads", ttclid: "tiktok_ads" };
      return click.length === 1 && /^[A-Za-z0-9_-]{1,200}$/.test(params.get(click[0]))
        ? ads[click[0]] || null : null;
    }
    if (path !== "/") return editorialSignal(path, seenAt);
    var host = visit.egbe_ref;
    var source = params.get("utm_source");
    var medium = params.get("utm_medium");
    var campaign = params.get("utm_campaign");
    var content = params.get("utm_content");
    if (params.has("utm_term")) return null;
    if (source === "peerpush" && host === "peerpush.com" && medium === null && campaign === null && content === null)
      return "peerpush";
    if (medium !== "social" || campaign !== "profile") return null;
    if (source === "x" && ["x.com", "twitter.com", "t.co"].includes(host) && content === null) return "x_profile";
    if (source === "youtube" && ["youtube.com", "youtu.be"].includes(host) && content === null) return "youtube_profile";
    if (source === "threads" && ["threads.com", "threads.net", "l.threads.com", "l.threads.net"].includes(host)
      && content === "link_in_bio") return "threads_profile";
    return null;
  }

  function internalNavigation() {
    try { return ownHost(new URL(document.referrer).hostname); }
    catch (e) { return false; }
  }

  function rememberPublicEntry(earlierCampaign) {
    if (!canHandoff()) return;
    var consentTime = window.egbeAttributionConsentTime?.();
    if (!consentTime || consentTime === observedPublicConsentTime) return;
    observedPublicConsentTime = consentTime;
    var navigation = window.performance?.getEntriesByType("navigation")[0]?.type;
    if (navigation === "reload" || navigation === "back_forward") return;

    var entry = stored(PUBLIC_ENTRY_COOKIE);
    var seenAt = new Date().toISOString();
    var paid = paidArrival();
    if (entry) {
      // The public page provides a real incoming referrer. Dashboard links may replay a saved one.
      if (visit.egbe_ref && !paid && Date.parse(seenAt) > Date.parse(entry.seen_at)) {
        entry.later_referral = { egbe_ref: visit.egbe_ref, seen_at: seenAt };
        store(entry, PUBLIC_ENTRY_COOKIE);
      }
      return;
    }
    // A surviving grant without its entry cannot establish when this browser first arrived.
    if (!window.egbeStartedAttributionGrant?.() || earlierCampaign || internalNavigation()) return;
    var canonical = canonicalEntry();
    var path = canonical?.path || null;
    var signal = entrySignal(path, seenAt);
    store({
      landing_path: path,
      ...(canonical?.surface ? { landing_surface: canonical.surface } : {}),
      seen_at: seenAt,
      egbe_ref: visit.egbe_ref || null,
      paid: paid,
      campaign: hasTags(visit),
      ...(signal ? { entry_signal: signal } : {}),
    }, PUBLIC_ENTRY_COOKIE);
  }

  // This visit's tags win: they are the campaign that led to this click. A visit without
  // tags falls back to the kept first touch, then to whatever this visit has.
  function chosen() {
    if (hasTags(visit)) return visit;
    var first = stored();
    if (!empty(first)) {
      var fromFirst = {};
      TAGS.concat(["egbe_ref"]).forEach(function (name) {
        if (first[name]) fromFirst[name] = String(first[name]).slice(0, 200);
      });
      if (!empty(fromFirst)) return fromFirst;
    }
    return visit;
  }

  // Without consent nothing about the visit leaves egbe.ai, including tags a
  // redirect copied from this page's own address (the /p/<promo> links).
  function untagged(href) {
    try {
      var url = new URL(href);
      TAGS.concat(["egbe_ref", "vid", HANDOFF]).forEach(function (name) {
        url.searchParams.delete(name);
      });
      return url.toString();
    } catch (e) {
      return href;
    }
  }

  function tagged(href) {
    if (!mayUseAttribution()) return untagged(href);
    var touch = chosen();
    if (empty(touch)) return href;
    try {
      var url = new URL(href);
      // A link that already names a campaign keeps it, and still says which
      // site sent the visitor.
      if (
        TAGS.some(function (name) {
          return url.searchParams.has(name);
        })
      ) {
        if (touch.egbe_ref && !url.searchParams.has("egbe_ref"))
          url.searchParams.set("egbe_ref", touch.egbe_ref);
        return url.toString();
      }
      // One touch per link: drop what an earlier tagging of this link added.
      url.searchParams.delete("egbe_ref");
      Object.keys(touch).forEach(function (name) {
        url.searchParams.set(name, touch[name]);
      });
      return url.toString();
    } catch (e) {
      return href;
    }
  }

  function tag(link) {
    if (link.origin !== "https://dashboard.egbe.ai") return;
    var href = tagged(link.href);
    if (href !== link.href) link.href = href;
  }

  // For pages that send the visitor on by script instead of a link.
  window.egbeDashboardUrl = tagged;

  function tagAll() {
    if (location.hostname !== "docs.egbe.ai") document.querySelectorAll(DASHBOARD).forEach(tag);
  }

  function addHandoff(url, first) {
    var landing = publicPath(first?.landing_path);
    if (!landing || !Number.isFinite(Date.parse(first.seen_at))) return;
    var host = externalHost(first.egbe_ref);
    var tags = campaignTags(first);
    var fields = Object.keys(tags);
    var entry = { landing_path: landing, seen_at: first.seen_at, sent_at: Date.now() };
    if (host) entry.egbe_ref = host;
    while (host || fields.length) {
      if (fields.length) entry.tags = tags;
      else delete entry.tags;
      var raw = JSON.stringify(entry);
      if (fitsHandoff(raw)) {
        url.searchParams.set(HANDOFF, raw);
        if (url.href.length <= MAX_DESTINATION_LENGTH) return;
        url.searchParams.delete(HANDOFF);
      }
      if (!fields.length) return;
      // Prefer the campaign and click IDs. Omit whole excess fields rather than truncating their values.
      delete tags[fields.pop()];
    }
  }

  // Runs only after consent: keeps the first visit that brought any tag or referring site,
  // with the visitor ID, and lets later links fall back to it.
  window.egbeRememberTouch = function () {
    consented = true;
    try {
      var kept = stored();
      var first = kept || localFirstTouch() || incomingEntry();
      rememberPublicEntry(first);
      if (!first && !empty(visit)) {
        first = { ...visit, seen_at: new Date().toISOString() };
        var path = canonicalEntry()?.path;
        if (path) first.landing_path = path;
      }
      if (first && mayUseAttribution()) {
        var vid = "";
        try { vid = (localStorage.getItem("egbe_vid") || "").slice(0, 120); } catch (e) {}
        if (!kept || (!kept.vid && vid)) {
          if (!first.vid && vid) first.vid = vid;
          store(first);
        }
        remembered = first;
        rememberedConsentTime = window.egbeAttributionConsentTime?.() || null;
      }
    } catch (e) {}
    tagAll();
  };

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", tagAll);
  else tagAll();
  // A link added or rewritten after load is tagged when it is followed.
  document.addEventListener(
    "click",
    function (event) {
      var link = event.target.closest && event.target.closest("a[href]");
      if (!link) return;
      var url;
      try { url = new URL(link.href); } catch (e) { return; }
      if (url.origin === "https://dashboard.egbe.ai") {
        // The Docs hop has no third-party trackers or independent campaign decoration.
        if (location.hostname !== "docs.egbe.ai") tag(link);
        url = new URL(mayUseAttribution() ? link.href : untagged(link.href));
      } else if (url.origin !== "https://docs.egbe.ai" || location.hostname === "docs.egbe.ai") {
        return;
      }

      url.searchParams.delete(HANDOFF);
      if (canHandoff()) addHandoff(url, stored() || localFirstTouch());
      if (link.href !== url.href) link.href = url.href;
    },
    true,
  );
})();
