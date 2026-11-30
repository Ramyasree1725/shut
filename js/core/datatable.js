/* ==========================================================================
   NexusOps Enterprise Suite — Enterprise DataTable Engine
   ========================================================================== */
(function (global) {
  'use strict';

  const Nexus = (global.Nexus = global.Nexus || {});

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function exportToCsv(filename, columns, rows) {
    const headers = columns.map((c) => `"${String(c.label).replace(/"/g, '""')}"`).join(',');
    const body = rows.map((r) =>
      columns.map((c) => {
        const val = typeof c.exportValue === 'function' ? c.exportValue(r) : r[c.key];
        return `"${String(val == null ? '' : val).replace(/"/g, '""')}"`;
      }).join(',')
    ).join('\n');
    const blob = new Blob([headers + '\n' + body], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || 'export.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  Nexus.DataTable = {
    mount: function (container, options) {
      if (!container) return;
      const state = {
        query: '',
        sortKey: options.defaultSortKey || null,
        sortDir: options.defaultSortDir || 'asc',
        page: 1,
        pageSize: options.pageSize || 10,
        filterValue: 'ALL',
        selectedIds: new Set()
      };

      const columns = options.columns || [];
      const rows = options.rows || [];
      const filterKey = options.filterKey || null;
      const filterOptions = options.filterOptions || null;

      function getFilteredSorted() {
        const q = state.query.trim().toLowerCase();
        let list = rows.filter((r) => {
          if (filterKey && state.filterValue !== 'ALL' && String(r[filterKey]) !== state.filterValue) {
            return false;
          }
          if (!q) return true;
          return columns.some((c) => String(r[c.key] == null ? '' : r[c.key]).toLowerCase().includes(q));
        });

        if (state.sortKey) {
          list = list.slice().sort((a, b) => {
            const va = a[state.sortKey];
            const vb = b[state.sortKey];
            if (typeof va === 'number' && typeof vb === 'number') {
              return state.sortDir === 'asc' ? va - vb : vb - va;
            }
            return state.sortDir === 'asc'
              ? String(va || '').localeCompare(String(vb || ''))
              : String(vb || '').localeCompare(String(va || ''));
          });
        }
        return list;
      }

      function render() {
        const processed = getFilteredSorted();
        const total = processed.length;
        const totalPages = Math.max(1, Math.ceil(total / state.pageSize));
        if (state.page > totalPages) state.page = totalPages;
        const start = (state.page - 1) * state.pageSize;
        const slice = processed.slice(start, start + state.pageSize);

        const filterSelectHtml = filterOptions
          ? `<select class="select-compact dt-filter-select" aria-label="Filter">
              <option value="ALL">All (${rows.length})</option>
              ${filterOptions.map((o) => `<option value="${esc(o)}" ${state.filterValue === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}
            </select>`
          : '';

        const headerCells = columns.map((c) => {
          const arrow = state.sortKey === c.key ? (state.sortDir === 'asc' ? ' ▲' : ' ▼') : '';
          return `<th class="${c.sortable !== false ? 'sortable' : ''}" data-sort-key="${esc(c.key)}">${esc(c.label)}${arrow}</th>`;
        }).join('');

        const bodyRows = slice.length
          ? slice.map((r, idx) => {
              const rowId = r.id || r.sku || String(start + idx);
              const tds = columns.map((c) => {
                const content = typeof c.render === 'function' ? c.render(r) : esc(r[c.key]);
                return `<td>${content}</td>`;
              }).join('');
              return `<tr data-row-id="${esc(rowId)}">${tds}</tr>`;
            }).join('')
          : `<tr><td colspan="${columns.length}" class="text-center text-muted" style="padding:28px;">No matching records found.</td></tr>`;

        container.innerHTML = `<div class="datatable-wrapper">
          <div class="datatable-toolbar">
            <div class="flex items-center gap-3 flex-1">
              <div class="datatable-search-box">
                <span class="datatable-search-icon">${Nexus.icon('search')}</span>
                <input type="search" class="input dt-search-input" placeholder="${esc(options.searchPlaceholder || 'Search records...')}" value="${esc(state.query)}" />
              </div>
              ${filterSelectHtml}
            </div>
            <div class="flex items-center gap-2">
              <span class="text-xs text-muted">${total.toLocaleString()} records</span>
              <button class="btn btn-secondary btn-sm dt-export-btn">${Nexus.icon('download')} Export CSV</button>
            </div>
          </div>
          <div class="datatable-scroll">
            <table class="data-table">
              <thead><tr>${headerCells}</tr></thead>
              <tbody>${bodyRows}</tbody>
            </table>
          </div>
          <div class="datatable-footer">
            <div>Showing ${total ? start + 1 : 0}–${Math.min(start + state.pageSize, total)} of ${total.toLocaleString()}</div>
            <div class="pagination-controls">
              <select class="select-compact dt-pagesize-select" aria-label="Rows per page">
                ${[10, 25, 50, 100].map((n) => `<option value="${n}" ${state.pageSize === n ? 'selected' : ''}>${n} / page</option>`).join('')}
              </select>
              <button class="page-btn dt-prev-btn" ${state.page <= 1 ? 'disabled' : ''}>Prev</button>
              <span class="text-xs font-mono" style="padding:0 8px;">${state.page} / ${totalPages}</span>
              <button class="page-btn dt-next-btn" ${state.page >= totalPages ? 'disabled' : ''}>Next</button>
            </div>
          </div>
        </div>`;

        const searchEl = container.querySelector('.dt-search-input');
        if (searchEl) {
          searchEl.addEventListener('input', (e) => {
            state.query = e.target.value;
            state.page = 1;
            render();
            const restored = container.querySelector('.dt-search-input');
            if (restored) {
              restored.focus();
              restored.setSelectionRange(state.query.length, state.query.length);
            }
          });
        }

        const filterEl = container.querySelector('.dt-filter-select');
        if (filterEl) {
          filterEl.addEventListener('change', (e) => {
            state.filterValue = e.target.value;
            state.page = 1;
            render();
          });
        }

        const pageSizeEl = container.querySelector('.dt-pagesize-select');
        if (pageSizeEl) {
          pageSizeEl.addEventListener('change', (e) => {
            state.pageSize = Number(e.target.value);
            state.page = 1;
            render();
          });
        }

        container.querySelectorAll('th.sortable').forEach((th) => {
          th.addEventListener('click', () => {
            const k = th.getAttribute('data-sort-key');
            if (state.sortKey === k) {
              state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
            } else {
              state.sortKey = k;
              state.sortDir = 'asc';
            }
            render();
          });
        });

        const prevBtn = container.querySelector('.dt-prev-btn');
        const nextBtn = container.querySelector('.dt-next-btn');
        if (prevBtn) prevBtn.addEventListener('click', () => { state.page--; render(); });
        if (nextBtn) nextBtn.addEventListener('click', () => { state.page++; render(); });

        const exportBtn = container.querySelector('.dt-export-btn');
        if (exportBtn) {
          exportBtn.addEventListener('click', () => {
            exportToCsv(options.exportFilename || 'nexusops-export.csv', columns, processed);
            if (Nexus.UI) Nexus.UI.toast('Exported CSV', `${processed.length} rows downloaded.`, 'success');
          });
        }

        if (typeof options.onRowClick === 'function') {
          container.querySelectorAll('tbody tr[data-row-id]').forEach((tr) => {
            tr.style.cursor = 'pointer';
            tr.addEventListener('click', () => {
              const id = tr.getAttribute('data-row-id');
              const match = slice.find((r) => String(r.id || r.sku) === id);
              if (match) options.onRowClick(match);
            });
          });
        }
      }

      render();
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
