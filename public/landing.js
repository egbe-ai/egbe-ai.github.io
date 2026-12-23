// A link to a FAQ answer opens it, so "No agent yet?" lands on the answer, not a closed row.
function openLinkedFaq() { var d = document.getElementById(location.hash.slice(1)); if (d && d.tagName === 'DETAILS') d.open = true; }
addEventListener('hashchange', openLinkedFaq); openLinkedFaq();
// A repeat click leaves the hash unchanged, so no hashchange fires: open on the click itself too.
addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    var d = a && document.getElementById(a.getAttribute('href').slice(1));
    if (d && d.tagName === 'DETAILS') d.open = true;
});

// "Connect your agent" on the first screen and in the closing section opens the list of agents under
// the button; agent-install.js copies the message and says so under the buttons.
document.querySelectorAll('.connect').forEach(function (wrap) {
    var connect = wrap.querySelector('.connect-open'), list = wrap.querySelector('.connect-list');
    var copied = document.getElementById(list.getAttribute('data-status'));
    function showList(on) { list.hidden = !on; connect.setAttribute('aria-expanded', on ? 'true' : 'false'); }
    connect.addEventListener('click', function () { showList(list.hidden); if (!list.hidden) copied.textContent = ''; });
    document.addEventListener('click', function (e) { if (!list.hidden && !wrap.contains(e.target)) showList(false); });
    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape' || list.hidden) return;
        showList(false);
        connect.focus({ preventScroll: true });
    });
    // Choosing a row closes the list; focus goes back to the button, not nowhere.
    list.addEventListener('click', function () { showList(false); connect.focus({ preventScroll: true }); });
    wrap.addEventListener('focusout', function (e) { if (e.relatedTarget && !wrap.contains(e.relatedTarget)) showList(false); });
});

// First-screen test: every tracked control on the first screen and in the closing section reports the version the visitor
// sees, and the version itself is reported once per page view. Umami arrives only after consent.
(function () {
    var root = document.documentElement, sent = false, tries = 0;
    function report() {
        if (sent || root.dataset.heroTest !== 'on') return;
        var version = root.dataset.hero;
        document.querySelectorAll('.hero [data-umami-event], .closing [data-umami-event]').forEach(function (el) { el.setAttribute('data-umami-event-variant', version); });
        if (!window.umami || !window.umami.track) return;
        sent = true;
        window.umami.track('hero_ab_exposure', { variant: version });
    }
    // Umami can arrive long after the page: a visitor may answer the consent banner late. Watch for a
    // minute from the load, and again from the moment the version is set.
    var timer;
    function watch() {
        report();
        tries = 0;
        clearInterval(timer);
        timer = setInterval(function () { report(); if (sent || ++tries > 120) clearInterval(timer); }, 500);
    }
    addEventListener('egbe:hero-test', watch);
    watch();
})();

// free growth scan: the card shows once the visitor is past "How it works", on every visit until they
// open the scan. Closing it, or choosing install, demo or sign-up instead, hides it for this visit only.
(function () {
    var card = document.getElementById('scan-card'), after = document.getElementById('product');
    var OPENED = 'egbe_scan_opened', HIDDEN = 'egbe_scan_card_hidden';
    var done = false;
    function flag(storage, key, set) {
        try { if (set) window[storage].setItem(key, '1'); return window[storage].getItem(key) === '1'; } catch (e) { return false; }
    }
    function hide() { done = true; card.hidden = true; }
    function check() {
        if (done || after.getBoundingClientRect().top > innerHeight * 0.6) return;
        done = true; card.hidden = false;
    }
    // The link says this page sent the visitor. A campaign that brought them here is passed on instead,
    // and only with consent: egbeDashboardUrl adds no tags without it.
    function keepCampaign(link) {
        if (!window.egbeDashboardUrl) return;
        var url = new URL(window.egbeDashboardUrl('https://scan.egbe.ai/'));
        url.searchParams.delete('egbe_ref');
        if (url.search) link.href = url.href;
    }

    function openScan(link) { keepCampaign(link); flag('localStorage', OPENED, true); hide(); }

    // Closed from the keyboard, the card gives focus back to where it came from.
    var cameFrom = null;
    card.addEventListener('focusin', function (e) { if (!card.contains(e.relatedTarget)) cameFrom = e.relatedTarget; });
    card.querySelector('.install-close').addEventListener('click', function (e) {
        flag('sessionStorage', HIDDEN, true); hide();
        if (e.detail) return; // a pointer, not the keyboard
        if (!cameFrom) { cameFrom = after; after.tabIndex = -1; }
        cameFrom.focus({ preventScroll: true });
    });
    // A middle click or "open in new tab" fires no click, so the link is ready before either.
    ['pointerdown', 'contextmenu'].forEach(function (type) {
        document.addEventListener(type, function (e) { var scan = e.target.closest('[data-scan-link]'); if (scan) keepCampaign(scan); });
    });
    document.addEventListener('auxclick', function (e) {
        var scan = e.button === 1 && e.target.closest('[data-scan-link]');
        if (scan) openScan(scan);
    });
    document.addEventListener('click', function (e) {
        var scan = e.target.closest('[data-scan-link]');
        if (scan) { openScan(scan); return; }
        if (e.target.closest('.connect, [data-install-open], a[href^="https://calendly.com"], a[href^="https://dashboard.egbe.ai"]')) {
            flag('sessionStorage', HIDDEN, true); hide();
        }
    });
    if (flag('localStorage', OPENED) || flag('sessionStorage', HIDDEN)) { done = true; return; }
    new IntersectionObserver(function (seen) {
        card.classList.toggle('at-footer', seen[seen.length - 1].isIntersecting);
    }).observe(document.querySelector('footer'));
    addEventListener('scroll', check, { passive: true });
    check();
})();
