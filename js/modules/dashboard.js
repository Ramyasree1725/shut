/* ==========================================================================
   NexusOps Enterprise Suite — Executive Dashboard Module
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

  Nexus.Modules.dashboard = {
    render: function (container) {
      const state = Nexus.Store.getState();
      const metrics = (Nexus.Data && Nexus.Data.analyticsMetrics) || {};
      const totalArr = state.accounts.reduce((s, a) => s + Number(a.arr || 0), 0);
      const openPipeline = state.deals
        .filter((d) => d.stage !== 'Closed Won')
        .reduce((s, d) => s + Number(d.value || 0), 0);
      const lowStockCount = state.products.filter((p) => p.status !== 'In Stock').length;
      const activeTasks = state.tasks.filter((t) => t.status !== 'Done').length;

      const kpis = [
        {
          label: Nexus.I18n.t('dashboard.totalArr', 'Annual Recurring Revenue'),
          value: Nexus.I18n.formatCurrency(totalArr),
          delta: '+18.4%',
          up: true,
          icon: 'billing',
          spark: [42, 48, 46, 55, 61, 68, 74, 81, 89, 96]
        },
        {
          label: Nexus.I18n.t('dashboard.openPipeline', 'Active Sales Pipeline'),
          value: Nexus.I18n.formatCurrency(openPipeline),
          delta: '+12.1%',
          up: true,
          icon: 'crm',
          spark: [30, 34, 39, 36, 44, 49, 52, 58, 61, 66]
        },
        {
          label: Nexus.I18n.t('dashboard.activeTasks', 'Open Sprint Deliverables'),
          value: String(activeTasks),
          delta: '-6.2%',
          up: true,
          icon: 'projects',
          spark: [72, 68, 64, 60, 58, 54, 51, 49, 46, 44]
        },
        {
          label: Nexus.I18n.t('dashboard.stockAlerts', 'Inventory Reorder Alerts'),
          value: String(lowStockCount),
          delta: lowStockCount > 5 ? '+3 alerts' : 'Healthy',
          up: lowStockCount <= 5,
          icon: 'inventory',
          spark: [12, 14, 11, 16, 13, 9, 10, 8, 7, lowStockCount]
        }
      ];

      const kpiHtml = kpis.map((k) => `<div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">${esc(k.label)}</span>
          <span class="kpi-icon-box">${Nexus.icon(k.icon)}</span>
        </div>
        <div class="kpi-value-row">
          <span class="kpi-value">${esc(k.value)}</span>
          <span class="kpi-delta ${k.up ? 'up' : 'down'}">${k.up ? Nexus.icon('trendUp') : Nexus.icon('trendDown')} ${esc(k.delta)}</span>
        </div>
        ${Nexus.Charts.sparkline(k.spark, k.up ? 'var(--accent-primary)' : 'var(--status-warning)')}
      </div>`).join('');

      const revSeries = metrics.monthlyRevenue || [
        { month: 'Jan', recurring: 410000, expansion: 92000 },
        { month: 'Feb', recurring: 438000, expansion: 105000 },
        { month: 'Mar', recurring: 465000, expansion: 118000 },
        { month: 'Apr', recurring: 492000, expansion: 124000 },
        { month: 'May', recurring: 528000, expansion: 141000 },
        { month: 'Jun', recurring: 564000, expansion: 158000 }
      ];

      const lineChartHtml = Nexus.Charts.lineArea({
        labels: revSeries.map((r) => r.month),
        series: [
          { name: 'Recurring ARR', data: revSeries.map((r) => r.recurring), color: 'var(--chart-1)' },
          { name: 'Expansion Revenue', data: revSeries.map((r) => r.expansion), color: 'var(--chart-2)' }
        ]
      });

      const stageCounts = ['Lead', 'Discovery', 'Proposal', 'Negotiation', 'Closed Won'].map((st) => ({
        label: st,
        value: state.deals.filter((d) => d.stage === st).length
      }));
      const donutHtml = Nexus.Charts.donut(stageCounts, state.deals.length + ' Deals');

      const recentAudits = state.auditEvents.slice(0, 6).map((a) => `<div class="timeline-item">
        <span class="timeline-dot"></span>
        <div class="flex-1">
          <div class="flex items-center justify-between gap-2">
            <span class="text-sm font-semibold">${esc(a.action)}</span>
            <span class="text-xs text-muted font-mono">${esc(a.timestamp)}</span>
          </div>
          <div class="text-xs text-secondary mt-1">${esc(a.actor)} • ${esc(a.details)}</div>
        </div>
      </div>`).join('');

      const topDealsHtml = state.deals.slice(0, 5).map((d) => `<tr>
        <td><div class="font-semibold">${esc(d.title)}</div><div class="text-xs text-muted">${esc(d.account)}</div></td>
        <td><span class="pill pill-accent">${esc(d.stage)}</span></td>
        <td class="font-mono font-semibold">${Nexus.I18n.formatCurrency(d.value)}</td>
        <td>${esc(d.probability)}%</td>
      </tr>`).join('');

      container.innerHTML = `<div class="animate-in">
        <div class="page-header">
          <div class="page-title-group">
            <h1>${esc(Nexus.I18n.t('nav.dashboard', 'Executive Overview'))}</h1>
            <p class="page-subtitle">Real-time cross-module telemetry across CRM, Inventory, Billing & Engineering Operations.</p>
          </div>
          <div class="page-actions">
            <a href="pages/index.html" target="_blank" class="btn btn-secondary btn-sm">Open Portal Directory (50+ Pages)</a>
            <button class="btn btn-primary btn-sm" id="dash-new-deal-btn">${Nexus.icon('plus')} New Enterprise Deal</button>
          </div>
        </div>

        <section class="kpi-grid">${kpiHtml}</section>

        <section class="grid-12 mb-6">
          <div class="card col-span-8">
            <div class="card-header">
              <div>
                <div class="card-title">Revenue & Expansion Trajectory</div>
                <div class="card-subtitle">Monthly recurring vs. net seat expansion</div>
              </div>
              <span class="pill pill-success">SLA 99.98%</span>
            </div>
            <div class="card-body">${lineChartHtml}</div>
          </div>

          <div class="card col-span-4">
            <div class="card-header">
              <div>
                <div class="card-title">Pipeline Stage Mix</div>
                <div class="card-subtitle">Live distribution across 5 stages</div>
              </div>
            </div>
            <div class="card-body">${donutHtml}</div>
          </div>
        </section>

        <section class="grid-12">
          <div class="card col-span-7">
            <div class="card-header">
              <div class="card-title">Priority Enterprise Deals</div>
              <a href="#/crm" class="text-xs font-semibold">View Full Pipeline →</a>
            </div>
            <div class="datatable-scroll">
              <table class="data-table">
                <thead><tr><th>Opportunity</th><th>Stage</th><th>Value</th><th>Win Prob.</th></tr></thead>
                <tbody>${topDealsHtml}</tbody>
              </table>
            </div>
          </div>

          <div class="card col-span-5">
            <div class="card-header">
              <div class="card-title">Live Operations Audit Stream</div>
              <a href="#/audit" class="text-xs font-semibold">Audit Log →</a>
            </div>
            <div class="card-body">
              <div class="timeline">${recentAudits}</div>
            </div>
          </div>
        </section>
      </div>`;

      const newDealBtn = container.querySelector('#dash-new-deal-btn');
      if (newDealBtn) {
        newDealBtn.addEventListener('click', () => Nexus.Modules.crm.openNewDealModal());
      }
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
