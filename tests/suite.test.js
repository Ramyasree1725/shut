/* ==========================================================================
   NexusOps Enterprise Suite — Automated Node.js Verification & Test Suite
   ========================================================================== */
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');

function loadIntoSandbox(sandbox, relPath) {
  const full = path.join(ROOT, relPath);
  const code = fs.readFileSync(full, 'utf8');
  vm.runInContext(code, sandbox, { filename: relPath });
}

function createSandbox() {
  const ctx = {
    console,
    Date,
    Math,
    JSON,
    Intl,
    URL,
    Set,
    Map,
    localStorage: {
      _data: {},
      getItem(k) { return this._data[k] || null; },
      setItem(k, v) { this._data[k] = String(v); }
    },
    location: { hash: '#/dashboard' },
    document: {
      documentElement: { setAttribute() {} },
      querySelectorAll() { return []; },
      getElementById() { return null; }
    }
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  return vm.createContext(ctx);
}

const sandbox = createSandbox();

const loadOrder = [
  'js/core/icons.js',
  'js/locales/en.js',
  'js/locales/te.js',
  'js/locales/hi.js',
  'js/locales/es.js',
  'js/locales/fr.js',
  'js/locales/de.js',
  'js/locales/ja.js',
  'js/data/crm_accounts.js',
  'js/data/crm_deals.js',
  'js/data/crm_contacts.js',
  'js/data/inventory_catalog.js',
  'js/data/inventory_warehouses.js',
  'js/data/inventory_orders.js',
  'js/data/analytics_metrics.js',
  'js/data/billing_invoices.js',
  'js/data/projects_tasks.js',
  'js/data/team_directory.js',
  'js/data/audit_events.js',
  'js/data/api_specs.js',
  'js/core/store.js',
  'js/core/i18n.js',
  'js/core/router.js',
  'js/core/charts.js'
];

loadOrder.forEach((f) => loadIntoSandbox(sandbox, f));

const Nexus = sandbox.Nexus;
Nexus.Store.init();
const state = Nexus.Store.getState();

// Dataset integrity assertions
assert.strictEqual(state.accounts.length, 600, 'Expected 600 CRM accounts');
assert.strictEqual(state.deals.length, 600, 'Expected 600 CRM deals');
assert.strictEqual(state.contacts.length, 700, 'Expected 700 CRM contacts');
assert.strictEqual(state.products.length, 700, 'Expected 700 Inventory SKUs');
assert.strictEqual(state.warehouses.length, 140, 'Expected 140 Warehouses');
assert.strictEqual(state.purchaseOrders.length, 500, 'Expected 500 Purchase Orders');
assert.strictEqual(state.invoices.length, 600, 'Expected 600 Invoices');
assert.strictEqual(state.tasks.length, 600, 'Expected 600 Project tasks');
assert.strictEqual(state.team.length, 500, 'Expected 500 Team members');
assert.strictEqual(state.auditEvents.length, 600, 'Expected 600 Audit events');
assert.strictEqual(Nexus.Data.apiSpecs.length, 260, 'Expected 260 API specs');

// Store mutation tests
const createdDeal = Nexus.Store.addDeal({ title: 'Test Mega Deal', account: 'Apex Cloud', value: 250000, stage: 'Discovery' });
assert.strictEqual(state.deals[0].id, createdDeal.id);
Nexus.Store.moveDealStage(createdDeal.id, 'Closed Won');
assert.strictEqual(state.deals[0].probability, 100);

// Inventory stock adjustment tests
const targetSku = state.products[0].sku;
const beforeStock = state.products[0].stock;
Nexus.Store.updateProductStock(targetSku, 50);
assert.strictEqual(state.products[0].stock, beforeStock + 50);

// Localization tests across all 7 languages including Telugu
['en', 'te', 'hi', 'es', 'fr', 'de', 'ja'].forEach((loc) => {
  Nexus.Store.setLocale(loc);
  const label = Nexus.I18n.t('nav.dashboard');
  assert.ok(label && label !== 'nav.dashboard', `Missing translation for ${loc}`);
});

// Charts SVG output assertions
const spark = Nexus.Charts.sparkline([10, 20, 30, 40]);
assert.ok(spark.includes('<svg') && spark.includes('<polyline'), 'Sparkline SVG failed');
const bar = Nexus.Charts.bar({ items: [{ label: 'A', value: 10 }, { label: 'B', value: 25 }] });
assert.ok(bar.includes('<rect'), 'Bar chart SVG failed');
const donut = Nexus.Charts.donut([{ label: 'X', value: 60 }, { label: 'Y', value: 40 }], '100%');
assert.ok(donut.includes('<circle'), 'Donut chart SVG failed');

// Verify all 60 standalone portal HTML files exist
for (let i = 1; i <= 60; i++) {
  const p = path.join(ROOT, 'pages', `guide-${String(i).padStart(2, '0')}.html`);
  assert.ok(fs.existsSync(p), `Missing portal page ${p}`);
}

console.log('ALL NEXUSOPS ENTERPRISE SUITE TESTS PASSED!');
