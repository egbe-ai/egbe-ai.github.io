import Script from "next/script";

// First-party static markup. Keep these tags inert until /consent.js activates them.
// In particular, retain the native Umami onload handler when the tag is cloned.
const heldTags = String.raw`
<script type="text/plain" data-consent async src="https://www.googletagmanager.com/gtag/js?id=G-K4NHZYTGG6"></script>
<script type="text/plain" data-consent>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());

        gtag('config', 'G-K4NHZYTGG6');
    </script>
<script type="text/plain" data-consent>
        (function () {
            try {
                var VID_KEY = 'egbe_vid';
                var vid = localStorage.getItem(VID_KEY);
                if (!vid) {
                    vid = 'v_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
                    localStorage.setItem(VID_KEY, vid);
                }
                window.__egbeVid = vid;
                var addVid = function () {
                    document.querySelectorAll('a[href^="https://dashboard.egbe.ai"]').forEach(function (a) {
                        try {
                            var url = new URL(a.href);
                            url.searchParams.set('vid', vid);
                            a.href = url.toString();
                        } catch (e) {}
                    });
                };
                // consent can arrive long after the page has loaded
                if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addVid);
                else addVid();
            } catch (e) {}
        })();
    </script>
<script
        type="text/plain"
        data-consent
        async
        defer
        data-website-id="c716a650-f912-43f1-8b60-1b9b2ca53e78"
        src="https://analytics.hz.egbe.dev/script.js"
        onload="window.umami && window.umami.identify(window.__egbeVid)"
    ></script>
`;
const recording = String.raw`<script
        type="text/plain"
        data-consent
        defer
        data-website-id="c716a650-f912-43f1-8b60-1b9b2ca53e78"
        data-sample-rate="1"
        data-mask-level="moderate"
        data-max-duration="1800000"
        src="https://analytics.hz.egbe.dev/recorder.js"
    ></script>
`;
const attribution = String.raw`<script type="text/plain" data-consent>window.egbeRememberTouch && window.egbeRememberTouch();</script>
`;

export function SiteTracking({ recordSession = true }: { recordSession?: boolean }) {
  return (
    <>
      <div hidden aria-hidden="true" dangerouslySetInnerHTML={{ __html: heldTags + (recordSession ? recording : "") + attribution }} />
      <Script src="/site-integrations.js?v=10" strategy="afterInteractive" />
    </>
  );
}
