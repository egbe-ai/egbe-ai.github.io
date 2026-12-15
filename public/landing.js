// A link to a FAQ answer opens it, so "No agent yet?" lands on the answer, not a closed row.
function openLinkedFaq() { var d = document.getElementById(location.hash.slice(1)); if (d && d.tagName === 'DETAILS') d.open = true; }
addEventListener('hashchange', openLinkedFaq); openLinkedFaq();
// A repeat click leaves the hash unchanged, so no hashchange fires: open on the click itself too.
addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    var d = a && document.getElementById(a.getAttribute('href').slice(1));
    if (d && d.tagName === 'DETAILS') d.open = true;
});

// The native dialog handles Escape and keeps focus inside while it is open.
(function () {
    var pop = document.getElementById('install-pop'), hint = document.getElementById('install-hint');
    var msg = document.getElementById('install-msg'), copy = document.getElementById('install-copy');
    var copyTimer;
    function resetFeedback() {
        clearTimeout(copyTimer);
        copy.textContent = 'Copy message';
        hint.textContent = '';
        var sel = getSelection();
        if (msg.contains(sel.anchorNode)) sel.removeAllRanges();
    }
    document.querySelectorAll('#install-open, [data-install-open]').forEach(function (trigger) {
        trigger.addEventListener('click', function (e) {
            e.preventDefault();
            trigger.setAttribute('aria-expanded', 'true');
            resetFeedback();
            pop.showModal();
            pop.scrollTop = msg.scrollTop = 0;
            copy.focus({ preventScroll: true });
            pop.addEventListener('close', function () {
                trigger.setAttribute('aria-expanded', 'false');
                trigger.focus({ preventScroll: true });
            }, { once: true });
        });
    });
    pop.querySelector('.install-close').addEventListener('click', function () { pop.close(); });
    pop.addEventListener('click', function (e) {
        // Backdrop clicks target the dialog, just like clicks on its padding.
        if (e.target !== pop) return;
        var r = pop.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) pop.close();
    });
    function copyMessage(done) {
        resetFeedback();
        function select() {
            var r = document.createRange(), sel = getSelection();
            r.selectNodeContents(msg);
            sel.removeAllRanges();
            sel.addRange(r);
            hint.textContent = 'Message selected. Use your browser or keyboard to copy it.';
        }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(msg.textContent).then(done, select); else select();
    }
    copy.addEventListener('click', function () {
        copyMessage(function () {
            copy.textContent = 'Copied';
            copyTimer = setTimeout(function () { copy.textContent = 'Copy message'; }, 1600);
        });
    });
    pop.querySelectorAll('.send-tile[data-agent]').forEach(function (tile) {
        tile.addEventListener('click', function () {
            var name = tile.getAttribute('data-agent');
            copyMessage(function () {
                hint.textContent = name === 'OpenClaw' ? 'Message copied. Sign in through the OpenClaw browser dashboard, or get an Egbe Dashboard connection code for your business if you use OpenClaw only in chat.'
                    : 'Message copied. Paste it into ' + name + ' in your project folder.';
            });
        });
    });
})();

// nav hairline once the page has scrolled
(function () {
    var nav = document.getElementById('nav');
    var onScroll = function () { nav.classList.toggle('is-stuck', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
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
        if (e.target.closest('#install-open, [data-install-open], a[href^="https://calendly.com"], a[href^="https://dashboard.egbe.ai"]')) {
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
