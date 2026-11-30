/* ==========================================================================
   NexusOps Enterprise Suite — Reactive State Store & Persistence
   ========================================================================== */
(function (global) {
  'use strict';

  const Nexus = (global.Nexus = global.Nexus || {});
  const STORAGE_KEY = 'nexusops_enterprise_state_v1';

  const listeners = new Map();
  const state = {
    theme: 'obsidian',
    locale: 'en',
    sidebarCollapsed: false,
    currentRoute: 'dashboard',
    accounts: [],
    deals: [],
    contacts: [],
    products: [],
    warehouses: [],
    purchaseOrders: [],
    invoices: [],
    tasks: [],
    team: [],
    auditEvents: [],
    notifications: [
      { id: 'NTF-01', title: 'Enterprise deal closed', detail: 'Vertex Global signed $184,000 annual contract', time: '4m ago', unread: true, type: 'success' },
      { id: 'NTF-02', title: 'Low stock warning', detail: 'SKU-NVX-409 below reorder threshold in US-West', time: '19m ago', unread: true, type: 'warning' },
      { id: 'NTF-03', title: 'Invoice #INV-2026-884 paid', detail: '$42,500 settled via ACH Wire', time: '1h ago', unread: true, type: 'info' },
      { id: 'NTF-04', title: 'SOC2 Evidence Sync', detail: '94 automated compliance checks passed', time: '2h ago', unread: true, type: 'success' },
      { id: 'NTF-05', title: 'API Key rotated', detail: 'Production webhook signing secret updated', time: '4h ago', unread: false, type: 'info' },
      { id: 'NTF-06', title: 'Sprint 42 Velocity', detail: '89% of story points completed ahead of schedule', time: '6h ago', unread: false, type: 'info' },
      { id: 'NTF-07', title: 'New Enterprise Trial', detail: 'Helios Robotics onboarded 45 seats', time: '1d ago', unread: false, type: 'success' }
    ],
    settings: {
      workspaceName: 'Apex Cloud Corp',
      workspaceRegion: 'US-East-1 (Virginia)',
      currency: 'USD',
      dateFormat: 'YYYY-MM-DD',
      compactTables: false,
      animationsEnabled: true,
      autoRefreshTelemetry: true,
      twoFactorRequired: true,
      sessionTimeoutMinutes: 60,
      webhookUrl: 'https://hooks.apexcloud.example/v2/nexus-events'
    }
  };

  function safeStorageGet() {
    try {
      const raw = global.localStorage && global.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(payload) {
    try {
      if (global.localStorage) {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      }
    } catch (_) {
      // Ignore storage quota or restricted context
    }
  }

  function hydrate() {
    const data = Nexus.Data || {};
    state.accounts = (data.accounts || []).slice();
    state.deals = (data.deals || []).slice();
    state.contacts = (data.contacts || []).slice();
    state.products = (data.products || []).slice();
    state.warehouses = (data.warehouses || []).slice();
    state.purchaseOrders = (data.purchaseOrders || []).slice();
    state.invoices = (data.invoices || []).slice();
    state.tasks = (data.tasks || []).slice();
    state.team = (data.team || []).slice();
    state.auditEvents = (data.auditEvents || []).slice();

    const saved = safeStorageGet();
    if (saved) {
      if (saved.theme) state.theme = saved.theme;
      if (saved.locale) state.locale = saved.locale;
      if (typeof saved.sidebarCollapsed === 'boolean') state.sidebarCollapsed = saved.sidebarCollapsed;
      if (saved.settings) Object.assign(state.settings, saved.settings);
      if (Array.isArray(saved.customDeals) && saved.customDeals.length) {
        state.deals = saved.customDeals.concat(state.deals);
      }
      if (Array.isArray(saved.customTasks) && saved.customTasks.length) {
        state.tasks = saved.customTasks.concat(state.tasks);
      }
    }
  }

  function persist() {
    safeStorageSet({
      theme: state.theme,
      locale: state.locale,
      sidebarCollapsed: state.sidebarCollapsed,
      settings: state.settings,
      customDeals: state.deals.filter((d) => d._custom),
      customTasks: state.tasks.filter((t) => t._custom)
    });
  }

  function emit(event, payload) {
    const set = listeners.get(event);
    if (set) {
      set.forEach((fn) => {
        try {
          fn(payload, state);
        } catch (err) {
          console.error('[Store] listener error:', err);
        }
      });
    }
  }

  Nexus.Store = {
    init: hydrate,
    getState: function () {
      return state;
    },
    on: function (event, fn) {
      if (!listeners.has(event)) listeners.set(event, new Set());
      listeners.get(event).add(fn);
      return function () {
        listeners.get(event).delete(fn);
      };
    },
    emit: emit,
    setTheme: function (theme) {
      state.theme = theme;
      if (global.document && global.document.documentElement) {
        global.document.documentElement.setAttribute('data-theme', theme);
      }
      persist();
      emit('theme:change', theme);
    },
    setLocale: function (locale) {
      state.locale = locale;
      persist();
      emit('locale:change', locale);
    },
    toggleSidebar: function () {
      state.sidebarCollapsed = !state.sidebarCollapsed;
      persist();
      emit('sidebar:toggle', state.sidebarCollapsed);
    },
    updateSettings: function (patch) {
      Object.assign(state.settings, patch);
      persist();
      emit('settings:change', state.settings);
    },
    addDeal: function (deal) {
      const item = Object.assign({
        id: 'DL-' + (1000 + state.deals.length + 1),
        probability: 45,
        stage: 'Discovery',
        owner: 'Ramya Sri',
        closeDate: '2026-12-28',
        _custom: true
      }, deal);
      state.deals.unshift(item);
      this.logAudit('CRM', 'Deal Created', `${item.title} ($${Number(item.value || 0).toLocaleString()})`);
      persist();
      emit('deals:change', state.deals);
      return item;
    },
    moveDealStage: function (dealId, newStage) {
      const deal = state.deals.find((d) => d.id === dealId);
      if (!deal) return;
      const oldStage = deal.stage;
      deal.stage = newStage;
      const probMap = { Lead: 20, Discovery: 40, Proposal: 65, Negotiation: 85, 'Closed Won': 100 };
      if (probMap[newStage] !== undefined) deal.probability = probMap[newStage];
      this.logAudit('CRM', 'Deal Stage Updated', `${deal.title}: ${oldStage} -> ${newStage}`);
      persist();
      emit('deals:change', state.deals);
    },
    addTask: function (task) {
      const item = Object.assign({
        id: 'TSK-' + (2000 + state.tasks.length + 1),
        status: 'In Progress',
        priority: 'High',
        progress: 20,
        assignee: 'Ramya Sri',
        _custom: true
      }, task);
      state.tasks.unshift(item);
      this.logAudit('Projects', 'Task Created', item.title);
      persist();
      emit('tasks:change', state.tasks);
      return item;
    },
    updateProductStock: function (sku, delta) {
      const prod = state.products.find((p) => p.sku === sku);
      if (!prod) return;
      prod.stock = Math.max(0, Number(prod.stock || 0) + delta);
      prod.status = prod.stock === 0 ? 'Out of Stock' : prod.stock <= prod.reorderPoint ? 'Low Stock' : 'In Stock';
      this.logAudit('Inventory', 'Stock Adjusted', `${prod.sku} adjusted by ${delta >= 0 ? '+' : ''}${delta} (now ${prod.stock})`);
      emit('inventory:change', state.products);
    },
    markAllNotificationsRead: function () {
      state.notifications.forEach((n) => { n.unread = false; });
      emit('notifications:change', state.notifications);
    },
    logAudit: function (module, action, details) {
      state.auditEvents.unshift({
        id: 'AUD-' + Date.now().toString().slice(-6),
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
        actor: 'Ramya Sri (Admin)',
        module: module,
        action: action,
        ip: '10.24.18.92',
        severity: 'Info',
        details: details
      });
      emit('audit:change', state.auditEvents);
    },
    exportBackupJson: function () {
      return JSON.stringify({
        exportedAt: new Date().toISOString(),
        version: '4.8.2',
        settings: state.settings,
        dealsCount: state.deals.length,
        accountsCount: state.accounts.length,
        productsCount: state.products.length,
        customDeals: state.deals.filter((d) => d._custom),
        customTasks: state.tasks.filter((t) => t._custom)
      }, null, 2);
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
