/*
 * AQLYTH — Mobile navigation
 * Toggles the slide-in mobile menu and backdrop.
 */

window.aqlyth = window.aqlyth || {};

aqlyth.nav = (function () {
  'use strict';

  var btn = document.getElementById('mobileMenuBtn');
  var menu = document.getElementById('mobileNav');
  var backdrop = document.getElementById('mobileBackdrop');

  if (!btn || !menu || !backdrop) {
    return { init: function () {} };
  }

  function open() {
    menu.classList.add('open');
    backdrop.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
  }

  function close() {
    menu.classList.remove('open');
    backdrop.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }

  btn.addEventListener('click', function () {
    if (menu.classList.contains('open')) {
      close();
    } else {
      open();
    }
  });

  backdrop.addEventListener('click', close);

  return { init: function () {} };
})();
