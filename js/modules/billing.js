/* ==========================================================================
   NexusOps Enterprise Suite — Billing, Subscriptions & Invoice Studio
   ========================================================================== */
(function (global) {
  'use strict';

  const Nexus = (global.Nexus = global.Nexus || {});
  Nexus.Modules = Nexus.Modules || {};

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  Nexus.Modules.billing = {
    render: function (container) {
      const state = Nexus.Store.getState();
      const paidTotal = state.invoices.filter((i) => i.status === 'Paid').reduce((s, i) => s + Number(i.amount || 0), 0);
      const pendingTotal = state.invoices.filter((i) => i.status !== 'Paid').reduce((s, i) => s + Number(i.amount || 0), 0);

      container.innerHTML = `<div class="animate-in">
        <div class="page-header">
          <div class="page-title-group">
            <h1>Billing & Revenue Ledger</h1>
            <p class="page-subtitle">Manage enterprise invoices, print-ready statements, and payment settlement status.</p>
          </div>
          <div class="page-actions">
            <button class="btn btn-secondary btn-sm" id="preview-invoice-btn">${Nexus.icon('printer')} Print Sample Invoice</button>
          </div>
        </div>

        <section class="kpi-grid">
          <div class="kpi-card"><div class="kpi-label">Collected Revenue</div><div class="kpi-value text-success">${Nexus.I18n.formatCurrency(paidTotal)}</div></div>
          <div class="kpi-card"><div class="kpi-label">Outstanding A/R</div><div class="kpi-value text-warning">${Nexus.I18n.formatCurrency(pendingTotal)}</div></div>
          <div class="kpi-card"><div class="kpi-label">Total Invoices</div><div class="kpi-value">${state.invoices.length}</div></div>
          <div class="kpi-card"><div class="kpi-label">Tax Jurisdiction</div><div class="kpi-value">Global VAT / GST</div></div>
        </section>

        <div class="card"><div id="billing-table-host"></div></div>
      </div>`;

      const showInvoicePreview = (inv) => {
        const item = inv || state.invoices[0] || { id: 'INV-2026-001', account: 'Apex Cloud Corp', amount: 48000, date: '2026-11-01', status: 'Paid' };
        Nexus.UI.openModal({
          title: `Invoice Preview — ${item.id}`,
          large: true,
          bodyHtml: `<div class="invoice-sheet">
            <div class="flex justify-between items-start">
              <div>
                <h2 style="color:#0f172a;">NexusOps Enterprise Inc.</h2>
                <div style="color:#475569;font-size:12px;">548 Market St, San Francisco, CA 94104</div>
              </div>
              <div class="text-right">
                <div style="font-weight:700;font-size:18px;">INVOICE ${esc(item.id)}</div>
                <div style="font-size:12px;color:#475569;">Issued: ${esc(item.date)}</div>
              </div>
            </div>
            <div style="margin-top:20px;padding:12px;background:#f8fafc;border-radius:6px;">
              <strong>Bill To:</strong> ${esc(item.account)}
            </div>
            <table>
              <thead><tr><th>Description</th><th>Qty</th><th>Unit Price</th><th>Total</th></tr></thead>
              <tbody>
                <tr><td>NexusOps Enterprise Platform License</td><td>1</td><td>${Nexus.I18n.formatCurrency(item.amount * 0.85)}</td><td>${Nexus.I18n.formatCurrency(item.amount * 0.85)}</td></tr>
                <tr><td>24/7 Dedicated Cloud Support & SLA</td><td>1</td><td>${Nexus.I18n.formatCurrency(item.amount * 0.15)}</td><td>${Nexus.I18n.formatCurrency(item.amount * 0.15)}</td></tr>
              </tbody>
            </table>
            <div class="text-right" style="font-size:18px;font-weight:700;">Total Due: ${Nexus.I18n.formatCurrency(item.amount)} (${esc(item.status)})</div>
          </div>`,
          footerHtml: `<button class="btn btn-secondary modal-close-btn">Close</button><button class="btn btn-primary" onclick="window.print()">${Nexus.icon('printer')} Print / Save PDF</button>`
        });
      };

      container.querySelector('#preview-invoice-btn').addEventListener('click', () => showInvoicePreview());

      Nexus.DataTable.mount(container.querySelector('#billing-table-host'), {
        rows: state.invoices,
        filterKey: 'status',
        filterOptions: ['Paid', 'Pending', 'Overdue'],
        exportFilename: 'billing-invoices.csv',
        columns: [
          { key: 'id', label: 'Invoice #', render: (r) => `<span class="font-mono font-semibold">${esc(r.id)}</span>` },
          { key: 'account', label: 'Customer' },
          { key: 'date', label: 'Issue Date' },
          { key: 'method', label: 'Method' },
          { key: 'amount', label: 'Amount', render: (r) => `<span class="font-mono font-semibold">${Nexus.I18n.formatCurrency(r.amount)}</span>` },
          { key: 'status', label: 'Status', render: (r) => `<span class="pill ${r.status === 'Paid' ? 'pill-success' : r.status === 'Pending' ? 'pill-warning' : 'pill-danger'}">${esc(r.status)}</span>` }
        ],
        onRowClick: (row) => showInvoicePreview(row)
      });
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
