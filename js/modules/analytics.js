/* ==========================================================================
   NexusOps Enterprise Suite — Analytics & Cohort Intelligence Module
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

  Nexus.Modules.analytics = {
    render: function (container) {
      const m = (Nexus.Data && Nexus.Data.analyticsMetrics) || {};
      const funnel = m.conversionFunnel || [
        { label: 'Visits', value: 148000 },
        { label: 'Signups', value: 24500 },
        { label: 'Activated', value: 14200 },
        { label: 'PQL', value: 5800 },
        { label: 'Closed', value: 1940 }
      ];
      const geo = m.geoBreakdown || [
        { label: 'NA', value: 46 },
        { label: 'EMEA', value: 29 },
        { label: 'APAC', value: 19 },
        { label: 'LATAM', value: 6 }
      ];
      const cohorts = m.cohorts || [
        { cohort: '2026-Q1', users: 1420, retention: [100, 91, 86, 82, 79, 77] },
        { cohort: '2026-Q2', users: 1680, retention: [100, 93, 88, 85, 82, null] },
        { cohort: '2026-Q3', users: 1940, retention: [100, 94, 90, 87, null, null] },
        { cohort: '2026-Q4', users: 2210, retention: [100, 95, 92, null, null, null] }
      ];

      const cohortRows = cohorts.map((c) => {
        const cells = c.retention.map((val) => {
          if (val == null) return '<td class="cohort-cell" style="background:var(--bg-surface-elevated);color:var(--text-muted);">—</td>';
          const alpha = (val / 100) * 0.48 + 0.08;
          return `<td class="cohort-cell" style="background:rgba(99,102,241,${alpha.toFixed(2)});">${val}%</td>`;
        }).join('');
        return `<tr>
          <td class="font-semibold">${esc(c.cohort)}</td>
          <td class="font-mono text-muted">${c.users.toLocaleString()}</td>
          ${cells}
        </tr>`;
      }).join('');

      container.innerHTML = `<div class="animate-in">
        <div class="page-header">
          <div class="page-title-group">
            <h1>Product & Revenue Analytics</h1>
            <p class="page-subtitle">Acquisition funnel, net dollar retention cohorts, and regional revenue attribution.</p>
          </div>
          <div class="page-actions">
            <button class="btn btn-secondary btn-sm" id="analytics-export-btn">${Nexus.icon('download')} Export Telemetry JSON</button>
          </div>
        </div>

        <section class="grid-12 mb-6">
          <div class="card col-span-7">
            <div class="card-header">
              <div>
                <div class="card-title">Acquisition-to-Close Funnel</div>
                <div class="card-subtitle">Rolling 90-day conversion performance</div>
              </div>
            </div>
            <div class="card-body">${Nexus.Charts.bar({ items: funnel })}</div>
          </div>

          <div class="card col-span-5">
            <div class="card-header">
              <div>
                <div class="card-title">Regional Revenue Share</div>
                <div class="card-subtitle">ARR distribution by theater</div>
              </div>
            </div>
            <div class="card-body">${Nexus.Charts.donut(geo, '100% Global')}</div>
          </div>
        </section>

        <section class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Quarterly Net Retention Cohort Matrix</div>
              <div class="card-subtitle">Percentage of active enterprise workspaces retained across months M0–M5</div>
            </div>
          </div>
          <div class="card-body datatable-scroll">
            <table class="cohort-table">
              <thead>
                <tr><th>Cohort</th><th>Workspaces</th><th>M0</th><th>M1</th><th>M2</th><th>M3</th><th>M4</th><th>M5</th></tr>
              </thead>
              <tbody>${cohortRows}</tbody>
            </table>
          </div>
        </section>
      </div>`;

      container.querySelector('#analytics-export-btn').addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(m, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'nexusops-analytics.json';
        a.click();
        URL.revokeObjectURL(url);
        Nexus.UI.toast('Analytics Exported', 'Telemetry JSON downloaded.', 'success');
      });
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
