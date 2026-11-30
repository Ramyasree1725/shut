/* ==========================================================================
   NexusOps Enterprise Suite — Application Bootstrap & Shell Controller
   ========================================================================== */
(function (global) {
  'use strict';

  const Nexus = (global.Nexus = global.Nexus || {});

  const NAV_SECTIONS = [
    {
      title: 'Core Operations',
      items: [
        { route: 'dashboard', labelKey: 'nav.dashboard', fallback: 'Dashboard', icon: 'dashboard' },
        { route: 'crm', labelKey: 'nav.crm', fallback: 'CRM & Pipeline', icon: 'crm', badgeFn: (s) => s.deals.length },
        { route: 'analytics', labelKey: 'nav.analytics', fallback: 'Analytics', icon: 'analytics' },
        { route: 'inventory', labelKey: 'nav.inventory', fallback: 'Inventory', icon: 'inventory', badgeFn: (s) => s.products.length }
      ]
    },
    {
      title: 'Execution & Finance',
      items: [
        { route: 'projects', labelKey: 'nav.projects', fallback: 'Projects & Gantt', icon: 'projects', badgeFn: (s) => s.tasks.length },
        { route: 'billing', labelKey: 'nav.billing', fallback: 'Billing & Invoices', icon: 'billing' },
        { route: 'team', labelKey: 'nav.team', fallback: 'Team & RBAC', icon: 'team', badgeFn: (s) => s.team.length }
      ]
    },
    {
      title: 'Platform & Governance',
      items: [
        { route: 'docs', labelKey: 'nav.docs', fallback: 'API Reference', icon: 'docs' },
        { route: 'audit', labelKey: 'nav.audit', fallback: 'Audit & SOC2', icon: 'audit' },
        { route: 'settings', labelKey: 'nav.settings', fallback: 'Settings', icon: 'settings' }
      ]
    }
  ];

  function renderSidebar() {
    const navEl = document.getElementById('sidebar-nav');
    if (!navEl) return;
    const state = Nexus.Store.getState();

    navEl.innerHTML = NAV_SECTIONS.map((sec) => {
      const links = sec.items.map((item) => {
        const active = state.currentRoute === item.route ? 'active' : '';
        const badge = typeof item.badgeFn === 'function' ? `<span class="nav-badge">${item.badgeFn(state)}</span>` : '';
        return `<a href="#/${item.route}" class="nav-item ${active}" data-route="${item.route}">
          <span class="nav-icon">${Nexus.icon(item.icon)}</span>
          <span class="nav-label">${Nexus.I18n.t(item.labelKey, item.fallback)}</span>
          ${badge}
        </a>`;
      }).join('');
      return `<div class="nav-section"><div class="nav-section-title">${sec.title}</div>${links}</div>`;
    }).join('');
  }

  function renderBreadcrumbs(route) {
    const el = document.getElementById('breadcrumbs');
    if (!el) return;
    const state = Nexus.Store.getState();
    el.innerHTML = `<span>${state.settings.workspaceName}</span>
      <span class="breadcrumb-sep">/</span>
      <span class="breadcrumb-current">${route.charAt(0).toUpperCase() + route.slice(1)}</span>`;
  }

  function updateChrome() {
    const state = Nexus.Store.getState();
    document.documentElement.setAttribute('data-theme', state.theme);
    document.body.classList.toggle('sidebar-collapsed', !!state.sidebarCollapsed);

    const themeSel = document.getElementById('theme-select');
    if (themeSel) themeSel.value = state.theme;
    const locSel = document.getElementById('locale-select');
    if (locSel) locSel.value = state.locale;

    const notifBadge = document.getElementById('notif-badge');
    if (notifBadge) {
      const unread = state.notifications.filter((n) => n.unread).length;
      notifBadge.textContent = String(unread);
      notifBadge.style.display = unread > 0 ? 'inline-flex' : 'none';
    }

    const footerStats = document.getElementById('footer-stats');
    if (footerStats) {
      footerStats.textContent = `${state.accounts.length} Accounts • ${state.deals.length} Deals • ${state.products.length} SKUs • ${state.auditEvents.length} Audit Events`;
    }

    const envText = document.getElementById('env-status-text');
    if (envText) {
      envText.textContent = `Production • ${state.settings.workspaceRegion}`;
    }

    renderSidebar();
    renderBreadcrumbs(state.currentRoute);
    Nexus.I18n.applyDomTranslations(document);
  }

  function bindGlobalEvents() {
    const collapseBtn = document.getElementById('sidebar-collapse-btn');
    if (collapseBtn) {
      collapseBtn.innerHTML = Nexus.icon('chevronLeft');
      collapseBtn.addEventListener('click', () => {
        Nexus.Store.toggleSidebar();
        updateChrome();
      });
    }

    const mobileBtn = document.getElementById('mobile-menu-btn');
    if (mobileBtn) {
      mobileBtn.innerHTML = Nexus.icon('menu');
      mobileBtn.addEventListener('click', () => {
        document.body.classList.toggle('mobile-sidebar-open');
      });
    }

    const searchIconEl = document.querySelector('.cmd-trigger-icon');
    if (searchIconEl) searchIconEl.innerHTML = Nexus.icon('search');

    const cmdBtn = document.getElementById('cmd-palette-trigger');
    if (cmdBtn) cmdBtn.addEventListener('click', () => Nexus.UI.openCommandPalette());

    const notifBtn = document.getElementById('notifications-btn');
    if (notifBtn) {
      notifBtn.insertAdjacentHTML('afterbegin', Nexus.icon('bell'));
      notifBtn.addEventListener('click', () => {
        const state = Nexus.Store.getState();
        const items = state.notifications.map((n) => `<div class="card card-body mb-2">
          <div class="flex items-center justify-between">
            <span class="font-semibold text-sm">${n.title}</span>
            <span class="text-xs text-muted">${n.time}</span>
          </div>
          <div class="text-xs text-secondary mt-1">${n.detail}</div>
        </div>`).join('');
        Nexus.UI.openDrawer({
          title: 'Notifications Center',
          bodyHtml: items,
          footerHtml: '<button class="btn btn-primary btn-sm" id="mark-notifs-read">Mark All Read</button><button class="btn btn-secondary btn-sm drawer-close-btn">Close</button>',
          onMount: (root) => {
            root.querySelector('#mark-notifs-read').addEventListener('click', () => {
              Nexus.Store.markAllNotificationsRead();
              Nexus.UI.closeDrawer();
              updateChrome();
              Nexus.UI.toast('Cleared', 'All notifications marked as read.', 'success');
            });
          }
        });
      });
    }

    const quickBtn = document.getElementById('quick-create-btn');
    if (quickBtn) {
      quickBtn.addEventListener('click', () => Nexus.Modules.crm.openNewDealModal());
    }

    const themeSel = document.getElementById('theme-select');
    if (themeSel) {
      themeSel.addEventListener('change', (e) => {
        Nexus.Store.setTheme(e.target.value);
        Nexus.UI.toast('Theme Changed', `Active theme: ${e.target.value}`, 'info');
      });
    }

    const locSel = document.getElementById('locale-select');
    if (locSel) {
      locSel.addEventListener('change', (e) => {
        Nexus.Store.setLocale(e.target.value);
        updateChrome();
        Nexus.Router.render();
        Nexus.UI.toast('Language Updated', `Locale set to ${e.target.value.toUpperCase()}`, 'success');
      });
    }

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        Nexus.UI.openCommandPalette();
      }
    });
  }

  function registerRoutes() {
    const main = document.getElementById('main-content');
    Object.keys(Nexus.Modules).forEach((name) => {
      Nexus.Router.register(name, (parsed) => {
        document.body.classList.remove('mobile-sidebar-open');
        Nexus.Modules[name].render(main, parsed);
        updateChrome();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    Nexus.Store.init();
    bindGlobalEvents();
    registerRoutes();
    Nexus.Store.on('theme:change', updateChrome);
    Nexus.Store.on('settings:change', updateChrome);
    Nexus.Router.init();
    updateChrome();
  });
})(typeof window !== 'undefined' ? window : globalThis);
