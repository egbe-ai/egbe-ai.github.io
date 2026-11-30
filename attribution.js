/* Sign-up attribution. The dashboard records where a founder came from by reading its own
   URL at sign-up, so every link to it carries the visit's campaign tags and the site that
   sent the visitor here. Without consent nothing is stored: the tags and the referring site
   of the page being viewed are passed on and forgotten. With consent (see consent.js) the
   first visit's touch is kept, so a founder who comes back later is still credited to the
   campaign that first brought them. */
(function () {
  var STORE = "egbe_first_touch";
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
        ? new URL(document.referrer).hostname.replace(/^www\./, "")
        : "";
      // A move between egbe.ai pages says nothing about where the visitor came from.
      if (host && host !== location.hostname.replace(/^www\./, ""))
        touch.egbe_ref = host.slice(0, 200);
    } catch (e) {}
    return touch;
  }

  function stored() {
    try {
      var touch = JSON.parse(localStorage.getItem(STORE));
      return touch && typeof touch === "object" ? touch : null;
    } catch (e) {
      return null;
    }
  }

  var visit = thisVisit();
  var empty = function (touch) {
    return !touch || Object.keys(touch).length === 0;
  };
  var touch = function () {
    var first = stored();
    return empty(first) ? visit : first;
  };

  function tagged(href) {
    var chosen = touch();
    if (empty(chosen)) return href;
    try {
      var url = new URL(href);
      // A link that already names a campaign keeps it.
      if (
        TAGS.some(function (name) {
          return url.searchParams.has(name);
        })
      )
        return href;
      Object.keys(chosen).forEach(function (name) {
        url.searchParams.set(name, chosen[name]);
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

  // Runs only after consent; keeps the first visit that brought any touch at all.
  window.egbeRememberTouch = function () {
    try {
      if (empty(stored()) && !empty(visit))
        localStorage.setItem(STORE, JSON.stringify(visit));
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
