// Start the existing attribution and consent code in the original order.
// Tracking tags stay inert until consent.js decides whether to activate them.
(function () {
    var attribution = document.createElement('script');
    attribution.src = '/attribution.js?v=4';
    function startConsent() {
        var consent = document.createElement('script');
        consent.src = '/consent.js?v=4';
        document.head.appendChild(consent);
    }
    attribution.addEventListener('load', startConsent, { once: true });
    attribution.addEventListener('error', startConsent, { once: true });
    document.head.appendChild(attribution);
})();
