/* ==========================================================================
   NexusOps Enterprise Suite — Inventory & Supply Chain Module
   ========================================================================== */
(function (global) {
  'use strict';

  const Nexus = (global.Nexus = global.Nexus || {});
  Nexus.Modules = Nexus.Modules || {};
  let activeTab = 'catalog';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  Nexus.Modules.inventory = {
    render: function (container) {
      const state = Nexus.Store.getState();

      container.innerHTML = `<div class="animate-in">
        <div class="page-header">
          <div class="page-title-group">
            <h1>Inventory & Supply Chain</h1>
            <p class="page-subtitle">Real-time SKU stock levels, multi-region warehouses, and purchase order tracking.</p>
          </div>
        </div>

        <div class="tabs">
          <button class="tab-btn ${activeTab === 'catalog' ? 'active' : ''}" data-tab="catalog">SKU Catalog (${state.products.length})</button>
          <button class="tab-btn ${activeTab === 'warehouses' ? 'active' : ''}" data-tab="warehouses">Global Warehouses (${state.warehouses.length})</button>
          <button class="tab-btn ${activeTab === 'orders' ? 'active' : ''}" data-tab="orders">Purchase Orders (${state.purchaseOrders.length})</button>
        </div>

        <div id="inv-tab-host"></div>
      </div>`;

      container.querySelectorAll('.tab-btn').forEach((b) => {
        b.addEventListener('click', () => {
          activeTab = b.getAttribute('data-tab');
          this.render(container);
        });
      });

      const host = container.querySelector('#inv-tab-host');
      if (activeTab === 'catalog') {
        host.innerHTML = '<div class="card"><div id="inv-catalog-table"></div></div>';
        Nexus.DataTable.mount(host.querySelector('#inv-catalog-table'), {
          rows: state.products,
          filterKey: 'status',
          filterOptions: ['In Stock', 'Low Stock', 'Out of Stock'],
          exportFilename: 'inventory-catalog.csv',
          columns: [
            { key: 'sku', label: 'SKU', render: (r) => `<span class="font-mono font-semibold">${esc(r.sku)}</span>` },
            { key: 'name', label: 'Product Name', render: (r) => `<div class="font-semibold">${esc(r.name)}</div><div class="text-xs text-muted">${esc(r.category)}</div>` },
            { key: 'warehouse', label: 'Hub' },
            { key: 'unitPrice', label: 'Unit Price', render: (r) => Nexus.I18n.formatCurrency(r.unitPrice) },
            { key: 'stock', label: 'On Hand', render: (r) => `<span class="font-mono font-bold">${r.stock}</span>` },
            {
              key: 'status',
              label: 'Status',
              render: (r) => {
                const cls = r.status === 'In Stock' ? 'pill-success' : r.status === 'Low Stock' ? 'pill-warning' : 'pill-danger';
                return `<span class="pill ${cls}">${esc(r.status)}</span>`;
              }
            }
          ],
          onRowClick: (prod) => {
            Nexus.UI.openDrawer({
              title: `${prod.sku} — ${prod.name}`,
              bodyHtml: `<div class="flex flex-col gap-4">
                <div><span class="text-xs text-muted">Category</span><div class="font-semibold">${esc(prod.category)}</div></div>
                <div><span class="text-xs text-muted">Current Stock</span><div class="text-2xl font-bold font-mono">${prod.stock} units</div></div>
                <div><span class="text-xs text-muted">Reorder Threshold</span><div>${prod.reorderPoint} units</div></div>
                <div class="flex gap-2">
                  <button class="btn btn-primary btn-sm" id="stock-add-25">+25 Restock</button>
                  <button class="btn btn-secondary btn-sm" id="stock-sub-5">-5 Allocate</button>
                </div>
              </div>`,
              onMount: (root) => {
                root.querySelector('#stock-add-25').addEventListener('click', () => {
                  Nexus.Store.updateProductStock(prod.sku, 25);
                  Nexus.UI.closeDrawer();
                  Nexus.UI.toast('Stock Updated', `${prod.sku} restocked +25 units.`, 'success');
                  Nexus.Router.render();
                });
                root.querySelector('#stock-sub-5').addEventListener('click', () => {
                  Nexus.Store.updateProductStock(prod.sku, -5);
                  Nexus.UI.closeDrawer();
                  Nexus.UI.toast('Stock Allocated', `${prod.sku} allocated -5 units.`, 'info');
                  Nexus.Router.render();
                });
              }
            });
          }
        });
      } else if (activeTab === 'warehouses') {
        const cards = state.warehouses.map((w) => {
          const pct = Math.min(100, Math.round((w.usedCapacity / w.totalCapacity) * 100));
          return `<div class="warehouse-card">
            <div class="flex items-center justify-between">
              <div class="font-semibold">${esc(w.name)}</div>
              <span class="pill ${w.status === 'Operational' ? 'pill-success' : 'pill-warning'}">${esc(w.status)}</span>
            </div>
            <div class="text-xs text-muted">${esc(w.location)} • Code: <span class="font-mono">${esc(w.code)}</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
            <div class="flex items-center justify-between text-xs text-secondary">
              <span>Utilization: ${pct}%</span>
              <span class="font-mono">${w.usedCapacity.toLocaleString()} / ${w.totalCapacity.toLocaleString()}</span>
            </div>
          </div>`;
        }).join('');
        host.innerHTML = `<div class="warehouse-grid">${cards}</div>`;
      } else {
        host.innerHTML = '<div class="card"><div id="inv-po-table"></div></div>';
        Nexus.DataTable.mount(host.querySelector('#inv-po-table'), {
          rows: state.purchaseOrders,
          exportFilename: 'purchase-orders.csv',
          columns: [
            { key: 'id', label: 'PO #', render: (r) => `<span class="font-mono font-semibold">${esc(r.id)}</span>` },
            { key: 'supplier', label: 'Supplier' },
            { key: 'warehouse', label: 'Destination' },
            { key: 'itemsCount', label: 'Lines' },
            { key: 'total', label: 'Amount', render: (r) => Nexus.I18n.formatCurrency(r.total) },
            { key: 'eta', label: 'ETA' },
            { key: 'status', label: 'Status', render: (r) => `<span class="pill pill-info">${esc(r.status)}</span>` }
          ]
        });
      }
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
