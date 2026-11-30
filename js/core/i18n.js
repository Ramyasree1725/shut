/* ==========================================================================
   NexusOps Enterprise Suite — Internationalization (i18n) Engine
   ========================================================================== */
(function (global) {
  'use strict';

  const Nexus = (global.Nexus = global.Nexus || {});
  Nexus.Locales = Nexus.Locales || {};

  function resolveKey(dict, path) {
    if (!dict) return null;
    if (Object.prototype.hasOwnProperty.call(dict, path)) return dict[path];
    const parts = path.split('.');
    let cur = dict;
    for (let i = 0; i < parts.length; i++) {
      if (cur && typeof cur === 'object' && parts[i] in cur) {
        cur = cur[parts[i]];
      } else {
        return null;
      }
    }
    return typeof cur === 'string' ? cur : null;
  }

  Nexus.I18n = {
    t: function (key, fallback) {
      const store = Nexus.Store ? Nexus.Store.getState() : { locale: 'en' };
      const loc = store.locale || 'en';
      const activeDict = Nexus.Locales[loc];
      const enDict = Nexus.Locales.en;
      const val = resolveKey(activeDict, key) || resolveKey(enDict, key);
      return val || fallback || key;
    },
    formatCurrency: function (amount) {
      const val = Number(amount || 0);
      const settings = Nexus.Store ? Nexus.Store.getState().settings : { currency: 'USD' };
      const currency = settings.currency || 'USD';
      try {
        return new Intl.NumberFormat(undefined, {
          style: 'currency',
          currency: currency,
          maximumFractionDigits: 0
        }).format(val);
      } catch (_) {
        return '$' + val.toLocaleString();
      }
    },
    formatNumber: function (num) {
      return Number(num || 0).toLocaleString();
    },
    applyDomTranslations: function (root) {
      const container = root || global.document;
      if (!container) return;
      const nodes = container.querySelectorAll('[data-i18n]');
      nodes.forEach((el) => {
        const key = el.getAttribute('data-i18n');
        el.textContent = this.t(key, el.textContent);
      });
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
