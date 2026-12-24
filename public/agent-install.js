// "Connect your agent": one list of agents, in this window and under the homepage buttons.
// The native dialog handles Escape and keeps focus inside while it is open.
(function () {
    var pop = document.getElementById('install-pop'), hint = document.getElementById('install-hint');
    var msg = document.getElementById('install-msg');
    function resetFeedback() {
        hint.textContent = '';
        var sel = getSelection();
        if (msg.contains(sel.anchorNode)) sel.removeAllRanges();
        msg.hidden = true;
    }
    function show(closed) {
        resetFeedback();
        pop.showModal();
        pop.scrollTop = 0;
        pop.querySelector('.agent-rows > *').focus({ preventScroll: true });
        pop.addEventListener('close', closed, { once: true });
    }
    document.querySelectorAll('[data-install-open]').forEach(function (trigger) {
        trigger.addEventListener('click', function (e) {
            if (!pop.showModal) return;
            e.preventDefault();
            var menu = trigger.closest('header details');
            var drawer = menu && menu.closest('header').querySelector('.egbe-toggle');
            var returnTo = menu ? menu.querySelector('summary') : trigger;
            trigger.setAttribute('aria-expanded', 'true');
            show(function () {
                trigger.setAttribute('aria-expanded', 'false');
                var target = drawer && drawer.getClientRects().length ? drawer.querySelector('summary') : returnTo;
                target.focus({ preventScroll: true });
            });
        });
    });
    pop.querySelector('.install-close').addEventListener('click', function () { pop.close(); });
    pop.addEventListener('click', function (e) {
        // Backdrop clicks target the dialog, just like clicks on its padding.
        if (e.target !== pop) return;
        var r = pop.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) pop.close();
    });
    // Without clipboard access the window shows the message, selected for copying by hand.
    function select() {
        msg.hidden = false;
        msg.scrollTop = 0;
        var r = document.createRange(), sel = getSelection();
        r.selectNodeContents(msg);
        sel.removeAllRanges();
        sel.addRange(r);
        hint.textContent = 'Message selected. Use your browser or keyboard to copy it.';
    }
    function copy(text, done, failed) {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, failed); else failed();
    }
    document.querySelectorAll('.agent-rows').forEach(function (rows) {
        var inside = pop.contains(rows), status = document.getElementById(rows.getAttribute('data-status'));
        function say(lead, rest, failed) {
            var b = document.createElement('b');
            b.textContent = lead;
            status.replaceChildren(b, rest);
            status.classList.toggle('is-plain', !!failed); // no "done" mark when nothing was copied
        }
        rows.addEventListener('click', function (e) {
            var row = e.target.closest('[data-agent], [data-copy-link]');
            if (!row) return; // Claude and the setup guides open in a new tab
            if (inside) resetFeedback();
            // An AI app takes the connector address, not the message.
            var link = row.getAttribute('data-copy-link');
            if (link) {
                copy(link, function () { say('Link copied.', ' Add it as a connector in your AI app.'); },
                    function () { say(link, ' Add this link as a connector in your AI app.', true); });
                return;
            }
            var name = row.getAttribute('data-agent');
            copy(msg.textContent, function () {
                say('Message copied.', name === 'OpenClaw' ? ' For chat-only OpenClaw, get a connection code in Egbe Dashboard.' : ' Paste it into your AI agent.');
            }, function () {
                if (inside) { select(); return; }
                if (!pop.showModal) return;
                var opener = document.querySelector('[aria-controls="' + rows.id + '"]');
                show(function () { opener.focus({ preventScroll: true }); });
                select();
            });
        });
    });
})();
