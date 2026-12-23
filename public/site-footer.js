// Server HTML always contains the complete directory. On small screens
// enhance the headings into controls, keeping all links reachable without JS.
(function () {
    const nav = document.querySelector('.egbe-footer nav');
    if (!nav) return;
    const compact = matchMedia('(max-width: 719px)');
    const buttons = nav.querySelectorAll('button[aria-controls]');
    function layout() {
        for (const button of buttons) {
            button.hidden = !compact.matches;
            const list = document.getElementById(button.getAttribute('aria-controls'));
            const expanded = !compact.matches || list.contains(document.activeElement);
            button.setAttribute('aria-expanded', String(expanded));
        }
    }
    for (const button of buttons) {
        button.addEventListener('click', () => {
            button.setAttribute('aria-expanded', String(button.getAttribute('aria-expanded') !== 'true'));
        });
    }
    layout();
    compact.addEventListener('change', layout);
})();
