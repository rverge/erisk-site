/* ==========================================================================
   eRisk — landing page script
   File: assets/js/landing.js
   Used by: index.html at the root of the site.

   WHAT THIS SCRIPT DOES (two small jobs, nothing else)
   1. Sets the delay of each tagline word so the words slide in one after
      another instead of all at once.
   2. Looks at the visitor's browser language and highlights the matching
      button (French, English or Spanish). It does not redirect (assets/js/redirect.js does that): the visitor
      always chooses by clicking.

   WHAT THIS SCRIPT DOES NOT DO
   - It sends nothing anywhere, stores nothing (no cookies, no local
     storage) and loads nothing from other websites.
   - If this script fails or is blocked, the page still works: the three
     language buttons are ordinary links.

   SECURITY NOTES
   - The page's Content-Security-Policy only allows scripts from this site,
     and this is the only script.
   - The one value taken from the visitor's browser (its language code) is
     compared against a fixed list below. Only a value from that list is ever
     used, so nothing the browser reports can alter the page in another way.
   ========================================================================== */

(function () {
  'use strict';   // strict mode: the browser reports common coding mistakes

  /* ------------------------------------------------------------------------
     1. TAGLINE TIMING (all values in seconds)
     ------------------------------------------------------------------------ */
  var START     = 4.0;   // when the first tagline word appears (after the logo has dropped and moved)
  var LINE_STEP = 0.9;   // pause between one tagline line and the next
  var WORD_STEP = 0.1;   // pause between words within a line

  // For every tagline line (l = 0, 1, 2, ...) and every word in it (w = 0, 1, ...),
  // compute when its slide-in animation should begin.
  document.querySelectorAll('.tagline').forEach(function (line, l) {
    line.querySelectorAll('.word').forEach(function (word, w) {
      word.style.animationDelay = (START + l * LINE_STEP + w * WORD_STEP) + 's';
    });
  });

  /* ------------------------------------------------------------------------
     2. SUGGESTED LANGUAGE
     ------------------------------------------------------------------------ */
  var SUPPORTED = ['fr', 'en', 'es'];   // the only languages the site offers
  var FALLBACK  = 'en';                 // used when the browser language is anything else

  // Browsers list the visitor's languages in order of preference,
  // for example ["es-MX", "es", "en-US"]. Older browsers give a single value.
  var preferred = (navigator.languages && navigator.languages.length)
    ? navigator.languages
    : [navigator.language || ''];

  // Take the first preference whose first two letters match a supported language.
  var suggested = FALLBACK;
  for (var i = 0; i < preferred.length; i++) {
    var code = String(preferred[i]).slice(0, 2).toLowerCase();   // "es-MX" becomes "es"
    if (SUPPORTED.indexOf(code) !== -1) {
      suggested = code;
      break;
    }
  }

  // Highlight the matching button. "suggested" is always one of the three
  // codes above, so this lookup is safe.
  var button = document.querySelector('.choose__link[hreflang="' + suggested + '"]');
  if (button) {
    button.classList.add('is-suggested');
  }
})();
