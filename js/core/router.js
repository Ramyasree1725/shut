/* ==========================================================================
   NexusOps Enterprise Suite — Hash SPA Router
   ========================================================================== */
(function (global) {
  'use strict';

  const Nexus = (global.Nexus = global.Nexus || {});
  const routes = new Map();

  function parseHash() {
    const raw = (global.location && global.location.hash) || '#/dashboard';
    const cleaned = raw.replace(/^#\/?/, '');
    const [pathPart, queryPart] = cleaned.split('?');
    const segments = (pathPart || 'dashboard').split('/').filter(Boolean);
    const routeName = segments[0] || 'dashboard';
    const params = {};
    if (queryPart) {
      queryPart.split('&').forEach((pair) => {
        const [k, v] = pair.split('=');
        if (k) params[decodeURIComponent(k)] = decodeURIComponent(v || '');
      });
    }
    return { routeName, subRoute: segments[1] || null, params };
  }

  Nexus.Router = {
    register: function (name, handler) {
      routes.set(name, handler);
    },
    navigate: function (routeName) {
      if (global.location) {
        global.location.hash = '#/' + routeName.replace(/^\/+/, '');
      }
    },
    current: parseHash,
    render: function () {
      const parsed = parseHash();
      const route = routes.has(parsed.routeName) ? parsed.routeName : 'dashboard';
      if (Nexus.Store) {
        Nexus.Store.getState().currentRoute = route;
      }
      const handler = routes.get(route);
      if (handler) {
        handler(parsed);
      }
      if (Nexus.Store) {
        Nexus.Store.emit('route:change', { route, parsed });
      }
    },
    init: function () {
      if (global.addEventListener) {
        global.addEventListener('hashchange', () => this.render());
      }
      this.render();
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
