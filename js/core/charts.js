/* ==========================================================================
   NexusOps Enterprise Suite — Zero-Dependency SVG Charting Engine
   ========================================================================== */
(function (global) {
  'use strict';

  const Nexus = (global.Nexus = global.Nexus || {});

  function esc(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  Nexus.Charts = {
    sparkline: function (values, color) {
      if (!values || values.length < 2) return '';
      const w = 140;
      const h = 32;
      const min = Math.min.apply(null, values);
      const max = Math.max.apply(null, values);
      const span = max - min || 1;
      const pts = values.map((v, i) => {
        const x = (i / (values.length - 1)) * w;
        const y = h - 4 - ((v - min) / span) * (h - 8);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      });
      const areaPts = `0,${h} ` + pts.join(' ') + ` ${w},${h}`;
      const stroke = color || 'var(--accent-primary)';
      return `<svg class="kpi-spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
        <polygon points="${areaPts}" fill="${stroke}" opacity="0.16"></polygon>
        <polyline points="${pts.join(' ')}" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></polyline>
      </svg>`;
    },

    lineArea: function (opts) {
      const labels = opts.labels || [];
      const series = opts.series || [];
      const w = opts.width || 640;
      const h = opts.height || 240;
      const pad = { top: 18, right: 16, bottom: 28, left: 48 };
      const plotW = w - pad.left - pad.right;
      const plotH = h - pad.top - pad.bottom;

      const allVals = series.reduce((acc, s) => acc.concat(s.data || []), []);
      const maxVal = Math.max(10, Math.max.apply(null, allVals) * 1.12);
      const gridLines = 4;

      let gridSvg = '';
      for (let i = 0; i <= gridLines; i++) {
        const y = pad.top + (plotH * i) / gridLines;
        const val = Math.round(maxVal - (maxVal * i) / gridLines);
        gridSvg += `<line x1="${pad.left}" y1="${y}" x2="${w - pad.right}" y2="${y}" stroke="var(--border-subtle)" stroke-dasharray="3 3" />`;
        gridSvg += `<text x="${pad.left - 8}" y="${y + 4}" text-anchor="end" fill="var(--text-muted)" font-size="10">${val.toLocaleString()}</text>`;
      }

      let xLabelsSvg = '';
      const step = Math.max(1, Math.ceil(labels.length / 8));
      labels.forEach((lbl, idx) => {
        if (idx % step === 0 || idx === labels.length - 1) {
          const x = pad.left + (idx / Math.max(1, labels.length - 1)) * plotW;
          xLabelsSvg += `<text x="${x}" y="${h - 6}" text-anchor="middle" fill="var(--text-muted)" font-size="10">${esc(lbl)}</text>`;
        }
      });

      const colors = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)'];
      let seriesSvg = '';
      series.forEach((s, sIdx) => {
        const c = s.color || colors[sIdx % colors.length];
        const pts = (s.data || []).map((v, i) => {
          const x = pad.left + (i / Math.max(1, s.data.length - 1)) * plotW;
          const y = pad.top + plotH - (v / maxVal) * plotH;
          return `${x.toFixed(1)},${y.toFixed(1)}`;
        });
        if (pts.length > 1) {
          const firstX = pad.left;
          const lastX = pad.left + plotW;
          const baseY = pad.top + plotH;
          seriesSvg += `<polygon points="${firstX},${baseY} ${pts.join(' ')} ${lastX},${baseY}" fill="${c}" opacity="0.12" />`;
          seriesSvg += `<polyline points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />`;
        }
      });

      const legend = series.map((s, idx) => {
        const c = s.color || colors[idx % colors.length];
        return `<span class="legend-item"><span class="legend-swatch" style="background:${c}"></span>${esc(s.name)}</span>`;
      }).join('');

      return `<div class="chart-container">
        <svg class="chart-svg" viewBox="0 0 ${w} ${h}">
          ${gridSvg}
          ${seriesSvg}
          ${xLabelsSvg}
        </svg>
        <div class="chart-legend">${legend}</div>
      </div>`;
    },

    bar: function (opts) {
      const items = opts.items || [];
      const w = opts.width || 560;
      const h = opts.height || 230;
      const pad = { top: 18, right: 16, bottom: 32, left: 46 };
      const plotW = w - pad.left - pad.right;
      const plotH = h - pad.top - pad.bottom;
      const maxVal = Math.max(1, Math.max.apply(null, items.map((i) => i.value)) * 1.15);
      const colors = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)', 'var(--chart-6)'];

      let barsSvg = '';
      const slotW = plotW / Math.max(1, items.length);
      const barW = Math.min(38, slotW * 0.62);

      items.forEach((item, idx) => {
        const bh = (item.value / maxVal) * plotH;
        const x = pad.left + idx * slotW + (slotW - barW) / 2;
        const y = pad.top + plotH - bh;
        const c = item.color || colors[idx % colors.length];
        barsSvg += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="4" fill="${c}">
          <title>${esc(item.label)}: ${item.value.toLocaleString()}</title>
        </rect>`;
        barsSvg += `<text x="${(x + barW / 2).toFixed(1)}" y="${h - 10}" text-anchor="middle" fill="var(--text-muted)" font-size="10">${esc(item.label)}</text>`;
      });

      return `<div class="chart-container">
        <svg class="chart-svg" viewBox="0 0 ${w} ${h}">
          <line x1="${pad.left}" y1="${pad.top + plotH}" x2="${w - pad.right}" y2="${pad.top + plotH}" stroke="var(--border-default)" />
          ${barsSvg}
        </svg>
      </div>`;
    },

    donut: function (items, centerLabel) {
      const total = items.reduce((sum, i) => sum + Number(i.value || 0), 0) || 1;
      const size = 180;
      const r = 64;
      const cx = size / 2;
      const cy = size / 2;
      const circ = 2 * Math.PI * r;
      const colors = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)'];
      let offset = 0;

      const circles = items.map((item, idx) => {
        const frac = Number(item.value || 0) / total;
        const dash = frac * circ;
        const c = item.color || colors[idx % colors.length];
        const seg = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="transparent" stroke="${c}" stroke-width="22" stroke-dasharray="${dash.toFixed(2)} ${(circ - dash).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})"><title>${esc(item.label)}: ${item.value}</title></circle>`;
        offset += dash;
        return seg;
      }).join('');

      const legend = items.map((item, idx) => {
        const c = item.color || colors[idx % colors.length];
        const pct = Math.round((Number(item.value || 0) / total) * 100);
        return `<div class="flex items-center justify-between text-xs">
          <span class="legend-item"><span class="legend-swatch" style="background:${c}"></span>${esc(item.label)}</span>
          <span class="font-mono font-semibold">${pct}%</span>
        </div>`;
      }).join('');

      return `<div class="flex items-center gap-6 flex-wrap">
        <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
          ${circles}
          <text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="var(--text-primary)" font-size="14" font-weight="700">${esc(centerLabel || total.toLocaleString())}</text>
        </svg>
        <div class="flex flex-col gap-2 flex-1">${legend}</div>
      </div>`;
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
