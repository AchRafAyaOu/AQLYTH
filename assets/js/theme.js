/*
 * AQLYTH — Theme system (Light / Dark / System)
 * Vanilla JavaScript. No external dependencies.
 *
 * - Reads the saved preference from localStorage ('aqlyth-theme').
 * - Falls back to 'system', which follows prefers-color-scheme.
 * - Applies data-theme="light" | "dark" | "system" to <html>.
 * - An inline script in <head> runs first to prevent a flash of the wrong theme.
 */

window.aqlyth = window.aqlyth || {};

aqlyth.theme = (function () {
  'use strict';

  var STORAGE_KEY = 'aqlyth-theme';
  var VALID = ['light', 'dark', 'system'];
  var html = document.documentElement;

  function readStored() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      if (VALID.indexOf(stored) !== -1) {
        return stored;
      }
    } catch (e) {
      // localStorage unavailable
    }
    return null;
  }

  function apply(theme) {
    html.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {
      // localStorage unavailable; ignore
    }

    var select = document.getElementById('themeSelect');
    if (select && select.value !== theme) {
      select.value = theme;
    }
  }

  function initUI() {
    var select = document.getElementById('themeSelect');
    if (!select) {
      return;
    }

    var stored = readStored();
    var theme = stored || 'system';
    select.value = theme;
    apply(theme);

    select.addEventListener('change', function () {
      apply(select.value);
    });
  }

  return {
    initUI: initUI,
    apply: apply
  };
})();
