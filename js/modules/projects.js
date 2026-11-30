/* ==========================================================================
   NexusOps Enterprise Suite — Projects, Sprints & Gantt Timeline Module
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

  Nexus.Modules.projects = {
    render: function (container) {
      const state = Nexus.Store.getState();
      const ganttItems = state.tasks.slice(0, 10).map((t, idx) => {
        const left = (idx * 7) % 55;
        const width = Math.max(18, Math.min(42, t.progress || 30));
        return `<div class="gantt-row">
          <div>
            <div class="text-sm font-semibold truncate">${esc(t.title)}</div>
            <div class="text-xs text-muted">${esc(t.assignee)} • ${esc(t.sprint)}</div>
          </div>
          <div class="gantt-track">
            <div class="gantt-bar" style="left:${left}%;width:${width}%;">${esc(t.status)} (${t.progress}%)</div>
          </div>
        </div>`;
      }).join('');

      container.innerHTML = `<div class="animate-in">
        <div class="page-header">
          <div class="page-title-group">
            <h1>Engineering Sprints & Roadmap</h1>
            <p class="page-subtitle">Track sprint deliverables, timeline bars, and cross-functional blockers.</p>
          </div>
          <div class="page-actions">
            <button class="btn btn-primary btn-sm" id="proj-add-task-btn">${Nexus.icon('plus')} Add Deliverable</button>
          </div>
        </div>

        <div class="card mb-6">
          <div class="card-header">
            <div class="card-title">Q4 Delivery Timeline (Gantt View)</div>
            <span class="pill pill-accent">Sprint 42 Active</span>
          </div>
          <div class="card-body">${ganttItems}</div>
        </div>

        <div class="card"><div id="projects-table-host"></div></div>
      </div>`;

      Nexus.DataTable.mount(container.querySelector('#projects-table-host'), {
        rows: state.tasks,
        filterKey: 'status',
        filterOptions: ['Backlog', 'In Progress', 'In Review', 'Done'],
        exportFilename: 'sprint-tasks.csv',
        columns: [
          { key: 'id', label: 'Key', render: (r) => `<span class="font-mono font-semibold">${esc(r.id)}</span>` },
          { key: 'title', label: 'Deliverable' },
          { key: 'sprint', label: 'Sprint' },
          { key: 'assignee', label: 'Assignee' },
          { key: 'priority', label: 'Priority', render: (r) => `<span class="pill ${r.priority === 'Critical' ? 'pill-danger' : r.priority === 'High' ? 'pill-warning' : 'pill-neutral'}">${esc(r.priority)}</span>` },
          { key: 'status', label: 'Status', render: (r) => `<span class="pill ${r.status === 'Done' ? 'pill-success' : 'pill-info'}">${esc(r.status)}</span>` }
        ]
      });

      container.querySelector('#proj-add-task-btn').addEventListener('click', () => {
        Nexus.UI.openModal({
          title: 'Create Sprint Deliverable',
          bodyHtml: `<form id="new-task-form" class="flex flex-col gap-4">
            <div class="form-group"><label class="form-label">Title</label><input name="title" class="input" required placeholder="e.g., Implement OAuth2 PKCE flow" /></div>
            <div class="grid-2">
              <div class="form-group"><label class="form-label">Sprint</label><input name="sprint" class="input" value="Sprint 42" /></div>
              <div class="form-group"><label class="form-label">Priority</label><select name="priority" class="select"><option>Critical</option><option selected>High</option><option>Medium</option></select></div>
            </div>
          </form>`,
          footerHtml: `<button class="btn btn-secondary modal-close-btn">Cancel</button><button class="btn btn-primary" id="save-task-btn">Save Task</button>`,
          onMount: (root) => {
            root.querySelector('#save-task-btn').addEventListener('click', () => {
              const f = root.querySelector('#new-task-form');
              if (!f.reportValidity()) return;
              const fd = new FormData(f);
              Nexus.Store.addTask({ title: fd.get('title'), sprint: fd.get('sprint'), priority: fd.get('priority') });
              Nexus.UI.closeModal();
              Nexus.UI.toast('Task Added', `${fd.get('title')} added to ${fd.get('sprint')}`, 'success');
              Nexus.Router.render();
            });
          }
        });
      });
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
