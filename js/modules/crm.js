/* ==========================================================================
   NexusOps Enterprise Suite — CRM Module (Kanban, Accounts, Contacts)
   ========================================================================== */
(function (global) {
  'use strict';

  const Nexus = (global.Nexus = global.Nexus || {});
  Nexus.Modules = Nexus.Modules || {};
  const STAGES = ['Lead', 'Discovery', 'Proposal', 'Negotiation', 'Closed Won'];
  let activeTab = 'pipeline';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  Nexus.Modules.crm = {
    openNewDealModal: function () {
      Nexus.UI.openModal({
        title: 'Create Enterprise Opportunity',
        bodyHtml: `<form id="new-deal-form" class="flex flex-col gap-4">
          <div class="form-group">
            <label class="form-label">Deal Title</label>
            <input type="text" name="title" class="input" required placeholder="e.g., Global Cloud Migration Phase II" />
          </div>
          <div class="grid-2">
            <div class="form-group">
              <label class="form-label">Account Name</label>
              <input type="text" name="account" class="input" required placeholder="e.g., Vertex Global" />
            </div>
            <div class="form-group">
              <label class="form-label">Contract Value (USD)</label>
              <input type="number" name="value" class="input" required min="1000" value="85000" />
            </div>
          </div>
          <div class="grid-2">
            <div class="form-group">
              <label class="form-label">Initial Stage</label>
              <select name="stage" class="select">
                ${STAGES.map((s) => `<option value="${s}">${s}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Expected Close Date</label>
              <input type="date" name="closeDate" class="input" value="2026-12-30" />
            </div>
          </div>
        </form>`,
        footerHtml: `<button class="btn btn-secondary modal-close-btn">Cancel</button>
          <button class="btn btn-primary" id="save-new-deal-btn">Create Deal</button>`,
        onMount: (root) => {
          root.querySelector('#save-new-deal-btn').addEventListener('click', () => {
            const form = root.querySelector('#new-deal-form');
            if (!form.reportValidity()) return;
            const fd = new FormData(form);
            Nexus.Store.addDeal({
              title: fd.get('title'),
              account: fd.get('account'),
              value: Number(fd.get('value')),
              stage: fd.get('stage'),
              closeDate: fd.get('closeDate')
            });
            Nexus.UI.closeModal();
            Nexus.UI.toast('Deal Created', `${fd.get('title')} added to ${fd.get('stage')}.`, 'success');
            if (Nexus.Store.getState().currentRoute === 'crm') {
              Nexus.Router.render();
            } else if (Nexus.Store.getState().currentRoute === 'dashboard') {
              Nexus.Router.render();
            }
          });
        }
      });
    },

    render: function (container) {
      const state = Nexus.Store.getState();

      container.innerHTML = `<div class="animate-in">
        <div class="page-header">
          <div class="page-title-group">
            <h1>CRM & Revenue Pipeline</h1>
            <p class="page-subtitle">Drag deals across stages, inspect enterprise accounts, and track contact engagement.</p>
          </div>
          <div class="page-actions">
            <button class="btn btn-primary btn-sm" id="crm-add-deal-btn">${Nexus.icon('plus')} New Deal</button>
          </div>
        </div>

        <div class="tabs">
          <button class="tab-btn ${activeTab === 'pipeline' ? 'active' : ''}" data-tab="pipeline">Kanban Pipeline (${state.deals.length})</button>
          <button class="tab-btn ${activeTab === 'accounts' ? 'active' : ''}" data-tab="accounts">Enterprise Accounts (${state.accounts.length})</button>
          <button class="tab-btn ${activeTab === 'contacts' ? 'active' : ''}" data-tab="contacts">Decision Makers (${state.contacts.length})</button>
        </div>

        <div id="crm-tab-content"></div>
      </div>`;

      container.querySelector('#crm-add-deal-btn').addEventListener('click', () => this.openNewDealModal());
      container.querySelectorAll('.tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeTab = btn.getAttribute('data-tab');
          this.render(container);
        });
      });

      const host = container.querySelector('#crm-tab-content');
      if (activeTab === 'pipeline') {
        this.renderKanban(host, state.deals);
      } else if (activeTab === 'accounts') {
        this.renderAccounts(host, state.accounts);
      } else {
        this.renderContacts(host, state.contacts);
      }
    },

    renderKanban: function (host, deals) {
      const colsHtml = STAGES.map((stage) => {
        const list = deals.filter((d) => d.stage === stage);
        const totalVal = list.reduce((s, d) => s + Number(d.value || 0), 0);
        const cards = list.slice(0, 25).map((d) => `<div class="deal-card" draggable="true" data-deal-id="${esc(d.id)}">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-mono text-muted">${esc(d.id)}</span>
            <span class="pill pill-neutral">${esc(d.probability)}%</span>
          </div>
          <div class="deal-title">${esc(d.title)}</div>
          <div class="text-xs text-secondary">${esc(d.account)}</div>
          <div class="flex items-center justify-between mt-1">
            <span class="deal-amount">${Nexus.I18n.formatCurrency(d.value)}</span>
            <span class="text-xs text-muted">${esc(d.owner)}</span>
          </div>
        </div>`).join('');

        return `<div class="kanban-col">
          <div class="kanban-col-header">
            <div>
              <div class="kanban-col-title">${esc(stage)}</div>
              <div class="text-xs text-muted">${Nexus.I18n.formatCurrency(totalVal)}</div>
            </div>
            <span class="pill pill-accent">${list.length}</span>
          </div>
          <div class="kanban-col-body" data-stage="${esc(stage)}">${cards}</div>
        </div>`;
      }).join('');

      host.innerHTML = `<div class="kanban-board">${colsHtml}</div>`;

      let draggedId = null;
      host.querySelectorAll('.deal-card').forEach((card) => {
        card.addEventListener('dragstart', () => {
          draggedId = card.getAttribute('data-deal-id');
          card.classList.add('dragging');
        });
        card.addEventListener('dragend', () => card.classList.remove('dragging'));
        card.addEventListener('click', () => {
          const deal = deals.find((d) => d.id === card.getAttribute('data-deal-id'));
          if (!deal) return;
          Nexus.UI.openDrawer({
            title: deal.title,
            bodyHtml: `<div class="flex flex-col gap-4">
              <div><span class="text-xs text-muted">Account</span><div class="font-semibold">${esc(deal.account)}</div></div>
              <div><span class="text-xs text-muted">Value</span><div class="text-xl font-bold text-info">${Nexus.I18n.formatCurrency(deal.value)}</div></div>
              <div class="form-group">
                <label class="form-label">Move Stage</label>
                <select id="drawer-stage-select" class="select">
                  ${STAGES.map((s) => `<option value="${s}" ${deal.stage === s ? 'selected' : ''}>${s}</option>`).join('')}
                </select>
              </div>
              <div><span class="text-xs text-muted">Owner</span><div>${esc(deal.owner)}</div></div>
              <div><span class="text-xs text-muted">Target Close Date</span><div class="font-mono">${esc(deal.closeDate)}</div></div>
            </div>`,
            onMount: (root) => {
              root.querySelector('#drawer-stage-select').addEventListener('change', (e) => {
                Nexus.Store.moveDealStage(deal.id, e.target.value);
                Nexus.UI.toast('Stage Updated', `${deal.title} moved to ${e.target.value}`, 'success');
                Nexus.UI.closeDrawer();
                Nexus.Router.render();
              });
            }
          });
        });
      });

      host.querySelectorAll('.kanban-col-body').forEach((col) => {
        col.addEventListener('dragover', (e) => {
          e.preventDefault();
          col.classList.add('drag-over');
        });
        col.addEventListener('dragleave', () => col.classList.remove('drag-over'));
        col.addEventListener('drop', (e) => {
          e.preventDefault();
          col.classList.remove('drag-over');
          const targetStage = col.getAttribute('data-stage');
          if (draggedId && targetStage) {
            Nexus.Store.moveDealStage(draggedId, targetStage);
            Nexus.UI.toast('Deal Moved', `Moved ${draggedId} to ${targetStage}`, 'info');
            Nexus.Router.render();
          }
        });
      });
    },

    renderAccounts: function (host, accounts) {
      host.innerHTML = '<div class="card"><div id="accounts-table-host"></div></div>';
      Nexus.DataTable.mount(host.querySelector('#accounts-table-host'), {
        rows: accounts,
        defaultSortKey: 'arr',
        defaultSortDir: 'desc',
        filterKey: 'tier',
        filterOptions: ['Enterprise', 'Strategic', 'Growth', 'Mid-Market'],
        exportFilename: 'crm-accounts.csv',
        columns: [
          { key: 'id', label: 'ID' },
          { key: 'name', label: 'Account', render: (r) => `<div class="font-semibold">${esc(r.name)}</div><div class="text-xs text-muted">${esc(r.industry)} • ${esc(r.region)}</div>` },
          { key: 'tier', label: 'Tier', render: (r) => `<span class="pill pill-accent">${esc(r.tier)}</span>` },
          { key: 'arr', label: 'ARR', render: (r) => `<span class="font-mono font-semibold">${Nexus.I18n.formatCurrency(r.arr)}</span>` },
          { key: 'seats', label: 'Seats' },
          { key: 'health', label: 'Health Score', render: (r) => `<span class="pill ${r.health >= 80 ? 'pill-success' : r.health >= 60 ? 'pill-warning' : 'pill-danger'}">${r.health}%</span>` }
        ]
      });
    },

    renderContacts: function (host, contacts) {
      host.innerHTML = '<div class="card"><div id="contacts-table-host"></div></div>';
      Nexus.DataTable.mount(host.querySelector('#contacts-table-host'), {
        rows: contacts,
        exportFilename: 'crm-contacts.csv',
        columns: [
          { key: 'id', label: 'ID' },
          { key: 'name', label: 'Contact', render: (r) => `<div class="font-semibold">${esc(r.name)}</div><div class="text-xs text-muted">${esc(r.email)}</div>` },
          { key: 'title', label: 'Role' },
          { key: 'account', label: 'Company' },
          { key: 'status', label: 'Engagement', render: (r) => `<span class="pill pill-info">${esc(r.status)}</span>` }
        ]
      });
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
