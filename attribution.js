/* Sign-up attribution, only with consent (see consent.js; outside the EEA/UK consent is assumed).
   Every link to the dashboard then carries this visit's campaign tags (utm_*, ad click IDs) and
   the site that sent the visitor (egbe_ref), so the sign-up is credited to the visit that led to
   it. The first visit that brought any tag or referring site is also kept in a cookie for egbe.ai
   and its subdomains, together with the visitor ID. The dashboard reads it at sign-in, which also
   covers a founder whose agent opens the sign-in page, and a returning visitor's links fall back
   to it. Without consent links stay as they are and nothing is stored or read back. */
(function () {
  var COOKIE = "egbe_first_touch";
  var KEEP_FOR = 180 * 24 * 60 * 60; // seconds, as long as a consent choice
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

  // Egbe's own sites (egbe.ai, docs, dashboard) never count as where a visitor came from.
  function ownHost(host) {
    return (
      host === "egbe.ai" ||
      /\.egbe\.ai$/.test(host) ||
      host === location.hostname
    );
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
      var host = document.referrer
        ? new URL(document.referrer).hostname
            .toLowerCase()
            .replace(/^www\./, "")
        : "";
      if (host && !ownHost(host)) touch.egbe_ref = host.slice(0, 200);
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

  function stored() {
    if (!consented) return null;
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
    try {
      var saved = JSON.parse(localStorage.getItem("egbe_consent"));
      if (saved && saved.choice === "granted" && saved.at) {
        var left = Math.floor(KEEP_FOR - (Date.now() - saved.at) / 1000);
        // An expired choice is not asked again outside the EEA/UK: consent is assumed there.
        if (left > 0) return Math.min(KEEP_FOR, left);
      }
    } catch (e) {}
    return KEEP_FOR;
  }

  // `exp` (epoch ms) is set when the first touch is kept, so rewriting the
  // cookie (to add the visitor ID) never extends its life.
  function store(touch) {
    var left = consentLeft();
    if (typeof touch.exp === "number") left = Math.min(left, Math.floor((touch.exp - Date.now()) / 1000));
    else touch.exp = Date.now() + left * 1000;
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
      TAGS.concat(["egbe_ref"]).forEach(function (name) {
        url.searchParams.delete(name);
      });
      return url.toString();
    } catch (e) {
      return href;
    }
  }

  function tagged(href) {
    if (!consented) return untagged(href);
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
    var href = tagged(link.href);
    if (href !== link.href) link.href = href;
  }

  // For pages that send the visitor on by script instead of a link.
  window.egbeDashboardUrl = tagged;

  function tagAll() {
    document.querySelectorAll(DASHBOARD).forEach(tag);
  }

  // Runs only after consent: keeps the first visit that brought any tag or referring site,
  // with the visitor ID, and lets later links fall back to it.
  window.egbeRememberTouch = function () {
    consented = true;
    try {
      var vid = (localStorage.getItem("egbe_vid") || "").slice(0, 120);
      var kept = stored();
      if (empty(kept) && !empty(visit)) {
        var first = {};
        Object.keys(visit).forEach(function (name) {
          first[name] = visit[name];
        });
        if (vid) first.vid = vid;
        first.seen_at = new Date().toISOString();
        store(first);
      } else if (!empty(kept) && !kept.vid && vid) {
        // First kept on a page without the visitor ID: add it once it exists.
        kept.vid = vid;
        store(kept);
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
      var link = event.target.closest && event.target.closest(DASHBOARD);
      if (link) tag(link);
    },
    true,
  );
})();
