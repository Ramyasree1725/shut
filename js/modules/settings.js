/* ==========================================================================
   NexusOps Enterprise Suite — Workspace Settings & Theme Studio
   ========================================================================== */
(function (global) {
  'use strict';

  const Nexus = (global.Nexus = global.Nexus || {});
  Nexus.Modules = Nexus.Modules || {};

  const THEMES = [
    { id: 'obsidian', name: 'Obsidian Dark', colors: ['#0b0f17', '#6366f1', '#06b6d4'] },
    { id: 'daylight', name: 'Daylight Light', colors: ['#f4f6fb', '#4f46e5', '#0891b2'] },
    { id: 'midnight', name: 'Midnight Indigo', colors: ['#07061a', '#a855f7', '#38bdf8'] },
    { id: 'emerald', name: 'Emerald Slate', colors: ['#071412', '#10b981', '#14b8a6'] },
    { id: 'sand', name: 'Warm Sand', colors: ['#faf6f0', '#c2410c', '#0f766e'] },
    { id: 'contrast', name: 'High Contrast', colors: ['#000000', '#facc15', '#22d3ee'] }
  ];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  Nexus.Modules.settings = {
    render: function (container) {
      const state = Nexus.Store.getState();
      const s = state.settings;

      const themeCards = THEMES.map((t) => `<button class="theme-swatch-card ${state.theme === t.id ? 'active' : ''}" data-pick-theme="${t.id}">
        <div class="flex items-center justify-between w-full">
          <span class="font-semibold text-sm">${esc(t.name)}</span>
          ${state.theme === t.id ? '<span class="pill pill-accent">Active</span>' : ''}
        </div>
        <div class="flex gap-2">
          ${t.colors.map((c) => `<span style="width:22px;height:14px;border-radius:4px;background:${c};border:1px solid rgba(255,255,255,0.2);"></span>`).join('')}
        </div>
      </button>`).join('');

      container.innerHTML = `<div class="animate-in">
        <div class="page-header">
          <div class="page-title-group">
            <h1>Workspace Settings & Theme Studio</h1>
            <p class="page-subtitle">Configure organization identity, visual themes, currency, and JSON backups.</p>
          </div>
          <div class="page-actions">
            <button class="btn btn-secondary btn-sm" id="export-backup-btn">${Nexus.icon('download')} Download Workspace Backup</button>
          </div>
        </div>

        <div class="card mb-6">
          <div class="card-header">
            <div class="card-title">Theme Studio (6 Built-In Design Themes)</div>
          </div>
          <div class="card-body">
            <div class="theme-swatch-grid">${themeCards}</div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div class="card-title">Organization & Security Preferences</div>
          </div>
          <div class="card-body">
            <form id="settings-form" class="grid-2">
              <div class="form-group">
                <label class="form-label">Workspace Name</label>
                <input name="workspaceName" class="input" value="${esc(s.workspaceName)}" />
              </div>
              <div class="form-group">
                <label class="form-label">Primary Cloud Region</label>
                <select name="workspaceRegion" class="select">
                  ${['US-East-1 (Virginia)', 'EU-Central-1 (Frankfurt)', 'AP-South-1 (Hyderabad)', 'AP-Northeast-1 (Tokyo)'].map((r) => `<option ${s.workspaceRegion === r ? 'selected' : ''}>${esc(r)}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Default Currency</label>
                <select name="currency" class="select">
                  ${['USD', 'INR', 'EUR', 'GBP', 'JPY'].map((c) => `<option ${s.currency === c ? 'selected' : ''}>${c}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Webhook Endpoint</label>
                <input name="webhookUrl" class="input font-mono" value="${esc(s.webhookUrl)}" />
              </div>
              <div class="col-span-2 flex justify-end mt-2">
                <button type="submit" class="btn btn-primary">Save Preferences</button>
              </div>
            </form>
          </div>
        </div>
      </div>`;

      container.querySelectorAll('[data-pick-theme]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const themeId = btn.getAttribute('data-pick-theme');
          Nexus.Store.setTheme(themeId);
          Nexus.UI.toast('Theme Applied', `Switched theme to ${themeId}`, 'success');
          this.render(container);
        });
      });

      container.querySelector('#settings-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        Nexus.Store.updateSettings({
          workspaceName: fd.get('workspaceName'),
          workspaceRegion: fd.get('workspaceRegion'),
          currency: fd.get('currency'),
          webhookUrl: fd.get('webhookUrl')
        });
        Nexus.Store.logAudit('Settings', 'Workspace Updated', `Region: ${fd.get('workspaceRegion')}, Currency: ${fd.get('currency')}`);
        Nexus.UI.toast('Settings Saved', 'Workspace preferences updated.', 'success');
      });

      container.querySelector('#export-backup-btn').addEventListener('click', () => {
        const json = Nexus.Store.exportBackupJson();
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'nexusops-workspace-backup.json';
        a.click();
        URL.revokeObjectURL(url);
        Nexus.UI.toast('Backup Downloaded', 'Workspace JSON exported.', 'success');
      });
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
