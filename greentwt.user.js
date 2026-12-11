// ==UserScript==
// @name         greentwt
// @version      1.1
// @description  make things green
// @author       kate-x3
// @license      The Unlicense
// @updateURL    https://github.com/kate-x3/greentwt/greentwt.user.js
// @downloadURL  https://github.com/kate-x3/greentwt/greentwt.user.js
// @icon         https://raw.githubusercontent.com/kate-x3/greentwt/refs/heads/main/Favicon.png
// @match        https://x.com/*
// @match        https://twitter.com/*
// @run-at       document-start
// @grant        GM_addStyle
// ==/UserScript==

(function () {
    'use strict';

    GM_addStyle(`
        /* ==============================
           LIKE BUTTON
        ============================== */

        /* Liked state */
        [data-engagement-action="like"] button[aria-pressed="true"] {
            color: #00BA7C !important;
        }

        /* Hover: liked and unliked */
        [data-engagement-action="like"] button:hover {
            color: #00BA7C !important;
        }

        /* Hover background */
        [data-engagement-action="like"] button:hover .x-engagement-pill::before {
            background-color: rgba(0, 186, 124, 0.1) !important;
        }

        /* ==============================
           NOTIFICATION LIKE ICON
        ============================== */

        svg[data-icon="icon-heart-fill"].text-magenta-500 {
            color: #00BA7C !important;
        }

        /* ==============================
           UNREAD NOTIFICATION HIGHLIGHT
        ============================== */

        /* UNREAD NOTIFICATION HIGHLIGHT */
        [class~="group/entry"][class~="before:opacity-100"]::before {
            background-color: rgba(0, 186, 124, 0.18) !important;
            opacity: 1 !important;
        }
    `);

    /* ==============================
       VERIFIED BADGE
    ============================== */

    function updateVerifiedBadges() {
        const symbol = document.querySelector(
            '#icon-verified-premium-color'
        );

        if (symbol) {
            symbol.querySelectorAll('path').forEach(path => {
                path.style.setProperty('fill', '#00BA7C', 'important');
            });
        }
    }

    const observer = new MutationObserver(updateVerifiedBadges);

    observer.observe(document.documentElement, {
        childList: true,
        subtree: true
    });

    updateVerifiedBadges();

})();
