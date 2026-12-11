// A link to a FAQ answer opens it, so "No agent yet?" lands on the answer, not a closed row.
function openLinkedFaq() { var d = document.getElementById(location.hash.slice(1)); if (d && d.tagName === 'DETAILS') d.open = true; }
addEventListener('hashchange', openLinkedFaq); openLinkedFaq();
// A repeat click leaves the hash unchanged, so no hashchange fires: open on the click itself too.
addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    var d = a && document.getElementById(a.getAttribute('href').slice(1));
    if (d && d.tagName === 'DETAILS') d.open = true;
});

// install with your agent: the popover opens from the hero (or a link with data-install-open),
// closes on Esc, outside click or ×; Copy puts the message on the clipboard
(function () {
    var open = document.getElementById('install-open'), pop = document.getElementById('install-pop');
    var msg = document.getElementById('install-msg'), copy = document.getElementById('install-copy');
    function place() {
        var r = open.getBoundingClientRect(), w = pop.offsetWidth, doc = document.documentElement.clientWidth;
        var left = Math.min(Math.max(16, r.left + r.width / 2 - w / 2), doc - w - 16);
        pop.style.left = left + scrollX + 'px'; pop.style.top = r.bottom + scrollY + 12 + 'px';
    }
    function show(on) {
        pop.hidden = !on; open.setAttribute('aria-expanded', on ? 'true' : 'false');
        if (on) { place(); copy.focus({ preventScroll: true }); }
    }
    addEventListener('resize', function () { if (!pop.hidden) place(); });
    open.addEventListener('click', function () { show(pop.hidden); });
    pop.querySelector('.install-close').addEventListener('click', function () { show(false); open.focus(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) { show(false); open.focus(); } });
    document.addEventListener('click', function (e) { if (!pop.hidden && !pop.contains(e.target) && e.target !== open && !e.target.closest('[data-install-open]')) show(false); });
    document.querySelectorAll('[data-install-open]').forEach(function (a) {
        a.addEventListener('click', function (e) { e.preventDefault(); scrollTo({ top: 0, behavior: 'instant' }); show(true); });
    });
    var hint = document.getElementById('install-hint');
    function copyMessage(done) {
        var select = function () { var r = document.createRange(); r.selectNodeContents(msg); var sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(msg.textContent).then(done, select); else select();
    }
    copy.addEventListener('click', function () {
        copyMessage(function () { copy.textContent = 'Copied'; setTimeout(function () { copy.textContent = 'Copy message'; }, 1600); });
    });
    pop.querySelectorAll('.send-tile[data-agent]').forEach(function (tile) {
        tile.addEventListener('click', function () {
            var name = tile.getAttribute('data-agent');
            copyMessage(function () {
                hint.textContent = name === 'OpenClaw' ? 'Message copied. Send it to OpenClaw in any of its chats.'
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
