/* Sign-up attribution, only with consent (see consent.js; outside the EEA/UK consent is assumed).
   Every link to the dashboard then carries this visit's campaign tags (utm_*, ad click IDs) and
   the site that sent the visitor (egbe_ref), so the sign-up is credited to the visit that led to
   it. The first visit that brought any tag or referring site is also kept in a cookie for egbe.ai
   and its subdomains, together with the visitor ID. The dashboard reads it at sign-in, which also
   covers a founder whose agent opens the sign-in page, and a returning visitor's links fall back
   to it. Without consent links stay as they are and nothing is stored or read back. */
(function () {
  var COOKIE = "egbe_first_touch";
  var HANDOFF = "egbe_entry";
  var KEEP_FOR = 180 * 24 * 60 * 60; // seconds, as long as a consent choice
  var HANDOFF_AGE = 10 * 60 * 1000;
  var TAGS = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "gclid",
    "fbclid",
    "msclkid",
    "ttclid",
  ];
  var DASHBOARD = 'a[href^="https://dashboard.egbe.ai"]';
  var consented = false;
  var remembered = null;
  var rememberedConsentTime = null;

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

  function publicPath(path) {
    if (typeof path !== "string" || path.length > 200) return "";
    if (path === "/") return path;
    return /^\/(?:blog|start|agents|concepts|guides|infrastructure|events|reference)(?:\/[a-z][a-z0-9]*(?:-[a-z0-9]+)*)*\/?$/.test(path)
      ? path.replace(/\/$/, "") : "";
  }

  function canonicalEntryPath() {
    try {
      var canonical = new URL(document.querySelector('link[rel="canonical"]')?.href || "");
      var path = publicPath(canonical.pathname);
      return canonical.protocol === "https:" && ownHost(canonical.hostname) &&
        !canonical.search && !canonical.hash && path === publicPath(location.pathname) ? path : "";
    } catch (e) { return ""; }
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
    return consented && window.egbeAttributionDecision?.() !== "denied";
  }

  function canHandoff() {
    return mayUseAttribution() && window.egbeHasSharedAttributionConsent?.() === true;
  }

  function localFirstTouch() {
    return rememberedConsentTime === (window.egbeAttributionConsentTime?.() || null) && mayUseAttribution()
      ? remembered : null;
  }

  function incomingEntry() {
    if (!canHandoff() || location.hostname !== "docs.egbe.ai" || visit.egbe_ref) return null;
    try {
      var raw = new URLSearchParams(location.search).get(HANDOFF);
      if (!raw || raw.length > 450) return null;
      var entry = JSON.parse(raw);
      var now = Date.now();
      var seen = Date.parse(entry.seen_at);
      var landing = publicPath(entry.landing_path);
      var host = externalHost(entry.egbe_ref);
      if (!landing || !host || !(seen <= entry.sent_at && seen > now - KEEP_FOR * 1000) ||
        !Number.isSafeInteger(entry.sent_at) || entry.sent_at > now || now - entry.sent_at > HANDOFF_AGE) return null;
      return { landing_path: landing, egbe_ref: host, seen_at: new Date(seen).toISOString() };
    } catch (e) { return null; }
  }

  function stored() {
    if (!mayUseAttribution()) return null;
    try {
      var pair = document.cookie.split("; ").filter(function (part) {
        return part.indexOf(COOKIE + "=") === 0;
      })[0];
      if (!pair) return null;
      var touch = JSON.parse(decodeURIComponent(pair.slice(COOKIE.length + 1)));
      return touch && typeof touch === "object" ? touch : null;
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
  function store(touch) {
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
      COOKIE +
      "=" +
      encodeURIComponent(JSON.stringify(touch)) +
      domain +
      "; Path=/; Max-Age=" +
      left +
      "; SameSite=Lax" +
      secure;
  }

  var visit = thisVisit();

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
      TAGS.concat(["egbe_ref", HANDOFF]).forEach(function (name) {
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

  // Runs only after consent: keeps the first visit that brought any tag or referring site,
  // with the visitor ID, and lets later links fall back to it.
  window.egbeRememberTouch = function () {
    consented = true;
    try {
      var kept = stored();
      var first = kept || localFirstTouch() || incomingEntry();
      if (!first && !empty(visit)) {
        first = { ...visit, seen_at: new Date().toISOString() };
        var path = canonicalEntryPath();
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
        url = new URL(link.href);
      } else if (url.origin !== "https://docs.egbe.ai" || location.hostname === "docs.egbe.ai") {
        return;
      }

      url.searchParams.delete(HANDOFF);
      if (canHandoff()) {
        var first = stored() || localFirstTouch();
        var host = externalHost(first?.egbe_ref);
        var path = publicPath(first?.landing_path);
        if (host && path && Number.isFinite(Date.parse(first.seen_at))) {
          url.searchParams.set(HANDOFF, JSON.stringify({
            egbe_ref: host, landing_path: path, seen_at: first.seen_at, sent_at: Date.now(),
          }));
        }
      }
      if (link.href !== url.href) link.href = url.href;
    },
    true,
  );
})();
