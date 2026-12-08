// Mobile-only helpers for the iSLU Portal. Loaded with `defer` on every page.
(function () {
    'use strict';

    // Keep --header-height in sync so fixed-position dropdowns sit right
    // below the real header on every page and viewport size.
    function updateHeaderHeight() {
        var header = document.querySelector('header');
        if (header) {
            document.documentElement.style.setProperty(
                '--header-height', header.offsetHeight + 'px'
            );
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', updateHeaderHeight);
    } else {
        updateHeaderHeight();
    }
    window.addEventListener('resize', updateHeaderHeight);
    window.addEventListener('load', updateHeaderHeight);
})();
