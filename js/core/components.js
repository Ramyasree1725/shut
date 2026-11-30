/* ==========================================================================
   NexusOps Enterprise Suite — UI Overlays (Modal, Drawer, Toast, Cmd+K)
   ========================================================================== */
(function (global) {
  'use strict';

  const Nexus = (global.Nexus = global.Nexus || {});

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  Nexus.UI = {
    toast: function (title, message, type) {
      const root = global.document && global.document.getElementById('toast-root');
      if (!root) return;
      const el = global.document.createElement('div');
      el.className = `toast toast-${type || 'info'}`;
      el.innerHTML = `<div class="flex-1">
        <div class="font-semibold text-sm">${esc(title)}</div>
        ${message ? `<div class="text-xs text-secondary mt-1">${esc(message)}</div>` : ''}
      </div>
      <button class="icon-btn" aria-label="Dismiss">${Nexus.icon('close')}</button>`;
      el.querySelector('button').addEventListener('click', () => el.remove());
      root.appendChild(el);
      setTimeout(() => { if (el.parentNode) el.remove(); }, 4200);
    },

    openModal: function (opts) {
      const root = global.document.getElementById('modal-root');
      if (!root) return;
      root.innerHTML = `<div class="modal-panel ${opts.large ? 'modal-lg' : ''}" role="dialog" aria-modal="true">
        <div class="modal-header">
          <h3>${esc(opts.title || 'Modal')}</h3>
          <button class="icon-btn modal-close-btn" aria-label="Close">${Nexus.icon('close')}</button>
        </div>
        <div class="modal-body">${opts.bodyHtml || ''}</div>
        ${opts.footerHtml !== false ? `<div class="modal-footer">${opts.footerHtml || '<button class="btn btn-secondary modal-close-btn">Close</button>'}</div>` : ''}
      </div>`;
      root.classList.add('open');
      root.setAttribute('aria-hidden', 'false');
      root.querySelectorAll('.modal-close-btn').forEach((b) => b.addEventListener('click', () => this.closeModal()));
      root.onclick = (e) => { if (e.target === root) this.closeModal(); };
      if (typeof opts.onMount === 'function') opts.onMount(root);
    },

    closeModal: function () {
      const root = global.document.getElementById('modal-root');
      if (!root) return;
      root.classList.remove('open');
      root.setAttribute('aria-hidden', 'true');
      root.innerHTML = '';
    },

    openDrawer: function (opts) {
      const root = global.document.getElementById('drawer-root');
      if (!root) return;
      root.innerHTML = `<div class="drawer-panel" role="dialog" aria-modal="true">
        <div class="drawer-header">
          <h3>${esc(opts.title || 'Details')}</h3>
          <button class="icon-btn drawer-close-btn" aria-label="Close">${Nexus.icon('close')}</button>
        </div>
        <div class="drawer-body">${opts.bodyHtml || ''}</div>
        <div class="drawer-footer">${opts.footerHtml || '<button class="btn btn-secondary drawer-close-btn">Close</button>'}</div>
      </div>`;
      root.classList.add('open');
      root.setAttribute('aria-hidden', 'false');
      root.querySelectorAll('.drawer-close-btn').forEach((b) => b.addEventListener('click', () => this.closeDrawer()));
      root.onclick = (e) => { if (e.target === root) this.closeDrawer(); };
      if (typeof opts.onMount === 'function') opts.onMount(root);
    },

    closeDrawer: function () {
      const root = global.document.getElementById('drawer-root');
      if (!root) return;
      root.classList.remove('open');
      root.setAttribute('aria-hidden', 'true');
      root.innerHTML = '';
    },

    openCommandPalette: function () {
      const root = global.document.getElementById('cmd-palette-root');
      if (!root) return;
      const commands = [
        { label: 'Go to Executive Dashboard', hint: 'Route', action: () => Nexus.Router.navigate('dashboard') },
        { label: 'Open CRM Pipeline & Accounts', hint: 'Route', action: () => Nexus.Router.navigate('crm') },
        { label: 'Open Analytics & Cohort Matrix', hint: 'Route', action: () => Nexus.Router.navigate('analytics') },
        { label: 'Open Inventory & Warehouses', hint: 'Route', action: () => Nexus.Router.navigate('inventory') },
        { label: 'Open Projects & Gantt Roadmap', hint: 'Route', action: () => Nexus.Router.navigate('projects') },
        { label: 'Open Billing & Invoice Generator', hint: 'Route', action: () => Nexus.Router.navigate('billing') },
        { label: 'Open Team & RBAC Matrix', hint: 'Route', action: () => Nexus.Router.navigate('team') },
        { label: 'Open Interactive API Docs', hint: 'Route', action: () => Nexus.Router.navigate('docs') },
        { label: 'Open Security & Audit Trail', hint: 'Route', action: () => Nexus.Router.navigate('audit') },
        { label: 'Open Settings & Theme Studio', hint: 'Route', action: () => Nexus.Router.navigate('settings') },
        { label: 'Switch Theme: Obsidian Dark', hint: 'Theme', action: () => Nexus.Store.setTheme('obsidian') },
        { label: 'Switch Theme: Daylight Light', hint: 'Theme', action: () => Nexus.Store.setTheme('daylight') },
        { label: 'Switch Theme: Midnight Indigo', hint: 'Theme', action: () => Nexus.Store.setTheme('midnight') },
        { label: 'Switch Theme: Emerald Slate', hint: 'Theme', action: () => Nexus.Store.setTheme('emerald') },
        { label: 'Switch Language: Telugu (తెలుగు)', hint: 'Locale', action: () => Nexus.Store.setLocale('te') },
        { label: 'Switch Language: English', hint: 'Locale', action: () => Nexus.Store.setLocale('en') }
      ];

      root.innerHTML = `<div class="cmd-panel">
        <div class="cmd-input-row">
          ${Nexus.icon('search')}
          <input type="text" class="cmd-input" placeholder="Type a command, module, theme, or language..." autofocus />
          <kbd class="kbd">ESC</kbd>
        </div>
        <div class="cmd-results"></div>
      </div>`;
      root.classList.add('open');
      root.setAttribute('aria-hidden', 'false');

      const input = root.querySelector('.cmd-input');
      const resultsEl = root.querySelector('.cmd-results');

      const close = () => {
        root.classList.remove('open');
        root.setAttribute('aria-hidden', 'true');
        root.innerHTML = '';
      };

      const renderList = (q) => {
        const filtered = commands.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));
        resultsEl.innerHTML = filtered.map((c, idx) =>
          `<div class="cmd-item" data-cmd-idx="${idx}">
            <span class="text-sm">${esc(c.label)}</span>
            <span class="pill pill-neutral">${esc(c.hint)}</span>
          </div>`
        ).join('') || '<div class="text-center text-muted text-sm" style="padding:18px;">No matching commands</div>';

        resultsEl.querySelectorAll('.cmd-item').forEach((el) => {
          el.addEventListener('click', () => {
            const item = filtered[Number(el.getAttribute('data-cmd-idx'))];
            close();
            if (item) item.action();
          });
        });
      };

      renderList('');
      input.focus();
      input.addEventListener('input', (e) => renderList(e.target.value));
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') close();
        if (e.key === 'Enter') {
          const first = resultsEl.querySelector('.cmd-item');
          if (first) first.click();
        }
      });
      root.onclick = (e) => { if (e.target === root) close(); };
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
