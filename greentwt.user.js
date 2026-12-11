
// ==UserScript==
// @name         greentwt
// @version      0.1
// @description  make things green
// @updateURL    https://github.com/kate-x3/greentwt/greentwt.user.js
// @downloadURL  https://github.com/kate-x3/greentwt/greentwt.user.js
// @icon         
// @namespace    https://twitter.com/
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
           VERIFIED BADGE
        ============================== */

        /* Verified badge icon */
        svg use[href="#icon-verified-premium-color"] ~ path,
        svg:has(use[href="#icon-verified-premium-color"]) path {
            fill: #00BA7C !important;
        }

    `);
})();
