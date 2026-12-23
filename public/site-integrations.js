// Start the existing attribution and consent code in the original order.
// Tracking tags stay inert until consent.js decides whether to activate them.
(function () {
    var marker = /^#egbe-editorial=(editorial_[a-z0-9]{8,24})$/.exec(location.hash);
    if (location.hash === '#egbe-editorial' || location.hash.startsWith('#egbe-editorial=')) {
        // Strip the reserved fragment even when attribution fails to load.
        try { history.replaceState(history.state, '', location.pathname + location.search); }
        catch (error) { return; }
    }
    var attribution = document.createElement('script');
    attribution.src = '/attribution.js?v=10';
    var navigation = window.performance?.getEntriesByType('navigation')[0];
    var canonical = document.querySelector('link[rel="canonical"]');
    if (marker && location.origin === 'https://egbe.ai' && !location.search && canonical?.href === location.href &&
        navigation?.type === 'navigate' && navigation.name.split('#', 1)[0] === location.href &&
        navigation.redirectCount === 0 && Number.isFinite(performance.timeOrigin)) {
        attribution.dataset.egbeEditorial = JSON.stringify([marker[1], location.pathname, performance.timeOrigin]);
    }
    function startConsent() {
        var consent = document.createElement('script');
        consent.src = '/consent.js?v=4';
        document.head.appendChild(consent);
    }
    attribution.addEventListener('load', startConsent, { once: true });
    attribution.addEventListener('error', startConsent, { once: true });
    document.head.appendChild(attribution);
})();
