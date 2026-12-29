/* ==========================================================================
   eRisk — language redirect
   File: assets/js/redirect.js
   Used by: index.html at the root of the site (loaded first, before anything is drawn).

   WHAT THIS SCRIPT DOES
   When a visitor arrives at the root address (erisk.ca), it reads the
   languages set in the visitor's browser and sends the visitor straight to
   the French, English or Spanish home page. The country part is ignored:
   fr-CA, fr-FR, fr-BE all count as French; es-ES and es-MX as Spanish; en-CA
   and en-GB as English. Any other language leads to English.

   WHAT THIS SCRIPT DOES NOT DO
   - It sends nothing anywhere, stores nothing (no cookies, no local storage)
     and loads nothing from other websites.
   - If it fails or is blocked, the visitor simply sees the landing page and
     chooses a language by clicking one of the three buttons.

   SECURITY NOTE
   The only value taken from the browser (its language list) is compared with
   a fixed list below. The address the visitor is sent to is always one of
   three fixed values from that list, never something built from the browser.
   ========================================================================== */

(function () {
  'use strict';   // strict mode: the browser reports common coding mistakes

  // The only destinations this script can ever use: language code -> page.
  var TARGETS = {
    fr: 'fr/index.html',
    en: 'en/index.html',
    es: 'es/index.html'
  };

  // Used when none of the visitor's languages is French, English or Spanish.
  var FALLBACK = 'en';

  // Browsers list the visitor's languages in order of preference, for example
  // ["es-MX", "en-US"]. Older browsers give a single value.
  var preferred = (navigator.languages && navigator.languages.length)
    ? navigator.languages
    : [navigator.language || ''];

  // Walk through the preferences in order and keep the first one that is
  // French, English or Spanish. "es-MX" is cut at the dash to give "es", so
  // the country never matters.
  var chosen = FALLBACK;
  for (var i = 0; i < preferred.length; i++) {
    var code = String(preferred[i]).split('-')[0].toLowerCase();
    if (Object.prototype.hasOwnProperty.call(TARGETS, code)) {
      chosen = code;
      break;
    }
  }

  // Go to the chosen home page. "replace" swaps the current history entry, so
  // the browser's Back button does not bring the visitor back to this page
  // only to be sent forward again.
  window.location.replace(TARGETS[chosen]);
})();
