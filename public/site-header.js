// The same markup and native disclosures work on React and standalone pages.
(function () {
    const header = document.querySelector('.egbe-header');
    if (!header) return;
    const nav = header.querySelector('.egbe-nav');
    const toggle = nav.querySelector('.egbe-toggle');
    const solutions = nav.querySelector('.egbe-solutions');
    const links = nav.querySelector('.egbe-links');

    function close() {
        solutions.open = false;
        toggle.open = false;
    }

    function dismiss(event) {
        if (!nav.contains(event.target)) close();
        else if (!solutions.contains(event.target)) solutions.open = false;
    }

    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape') return;
        const open = solutions.open ? solutions : toggle;
        if (!open.open) return;
        open.open = false;
        open.querySelector('summary').focus({ preventScroll: true });
    });
    toggle.addEventListener('toggle', function () {
        if (!toggle.open) solutions.open = false;
        else links.scrollTop = 0;
    });
    solutions.addEventListener('toggle', function () {
        if (solutions.open) {
            solutions.querySelector('.egbe-panel').scrollTop = 0;
            links.scrollTop = 0;
        }
    });
    links.addEventListener('click', function (event) {
        if (event.target.closest('a, button')) close();
    });
    window.matchMedia('(max-width: 999px)').addEventListener('change', close);
    window.addEventListener('pagehide', close);

    // Keep native hash navigation, including history, query parameters and reduced motion.
    if (header.dataset.section !== 'home') return;
    const items = Array.from(nav.querySelectorAll('.egbe-sections a'), link => ({
        link, section: document.getElementById(link.hash.slice(1))
    })).filter(item => item.section);
    let active;
    function highlight() {
        const marker = header.offsetHeight + Math.min(140, window.innerHeight * .24);
        const current = items.find(({ section }) => {
            const box = section.getBoundingClientRect();
            return box.top <= marker && box.bottom > marker;
        });
        if (current === active) return;
        if (active) active.link.removeAttribute('aria-current');
        if (current) current.link.setAttribute('aria-current', 'location');
        active = current;
    }
    window.addEventListener('scroll', highlight, { passive: true });
    window.addEventListener('resize', highlight);
    window.addEventListener('pageshow', highlight);
    highlight();
})();
