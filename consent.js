/* Cookie consent for visitors in the EEA and the UK.
   GitHub Pages can't see a visitor's country, so the browser's time zone stands in for it:
   no third-party lookup, and the answer is known before any tracker loads. A zone we can't
   read counts as inside the region.
   Trackers sit in each page as <script type="text/plain" data-consent> and only run from
   here, so this file goes after them in <head>. A decline is respected in any time zone. */
(function () {
    var KEY = 'egbe_consent';
    var SHARED_KEY = 'egbe_attribution_consent';
    var REFUSAL_KEY = 'egbe_attribution_refusal';
    var KEEP_FOR = 180 * 24 * 60 * 60 * 1000; // ask again after about six months
    var attributionOnly = document.currentScript?.hasAttribute('data-egbe-attribution-only');
    var settingsOnly = document.currentScript?.hasAttribute('data-egbe-settings-only');
    var ZONES = [
        // EU, with its outermost regions
        'Africa/Ceuta', 'America/Cayenne', 'America/Guadeloupe', 'America/Marigot', 'America/Martinique',
        'Asia/Famagusta', 'Asia/Nicosia', 'Atlantic/Azores', 'Atlantic/Canary', 'Atlantic/Madeira', 'Eire',
        'Europe/Amsterdam', 'Europe/Athens', 'Europe/Berlin', 'Europe/Bratislava', 'Europe/Brussels',
        'Europe/Bucharest', 'Europe/Budapest', 'Europe/Busingen', 'Europe/Copenhagen', 'Europe/Dublin',
        'Europe/Helsinki', 'Europe/Lisbon', 'Europe/Ljubljana', 'Europe/Luxembourg', 'Europe/Madrid',
        'Europe/Malta', 'Europe/Mariehamn', 'Europe/Nicosia', 'Europe/Paris', 'Europe/Prague', 'Europe/Riga',
        'Europe/Rome', 'Europe/Sofia', 'Europe/Stockholm', 'Europe/Tallinn', 'Europe/Vienna', 'Europe/Vilnius',
        'Europe/Warsaw', 'Europe/Zagreb', 'Indian/Mayotte', 'Indian/Reunion', 'Poland', 'Portugal',
        // rest of the EEA
        'Arctic/Longyearbyen', 'Atlantic/Reykjavik', 'Europe/Oslo', 'Europe/Vaduz', 'Iceland',
        // UK, with the Crown Dependencies and Gibraltar
        'Europe/Belfast', 'Europe/Gibraltar', 'Europe/Guernsey', 'Europe/Isle_of_Man', 'Europe/Jersey',
        'Europe/London', 'GB', 'GB-Eire'
    ];
    var STYLES =
        '#egbe-consent { position: fixed; z-index: 1000; left: 16px; bottom: max(16px, env(safe-area-inset-bottom));' +
        ' width: 380px; max-width: calc(100vw - 32px); padding: 20px; border: 1px solid #E3E5EE; border-radius: 24px;' +
        ' background: #fff; color: #54566B; font: 400 0.9375rem/1.5 Figtree, "Helvetica Neue", Helvetica, Arial, sans-serif;' +
        ' box-shadow: 0 1px 2px rgba(27, 28, 46, 0.05), 0 26px 52px -26px rgba(27, 28, 46, 0.4); }' +
        '#egbe-consent, #egbe-consent * { box-sizing: border-box; }' +
        '#egbe-consent p { margin: 0; }' +
        '#egbe-consent a { color: #4153D4; }' +
        '#egbe-consent .choices { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 16px; }' +
        '#egbe-consent button { min-height: 44px; padding: 0 16px; border: 0; border-radius: 999px; background: #ECEEFD;' +
        ' color: #4153D4; font: inherit; font-weight: 500; cursor: pointer; }' +
        '#egbe-consent button:hover { background: #5266EB; color: #fff; }' +
        '#egbe-consent :focus-visible { outline: 2px solid #5266EB; outline-offset: 3px; }';

    var running = false;
    var pageDecision = null;

    function inRegion() {
        try {
            var zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
            return !zone || ZONES.indexOf(zone) !== -1;
        } catch (e) {
            return true;
        }
    }

    function validDecision(saved) {
        return saved && (saved.choice === 'granted' || saved.choice === 'denied') &&
            Number.isSafeInteger(saved.at) && saved.at <= Date.now() && Date.now() - saved.at < KEEP_FOR
            ? saved : null;
    }

    // At equal timestamps, a refusal always takes precedence.
    function latest(first, second) {
        return !second || (first && (first.at > second.at ||
            (first.at === second.at && first.choice === 'denied'))) ? first : second;
    }

    function storedDecision(storage) {
        try {
            return validDecision(JSON.parse(window[storage].getItem(KEY)));
        } catch (e) {
            return null;
        }
    }

    function localDecision() {
        return latest(pageDecision, latest(storedDecision('localStorage'), storedDecision('sessionStorage')));
    }

    function cookieDecision(key) {
        try {
            var pair = document.cookie.split(/;\s*/).find(function (entry) {
                return entry.indexOf(key + '=') === 0;
            });
            var parts = pair?.slice(key.length + 1).split('.');
            return parts?.length === 2 ? validDecision({ choice: parts[0], at: Number(parts[1]) }) : null;
        } catch (e) { return null; }
    }

    function sharedDecision() {
        return cookieDecision(SHARED_KEY);
    }

    function writeDecisionCookie(key, decision) {
        if (!/(^|\.)egbe\.ai$/.test(location.hostname) || location.protocol !== 'https:') return;
        try {
            var seconds = Math.floor((decision.at + KEEP_FOR - Date.now()) / 1000);
            if (seconds > 0) document.cookie = key + '=' + decision.choice + '.' + decision.at +
                '; Domain=egbe.ai; Path=/; Max-Age=' + seconds + '; SameSite=Lax; Secure';
        } catch (e) {}
    }

    function rememberRefusal(decision) {
        var retained = cookieDecision(REFUSAL_KEY);
        if (retained?.choice === 'denied' && retained.at >= decision.at) return true;
        writeDecisionCookie(REFUSAL_KEY, decision);
        retained = cookieDecision(REFUSAL_KEY);
        return retained?.choice === 'denied' && retained.at >= decision.at;
    }

    function saveSharedDecision(decision) {
        var previous = sharedDecision();
        if (decision.choice === 'denied') rememberRefusal(decision);
        // A referral grant can replace a legacy denial only after the refusal has its own durable record.
        if (decision.choice === 'granted' && previous?.choice === 'denied' && !rememberRefusal(previous)) return;
        writeDecisionCookie(SHARED_KEY, decision);
    }

    function savedChoice() {
        return latest(localDecision(), sharedDecision());
    }

    function refusedAt() {
        return [localDecision(), sharedDecision(), cookieDecision(REFUSAL_KEY)].reduce(function (at, decision) {
            return decision?.choice === 'denied' ? Math.max(at, decision.at) : at;
        }, 0);
    }

    function websiteTrackingAllowed() {
        var local = localDecision();
        if (local) return local.choice === 'granted' && local.at > refusedAt();
        return !inRegion() && !sharedDecision() && !refusedAt();
    }

    if (!attributionOnly) window.egbeWebsiteTrackingAllowed = websiteTrackingAllowed;
    window.egbeLatestAttributionRefusalTime = refusedAt;

    window.egbeAttributionDecision = function () {
        return savedChoice()?.choice || null;
    };

    window.egbeAttributionConsentTime = function () {
        return savedChoice()?.at || null;
    };

    window.egbeHasSharedAttributionConsent = function () {
        return sharedDecision()?.choice === 'granted' && savedChoice()?.choice === 'granted';
    };

    var startedAttributionGrant = null;
    window.egbeStartedAttributionGrant = function () {
        return startedAttributionGrant !== null && startedAttributionGrant === window.egbeAttributionConsentTime();
    };

    function saveChoice(choice) {
        var previous = savedChoice();
        var decision = { choice: choice, at: Date.now() };
        if (choice === 'granted' && previous?.choice !== 'granted') startedAttributionGrant = decision.at;
        pageDecision = decision;
        try {
            localStorage.setItem(KEY, JSON.stringify(decision));
            try { sessionStorage.removeItem(KEY); } catch (e) {}
        } catch (e) {
            try { sessionStorage.setItem(KEY, JSON.stringify(decision)); } catch (e) {}
        }
        saveSharedDecision(decision);
    }

    // Scripts only execute when created by script, so each held tag is swapped for a live copy.
    function runTrackers() {
        if (running) return;
        running = true;
        document.querySelectorAll('script[type="text/plain"][data-consent]').forEach(function (held) {
            var script = document.createElement('script');
            Array.prototype.forEach.call(held.attributes, function (attr) {
                if (attr.name !== 'type' && attr.name !== 'data-consent') script.setAttribute(attr.name, attr.value);
            });
            script.async = held.hasAttribute('async');
            script.text = held.text;
            held.parentNode.replaceChild(script, held);
        });
    }

    function clearTraces() {
        try {
            localStorage.removeItem('egbe_vid');
            localStorage.removeItem('egbe_first_touch');
            localStorage.removeItem('egbe_hero_ab'); // the homepage first-screen test
        } catch (e) {}
        // attribution.js and the homepage first-screen test keep these cookies shared across egbe.ai subdomains.
        ['egbe_first_touch', 'egbe_first_public_entry', 'egbe_hero_ab'].forEach(function (name) {
            document.cookie = name + '=; Max-Age=0; path=/';
            document.cookie = name + '=; Max-Age=0; path=/; domain=.egbe.ai';
        });
        document.cookie.split('; ').forEach(function (pair) {
            var name = pair.split('=')[0];
            if (name.indexOf('_ga') !== 0) return;
            document.cookie = name + '=; Max-Age=0; path=/';
            document.cookie = name + '=; Max-Age=0; path=/; domain=.' + location.hostname;
        });
    }

    function choose(choice) {
        saveChoice(choice);
        if (choice === 'denied') clearTraces();
        applyChoice();
    }

    function applyChoice() {
        if (settingsOnly) return;
        var allowed = attributionOnly ? savedChoice()?.choice === 'granted' : websiteTrackingAllowed();
        if (allowed) { runTrackers(); return; }
        // The homepage first-screen test runs only with trackers; without them its buttons need not wait.
        var root = document.documentElement;
        if (root.dataset.hero === 'pending') root.dataset.hero = 'a';
        if (running) location.reload(); // trackers already on this page can only stop with it
    }

    function showBanner(opener) {
        if (document.getElementById('egbe-consent')) return;
        if (!document.getElementById('egbe-consent-styles')) {
            var styles = document.createElement('style');
            styles.id = 'egbe-consent-styles';
            styles.textContent = STYLES;
            document.head.appendChild(styles);
        }
        var box = document.createElement('div');
        box.id = 'egbe-consent';
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-labelledby', 'egbe-consent-text');
        box.innerHTML =
            '<p id="egbe-consent-text">' + (attributionOnly
                ? 'Allow Egbe to remember how you found these docs when you sign in? '
                : 'We use analytics and session recordings to improve this site. ') +
            '<a href="https://egbe.ai/privacy/">Privacy Policy</a></p>' +
            '<div class="choices">' +
            '<button type="button" data-choice="granted">Accept</button>' +
            '<button type="button" data-choice="denied">Decline</button>' +
            '</div>';
        box.addEventListener('click', function (event) {
            var choice = event.target.getAttribute('data-choice');
            if (!choice) return;
            box.remove();
            if (opener) opener.focus();
            choose(choice);
        });
        document.body.appendChild(box);
        if (opener) box.querySelector('button').focus();
    }

    function onPageReady() {
        var choice = attributionOnly ? savedChoice()?.choice : localDecision()?.choice;
        if (!attributionOnly && !choice && websiteTrackingAllowed()) return;
        document.querySelectorAll('[data-consent-settings]').forEach(function (link) {
            link.hidden = false;
        });
        if (settingsOnly) return;
        if (!choice || (!attributionOnly && choice === 'granted' && !websiteTrackingAllowed())) showBanner();
    }

    // On pages without tracking, offer the same settings on request only.
    if (!settingsOnly) {
        var decision = savedChoice();
        var shared = sharedDecision();
        if (decision && (decision.at !== shared?.at || decision.choice !== shared?.choice)) saveSharedDecision(decision);
        if (decision?.choice === 'denied') clearTraces();
        applyChoice();

        window.addEventListener('pageshow', applyChoice);
        window.addEventListener('storage', function (event) {
            if (event.key === KEY || event.key === null) applyChoice();
        });
        document.addEventListener('visibilitychange', function () {
            if (!document.hidden) applyChoice();
        });
    }
    document.addEventListener('click', function (event) {
        var link = event.target.closest('[data-consent-settings]');
        if (!link) return;
        event.preventDefault();
        showBanner(link);
    });
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', onPageReady);
    else onPageReady();
})();
