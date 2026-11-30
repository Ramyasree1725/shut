/* ==========================================================================
   NexusOps Enterprise Suite — Team Directory & RBAC Permissions Matrix
   ========================================================================== */
(function (global) {
  'use strict';

  const Nexus = (global.Nexus = global.Nexus || {});
  Nexus.Modules = Nexus.Modules || {};

  const ROLES = ['Admin', 'VP Engineering', 'Account Exec', 'Ops Manager', 'Auditor'];
  const PERMISSIONS = [
    { key: 'crm.write', label: 'Edit CRM Pipeline & Deals', roles: { Admin: true, 'VP Engineering': false, 'Account Exec': true, 'Ops Manager': false, Auditor: false } },
    { key: 'inv.adjust', label: 'Adjust Warehouse Stock', roles: { Admin: true, 'VP Engineering': false, 'Account Exec': false, 'Ops Manager': true, Auditor: false } },
    { key: 'billing.export', label: 'Export Financial Ledgers', roles: { Admin: true, 'VP Engineering': false, 'Account Exec': false, 'Ops Manager': true, Auditor: true } },
    { key: 'audit.read', label: 'Inspect SOC2 Audit Trail', roles: { Admin: true, 'VP Engineering': true, 'Account Exec': false, 'Ops Manager': true, Auditor: true } },
    { key: 'api.keys', label: 'Rotate Production API Keys', roles: { Admin: true, 'VP Engineering': true, 'Account Exec': false, 'Ops Manager': false, Auditor: false } }
  ];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  Nexus.Modules.team = {
    render: function (container) {
      const state = Nexus.Store.getState();

      const matrixRows = PERMISSIONS.map((p) => {
        const checks = ROLES.map((r) => `<td class="text-center">
          <input type="checkbox" class="rbac-check" data-perm="${esc(p.key)}" data-role="${esc(r)}" ${p.roles[r] ? 'checked' : ''} />
        </td>`).join('');
        return `<tr><td class="font-medium">${esc(p.label)}<div class="text-xs text-muted font-mono">${esc(p.key)}</div></td>${checks}</tr>`;
      }).join('');

      container.innerHTML = `<div class="animate-in">
        <div class="page-header">
          <div class="page-title-group">
            <h1>Team Directory & RBAC Access Control</h1>
            <p class="page-subtitle">Manage workspace members, departments, and fine-grained role permissions.</p>
          </div>
        </div>

        <div class="card mb-6">
          <div class="card-header">
            <div>
              <div class="card-title">Role-Based Access Control (RBAC) Matrix</div>
              <div class="card-subtitle">Live toggle switches audit-log every permission change</div>
            </div>
          </div>
          <div class="datatable-scroll">
            <table class="data-table">
              <thead><tr><th>Capability</th>${ROLES.map((r) => `<th class="text-center">${esc(r)}</th>`).join('')}</tr></thead>
              <tbody>${matrixRows}</tbody>
            </table>
          </div>
        </div>

        <div class="card"><div id="team-table-host"></div></div>
      </div>`;

      container.querySelectorAll('.rbac-check').forEach((chk) => {
        chk.addEventListener('change', (e) => {
          const permKey = e.target.getAttribute('data-perm');
          const role = e.target.getAttribute('data-role');
          const p = PERMISSIONS.find((x) => x.key === permKey);
          if (p) p.roles[role] = e.target.checked;
          Nexus.Store.logAudit('RBAC', 'Permission Updated', `${role} -> ${permKey}: ${e.target.checked}`);
          Nexus.UI.toast('RBAC Updated', `${role} ${e.target.checked ? 'granted' : 'revoked'} ${permKey}`, 'info');
        });
      });

      Nexus.DataTable.mount(container.querySelector('#team-table-host'), {
        rows: state.team,
        filterKey: 'department',
        filterOptions: ['Engineering', 'Sales', 'Operations', 'Finance', 'Security'],
        exportFilename: 'team-directory.csv',
        columns: [
          { key: 'id', label: 'ID' },
          { key: 'name', label: 'Member', render: (r) => `<div class="font-semibold">${esc(r.name)}</div><div class="text-xs text-muted">${esc(r.email)}</div>` },
          { key: 'role', label: 'Title' },
          { key: 'department', label: 'Department' },
          { key: 'location', label: 'Location' },
          { key: 'status', label: 'Status', render: (r) => `<span class="pill ${r.status === 'Active' ? 'pill-success' : 'pill-warning'}">${esc(r.status)}</span>` }
        ]
      });
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
