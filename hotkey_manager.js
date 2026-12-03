/* %% ship/craft/03_hotkey_manager.ipynb #ea005e0d */
window.__craftTpl = Object.assign(window.__craftTpl || {}, {"hk_overlay": "<dialog aria-label=\"Keyboard shortcuts\" class=\"craft-ui craft-overlay hk-overlay\"><div stack card class=\"craft-card hk-modal\"><div class=\"craft-modal-head hk-head\"><strong>Keyboard shortcuts</strong><span class=\"hk-sub\">Click Change to rebind · Esc cancels · ⊘ also disables a Solveit row's original key</span><button aria-label=\"Close\" data-ref=\"close\" type=\"button\" quiet class=\"craft-modal-x hk-close\">×</button></div><div class=\"hk-search-wrap\"><input placeholder=\"Filter shortcuts…\" aria-label=\"Filter shortcuts\" type=\"text\" class=\"hk-search\"></div><div class=\"hk-body\"></div><div class=\"craft-modal-foot hk-foot\"><span>Overrides are saved in this browser.</span><button type=\"button\" secondary data-size=\"sm\" class=\"hk-reset-all\">Reset all</button></div></div></dialog>"});

/* %% ship/craft/03_hotkey_manager.ipynb #8b08b80e */
(() => { /* iife:hotkeyManager */
/* #8b08b80e */
/* ── Hotkey manager ───────────────────────────────────────────────────
   Shared registry for page-level shortcuts, plus a settings modal that
   lists them all and lets you rebind them (press '?', or solveit's own
   shortcuts icon). Overrides are saved per browser.

   API on window.solveitHotkeys:
     register({id, label, group, combo, handler})  combo like 'Mod+B', '?', 'Escape'
     dispatch(e) -> true if an action consumed the KeyboardEvent
     openMenu() / refreshChips() / effective(id) / formatCombo(combo)

   Conventions:
   - 'Mod' matches ⌘ or Ctrl on any platform (labelled per platform).
   - Handlers return true when they consumed the event; anything else
     and the keypress falls through to the page untouched.
   - Combos without Mod are ignored while typing in a text field.
   - <kbd data-hotkey="id"> elements show the live combo and refresh
     automatically after a rebind.
   - Escape cancels rebind-capture mode, so it can't itself be bound.
   - Solveit's built-in bindings (hotkey_builtins.js) rebind by redispatch:
     the new combo re-fires the original keys on the same target so solveit's
     own handler runs the action; ⊘ on a menu row additionally swallows the
     original combo. Plain keys are never intercepted inside editors. */
  window.solveitHotkeys?.disable?.();
  const ac = new AbortController(), cap = {capture: true, signal: ac.signal};
  const {el: mkEl, mountTpl, qs, qsa, on, store, isMac} = window.__craftCMCore;
  const STORAGE_KEY = 'solveit-hotkeys:v1';

  let overrides = store.json(STORAGE_KEY, {});

  const actions = new Map(), order = [];
  let overlay = null, menuRefs = null, menuOpen = false, capturing = null;  // capturing: id being rebound
  let redispatching = false;  // true while a redispatched synthetic event propagates

  function parseCombo(combo) {
    const m = {meta: false, ctrl: false, shift: false, alt: false};
    let key = null;
    for (const part of String(combo).split('+')) {
      if (part === 'Mod') m.meta = m.ctrl = true;
      else if (part === 'Cmd') m.meta = true;
      else if (part === 'Ctrl') m.ctrl = true;
      else if (part === 'Shift') m.shift = true;
      else if (part === 'Alt') m.alt = true;
      else if (part) key = part;
    }
    return key && {m, key: key.length === 1 ? key.toLowerCase() : key};
  }

  function eventCombo(e) {
    if (['Shift', 'Control', 'Meta', 'Alt'].includes(e.key)) return null;  // bare modifier
    const m = {meta: e.metaKey, ctrl: e.ctrlKey, shift: e.shiftKey, alt: e.altKey};
    if (e.key.length === 1) m.shift = /[A-Z]/.test(e.key);  // 'A' implies Shift; '?' carries it in the char
    return {m, key: e.key.length === 1 ? e.key.toLowerCase() : e.key};
  }

  function sameMods(a, b) {  // a: parsed action mods ('Mod' means either); b: live event mods
    if (a.meta && a.ctrl) return b.meta || b.ctrl;
    if (a.meta) return b.meta && !b.ctrl;
    if (a.ctrl) return b.ctrl && !b.meta;
    return !b.meta && !b.ctrl;
  }
  const keyMatches = (evKey, acKey) => evKey === acKey || (/^\d-\d$/.test(acKey) && evKey.length === 1 && evKey >= acKey[0] && evKey <= acKey[2]);
  const sameCombo = (ev, ac) => !!ev && !!ac && keyMatches(ev.key, ac.key) && ev.m.shift === ac.m.shift && ev.m.alt === ac.m.alt && sameMods(ac.m, ev.m);

  function norm(o) { return typeof o === 'string' ? {combo: o, suppress: false} : (o ?? {combo: null, suppress: false}); }
  const isSuppressed = id => !!norm(overrides[id]).suppress;

  /* Tier B: rebind a Solveit built-in by re-firing its original combo as a
     synthetic keydown on the same target, so solveit's own handler runs it.
     `redispatching` guards the re-entrancy: the synthetic event passes back
     through dispatch() untouched instead of being matched and swallowed. */
  function redispatch(e, combo) {
    const c = parseCombo(combo);
    if (!c) return;
    const key = c.key.length === 1 && c.m.shift ? c.key.toUpperCase() : c.key;
    const code = c.key.length === 1 ? (/[a-z]/i.test(c.key) ? 'Key' + c.key.toUpperCase() : /\d/.test(c.key) ? 'Digit' + c.key : e.code) : e.code;
    const ev = new KeyboardEvent('keydown', {key, code, ctrlKey: c.m.ctrl, metaKey: c.m.meta, shiftKey: c.m.shift, altKey: c.m.alt, bubbles: true, cancelable: true, composed: true});
    redispatching = true;
    try { e.target.dispatchEvent(ev); } finally { redispatching = false; }
  }

  function builtinDispatch(e, spec) {
    const orig = parseCombo(spec.combo);
    if (sameCombo(eventCombo(e), orig)) {  // the original combo itself was pressed
      if (!isSuppressed(spec.id)) return false;  // still live: let solveit handle it naturally
      if (inTextField(e) && !orig.m.meta && !orig.m.ctrl) return false;  // plain keys keep typing even when suppressed
      return true;  // suppressed: swallow it
    }
    redispatch(e, spec.combo);  // the rebound combo: re-fire the original keys
    return true;
  }

  function effective(id) { return norm(overrides[id]).combo ?? actions.get(id)?.combo; }

  let keyIndex = new Map(), dirtyIndex = true;
  const rebuildIndex = () => {
    keyIndex = new Map();
    const addEntry = (pc, entry) => {
      const keys = /^\d-\d$/.test(pc.key) ? Array.from({length: Number(pc.key[2]) - Number(pc.key[0]) + 1}, (_, i) => String(Number(pc.key[0]) + i)) : [pc.key];
      for (const k of keys) {
        let bucket = keyIndex.get(k);
        if (!bucket) keyIndex.set(k, bucket = []);
        bucket.push(entry);
      }
    };
    for (const id of order) {
      const spec = actions.get(id), eff = parseCombo(effective(id));
      if (eff) addEntry(eff, {id, pc: eff, suppressedOrig: false});
      if (spec?.builtin && isSuppressed(id)) {
        const orig = parseCombo(spec.combo);
        if (orig) addEntry(orig, {id, pc: orig, suppressedOrig: true});
      }
    }
    dirtyIndex = false;
  };

  function match(e) {
    const ec = eventCombo(e);
    if (!ec) return null;
    if (dirtyIndex) rebuildIndex();
    const bucket = keyIndex.get(ec.key);
    if (!bucket) return null;
    let suppressedHit = null;
    for (const entry of bucket) {
      if (!sameCombo(ec, entry.pc)) continue;
      if (!entry.suppressedOrig) return entry.id;
      if (!suppressedHit) suppressedHit = entry.id;
    }
    return suppressedHit;  // an active override outranks a suppressed original
  }

  function inTextField(e) {
    const t = e.target;
    return !!t && typeof t.closest === 'function' && !!t.closest('input, textarea, select, [contenteditable], .cm-editor, .monaco-editor');
  }

  function dispatch(e) {
    if (redispatching) return false;  // our own synthetic re-fire: let it reach solveit untouched
    if (!e.metaKey && !e.ctrlKey && !e.altKey && inTextField(e)) return false;
    const id = match(e);
    if (!id) return false;
    const spec = actions.get(id);
    const pc = parseCombo(effective(id));
    if (spec.builtin) {
      if (!(pc.m.meta || pc.m.ctrl) && inTextField(e)) return false;  // a plain new combo keeps typing
      return builtinDispatch(e, spec);
    }
    if (e.repeat) return false;
    if (!(pc.m.meta || pc.m.ctrl) && inTextField(e)) return false;  // plain keys don't fire while typing
    return spec.handler(e) === true;
  }

  function comboParts(combo) {
    if (!combo) return [];
    const c = parseCombo(combo);
    if (!c) return [String(combo)];
    const parts = [];
    if (c.m.meta && c.m.ctrl) parts.push(isMac ? '⌘' : 'Ctrl');
    else if (c.m.meta) parts.push('⌘');
    else if (c.m.ctrl) parts.push('Ctrl');
    if (c.m.shift) parts.push(isMac ? '⇧' : 'Shift');
    if (c.m.alt) parts.push(isMac ? '⌥' : 'Alt');
    parts.push(c.key.length === 1 ? c.key.toUpperCase() : c.key);
    return parts;
  }
  const formatCombo = combo => comboParts(combo).join(isMac ? '' : '+');

  function comboStrFrom(c) {
    const parts = [];
    if (c.m.meta && c.m.ctrl) parts.push('Mod');
    else if (c.m.meta) parts.push('Cmd');
    else if (c.m.ctrl) parts.push('Ctrl');
    if (c.m.shift) parts.push('Shift');
    if (c.m.alt) parts.push('Alt');
    parts.push(c.key);
    return parts.join('+');
  }

  const save = () => { dirtyIndex = true; store.setJson(STORAGE_KEY, overrides); };

  function refreshChips() {
    qsa('[data-hotkey]').forEach(el => { el.textContent = formatCombo(effective(el.dataset.hotkey)) || ''; });
  }

/* #753cf37d */
/* ── settings modal ── */

  function buildMenu() {
    menuRefs = mountTpl('hk_overlay', {refs: {reset: '.hk-reset-all', body: '.hk-body', modal: '.hk-modal', search: '.hk-search'}});
    overlay = menuRefs.root;
    on(overlay, 'click', e => { if (e.target === overlay || e.target.closest('.hk-close')) closeMenu(); });
    on(overlay, 'close', () => { menuOpen = false; capturing = null; document.documentElement.classList.remove('craft-modal-open'); });
    on(overlay, 'cancel', e => { e.preventDefault(); closeMenu(); });
    menuRefs.reset.onclick = () => { overrides = {}; save(); refreshChips(); renderRows(); };
    on(menuRefs.search, 'input', () => renderRows());
    return overlay;
  }

  function rowFor(id) {
    const spec = actions.get(id), isCap = capturing === id;
    const eff = effective(id);
    const combo = isCap
      ? mkEl('span', {cls: 'hk-combo hk-capturing'}, 'Press keys…')
      : eff
        ? mkEl('span', {cls: 'hk-combo'}, comboParts(eff).map(p => mkEl('kbd', {}, p)))
        : mkEl('span', {cls: 'hk-combo hk-unbound'}, 'Unbound');
    const reset = overrides[id] && mkEl('button', {
      type: 'button', secondary: true, 'data-size': 'sm', cls: 'hk-reset', title: 'Reset to default',
      onclick: () => { delete overrides[id]; save(); refreshChips(); renderRows(); },
    }, '↺');
    const sup = spec.builtin && mkEl('button', {
      type: 'button', secondary: true, 'data-size': 'sm', cls: 'hk-suppress' + (isSuppressed(id) ? ' on' : ''),
      'aria-pressed': String(isSuppressed(id)),
      title: isSuppressed(id) ? `Original ${formatCombo(spec.combo)} disabled — click to re-enable` : `Disable original ${formatCombo(spec.combo)}`,
      onclick: () => {
        const o = norm(overrides[id]);
        o.suppress = !o.suppress;
        if (!o.suppress && (!o.combo || o.combo === spec.combo)) delete overrides[id];
        else overrides[id] = {combo: o.combo || spec.combo, suppress: o.suppress};
        save(); renderRows();
      },
    }, '⊘');
    return mkEl('div', {cls: 'hk-row', dataset: {id}},
      mkEl('span', {cls: 'hk-label'}, spec.label),
      combo,
      mkEl('span', {cls: 'hk-msg'}),
      mkEl('button', {type: 'button', secondary: true, 'data-size': 'sm', cls: 'hk-change', onclick: () => { capturing = isCap ? null : id; renderRows(); }}, isCap ? 'Cancel' : 'Change'),
      reset, sup);
  }

  const visibleIds = () => {
    const isSv = document.documentElement.classList.contains('craft-svelteit');
    const q = (menuRefs?.search?.value || '').trim().toLowerCase();
    return order.filter(id => {
      const s = actions.get(id), grp = s.group || 'Other';
      if (isSv && (grp === 'Solveit · Index page' || grp === 'Solveit · Editing (Monaco)')) return false;
      if (!q) return true;
      return `${s.label} ${grp} ${effective(id) || ''}`.toLowerCase().includes(q);
    });
  };

  function renderRows() {
    if (!overlay || !menuOpen) return;
    const body = menuRefs.body, ids = visibleIds();
    body.replaceChildren();
    const groups = [...new Set(ids.map(id => actions.get(id).group || 'Other'))];
    for (const g of groups) {
      body.append(mkEl('div', {cls: 'hk-group'}, g));
      for (const id of ids) if ((actions.get(id).group || 'Other') === g) body.append(rowFor(id));
    }
    if (!ids.length) body.append(mkEl('div', {cls: 'craft-empty-state'}, 'No matching shortcuts.'));
  }

  function openMenu() {
    if (menuOpen) return true;
    menuOpen = true;
    const dlg = overlay ?? buildMenu();
    if (!dlg.isConnected) document.body.append(dlg);
    renderRows();
    if (!dlg.open) dlg.showModal();
    document.documentElement.classList.add('craft-modal-open');
    menuRefs.search?.focus({preventScroll: true});
    return true;
  }
  function closeMenu() { menuOpen = false; capturing = null; if (overlay?.open) overlay.close(); document.documentElement.classList.remove('craft-modal-open'); }

  on(window, 'keydown', e => {
    if (e.repeat) return;
    if (capturing) {
      e.preventDefault(); e.stopImmediatePropagation();
      if (e.key === 'Escape') { capturing = null; renderRows(); return; }
      const c = eventCombo(e);
      if (!c) return;  // bare modifier press: keep listening
      const conflict = visibleIds().find(other => other !== capturing && sameCombo(c, parseCombo(effective(other))));
      if (conflict) {
        const msg = qs(`.hk-row[data-id="${CSS.escape(capturing)}"] .hk-msg`, overlay);
        if (msg) msg.textContent = `In use by “${actions.get(conflict).label}”`;
        return;  // stay in capture mode so they can try another key
      }
      const id = capturing; capturing = null;
      const prev = norm(overrides[id]);
      overrides[id] = prev.suppress ? {combo: comboStrFrom(c), suppress: true} : comboStrFrom(c);
      save(); refreshChips(); renderRows();
      return;
    }
    if (menuOpen) {
      const menuCombo = actions.has('hotkeys-menu') && parseCombo(effective('hotkeys-menu'));
      if (e.key === 'Escape' || (menuCombo && sameCombo(eventCombo(e), menuCombo))) {
        e.preventDefault(); e.stopImmediatePropagation(); closeMenu();
      }
      return;  // no page shortcuts while menu is open; focused buttons keep native Enter/Space
    }
    if (dispatch(e)) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, cap);


  /* Solveit's own shortcuts-help control(s) open this menu instead.
     Matched semantically (tooltip/aria text, or a lucide keyboard glyph)
     because the app's markup isn't readable from the kernel; refine the
     selector if a specific button misses. The tree header's own ⌨ button
     and everything inside this modal are excluded. */
  const HELP_SEL = '[aria-label*="shortcut" i], [title*="shortcut" i], [uk-tooltip*="shortcut" i], [aria-label*="keyboard" i], [title*="keyboard" i], [uk-tooltip*="keyboard" i], .lucide-keyboard';
  on(document, 'click', e => {
    const el = e.target.closest?.(HELP_SEL);
    if (!el || el.closest('.hk-overlay, .solveit-tree-hotkeys')) return;
    e.preventDefault(); e.stopImmediatePropagation();
    openMenu();
  }, cap);

  function register(spec) {
    if (!spec?.id || typeof spec.combo !== 'string' || typeof spec.handler !== 'function') { console.warn('hotkey_manager: bad registration', spec); return; }
    if (spec.builtin && actions.has(spec.id) && !actions.get(spec.id).builtin) return;
    if (!actions.has(spec.id)) order.push(spec.id);
    actions.set(spec.id, spec);
    dirtyIndex = true;
    renderRows();
  }

  /* For the launcher: every action with its live combo, and run-by-id. Built-ins
     run by re-firing their original keys on the focused element, as a rebind does. */
  function list() { return order.map(id => { const s = actions.get(id); return {id, label: s.label, group: s.group, combo: effective(id), builtin: !!s.builtin}; }); }
  function run(id) {
    const spec = actions.get(id);
    if (!spec) return false;
    if (spec.builtin) { redispatch({target: document.activeElement || document.body, code: ''}, spec.combo); return true; }
    return spec.handler() === true;
  }

  function disable() {
    closeMenu();
    ac.abort();
    overlay?.remove();
    overlay = null;
    menuRefs = null;
  }

  window.solveitHotkeys = {register, dispatch, openMenu, effective, formatCombo, refreshChips, list, run, disable};

  register({id: 'hotkeys-menu', label: 'Show this shortcuts menu', group: 'Hotkey manager', combo: '?', handler: openMenu});
  (window.__hotkeyQueue || []).splice(0).forEach(register);  // replay early registrations
})();
