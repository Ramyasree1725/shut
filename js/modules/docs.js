/* ==========================================================================
   NexusOps Enterprise Suite — Interactive API Reference & Playground
   ========================================================================== */
(function (global) {
  'use strict';

  const Nexus = (global.Nexus = global.Nexus || {});
  Nexus.Modules = Nexus.Modules || {};
  let selectedId = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  Nexus.Modules.docs = {
    render: function (container) {
      const specs = (Nexus.Data && Nexus.Data.apiSpecs) || [];
      if (!selectedId && specs.length) selectedId = specs[0].id;
      const active = specs.find((s) => s.id === selectedId) || specs[0];

      const sidebarItems = specs.slice(0, 60).map((s) => `<button class="nav-item w-full text-left ${active && s.id === active.id ? 'active' : ''}" data-spec-id="${esc(s.id)}">
        <span class="method-badge method-${esc(s.method)}">${esc(s.method)}</span>
        <span class="nav-label font-mono text-xs">${esc(s.path)}</span>
      </button>`).join('');

      const detailHtml = active ? `<div class="card">
        <div class="card-header">
          <div>
            <div class="flex items-center gap-3">
              <span class="method-badge method-${esc(active.method)}">${esc(active.method)}</span>
              <h2 class="font-mono">${esc(active.path)}</h2>
            </div>
            <div class="card-subtitle mt-2">${esc(active.summary)} • Group: ${esc(active.group)}</div>
          </div>
          <button class="btn btn-primary btn-sm" id="api-try-btn">${Nexus.icon('play')} Simulate Request</button>
        </div>
        <div class="card-body flex flex-col gap-5">
          <div>
            <h4 class="mb-2">Authentication & Headers</h4>
            <pre>Authorization: Bearer nx_live_98f2a10d...
Content-Type: application/json
X-Nexus-Region: us-east-1</pre>
          </div>
          <div>
            <h4 class="mb-2">Sample cURL</h4>
            <pre>curl -X ${esc(active.method)} "https://api.nexusops.example${esc(active.path)}" \\
  -H "Authorization: Bearer $NEXUS_TOKEN" \\
  -H "Content-Type: application/json"</pre>
          </div>
          <div>
            <h4 class="mb-2">Simulated Response (<span id="api-status-label" class="text-success">200 OK</span>)</h4>
            <pre id="api-response-pre">${esc(JSON.stringify(active.sampleResponse, null, 2))}</pre>
          </div>
        </div>
      </div>` : '<div class="card card-body">No API specifications loaded.</div>';

      container.innerHTML = `<div class="animate-in">
        <div class="page-header">
          <div class="page-title-group">
            <h1>Enterprise API Reference & Sandbox</h1>
            <p class="page-subtitle">Browse ${specs.length} REST endpoints across CRM, Analytics, Inventory, Billing & Security.</p>
          </div>
          <div class="page-actions">
            <input type="search" id="docs-filter-input" class="input" style="width:240px;" placeholder="Filter endpoints..." />
          </div>
        </div>

        <div class="docs-layout">
          <div class="docs-sidebar" id="docs-sidebar-list">${sidebarItems}</div>
          <div>${detailHtml}</div>
        </div>
      </div>`;

      const bindClicks = () => {
        container.querySelectorAll('[data-spec-id]').forEach((btn) => {
          btn.addEventListener('click', () => {
            selectedId = btn.getAttribute('data-spec-id');
            this.render(container);
          });
        });
      };
      bindClicks();

      const filterEl = container.querySelector('#docs-filter-input');
      if (filterEl) {
        filterEl.addEventListener('input', (e) => {
          const q = e.target.value.toLowerCase();
          const list = specs.filter((s) => s.path.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q)).slice(0, 60);
          container.querySelector('#docs-sidebar-list').innerHTML = list.map((s) =>
            `<button class="nav-item w-full text-left ${active && s.id === active.id ? 'active' : ''}" data-spec-id="${esc(s.id)}">
              <span class="method-badge method-${esc(s.method)}">${esc(s.method)}</span>
              <span class="nav-label font-mono text-xs">${esc(s.path)}</span>
            </button>`
          ).join('');
          bindClicks();
        });
      }

      const tryBtn = container.querySelector('#api-try-btn');
      if (tryBtn && active) {
        tryBtn.addEventListener('click', () => {
          const pre = container.querySelector('#api-response-pre');
          const latency = Math.floor(14 + Math.random() * 28);
          const simulated = Object.assign({
            _meta: { requestId: 'req_' + Date.now().toString(36), latencyMs: latency, region: 'us-east-1' }
          }, active.sampleResponse);
          pre.textContent = JSON.stringify(simulated, null, 2);
          Nexus.UI.toast('200 OK', `${active.method} ${active.path} (${latency}ms)`, 'success');
        });
      }
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
