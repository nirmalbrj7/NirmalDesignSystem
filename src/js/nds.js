/*! Nirmal Design System __VERSION__ — behaviour layer. One classic script, no dependencies. */
(function (global) {
  'use strict';
  /*__ICONS__*/
  var doc = global.document;
  var root = doc.documentElement;
  var MODES = ['day', 'night', 'evening', 'bright'];
  var store = {
    get: function (k) { try { return global.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { global.localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };
  function cssVar(name, el) { return getComputedStyle(el || root).getPropertyValue(name).trim(); }
  function $all(sel, scope) { return Array.prototype.slice.call((scope || doc).querySelectorAll(sel)); }
  function emit(el, name, detail) { el.dispatchEvent(new CustomEvent(name, { bubbles: true, detail: detail })); }
  function once(el, key) { if (el['__nds' + key]) return false; el['__nds' + key] = true; return true; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- icons ---------- */
  // A theme may redraw any icon (NDS.theme.icons); the shared drawing is the fallback.
  function iconBody(name) { var t = (NDS.theme || {}).icons; return (t && t[name]) || ICONS[name]; }
  function icon(name, cls, label) {
    var body = iconBody(name);
    if (!body) return '';
    var a11y = label ? ' role="img" aria-label="' + esc(label) + '"' : ' aria-hidden="true" focusable="false"';
    return '<svg class="nds-icon' + (cls ? ' ' + cls : '') + '" data-nds-i="' + esc(name) + '" viewBox="0 0 24 24"' + a11y + '>' + body + '</svg>';
  }
  // after a theme switch, redraw icons already on the page
  function repaintIcons(scope) { $all('svg[data-nds-i]', scope).forEach(function (s) { var b = iconBody(s.getAttribute('data-nds-i')); if (b) s.innerHTML = b; }); }
  function renderIcons(scope) {
    $all('i[data-nds-icon]', scope).forEach(function (i) {
      var html = icon(i.getAttribute('data-nds-icon'), i.className, i.getAttribute('aria-label'));
      if (!html) return;
      var tpl = doc.createElement('template');
      tpl.innerHTML = html;
      var svg = tpl.content.firstChild;
      if (i.getAttribute('style')) svg.setAttribute('style', i.getAttribute('style'));
      i.replaceWith(svg);
    });
  }

  /* ---------- token-painted art: logo, illicons, illustrations ---------- */
  var PH = { p: 'primary', p2: 'primary-subtle', a: 'accent', a2: 'accent-subtle', k: 'text', m: 'text-muted', s: 'surface', b: 'bg', h: 'highlight', e: 'border-subtle', pa: 'pattern-a', pb: 'pattern-b', i: 'info', w: 'warning' };
  function paint(tpl) { return tpl.replace(/\{(p2|a2|pa|pb|[pakmsbheiw])\}/g, function (_, k) { return 'var(--nds-' + PH[k] + ')'; }); }
  // {F:x,y,w,h,s}: a floor of the theme's pattern, scaled so one tile spans two cells of s.
  var floorSeq = 0;
  function floors(tpl) {
    var P = (NDS.theme || {}).pattern, defs = '';
    var body = tpl.replace(/\{F:([\d.,]+)\}/g, function (_, args) {
      var a = args.split(',').map(Number), box = 'x="' + a[0] + '" y="' + a[1] + '" width="' + a[2] + '" height="' + a[3] + '"';
      if (!P || !P.svg) return '<rect ' + box + ' fill="{pb}"/>';
      var tw = P.w || P.tile, th = P.h || P.tile, k = 2 * a[4] / tw, id = 'nds-floor-' + (++floorSeq);
      defs += '<pattern id="' + id + '" patternUnits="userSpaceOnUse" x="' + a[0] + '" y="' + a[1] + '" width="' + +(tw * k).toFixed(3) + '" height="' + +(th * k).toFixed(3) + '"><g transform="scale(' + +k.toFixed(5) + ')">' + P.svg.replace(/\{a\}/g, '{pa}').replace(/\{b\}/g, '{pb}') + '</g></pattern>';
      return '<rect ' + box + ' fill="url(#' + id + ')"/>';
    });
    return (defs ? '<defs>' + defs + '</defs>' : '') + body;
  }
  function renderArt(scope) {
    var theme = NDS.theme || {};
    $all('[data-nds-logo]', scope).forEach(function (el) {
      if (!once(el, 'logo') || !theme.logo) return;
      var size = parseFloat(el.getAttribute('data-size')) || 40;
      var sunR = size < 24 ? 6 : 4.5;
      el.classList.add('nds-logo');
      el.style.setProperty('--nds-logo-size', size + 'px');
      if (!el.hasAttribute('role')) el.setAttribute('role', 'img');
      if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', 'Nirmal');
      el.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true">' + (theme.logo.tile || '<rect class="tile" width="64" height="64" rx="' + theme.logo.tileRx + '"/>') + theme.logo.marks + theme.logo.n + theme.logo.sun.replace('{sunR}', sunR) + '</svg>' + (el.hasAttribute('data-lockup') ? '<span class="nds-logo__word" aria-hidden="true">Nirmal</span>' : '');
    });
    $all('[data-nds-illicon]', scope).forEach(function (el) {
      var def = ILLICONS[el.getAttribute('data-nds-illicon')];
      if (!def || !once(el, 'illicon')) return;
      el.innerHTML = '<svg viewBox="0 0 64 64" role="img" aria-label="' + esc(el.getAttribute('aria-label') || def.label) + '">' + paint(def.svg) + '</svg>';
    });
    $all('[data-nds-illustration]', scope).forEach(function (el) {
      var def = ILLUSTRATIONS[el.getAttribute('data-nds-illustration')];
      if (!def || !once(el, 'illustration')) return;
      el.innerHTML = '<svg viewBox="0 0 320 240" role="img" aria-label="' + esc(el.getAttribute('aria-label') || def.label) + '">' + paint(floors(def.svg)) + '</svg>';
    });
  }

  /* ---------- modes: day, night, evening, bright, auto ---------- */
  var follow = { on: false, timer: null, mqs: [] };
  var mode = {
    list: MODES.slice(),
    get: function (target) { return (target || root).getAttribute('data-theme') || 'day'; },
    resolve: function (opts) {
      opts = opts || {};
      var mm = global.matchMedia ? function (q) { return global.matchMedia(q).matches; } : function () { return false; };
      if (mm('(prefers-contrast: more)') || mm('(forced-colors: active)')) return 'bright';
      if (opts.lux != null && opts.lux > 10000) return 'bright';
      var useTime = opts.time != null ? opts.time : store.get('nds-follow-time') === '1';
      if (useTime) {
        var h = (opts.now || new Date()).getHours();
        var sunset = opts.sunset != null ? opts.sunset : 18;
        if (h >= 21 || h < 6) return 'night';
        if (h >= sunset) return 'evening';
        return 'day';
      }
      return mm('(prefers-color-scheme: dark)') ? 'night' : 'day';
    },
    set: function (m, opts) {
      opts = opts || {};
      var target = opts.target || root;
      if (m === 'auto') { mode.follow(opts); }
      else {
        if (MODES.indexOf(m) < 0) throw new Error('Unknown mode ' + m);
        if (target === root) mode.unfollow();
        target.setAttribute('data-theme', m);
      }
      if (opts.persist !== false && target === root) store.set('nds-mode', m);
      syncSwitches(m);
      emit(target, 'nds:modechange', { mode: mode.get(target), choice: m });
      return m;
    },
    follow: function (opts) {
      opts = opts || {};
      mode.unfollow();
      follow.on = true;
      if (opts.time != null) store.set('nds-follow-time', opts.time ? '1' : '0');
      var apply = function () { root.setAttribute('data-theme', mode.resolve(opts)); emit(root, 'nds:modechange', { mode: mode.get(), choice: 'auto' }); };
      apply();
      if (global.matchMedia) ['(prefers-color-scheme: dark)', '(prefers-contrast: more)'].forEach(function (q) { var mq = global.matchMedia(q); var fn = function () { apply(); }; mq.addEventListener && mq.addEventListener('change', fn); follow.mqs.push([mq, fn]); });
      follow.timer = setInterval(apply, 5 * 60 * 1000);
      if (opts.light && 'AmbientLightSensor' in global) {
        try { var s = new global.AmbientLightSensor(); s.addEventListener('reading', function () { opts.lux = s.illuminance; apply(); }); s.start(); } catch (e) { /* permission denied */ }
      }
    },
    unfollow: function () { follow.on = false; clearInterval(follow.timer); follow.mqs.forEach(function (p) { p[0].removeEventListener && p[0].removeEventListener('change', p[1]); }); follow.mqs = []; },
    restore: function () { var saved = store.get('nds-mode'); if (saved) mode.set(saved, { persist: false }); return saved; }
  };
  function syncSwitches(choice) {
    $all('[data-nds-mode-switch] [data-mode]').forEach(function (b) { b.setAttribute('aria-checked', String(b.getAttribute('data-mode') === choice)); });
  }

  /* ---------- haptics ---------- */
  var haptics = {
    get enabled() { return store.get('nds-haptics') !== '0'; },
    set enabled(v) { store.set('nds-haptics', v ? '1' : '0'); },
    pattern: function (name) { var v = cssVar('--nds-haptic-' + name); return v ? v.split(/\s+/).map(Number) : null; }
  };
  function haptic(name) {
    if (!haptics.enabled || !global.navigator || !global.navigator.vibrate) return false;
    var p = haptics.pattern(name);
    return p ? global.navigator.vibrate(p) : false;
  }

  /* ---------- toast ---------- */
  function toast(o) {
    o = typeof o === 'string' ? { title: o } : (o || {});
    var region = doc.querySelector('.nds-toast-region');
    if (!region) { region = doc.createElement('div'); region.className = 'nds-toast-region'; region.setAttribute('role', 'status'); region.setAttribute('aria-live', 'polite'); doc.body.appendChild(region); }
    var t = doc.createElement('div');
    t.className = 'nds-toast nds-toast--' + (o.tone || 'neutral');
    t.innerHTML = '<span class="nds-toast__sun" aria-hidden="true"></span><div class="nds-toast__body"><p class="nds-toast__title">' + esc(o.title || '') + '</p>' + (o.body ? '<p>' + esc(o.body) + '</p>' : '') + '</div>' + (o.action ? '<button type="button" class="nds-toast__action">' + esc(o.action) + '</button>' : '');
    region.appendChild(t);
    if (o.tone === 'success') haptic('success');
    var remaining = o.duration || 5000, start = Date.now(), timer;
    var leave = function () { t.classList.add('is-leaving'); setTimeout(function () { t.remove(); }, 240); };
    var run = function () { start = Date.now(); timer = setTimeout(leave, remaining); };
    var pause = function () { clearTimeout(timer); remaining -= Date.now() - start; };
    t.addEventListener('mouseenter', pause); t.addEventListener('mouseleave', run);
    t.addEventListener('focusin', pause); t.addEventListener('focusout', run);
    var btn = t.querySelector('.nds-toast__action');
    if (btn) btn.addEventListener('click', function () { if (o.onAction) o.onAction(); leave(); });
    run();
    return { close: leave, el: t };
  }

  /* ---------- widgets ---------- */
  function wireTabs(scope) {
    $all('[data-nds-tabs]', scope).forEach(function (w) {
      if (!once(w, 'tabs')) return;
      var tabs = $all('[role="tab"]', w);
      var select = function (tab, focus) {
        tabs.forEach(function (t) {
          var on = t === tab;
          t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
          var p = doc.getElementById(t.getAttribute('aria-controls')); if (p) p.hidden = !on;
        });
        if (focus) tab.focus();
        emit(w, 'nds:change', { tab: tab.id });
      };
      tabs.forEach(function (t, i) {
        t.tabIndex = t.getAttribute('aria-selected') === 'true' ? 0 : -1;
        t.addEventListener('click', function () { select(t); });
        t.addEventListener('keydown', function (e) {
          var k = e.key, n = tabs.length, j = null;
          if (k === 'ArrowRight') j = (i + 1) % n; else if (k === 'ArrowLeft') j = (i - 1 + n) % n; else if (k === 'Home') j = 0; else if (k === 'End') j = n - 1;
          if (j != null) { e.preventDefault(); select(tabs[j], true); }
        });
      });
    });
  }
  function wireRadios(scope) {
    $all('[role="radiogroup"]', scope).forEach(function (g) {
      var items = $all('button[role="radio"]', g);
      if (!items.length || !once(g, 'radios')) return;
      var pick = function (b, focus) {
        items.forEach(function (x) { var on = x === b; x.setAttribute('aria-checked', String(on)); x.tabIndex = on ? 0 : -1; });
        if (focus) b.focus();
        haptic('select');
        if (g.hasAttribute('data-nds-mode-switch')) mode.set(b.getAttribute('data-mode'));
        emit(g, 'nds:change', { value: b.getAttribute('data-mode') || b.value || b.textContent.trim() });
      };
      items.forEach(function (b, i) {
        b.tabIndex = b.getAttribute('aria-checked') === 'true' ? 0 : -1;
        b.addEventListener('click', function () { pick(b); });
        b.addEventListener('keydown', function (e) {
          var n = items.length, j = null;
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % n; else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + n) % n;
          if (j != null) { e.preventDefault(); pick(items[j], true); }
        });
      });
    });
  }
  function wireMenus(scope) {
    $all('[data-nds-menu]', scope).forEach(function (m) {
      if (!once(m, 'menu')) return;
      var btn = m.querySelector('[aria-haspopup]'), list = m.querySelector('[role="menu"]');
      if (!btn || !list) return;
      var items = function () { return $all('[role^="menuitem"]', list); };
      var close = function (focusBtn) { list.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (focusBtn) btn.focus(); };
      var open = function (first) { list.hidden = false; btn.setAttribute('aria-expanded', 'true'); var it = items(); if (it.length) (first === 'last' ? it[it.length - 1] : it[0]).focus(); };
      btn.addEventListener('click', function () { list.hidden ? open() : close(); });
      btn.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown') { e.preventDefault(); open(); } else if (e.key === 'ArrowUp') { e.preventDefault(); open('last'); } });
      list.addEventListener('keydown', function (e) {
        var it = items(), i = it.indexOf(doc.activeElement);
        if (e.key === 'Escape') { e.preventDefault(); close(true); }
        else if (e.key === 'ArrowDown') { e.preventDefault(); it[(i + 1) % it.length].focus(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); it[(i - 1 + it.length) % it.length].focus(); }
        else if (e.key === 'Tab') close();
        else if (e.key.length === 1) { var hit = it.filter(function (x) { return x.textContent.trim().toLowerCase().indexOf(e.key.toLowerCase()) === 0; })[0]; if (hit) hit.focus(); }
      });
      list.addEventListener('click', function (e) { if (e.target.closest('[role^="menuitem"]')) close(true); });
      doc.addEventListener('click', function (e) { if (!m.contains(e.target)) close(); });
    });
  }
  function wireDialogs(scope) {
    $all('[data-nds-open]', scope).forEach(function (b) {
      if (!once(b, 'open')) return;
      b.addEventListener('click', function () {
        var d = doc.getElementById(b.getAttribute('data-nds-open'));
        if (d && d.showModal) { d.showModal(); d.__ndsReturn = b; }
      });
    });
    $all('dialog.nds-dialog, dialog.nds-sheet', scope).forEach(function (d) {
      if (!once(d, 'dialog')) return;
      d.addEventListener('click', function (e) {
        if (e.target.closest('[data-nds-close]')) d.close();
        else if (e.target === d) { var r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close(); }
      });
      d.addEventListener('close', function () { if (d.__ndsReturn) d.__ndsReturn.focus(); });
    });
  }
  function wireSmall(scope) {
    $all('[data-nds-toggle]', scope).forEach(function (b) {
      if (!once(b, 'toggle')) return;
      b.addEventListener('click', function () { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on)); emit(b, 'nds:change', { pressed: on }); });
    });
    $all('[data-nds-haptic]', scope).forEach(function (el) {
      if (!once(el, 'haptic')) return;
      el.addEventListener(el.matches('input') ? 'change' : 'click', function () { haptic(el.getAttribute('data-nds-haptic')); });
    });
    $all('[data-nds-toast]', scope).forEach(function (b) {
      if (!once(b, 'toastbtn')) return;
      b.addEventListener('click', function () { var o = {}; try { o = JSON.parse(b.getAttribute('data-nds-toast') || '{}'); } catch (e) { o = { title: b.getAttribute('data-nds-toast') }; } toast(o); });
    });
    $all('input[data-indeterminate]', scope).forEach(function (i) { i.indeterminate = true; });
    $all('[data-nds-slider]', scope).forEach(function (s) {
      if (!once(s, 'slider')) return;
      var out = s.id ? doc.querySelector('output[for="' + s.id + '"]') : null;
      var last = s.value;
      var sync = function () {
        var pct = (s.value - (s.min || 0)) / ((s.max || 100) - (s.min || 0)) * 100;
        s.style.setProperty('--nds-fill', pct + '%');
        if (out) out.textContent = s.value + (out.getAttribute('data-unit') || '');
        if (s.value !== last) { haptic('select'); last = s.value; }
      };
      s.addEventListener('input', sync); sync();
    });
    $all('textarea[data-nds-count]', scope).forEach(function (t) {
      if (!once(t, 'count')) return;
      var c = doc.getElementById((t.getAttribute('aria-describedby') || '').split(' ').filter(function (id) { var el = doc.getElementById(id); return el && el.hasAttribute('data-nds-counter'); })[0]);
      var sync = function () { if (c) c.textContent = t.value.length + ' / ' + t.maxLength; };
      t.addEventListener('input', sync); sync();
    });
    $all('[data-nds-search]', scope).forEach(function (s) {
      if (!once(s, 'search')) return;
      var input = s.querySelector('input'), clear = s.querySelector('.nds-search__clear');
      if (input && !input.placeholder) input.placeholder = ' ';
      if (clear) clear.addEventListener('click', function () { input.value = ''; input.focus(); emit(input, 'input'); });
      doc.addEventListener('keydown', function (e) { if (e.key === '/' && !/input|textarea|select/i.test(doc.activeElement.tagName) && !doc.activeElement.isContentEditable) { e.preventDefault(); input.focus(); } });
    });
    // Records: select-all for a DataTable, reveal for a SecretField, drawing for a SignatureCapture.
    $all('input[data-nds-select-all]', scope).forEach(function (all) {
      if (!once(all, 'selectall')) return;
      var table = all.closest('table'); if (!table) return;
      var rows = function () { return $all('tbody input[type="checkbox"]:not(:disabled)', table); };
      var sync = function () {
        var r = rows(), on = r.filter(function (c) { return c.checked; }).length;
        all.checked = on > 0 && on === r.length; all.indeterminate = on > 0 && on < r.length;
        r.forEach(function (c) { var tr = c.closest('tr'); if (tr) tr.setAttribute('aria-selected', String(c.checked)); });
        emit(table, 'nds:select', { count: on });
      };
      all.addEventListener('change', function () { rows().forEach(function (c) { c.checked = all.checked; }); sync(); });
      table.addEventListener('change', function (e) { if (e.target !== all && e.target.matches('tbody input[type="checkbox"]')) sync(); });
      sync();
    });
    $all('[data-nds-reveal]', scope).forEach(function (b) {
      if (!once(b, 'reveal')) return;
      var input = doc.getElementById(b.getAttribute('aria-controls')); if (!input) return;
      b.addEventListener('click', function () {
        var show = input.type === 'password'; input.type = show ? 'text' : 'password';
        b.setAttribute('aria-pressed', String(show)); b.setAttribute('aria-label', show ? 'Hide key' : 'Show key');
        var i = b.querySelector('svg[data-nds-i]'); if (i) { i.setAttribute('data-nds-i', show ? 'eye-off' : 'eye'); repaintIcons(b); }
      });
    });
    $all('[data-nds-signature]', scope).forEach(function (w) {
      if (!once(w, 'signature')) return;
      var cv = w.querySelector('canvas'); if (!cv || !cv.getContext) return;
      var ctx = cv.getContext('2d'), down = false, inked = false;
      var pos = function (e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
      cv.addEventListener('pointerdown', function (e) { down = true; cv.setPointerCapture(e.pointerId); var p = pos(e); ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = cssVar('--nds-text', cv) || '#000'; ctx.beginPath(); ctx.moveTo(p[0], p[1]); });
      cv.addEventListener('pointermove', function (e) { if (!down) return; var p = pos(e); ctx.lineTo(p[0], p[1]); ctx.stroke(); inked = true; });
      ['pointerup', 'pointercancel'].forEach(function (ev) { cv.addEventListener(ev, function () { if (down && inked) emit(w, 'nds:signature', { signed: true }); down = false; }); });
      var clear = w.querySelector('[data-nds-signature-clear]');
      if (clear) clear.addEventListener('click', function () { ctx.clearRect(0, 0, cv.width, cv.height); inked = false; emit(w, 'nds:signature', { signed: false }); });
    });
    $all('[data-nds-dropzone]', scope).forEach(function (z) {
      if (!once(z, 'drop')) return;
      ['dragenter', 'dragover'].forEach(function (ev) { z.addEventListener(ev, function () { z.classList.add('is-dragover'); }); });
      ['dragleave', 'drop'].forEach(function (ev) { z.addEventListener(ev, function () { z.classList.remove('is-dragover'); }); });
    });
    $all('[popovertarget]', scope).forEach(function (b) {
      if (!once(b, 'pop') || 'popover' in HTMLElement.prototype) return;
      b.addEventListener('click', function () { var p = doc.getElementById(b.getAttribute('popovertarget')); if (p) p.style.display = p.style.display === 'flex' ? 'none' : 'flex'; });
    });
  }

  /* ---------- calendar ---------- */
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DOW = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function fmt(d) { return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }
  function wireCalendars(scope) {
    $all('[data-nds-calendar]', scope).forEach(function (c) {
      if (!once(c, 'cal')) return;
      var start = parseInt(c.getAttribute('data-week-start') || '0', 10);
      var val = c.getAttribute('data-value') ? new Date(c.getAttribute('data-value') + 'T00:00:00') : new Date();
      var view = new Date(val.getFullYear(), val.getMonth(), 1);
      var today = iso(new Date());
      c.setAttribute('role', 'group');
      var draw = function (focusIso) {
        var first = (view.getDay() - start + 7) % 7;
        var days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
        var html = '<div class="nds-calendar__head"><button type="button" class="nds-icon-btn nds-icon-btn--sm" data-step="-1" aria-label="Previous month">' + icon('chevron-left') + '</button><span aria-live="polite">' + ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][view.getMonth()] + ' ' + view.getFullYear() + '</span><button type="button" class="nds-icon-btn nds-icon-btn--sm" data-step="1" aria-label="Next month">' + icon('chevron-right') + '</button></div><div class="nds-calendar__grid">';
        for (var i = 0; i < 7; i++) html += '<span class="nds-calendar__dow" aria-hidden="true">' + DOW[(i + start) % 7] + '</span>';
        for (var b = 0; b < first; b++) html += '<span></span>';
        for (var d = 1; d <= days; d++) {
          var dt = new Date(view.getFullYear(), view.getMonth(), d), k = iso(dt), sel = k === iso(val);
          html += '<button type="button" class="nds-calendar__day" data-date="' + k + '" aria-label="' + fmt(dt) + '"' + ' aria-pressed="' + sel + '"' + (k === today ? ' aria-current="date"' : '') + ' tabindex="' + (sel ? 0 : -1) + '">' + d + '</button>';
        }
        c.innerHTML = html + '</div>';
        if (!c.querySelector('[tabindex="0"]')) { var f = c.querySelector('.nds-calendar__day'); if (f) f.tabIndex = 0; }
        if (focusIso) { var t = c.querySelector('[data-date="' + focusIso + '"]'); if (t) { t.tabIndex = 0; t.focus(); } }
      };
      c.addEventListener('click', function (e) {
        var step = e.target.closest('[data-step]');
        if (step) { view.setMonth(view.getMonth() + parseInt(step.getAttribute('data-step'), 10)); draw(); return; }
        var day = e.target.closest('[data-date]');
        if (day) {
          val = new Date(day.getAttribute('data-date') + 'T00:00:00'); draw(iso(val));
          var input = c.getAttribute('data-for') && doc.getElementById(c.getAttribute('data-for'));
          if (input) input.value = fmt(val);
          haptic('select'); emit(c, 'nds:change', { value: iso(val) });
        }
      });
      c.addEventListener('keydown', function (e) {
        var day = e.target.closest('[data-date]'); if (!day) return;
        var map = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
        if (!(e.key in map)) return;
        e.preventDefault();
        var dt = new Date(day.getAttribute('data-date') + 'T00:00:00'); dt.setDate(dt.getDate() + map[e.key]);
        if (dt.getMonth() !== view.getMonth()) view = new Date(dt.getFullYear(), dt.getMonth(), 1);
        draw(iso(dt));
      });
      draw();
    });
  }

  /* ---------- charts ---------- */
  function niceMax(v) { if (v <= 0) return 1; var p = Math.pow(10, Math.floor(Math.log10(v))), n = v / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p; }
  function num(v) { return Math.abs(v) >= 1000 ? (v / 1000).toFixed(v >= 10000 ? 0 : 1) + 'k' : (Math.round(v * 100) / 100).toString(); }
  function seriesColor(i) { return 'var(--nds-chart-' + (i < 5 ? i + 1 : 'other') + ')'; }
  function roundedBar(x, y, w, h, r, horizontal) {
    r = Math.max(0, Math.min(r, (horizontal ? h : w) / 2, horizontal ? w : h));
    if (horizontal) return 'M' + x + ' ' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + r) + 'V' + (y + h - r) + 'Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w - r) + ' ' + (y + h) + 'H' + x + 'Z';
    return 'M' + x + ' ' + (y + h) + 'V' + (y + r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + r) + 'V' + (y + h) + 'Z';
  }
  // Theme hooks for chart marks: NDS.theme.chart = { marker: 'diamond', bar: 'blade' }.
  function chartStyle() { return (NDS.theme || {}).chart || {}; }
  function bladeBar(x, y, w, h, horizontal) {
    if (horizontal) { var c1 = Math.min(h * 0.8, w * 0.4); return 'M' + x + ' ' + y + 'H' + (x + w) + 'L' + (x + w - c1) + ' ' + (y + h) + 'H' + x + 'Z'; }
    var c = Math.min(w * 0.7, h * 0.4);
    return 'M' + x + ' ' + (y + h) + 'V' + (y + c) + 'L' + (x + w) + ' ' + y + 'V' + (y + h) + 'Z';
  }
  function barPath(x, y, w, h, r, horizontal) { return chartStyle().bar === 'blade' ? bladeBar(x, y, w, h, horizontal) : roundedBar(x, y, w, h, r, horizontal); }
  // Optional colour hooks: chart.fill = 'gradient' paints bars and areas with a fade of their series colour,
  // chart.area = true fills under lines, chart.rowColors = true gives each row of a one-series hbar its own colour.
  var chartSeq = 0;
  function gradDefs(uid, n, horizontal) {
    var d = '<defs>';
    for (var i = 0; i < n; i++) {
      var c = seriesColor(i);
      d += '<linearGradient id="' + uid + '-b' + i + '" x1="0" y1="0" x2="' + (horizontal ? 1 : 0) + '" y2="' + (horizontal ? 0 : 1) + '">' +
        (horizontal ? '<stop offset="0" style="stop-color:' + c + ';stop-opacity:.78"/><stop offset="1" style="stop-color:' + c + '"/>'
                    : '<stop offset="0" style="stop-color:' + c + '"/><stop offset="1" style="stop-color:' + c + ';stop-opacity:.78"/>') + '</linearGradient>' +
        '<linearGradient id="' + uid + '-a' + i + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:' + c + ';stop-opacity:.32"/><stop offset="1" style="stop-color:' + c + ';stop-opacity:0"/></linearGradient>';
    }
    return d + '</defs>';
  }
  function barFill(uid, i) { return chartStyle().fill === 'gradient' ? 'url(#' + uid + '-b' + i + ')' : seriesColor(i); }
  function marker(x, y, fill) {
    if (chartStyle().marker === 'diamond') return '<path class="marker" d="M' + x + ' ' + (y - 6) + 'l6 6-6 6-6-6z" fill="' + fill + '"/>';
    return '<circle class="marker" cx="' + x + '" cy="' + y + '" r="4.5" fill="' + fill + '"/>';
  }
  function chart(el, opts) {
    opts = opts || {};
    var type = opts.type || el.getAttribute('data-nds-chart') || 'bar';
    var labels = opts.labels || JSON.parse(el.getAttribute('data-labels') || '[]');
    var series = opts.series || JSON.parse(el.getAttribute('data-series') || '[]');
    var unit = opts.unit != null ? opts.unit : (el.getAttribute('data-unit') || '');
    $all('.nds-chart__legend, svg, .nds-chart__tip, .nds-chart__table', el).forEach(function (n) { if (n.parentNode === el) n.remove(); });
    if (series.length > 1) {
      var lg = doc.createElement('ul'); lg.className = 'nds-chart__legend';
      lg.innerHTML = series.map(function (s, i) { return '<li><span class="nds-chart__key' + (type === 'line' ? ' nds-chart__key--line' : '') + '" style="background:' + seriesColor(i) + '"></span>' + esc(s.name) + '</li>'; }).join('');
      el.appendChild(lg);
    }
    var W = Math.max(280, Math.round(el.clientWidth - 32 || 560));
    var max = niceMax(Math.max.apply(null, series.reduce(function (a, s) { return a.concat(s.values); }, [0])));
    var svg = '', H, ticks = 4;
    var tip = doc.createElement('div'); tip.className = 'nds-chart__tip'; tip.hidden = true;
    var hits = [];
    var cs = chartStyle(), uid = 'nds-ch' + (++chartSeq);
    if (cs.fill === 'gradient' || cs.area) svg += gradDefs(uid, Math.min(5, type === 'hbar' && cs.rowColors ? labels.length : series.length), type === 'hbar');
    if (type === 'hbar') {
      var rowH = 34, padL = Math.min(180, Math.max.apply(null, labels.map(function (l) { return String(l).length; })) * 7 + 12), padR = 56;
      H = labels.length * rowH + 24;
      var iw = W - padL - padR, x = function (v) { return padL + v / max * iw; };
      svg += '<g class="grid">'; for (var t = 0; t <= ticks; t++) svg += '<line x1="' + x(max * t / ticks) + '" x2="' + x(max * t / ticks) + '" y1="0" y2="' + (H - 24) + '"/>'; svg += '</g>';
      svg += '<g class="axis">'; for (t = 0; t <= ticks; t++) svg += '<text x="' + x(max * t / ticks) + '" y="' + (H - 6) + '" text-anchor="middle">' + num(max * t / ticks) + '</text>'; svg += '</g>';
      labels.forEach(function (l, i) {
        var y = i * rowH + 6, v = series[0].values[i], bw = Math.max(0, x(v) - padL);
        svg += '<text class="direct-label" x="' + (padL - 8) + '" y="' + (y + 15) + '" text-anchor="end" style="font-weight:500">' + esc(l) + '</text>';
        var ci = cs.rowColors && series.length === 1 ? i % 5 : 0;
        svg += '<path class="bar" d="' + barPath(padL, y, bw, 20, 4, true) + '" fill="' + barFill(uid, ci) + '"/>';
        svg += '<text class="direct-label" x="' + (padL + bw + 6) + '" y="' + (y + 15) + '">' + num(v) + esc(unit) + '</text>';
        hits.push({ x: padL, y: y, w: Math.max(bw, 24), h: 20, i: i, s: [0] });
      });
    } else {
      H = 240;
      var pl = 40, pr = type === 'line' && series.length <= 4 ? 84 : 12, pt = 12, pb = 28, ih = H - pt - pb, iwd = W - pl - pr;
      var y2 = function (v) { return pt + ih - v / max * ih; };
      svg += '<g class="grid">'; for (var g = 1; g <= ticks; g++) svg += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y2(max * g / ticks) + '" y2="' + y2(max * g / ticks) + '"/>'; svg += '</g>';
      svg += '<g class="axis">'; for (g = 0; g <= ticks; g++) svg += '<text x="' + (pl - 8) + '" y="' + (y2(max * g / ticks) + 4) + '" text-anchor="end">' + num(max * g / ticks) + '</text>';
      var step = iwd / labels.length;
      labels.forEach(function (l, i) { svg += '<text x="' + (pl + step * i + step / 2) + '" y="' + (H - 8) + '" text-anchor="middle">' + esc(l) + '</text>'; });
      svg += '</g><line class="baseline" x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y2(0) + '" y2="' + y2(0) + '"/>';
      if (type === 'line') {
        var cx = function (i) { return pl + step * i + step / 2; };
        series.forEach(function (s, si) {
          var d = s.values.map(function (v, i) { return (i ? 'L' : 'M') + cx(i).toFixed(1) + ' ' + y2(v).toFixed(1); }).join('');
          if (cs.area && si < 5) svg += '<path class="series-area" d="' + d + 'L' + cx(s.values.length - 1).toFixed(1) + ' ' + y2(0) + 'L' + cx(0).toFixed(1) + ' ' + y2(0) + 'Z" fill="url(#' + uid + '-a' + si + ')"/>';
          svg += '<path class="series-line" d="' + d + '" stroke="' + seriesColor(si) + '"/>';
          s.values.forEach(function (v, i) { svg += marker(cx(i), y2(v), seriesColor(si)); });
          if (series.length <= 4) { var lv = s.values[s.values.length - 1]; svg += '<text class="direct-label" x="' + (cx(s.values.length - 1) + 10) + '" y="' + (y2(lv) + 4) + '">' + esc(s.name) + '</text>'; }
        });
        svg += '<line class="crosshair" x1="0" x2="0" y1="' + pt + '" y2="' + (pt + ih) + '" visibility="hidden"/>';
        labels.forEach(function (l, i) { hits.push({ x: pl + step * i, y: pt, w: step, h: ih, i: i, cx: cx(i), s: series.map(function (_, k) { return k; }) }); });
      } else {
        var n = series.length, gw = Math.min(step * 0.72, 28 * n + 2 * (n - 1)), bw2 = (gw - 2 * (n - 1)) / n;
        labels.forEach(function (l, i) {
          var gx = pl + step * i + (step - gw) / 2;
          series.forEach(function (s, si) {
            var v = s.values[i], bx = gx + si * (bw2 + 2), by = y2(v);
            svg += '<path class="bar" d="' + barPath(bx, by, bw2, y2(0) - by, 4) + '" fill="' + (si < 5 ? barFill(uid, si) : seriesColor(si)) + '"/>';
            hits.push({ x: bx, y: pt, w: bw2, h: ih, i: i, s: [si] });
          });
        });
      }
    }
    hits.forEach(function (h, k) { svg += '<rect class="hit" data-hit="' + k + '" x="' + h.x + '" y="' + h.y + '" width="' + h.w + '" height="' + h.h + '"/>'; });
    var cap = el.querySelector('figcaption');
    var wrap = doc.createElement('div');
    wrap.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="' + esc((cap ? cap.textContent.trim() + '. ' : '') + 'Chart; open the data table below for values.') + '">' + svg + '</svg>';
    var svgEl = wrap.firstChild;
    el.appendChild(svgEl);
    el.appendChild(tip);
    var cross = svgEl.querySelector('.crosshair');
    svgEl.addEventListener('mousemove', function (e) {
      var r = e.target.closest('[data-hit]');
      if (!r) { tip.hidden = true; if (cross) cross.setAttribute('visibility', 'hidden'); return; }
      var h = hits[+r.getAttribute('data-hit')];
      tip.innerHTML = '<b>' + esc(labels[h.i]) + '</b>' + h.s.map(function (si) { return '<span><i style="background:' + seriesColor(si) + '"></i>' + esc(series[si].name) + ': ' + num(series[si].values[h.i]) + esc(unit) + '</span>'; }).join('');
      tip.hidden = false;
      var box = el.getBoundingClientRect();
      var px = e.clientX - box.left + 14, py = e.clientY - box.top + 14;
      if (px + 170 > box.width) px -= 190;
      tip.style.left = px + 'px'; tip.style.top = py + 'px';
      if (cross && h.cx != null) { cross.setAttribute('x1', h.cx); cross.setAttribute('x2', h.cx); cross.setAttribute('visibility', 'visible'); }
    });
    svgEl.addEventListener('mouseleave', function () { tip.hidden = true; if (cross) cross.setAttribute('visibility', 'hidden'); });
    var table = doc.createElement('details'); table.className = 'nds-chart__table';
    table.innerHTML = '<summary>Show data table</summary><table><thead><tr><th scope="col"></th>' + series.map(function (s) { return '<th scope="col">' + esc(s.name) + '</th>'; }).join('') + '</tr></thead><tbody>' + labels.map(function (l, i) { return '<tr><th scope="row">' + esc(l) + '</th>' + series.map(function (s) { return '<td>' + num(s.values[i]) + esc(unit) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    el.appendChild(table);
    if (!el.__ndsRO && global.ResizeObserver) { var lastW = el.clientWidth; el.__ndsRO = new ResizeObserver(function () { if (Math.abs(el.clientWidth - lastW) > 24) { lastW = el.clientWidth; chart(el, opts); } }); el.__ndsRO.observe(el); }
  }
  function spark(el) {
    var vals = JSON.parse(el.getAttribute('data-nds-spark') || '[]'); if (vals.length < 2) return;
    var W = 200, H = 36, min = Math.min.apply(null, vals), max = Math.max.apply(null, vals), rng = max - min || 1;
    var pts = vals.map(function (v, i) { return [i / (vals.length - 1) * (W - 8) + 4, H - 4 - (v - min) / rng * (H - 8)]; });
    el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none"><path d="' + pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('') + '" vector-effect="non-scaling-stroke"/><circle cx="' + pts[pts.length - 1][0] + '" cy="' + pts[pts.length - 1][1] + '" r="4"/></svg>';
  }
  function renderCharts(scope) {
    $all('[data-nds-chart]', scope).forEach(function (el) { if (once(el, 'chart')) chart(el); });
    $all('[data-nds-spark]', scope).forEach(function (el) { if (once(el, 'spark')) spark(el); });
  }

  /* ---------- init ---------- */
  function init(scope) {
    scope = scope || doc;
    renderIcons(scope);
    renderArt(scope);
    wireTabs(scope); wireRadios(scope); wireMenus(scope); wireDialogs(scope); wireSmall(scope); wireCalendars(scope);
    renderCharts(scope);
    syncSwitches(store.get('nds-mode') || mode.get());
    return scope;
  }

  var NDS = global.NDS || {};
  NDS.version = '__VERSION__';
  NDS.init = init;
  NDS.icon = icon;
  NDS.icons = Object.keys(ICONS);
  NDS.illiconNames = Object.keys(ILLICONS);
  NDS.illustrationNames = Object.keys(ILLUSTRATIONS);
  NDS.mode = mode;
  NDS.haptic = haptic;
  NDS.haptics = haptics;
  NDS.toast = toast;
  NDS.chart = chart;
  NDS.illicon = function (name) { var d = ILLICONS[name]; return d ? '<svg viewBox="0 0 64 64" role="img" aria-label="' + esc(d.label) + '">' + paint(d.svg) + '</svg>' : ''; };
  NDS.illustration = function (name) { var d = ILLUSTRATIONS[name]; return d ? '<svg viewBox="0 0 320 240" role="img" aria-label="' + esc(d.label) + '">' + paint(floors(d.svg)) + '</svg>' : ''; };
  NDS.refresh = function (scope) {
    scope = scope || doc;
    repaintIcons(scope);
    $all('[data-nds-chart][data-labels]', scope).forEach(function (el) { if (el.__ndschart) chart(el); });
    $all('[data-nds-logo]', scope).forEach(function (el) { el.__ndslogo = false; });
    $all('[data-nds-illustration]', scope).forEach(function (el) { el.__ndsillustration = false; });
    renderArt(scope);
  };
  NDS.pulse = function (el) { el.classList.remove('nds-animate-pulse'); void el.offsetWidth; el.classList.add('nds-animate-pulse'); };
  NDS.token = function (name, el) { return cssVar('--' + name.replace(/^--/, ''), el); };
  global.NDS = NDS;
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', function () { if (!NDS.manual) init(); });
  else if (!NDS.manual) setTimeout(function () { init(); }, 0);
})(window);
