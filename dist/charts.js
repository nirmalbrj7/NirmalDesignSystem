/*! Nirmal Design System 0.8.0 — charts only. */
/* Charts of the Nirmal Design System: inline SVG, no dependencies.
 * The build puts this function inside nds.js and also ships it alone as dist/charts.js, so an app
 * that has its own component library can use the charts without the rest.
 * getStyle() returns the theme's chart hooks: { marker, bar, fill, area, rowColors }. */
function createCharts(global, getStyle) {
  var doc = global.document;
  var HEAT = [8, 18, 28, 38, 48]; // percent of series 1 over the surface; nds-text stays at 4.5:1 or more on each
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function niceMax(v) { if (v <= 0) return 1; var p = Math.pow(10, Math.floor(Math.log10(v))), n = v / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p; }
  function num(v) { if (v == null) return '–'; return Math.abs(v) >= 1000 ? (v / 1000).toFixed(v >= 10000 ? 0 : 1) + 'k' : (Math.round(v * 100) / 100).toString(); }
  function hue(i) { return 'var(--nds-chart-' + (i < 5 ? i + 1 : 'other') + ')'; }
  function sum(list) { return list.reduce(function (a, v) { return a + (v || 0); }, 0); }
  function roundedBar(x, y, w, h, r, horizontal) {
    r = Math.max(0, Math.min(r, (horizontal ? h : w) / 2, horizontal ? w : h));
    if (horizontal) return 'M' + x + ' ' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + r) + 'V' + (y + h - r) + 'Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w - r) + ' ' + (y + h) + 'H' + x + 'Z';
    return 'M' + x + ' ' + (y + h) + 'V' + (y + r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + r) + 'V' + (y + h) + 'Z';
  }
  function style() { return getStyle() || {}; }
  function bladeBar(x, y, w, h, horizontal) {
    if (horizontal) { var c1 = Math.min(h * 0.8, w * 0.4); return 'M' + x + ' ' + y + 'H' + (x + w) + 'L' + (x + w - c1) + ' ' + (y + h) + 'H' + x + 'Z'; }
    var c = Math.min(w * 0.7, h * 0.4);
    return 'M' + x + ' ' + (y + h) + 'V' + (y + c) + 'L' + (x + w) + ' ' + y + 'V' + (y + h) + 'Z';
  }
  function barPath(x, y, w, h, r, horizontal) { return style().bar === 'blade' ? bladeBar(x, y, w, h, horizontal) : roundedBar(x, y, w, h, r, horizontal); }
  // Optional colour hooks: fill = 'gradient' paints bars and areas with a fade of their series colour,
  // area = true fills under lines, rowColors = true gives each row of a one-series hbar its own colour.
  var seq = 0;
  function gradDefs(uid, n, horizontal) {
    var d = '<defs>';
    for (var i = 0; i < n; i++) {
      var c = hue(i);
      d += '<linearGradient id="' + uid + '-b' + i + '" x1="0" y1="0" x2="' + (horizontal ? 1 : 0) + '" y2="' + (horizontal ? 0 : 1) + '">' +
        (horizontal ? '<stop offset="0" style="stop-color:' + c + ';stop-opacity:.78"/><stop offset="1" style="stop-color:' + c + '"/>'
                    : '<stop offset="0" style="stop-color:' + c + '"/><stop offset="1" style="stop-color:' + c + ';stop-opacity:.78"/>') + '</linearGradient>' +
        '<linearGradient id="' + uid + '-a' + i + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:' + c + ';stop-opacity:.32"/><stop offset="1" style="stop-color:' + c + ';stop-opacity:0"/></linearGradient>';
    }
    return d + '</defs>';
  }
  function barFill(uid, i) { return i < 5 && style().fill === 'gradient' ? 'url(#' + uid + '-b' + i + ')' : hue(i); }
  function marker(x, y, fill) {
    if (style().marker === 'diamond') return '<path class="marker" d="M' + x + ' ' + (y - 6) + 'l6 6-6 6-6-6z" fill="' + fill + '"/>';
    return '<circle class="marker" cx="' + x + '" cy="' + y + '" r="4.5" fill="' + fill + '"/>';
  }
  function text(x, y, s, anchor, cls, css) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + (css ? ' style="' + css + '"' : '') + '>' + esc(s) + '</text>';
  }
  /** Row names on the left: as wide as they need, but never more than a third of a narrow chart. */
  function rowNames(labels, W) {
    var pad = Math.min(180, Math.max(90, W * 0.36), Math.max.apply(null, labels.map(function (l) { return String(l).length; }).concat(0)) * 7 + 12);
    var room = Math.floor((pad - 12) / 6.6);
    return { pad: pad, short: labels.map(function (l) { l = String(l); return l.length > room + 1 ? l.slice(0, Math.max(1, room - 1)) + '…' : l; }) };
  }

  /* Each type returns { svg, H, hits }. A hit is an invisible target with the rows its tooltip shows. */
  var TYPES = {
    hbar: function (c) {
      var rowH = 34, n = rowNames(c.labels, c.W), padL = n.pad, padR = 56, H = c.labels.length * rowH + 24, svg = '', hits = [], t;
      var max = niceMax(Math.max.apply(null, c.series[0].values.concat(0))), x = function (v) { return padL + v / max * (c.W - padL - padR); };
      svg += '<g class="grid">'; for (t = 0; t <= 4; t++) svg += '<line x1="' + x(max * t / 4) + '" x2="' + x(max * t / 4) + '" y1="0" y2="' + (H - 24) + '"/>'; svg += '</g><g class="axis">';
      for (t = 0; t <= 4; t++) svg += text(x(max * t / 4), H - 6, c.axis(max * t / 4), 'middle'); svg += '</g>';
      c.labels.forEach(function (l, i) {
        var y = i * rowH + 6, v = c.series[0].values[i], bw = Math.max(0, x(v || 0) - padL);
        svg += text(padL - 8, y + 15, n.short[i], 'end', 'direct-label', 'font-weight:500');
        if (v != null) svg += '<path class="bar" d="' + barPath(padL, y, bw, 20, 4, true) + '" fill="' + barFill(c.uid, c.cs.rowColors && c.series.length === 1 ? i % 5 : 0) + '"/>';
        svg += text(padL + bw + 6, y + 15, c.fmt(v), null, 'direct-label');
        hits.push({ x: padL, y: y - 6, w: Math.max(bw, 24), h: rowH, i: i, s: [0] });
      });
      return { svg: svg, H: H, hits: hits };
    },
    /* Parts of a whole, one bar per row. percent: every bar is the whole and the axis runs to 100%. */
    stack: function (c) {
      var rowH = 34, n = rowNames(c.labels, c.W), padL = n.pad, padR = 56, H = c.labels.length * rowH + 24, svg = '', hits = [], t;
      var totals = c.labels.map(function (_, i) { return sum(c.series.map(function (s) { return s.values[i]; })); });
      var max = c.percent ? 100 : niceMax(Math.max.apply(null, totals.concat(0))), iw = c.W - padL - padR;
      svg += '<g class="grid">'; for (t = 0; t <= 4; t++) svg += '<line x1="' + (padL + iw * t / 4) + '" x2="' + (padL + iw * t / 4) + '" y1="0" y2="' + (H - 24) + '"/>'; svg += '</g><g class="axis">';
      for (t = 0; t <= 4; t++) svg += text(padL + iw * t / 4, H - 6, c.percent ? 25 * t + '%' : c.axis(max * t / 4), 'middle'); svg += '</g>';
      c.labels.forEach(function (l, i) {
        var y = i * rowH + 6, x = padL, scale = c.percent ? (totals[i] ? iw / totals[i] : 0) : iw / max, last = -1;
        c.series.forEach(function (s, si) { if (s.values[i] > 0) last = si; });
        svg += text(padL - 8, y + 15, n.short[i], 'end', 'direct-label', 'font-weight:500');
        c.series.forEach(function (s, si) {
          var w = (s.values[i] || 0) * scale; if (w <= 0) return;
          var gap = si === last ? 0 : Math.min(2, w / 2);
          svg += '<path class="part" d="' + (si === last ? barPath(x, y, w, 20, 4, true) : 'M' + x + ' ' + y + 'h' + (w - gap) + 'v20h-' + (w - gap) + 'z') + '" fill="' + c.paint(si) + '"/>';
          x += w;
        });
        svg += text(x + 6, y + 15, totals[i] || !c.series.some(function (s) { return s.values[i] == null; }) ? c.fmt(totals[i]) : c.empty, null, 'direct-label');
        hits.push({ x: padL, y: y - 6, w: Math.max(x - padL, 24), h: rowH, i: i, s: c.series.map(function (_, k) { return k; }), total: totals[i] });
      });
      return { svg: svg, H: H, hits: hits };
    },
    /* Ordered steps, each a part of the one before: the number and its share of the first step. */
    funnel: function (c) {
      var rowH = 34, n = rowNames(c.labels, c.W), padL = n.pad, padR = 92, H = c.labels.length * rowH + 4, svg = '', hits = [], v = c.series[0].values;
      var first = v[0] || 0, max = Math.max.apply(null, v.concat(1)), iw = c.W - padL - padR;
      c.labels.forEach(function (l, i) {
        var y = i * rowH + 6, bw = (v[i] || 0) / max * iw;
        svg += text(padL - 8, y + 15, n.short[i], 'end', 'direct-label', 'font-weight:500');
        svg += '<rect class="track" x="' + padL + '" y="' + y + '" width="' + iw + '" height="20" rx="4"/>';
        svg += '<path class="bar" d="' + barPath(padL, y, bw, 20, 4, true) + '" fill="' + barFill(c.uid, 0) + '"/>';
        svg += text(padL + iw + 8, y + 15, c.fmt(v[i]) + (first && i ? ' · ' + Math.round(v[i] / first * 100) + '%' : ''), null, 'direct-label');
        hits.push({ x: padL, y: y - 6, w: iw, h: rowH, i: i, s: [0], note: first && i ? Math.round(v[i] / first * 100) + '% of the first step' + (v[i - 1] ? ', ' + Math.round(v[i] / v[i - 1] * 100) + '% of the step before' : '') : '' });
      });
      return { svg: svg, H: H, hits: hits };
    },
    /* Low, middle and high for each row: series are exactly [low, middle, high]. */
    range: function (c) {
      var rowH = 38, n = rowNames(c.labels, c.W), padL = n.pad, padR = 64, H = c.labels.length * rowH + 24, svg = '', hits = [], t;
      var lo = c.series[0].values, mid = c.series[1].values, hi = c.series[2].values;
      var max = niceMax(Math.max.apply(null, hi.map(function (v) { return v || 0; }).concat(0))), x = function (v) { return padL + v / max * (c.W - padL - padR); };
      svg += '<g class="grid">'; for (t = 0; t <= 4; t++) svg += '<line x1="' + x(max * t / 4) + '" x2="' + x(max * t / 4) + '" y1="0" y2="' + (H - 24) + '"/>'; svg += '</g><g class="axis">';
      for (t = 0; t <= 4; t++) svg += text(x(max * t / 4), H - 6, c.axis(max * t / 4), 'middle'); svg += '</g>';
      c.labels.forEach(function (l, i) {
        var y = i * rowH + 18, known = lo[i] != null && mid[i] != null && hi[i] != null;
        svg += text(padL - 8, y + 4, n.short[i], 'end', 'direct-label', 'font-weight:500');
        if (known) {
          svg += '<line class="span" x1="' + x(lo[i]) + '" x2="' + x(hi[i]) + '" y1="' + y + '" y2="' + y + '" stroke="' + hue(0) + '"/>' + marker(x(mid[i]), y, hue(0));
          svg += text(x(hi[i]) + 10, y + 4, c.fmt(mid[i]), null, 'direct-label');
        } else svg += text(padL + 6, y + 4, c.empty, null, 'empty');
        hits.push({ x: padL, y: y - 18, w: known ? Math.max(24, x(hi[i]) - padL + 12) : 80, h: rowH, i: i, s: [0, 1, 2] });
      });
      return { svg: svg, H: H, hits: hits };
    },
    /* Amounts in a grid, one hue from light to dark. Labels are columns and series are rows. */
    heatmap: function (c) {
      var names = c.series.map(function (s) { return s.name; }), n = rowNames(names, c.W), padL = n.pad, rowH = 34, top = 30, H = top + names.length * rowH, svg = '<g class="axis">', hits = [];
      var cw = (c.W - padL) / Math.max(1, c.labels.length), room = Math.max(2, Math.floor((cw - 4) / 6.2));
      var max = Math.max.apply(null, c.series.reduce(function (a, s) { return a.concat(s.values); }, [0]));
      c.labels.forEach(function (l, i) { l = String(l); svg += text(padL + cw * i + cw / 2, 18, l.length > room ? l.slice(0, Math.max(1, room - 1)) + '…' : l, 'middle'); });
      svg += '</g>';
      c.series.forEach(function (s, r) {
        var y = top + r * rowH, known = s.values.some(function (v) { return v != null; });
        svg += text(padL - 8, y + 21, n.short[r], 'end', 'direct-label', 'font-weight:500');
        if (!known) { svg += text(padL + 8, y + 21, c.empty, null, 'empty'); return; }
        c.labels.forEach(function (l, i) {
          var v = s.values[i], step = v > 0 && max ? Math.min(4, Math.ceil(v / max * 5) - 1) : -1;
          svg += '<rect class="cell" x="' + (padL + cw * i + 1) + '" y="' + (y + 1) + '" width="' + Math.max(1, cw - 2) + '" height="' + (rowH - 2) + '" rx="4" style="fill:' + (step < 0 ? 'var(--nds-surface)' : heat(step)) + '"/>';
          if (cw >= 26) svg += text(padL + cw * i + cw / 2, y + 21, c.fmt(v), 'middle', v ? 'value' : 'value value--zero');
          hits.push({ x: padL + cw * i, y: y, w: cw, h: rowH, i: i, s: [r] });
        });
      });
      return { svg: svg, H: H, hits: hits };
    },
    line: function (c) { return upright(c, true); },
    bar: function (c) { return upright(c, false); }
  };
  function heat(step) { return 'color-mix(in srgb, var(--nds-chart-1) ' + HEAT[step] + '%, var(--nds-surface))'; }

  function upright(c, line) {
    var labels = c.labels, series = c.series, W = c.W, H = 240, svg = '', hits = [], g;
    var max = niceMax(Math.max.apply(null, series.reduce(function (a, s) { return a.concat(s.values); }, [0])));
    var named = line && series.length > 1 && series.length <= 4 && W >= 420;
    var longest = Math.max.apply(null, series.map(function (s) { return String(s.name).length; }));
    var pl = 40, pr = line ? (named || series.length === 1 ? Math.min(150, Math.max(84, longest * 7 + 16)) : 16) : 12, pt = 12, pb = 28, ih = H - pt - pb, iw = W - pl - pr;
    if (line && series.length === 1) pr = 48, iw = W - pl - pr;
    var y = function (v) { return pt + ih - v / max * ih; };
    svg += '<g class="grid">'; for (g = 1; g <= 4; g++) svg += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y(max * g / 4) + '" y2="' + y(max * g / 4) + '"/>'; svg += '</g><g class="axis">';
    for (g = 0; g <= 4; g++) svg += text(pl - 8, y(max * g / 4) + 4, c.axis(max * g / 4), 'end');
    var step = iw / Math.max(1, labels.length), wide = Math.max.apply(null, labels.map(function (l) { return String(l).length; }).concat(0)) * 6.4 + 8, every = Math.max(1, Math.ceil(wide / step));
    // Names that would touch are thinned out, counting from the last one so that "now" keeps its name.
    labels.forEach(function (l, i) { if ((labels.length - 1 - i) % every === 0) svg += text(pl + step * i + step / 2, H - 8, l, 'middle'); });
    svg += '</g><line class="baseline" x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y(0) + '" y2="' + y(0) + '"/>';
    if (line) {
      var cx = function (i) { return pl + step * i + step / 2; }, ends = [];
      series.forEach(function (s, si) {
        var d = '', area = '', run = '', first = -1, last = -1;
        // Close every uninterrupted run under its own endpoints. A missing
        // value must break both the stroke and the area, not just the stroke.
        function finishRun() {
          if (!run) return;
          d += run;
          if (last > first) area += run + 'L' + cx(last).toFixed(1) + ' ' + y(0) + 'L' + cx(first).toFixed(1) + ' ' + y(0) + 'Z';
          run = '';
        }
        s.values.forEach(function (v, i) {
          if (v == null) { finishRun(); return; }
          if (!run) first = i;
          run += (run ? 'L' : 'M') + cx(i).toFixed(1) + ' ' + y(v).toFixed(1);
          last = i;
        });
        finishRun();
        if (area && c.cs.area && si < 5) svg += '<path class="series-area" d="' + area + '" fill="url(#' + c.uid + '-a' + si + ')"/>';
        if (d) svg += '<path class="series-line" d="' + d + '" stroke="' + c.solid(si) + '"/>';
        s.values.forEach(function (v, i) { if (v != null) svg += marker(cx(i), y(v), c.solid(si)); });
        var lv = s.values[s.values.length - 1];
        if (lv != null && (named || series.length === 1)) ends.push({ y: y(lv) + 4, name: series.length === 1 ? c.fmt(lv) : s.name });
      });
      // Names at the line ends are moved apart when the lines finish close together.
      ends.sort(function (a, b) { return a.y - b.y; });
      ends.forEach(function (e, i) { if (i && e.y - ends[i - 1].y < 15) e.y = ends[i - 1].y + 15; });
      var over = ends.length ? ends[ends.length - 1].y - (H - pb) : 0;
      if (over > 0) for (g = ends.length - 1; g >= 0; g--) { var cap = g === ends.length - 1 ? H - pb : ends[g + 1].y - 15; if (ends[g].y > cap) ends[g].y = cap; }
      ends.forEach(function (e) { svg += text(cx(labels.length - 1) + 10, e.y, e.name, null, 'direct-label' + (named ? ' line-end-name' : '')); });
      svg += '<line class="crosshair" x1="0" x2="0" y1="' + pt + '" y2="' + (pt + ih) + '" visibility="hidden"/>';
      labels.forEach(function (l, i) { hits.push({ x: pl + step * i, y: pt, w: step, h: ih, i: i, cx: cx(i), s: series.map(function (_, k) { return k; }) }); });
    } else {
      var n = series.length, gw = Math.min(step * 0.72, 28 * n + 2 * (n - 1)), bw = (gw - 2 * (n - 1)) / n;
      labels.forEach(function (l, i) {
        var gx = pl + step * i + (step - gw) / 2;
        series.forEach(function (s, si) {
          var v = s.values[i] || 0, bx = gx + si * (bw + 2);
          svg += '<path class="bar" d="' + barPath(bx, y(v), bw, y(0) - y(v), 4) + '" fill="' + c.paint(si) + '"/>';
          hits.push({ x: n > 1 ? bx : pl + step * i, y: pt, w: n > 1 ? bw : step, h: ih, i: i, s: [si] });
        });
      });
    }
    return { svg: svg, H: H, hits: hits };
  }

  function read(el, name) { return JSON.parse(el.getAttribute('data-' + name) || '[]'); }

  function chart(el, opts) {
    el.__ndsChart = opts = opts || {};
    var type = opts.type || el.getAttribute('data-nds-chart'); if (!TYPES[type]) type = 'bar';
    var labels = opts.labels || read(el, 'labels'), series = opts.series || read(el, 'series');
    var unit = opts.unit != null ? opts.unit : (el.getAttribute('data-unit') || '');
    var percent = opts.percent != null ? opts.percent : el.hasAttribute('data-percent');
    var empty = opts.empty || el.getAttribute('data-empty') || 'No data';
    var fmt = opts.format || function (v) { return num(v) + (v == null ? '' : unit); };
    Array.prototype.slice.call(el.children).forEach(function (n) { if (n.matches('.nds-chart__legend, svg, .nds-chart__tip, .nds-chart__table, .nds-chart__empty')) n.remove(); });
    if (!labels.length || !series.length || (type === 'range' && series.length < 3)) {
      var none = doc.createElement('p'); none.className = 'nds-chart__empty'; none.textContent = empty; el.appendChild(none);
      return watch(el);
    }
    var cs = style(), uid = 'nds-ch' + (++seq);
    var solid = function (i) { return series[i] && series[i].muted ? 'var(--nds-chart-other)' : hue(i); };
    var paint = function (i) { return series[i].muted ? solid(i) : barFill(uid, i); };
    var legend = '';
    if (type === 'heatmap') legend = '<li class="nds-chart__legend-scale"><span>Fewer</span><span class="nds-chart__scale-keys" aria-hidden="true">' + HEAT.map(function (_, i) { return '<span class="nds-chart__key" style="background:' + heat(i) + '"></span>'; }).join('') + '</span><span>More</span></li>';
    else if (type === 'range') legend = '<li><span class="nds-chart__key nds-chart__key--dot" aria-hidden="true" style="background:' + hue(0) + '"></span><span class="nds-chart__legend-label">' + esc(series[1].name) + '</span></li><li><span class="nds-chart__key nds-chart__key--line" aria-hidden="true" style="background:' + hue(0) + '"></span><span class="nds-chart__legend-label">' + esc(series[0].name) + ' to ' + esc(series[2].name).toLowerCase() + '</span></li>';
    else if (series.length > 1 && type !== 'hbar' && type !== 'funnel') legend = series.map(function (s, i) { return '<li><span class="nds-chart__key' + (type === 'line' ? ' nds-chart__key--line' : '') + '" aria-hidden="true" style="background:' + solid(i) + '"></span><span class="nds-chart__legend-label">' + esc(s.name) + '</span></li>'; }).join('');
    if (legend) { var lg = doc.createElement('ul'); lg.className = 'nds-chart__legend'; lg.innerHTML = legend; el.appendChild(lg); }

    var box = global.getComputedStyle(el), side = parseFloat(box.paddingLeft) + parseFloat(box.paddingRight) || 0;
    var W = Math.max(280, Math.round(el.clientWidth - side || 560));
    var out = TYPES[type]({ W: W, labels: labels, series: series, percent: percent, empty: empty, uid: uid, cs: cs, fmt: fmt, axis: opts.format || num, paint: paint, solid: solid });
    var flat = type === 'hbar' || type === 'stack' || type === 'funnel', svg = out.svg, hits = out.hits;
    if (cs.fill === 'gradient' || cs.area) svg = gradDefs(uid, Math.min(5, type === 'hbar' && cs.rowColors ? labels.length : series.length), flat) + svg;
    hits.forEach(function (h, k) { svg += '<rect class="hit" data-hit="' + k + '" x="' + h.x + '" y="' + h.y + '" width="' + h.w + '" height="' + h.h + '"/>'; });
    var cap = el.querySelector('figcaption');
    var wrap = doc.createElement('div');
    wrap.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + out.H + '" width="' + W + '" height="' + out.H + '" role="img" aria-label="' + esc((cap ? cap.textContent.trim() + '. ' : '') + 'Chart; open the data table below for values.') + '">' + svg + '</svg>';
    var svgEl = wrap.firstChild;
    el.appendChild(svgEl);
    fitLineEndNames(svgEl, W);
    var tip = doc.createElement('div'); tip.className = 'nds-chart__tip'; tip.hidden = true;
    el.appendChild(tip);
    var cross = svgEl.querySelector('.crosshair');
    function hide() { tip.hidden = true; if (cross) cross.setAttribute('visibility', 'hidden'); }
    svgEl.addEventListener('pointermove', function (e) {
      var r = e.target.closest('[data-hit]');
      if (!r) return hide();
      var h = hits[+r.getAttribute('data-hit')];
      tip.innerHTML = '<b>' + esc(labels[h.i]) + '</b>' + h.s.map(function (si) {
        var v = series[si].values[h.i], share = percent && h.total ? ' (' + Math.round(v / h.total * 100) + '%)' : '';
        return '<span class="nds-chart__tip-row"><i aria-hidden="true" style="background:' + (type === 'range' || type === 'heatmap' ? hue(0) : solid(si)) + '"></i><span class="nds-chart__tip-text">' + esc(series[si].name) + ': ' + esc(v == null ? empty : fmt(v)) + share + '</span></span>';
      }).join('') + (h.note ? '<div>' + esc(h.note) + '</div>' : '');
      tip.hidden = false;
      // The positioned containing block starts at the inside of the figure's border.
      var b = el.getBoundingClientRect(), x = e.clientX - b.left - el.clientLeft;
      var px = x + 14, right = Math.max(0, el.clientWidth - tip.offsetWidth);
      if (px > right) px = x - tip.offsetWidth - 14;
      tip.style.left = Math.max(0, Math.min(px, right)) + 'px';
      tip.style.top = (e.clientY - b.top - el.clientTop + 14) + 'px';
      if (cross && h.cx != null) { cross.setAttribute('x1', h.cx); cross.setAttribute('x2', h.cx); cross.setAttribute('visibility', 'visible'); }
    });
    svgEl.addEventListener('pointerleave', hide);
    el.appendChild(table(type, labels, series, fmt, empty, cap ? cap.textContent.trim() : ''));
    watch(el);
  }

  /** End names duplicate the legend and table. Fit their visual text to the
   * right margin using the actual rendered font, not a character-width guess.
   * Keep the full series name in the legend, data table and pointer tooltip. */
  function fitLineEndNames(svg, W) {
    var names = Array.prototype.map.call(svg.querySelectorAll('.line-end-name'), function (node) {
      return { node: node, full: node.textContent };
    });
    if (!names.length) return;
    function fit() {
      if (!svg.isConnected) return;
      names.forEach(function (entry) {
        var node = entry.node, full = entry.full, edge = W - 4;
        node.textContent = full;
        function inside() { var b = node.getBBox(); return b.x >= 0 && b.x + b.width <= edge; }
        if (inside()) return;
        var chars = Array.from(full), low = 0, high = chars.length;
        // Binary search for a prefix, including the ellipsis in every measurement.
        while (low < high) {
          var mid = Math.ceil((low + high) / 2);
          node.textContent = chars.slice(0, mid).join('') + '…';
          if (inside()) low = mid; else high = mid - 1;
        }
        node.textContent = chars.slice(0, low).join('') + '…';
        if (!inside()) node.textContent = '';
      });
    }
    fit();
    // Webfont loading can change glyph widths without changing the figure width.
    if (doc.fonts && doc.fonts.status === 'loading') doc.fonts.ready.then(fit);
  }

  /** The same numbers as text. In a heatmap the rows are series, as they are drawn. */
  function table(type, labels, series, fmt, empty, title) {
    var box = doc.createElement('details'); box.className = 'nds-chart__table';
    var cell = function (v) { return '<td>' + esc(v == null ? empty : fmt(v)) + '</td>'; };
    var head = function (names) { return '<thead><tr><td></td>' + names.map(function (n) { return '<th scope="col">' + esc(n) + '</th>'; }).join('') + '</tr></thead>'; };
    var row = function (name, cells) { return '<tr><th scope="row">' + esc(name) + '</th>' + cells.join('') + '</tr>'; };
    var body = type === 'heatmap'
      ? head(labels) + '<tbody>' + series.map(function (s) { return row(s.name, labels.map(function (_, i) { return cell(s.values[i]); })); }).join('')
      : head(series.map(function (s) { return s.name; })) + '<tbody>' + labels.map(function (l, i) { return row(l, series.map(function (s) { return cell(s.values[i]); })); }).join('');
    box.innerHTML = '<summary>Show data table</summary><p class="nds-chart__scroll-hint" hidden>Scroll sideways to see more columns.</p><div class="nds-chart__scroll" role="region" tabindex="0"><table>' + body + '</tbody></table></div>';
    box.querySelector('.nds-chart__scroll').setAttribute('aria-label', title ? title + ': data table' : 'Chart data table');
    box.addEventListener('toggle', function () { updateTableScroll(box); });
    return box;
  }

  function updateTableScroll(box) {
    if (!box || !box.open) return;
    var scroll = box.querySelector('.nds-chart__scroll');
    var overflow = scroll.scrollWidth > scroll.clientWidth + 1;
    scroll.tabIndex = overflow ? 0 : -1;
    box.querySelector('.nds-chart__scroll-hint').hidden = !overflow;
  }

  /** Redraws on a change of width, with whatever data the chart was last given. */
  function watch(el) {
    if (el.__ndsRO || !global.ResizeObserver) return;
    var last = el.clientWidth;
    el.__ndsRO = new global.ResizeObserver(function () {
      var open = el.querySelector('.nds-chart__table[open]');
      if (Math.abs(el.clientWidth - last) <= 24) return updateTableScroll(open);
      last = el.clientWidth;
      var active = doc.activeElement, oldScroll = open && open.querySelector('.nds-chart__scroll');
      var focused = open && open.contains(active) && (active === oldScroll ? '.nds-chart__scroll' : 'summary');
      var offset = oldScroll ? oldScroll.scrollLeft : 0;
      var summaryFocused = !open && active === el.querySelector('.nds-chart__table summary');
      chart(el, el.__ndsChart);
      var next = el.querySelector('.nds-chart__table');
      if (!next) return;
      if (open) {
        next.open = true;
        updateTableScroll(next);
        next.querySelector('.nds-chart__scroll').scrollLeft = offset;
      }
      if (focused || summaryFocused) next.querySelector(focused || 'summary').focus({ preventScroll: true });
    });
    el.__ndsRO.observe(el);
  }

  function sparkMarkup(vals) {
    if (vals.length < 2) return '';
    var W = 200, H = 36, min = Math.min.apply(null, vals), max = Math.max.apply(null, vals), rng = max - min || 1;
    var pts = vals.map(function (v, i) { return [i / (vals.length - 1) * (W - 8) + 4, H - 4 - (v - min) / rng * (H - 8)]; });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none"><path d="' + pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('') + '" vector-effect="non-scaling-stroke"/><circle cx="' + pts[pts.length - 1][0] + '" cy="' + pts[pts.length - 1][1] + '" r="4"/></svg>';
  }

  return { chart: chart, sparkMarkup: sparkMarkup };
}

let style = { marker: 'circle', bar: 'round', fill: 'solid', area: false, rowColors: false };
const charts = createCharts(globalThis, () => style);
export const drawChart = charts.chart;
export const sparkMarkup = charts.sparkMarkup;
export function setChartStyle(next) { style = { ...style, ...next }; }
