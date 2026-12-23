// The native dialog handles Escape and keeps focus inside while it is open.
(function () {
    var pop = document.getElementById('install-pop'), hint = document.getElementById('install-hint');
    var msg = document.getElementById('install-msg'), copy = document.getElementById('install-copy');
    var copyTimer, copyLabel = copy.textContent;
    function resetFeedback() {
        clearTimeout(copyTimer);
        copy.textContent = copyLabel;
        hint.textContent = '';
        var sel = getSelection();
        if (msg.contains(sel.anchorNode)) sel.removeAllRanges();
    }
    document.querySelectorAll('#install-open, [data-install-open]').forEach(function (trigger) {
        trigger.addEventListener('click', function (e) {
            if (!pop.showModal) return;
            e.preventDefault();
            var menu = trigger.closest('header details');
            var drawer = menu && menu.closest('header').querySelector('.egbe-toggle');
            var returnTo = menu ? menu.querySelector('summary') : trigger;
            trigger.setAttribute('aria-expanded', 'true');
            resetFeedback();
            pop.showModal();
            pop.scrollTop = msg.scrollTop = 0;
            copy.focus({ preventScroll: true });
            pop.addEventListener('close', function () {
                trigger.setAttribute('aria-expanded', 'false');
                var target = drawer && drawer.getClientRects().length ? drawer.querySelector('summary') : returnTo;
                target.focus({ preventScroll: true });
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
            copyTimer = setTimeout(function () { copy.textContent = copyLabel; }, 1600);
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
