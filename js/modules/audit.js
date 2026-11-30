/* ==========================================================================
   NexusOps Enterprise Suite — Security, Compliance & Audit Trail Module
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

  Nexus.Modules.audit = {
    render: function (container) {
      const state = Nexus.Store.getState();

      const frameworks = [
        { name: 'SOC 2 Type II', controls: '94 / 94 Passed', pct: 100, badge: 'Compliant' },
        { name: 'ISO 27001:2022', controls: '112 / 114 Passed', pct: 98, badge: 'Verified' },
        { name: 'GDPR & Data Residency', controls: '48 / 48 Passed', pct: 100, badge: 'Active' }
      ];

      const fwHtml = frameworks.map((f) => `<div class="kpi-card">
        <div class="flex items-center justify-between">
          <span class="font-semibold">${esc(f.name)}</span>
          <span class="pill pill-success">${esc(f.badge)}</span>
        </div>
        <div class="text-sm text-secondary">${esc(f.controls)}</div>
        <div class="progress-track"><div class="progress-fill" style="width:${f.pct}%;"></div></div>
      </div>`).join('');

      container.innerHTML = `<div class="animate-in">
        <div class="page-header">
          <div class="page-title-group">
            <h1>Security & Immutable Audit Trail</h1>
            <p class="page-subtitle">Monitor authentication events, RBAC updates, API rotations, and compliance posture.</p>
          </div>
        </div>

        <section class="grid-3 mb-6">${fwHtml}</section>
        <div class="card"><div id="audit-table-host"></div></div>
      </div>`;

      Nexus.DataTable.mount(container.querySelector('#audit-table-host'), {
        rows: state.auditEvents,
        filterKey: 'severity',
        filterOptions: ['Info', 'Warning', 'Critical'],
        exportFilename: 'security-audit-log.csv',
        columns: [
          { key: 'timestamp', label: 'Timestamp (UTC)', render: (r) => `<span class="font-mono text-xs">${esc(r.timestamp)}</span>` },
          { key: 'actor', label: 'Actor' },
          { key: 'module', label: 'Module', render: (r) => `<span class="pill pill-neutral">${esc(r.module)}</span>` },
          { key: 'action', label: 'Event' },
          { key: 'ip', label: 'Source IP', render: (r) => `<span class="font-mono text-xs">${esc(r.ip)}</span>` },
          { key: 'severity', label: 'Severity', render: (r) => `<span class="pill ${r.severity === 'Critical' ? 'pill-danger' : r.severity === 'Warning' ? 'pill-warning' : 'pill-info'}">${esc(r.severity)}</span>` },
          { key: 'details', label: 'Details' }
        ]
      });
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
