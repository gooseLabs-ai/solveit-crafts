window.__craftBuild = '9feaf9723232';
/* %% ship/craft/01_theme_and_tokens.ipynb #94c76f33 */
(() => {
  window.craftTheme?.disable?.();
  const STORE_KEY = 'craft-theme-settings-v1';
  const readSaved = () => { try { return JSON.parse(localStorage.getItem(STORE_KEY) || 'null'); } catch { return null; } };
  const writeSaved = v => { try { localStorage.setItem(STORE_KEY, JSON.stringify(v)); } catch {} };
  const delSaved = () => { try { localStorage.removeItem(STORE_KEY); } catch {} };
  const PRESETS = [
    {id:'tokyo-vivid', name:'Tokyo Night Vivid', mode:'dark', hue:255, vibrancy:1.12, promptHue:255, replyHue:300, tintStrength:36, radius:0.5, relief:0.85, space:0.95,
     s:{bg:'#161826', surface:'#1d2033', surfaceAlt:'#191c2d', recessed:'#10121d', raised:'#242840', hover:'#2c314e', border:'#313756', borderSoft:'#252a42', fg:'#dce1f5', fgStrong:'#ffffff', muted:'#98a4cf'}},
    {id:'catppuccin-mocha', name:'Catppuccin Mocha', mode:'dark', hue:285, vibrancy:1.15, promptHue:265, replyHue:320, tintStrength:34, radius:0.6, relief:0.75, space:0.95,
     s:{bg:'#1e1e2e', surface:'#252538', surfaceAlt:'#1b1b29', recessed:'#11111b', raised:'#313244', hover:'#3b3d54', border:'#45475a', borderSoft:'#313244', fg:'#cdd6f4', fgStrong:'#ffffff', muted:'#a6adc8'}},
    {id:'rose-pine', name:'Rosé Pine', mode:'dark', hue:350, vibrancy:1.15, promptHue:350, replyHue:280, tintStrength:34, radius:0.55, relief:0.7, space:0.95,
     s:{bg:'#191724', surface:'#211e30', surfaceAlt:'#1d1a2a', recessed:'#12101c', raised:'#2a273f', hover:'#35314f', border:'#403d52', borderSoft:'#2c283e', fg:'#e0def4', fgStrong:'#ffffff', muted:'#908caa'}},
    {id:'nord-aurora', name:'Nord Aurora', mode:'dark', hue:210, vibrancy:1.15, promptHue:210, replyHue:295, tintStrength:34, radius:0.45, relief:0.8, space:0.95,
     s:{bg:'#1e2430', surface:'#252c3b', surfaceAlt:'#212734', recessed:'#171c26', raised:'#2e3648', hover:'#374157', border:'#434c5e', borderSoft:'#31394a', fg:'#e5e9f0', fgStrong:'#ffffff', muted:'#9aa6bc'}},
    {id:'dracula-pop', name:'Dracula Pop', mode:'dark', hue:310, vibrancy:1.25, promptHue:310, replyHue:255, tintStrength:38, radius:0.5, relief:0.85, space:0.95,
     s:{bg:'#1c1d2b', surface:'#242638', surfaceAlt:'#202232', recessed:'#13141f', raised:'#2d3047', hover:'#383c59', border:'#44475a', borderSoft:'#32354a', fg:'#f2f2ec', fgStrong:'#ffffff', muted:'#9da5ce'}},
    {id:'gruvbox', name:'Gruvbox', mode:'dark', hue:65, vibrancy:1.2, promptHue:65, replyHue:150, tintStrength:32, radius:0.35, relief:0.75, space:0.95,
     s:{bg:'#1d2021', surface:'#282828', surfaceAlt:'#232323', recessed:'#141617', raised:'#32302f', hover:'#3c3836', border:'#504945', borderSoft:'#3c3836', fg:'#ebdbb2', fgStrong:'#fbf1c7', muted:'#bdae93'}},
    {id:'crisp-light', name:'Crisp Light', mode:'light', hue:255, vibrancy:1.1, promptHue:255, replyHue:300, tintStrength:32, radius:0.5, relief:0.8, space:0.95,
     s:{bg:'#fbfcff', surface:'#ffffff', surfaceAlt:'#f4f7fc', recessed:'#eef2f8', raised:'#f3f6fb', hover:'#e5ecf6', border:'#cfd8e6', borderSoft:'#e3e9f3', fg:'#181d27', fgStrong:'#0d1117', muted:'#525d70'}},
    {id:'high-contrast', name:'High Contrast', mode:'dark', hue:225, vibrancy:1.35, promptHue:225, replyHue:305, tintStrength:42, radius:0.35, relief:1.0, space:0.95,
     s:{bg:'#0a0c12', surface:'#121521', surfaceAlt:'#0e111b', recessed:'#050609', raised:'#1b2033', hover:'#252c45', border:'#4b5578', borderSoft:'#2f3752', fg:'#f5f7ff', fgStrong:'#ffffff', muted:'#b8c3e6'}},
  ];
  const SURF_MAP = [['bg','--craft-bg'],['surface','--craft-surface'],['surfaceAlt','--craft-surface-alt'],['recessed','--craft-recessed'],
    ['raised','--craft-raised'],['hover','--craft-hover'],['border','--craft-border'],['borderSoft','--craft-border-soft'],
    ['fg','--craft-fg'],['fgStrong','--craft-fg-strong'],['muted','--craft-muted']];
  const byId = id => PRESETS.find(p => p.id === id) || PRESETS[0];
  const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
  const fromPreset = p => ({preset:p.id, mode:p.mode, hue:p.hue, vibrancy:p.vibrancy, promptHue:p.promptHue, replyHue:p.replyHue, tintStrength:p.tintStrength, radius:p.radius, relief:p.relief, space:p.space});
  const defaults = () => fromPreset(PRESETS[0]);
  const load = () => {
    const saved = readSaved();
    return saved && typeof saved === 'object' ? {...defaults(), ...saved} : defaults();
  };
  const apply = (cfg = load()) => {
    const p = byId(cfg.preset), html = document.documentElement, st = html.style;
    const isDark = cfg.mode === 'system' ? !!(mq?.matches ?? true) : cfg.mode !== 'light';
    html.classList.toggle('dark', isDark);
    st.colorScheme = isDark ? 'dark' : 'light';
    st.setProperty('--craft-hue', String(cfg.hue));
    st.setProperty('--craft-vibrancy', String(cfg.vibrancy));
    st.setProperty('--craft-prompt-hue', String(cfg.promptHue));
    st.setProperty('--craft-reply-hue', String(cfg.replyHue));
    st.setProperty('--craft-tint-strength', `${cfg.tintStrength}%`);
    st.setProperty('--craft-radius', `${cfg.radius}rem`);
    st.setProperty('--craft-relief', String(cfg.relief));
    st.setProperty('--craft-space', `${cfg.space}rem`);
    const useSurfaces = (p.mode === 'dark') === isDark;
    for (const [k, cssVar] of SURF_MAP) {
      if (useSurfaces) st.setProperty(cssVar, p.s[k]);
      else st.removeProperty(cssVar);
    }
  };
  const save = cfg => { writeSaved(cfg); apply(cfg); };
  const reset = () => { delSaved(); const d = defaults(); apply(d); return d; };
  const buildCss = (cfg = load()) => {
    const p = byId(cfg.preset), lines = [':root {'];
    lines.push(`  --craft-hue: ${cfg.hue};`, `  --craft-vibrancy: ${cfg.vibrancy};`,
      `  --craft-prompt-hue: ${cfg.promptHue};`, `  --craft-reply-hue: ${cfg.replyHue};`,
      `  --craft-tint-strength: ${cfg.tintStrength}%;`, `  --craft-radius: ${cfg.radius}rem;`,
      `  --craft-relief: ${cfg.relief};`, `  --craft-space: ${cfg.space}rem;`);
    for (const [k, cssVar] of SURF_MAP) lines.push(`  ${cssVar}: ${p.s[k]};`);
    lines.push('}');
    return lines.join('\n');
  };
  const onMq = () => { const c = load(); if (c.mode === 'system') apply(c); };
  mq?.addEventListener?.('change', onMq);
  if (readSaved()) apply(load());
  window.__craftThemeEngine = {PRESETS, byId, fromPreset, defaults, load, apply, save, reset, buildCss};
  const wire = () => {
    const CORE = window.__craftCMCore;
    if (!CORE || !CORE.features.init('theme-settings', 'Theme Settings', 'Presets, accent hue, vibrancy, and answerui geometry')) return;
    const {qs, notify} = CORE;
    const loadModal = () => CORE.loadAsset('craft_theme.js', 'craftTheme');
    const mountBtn = () => {
      const host = qs('header.notebook-header .global-actions');
      if (!host || qs('#craft-theme-toggle')) return;
      const btn = document.createElement('button');
      btn.id = 'craft-theme-toggle'; btn.type = 'button'; btn.className = 'craft-nav-icon-btn';
      btn.title = 'Theme settings (CRAFT + answerui)'; btn.setAttribute('aria-label', 'Theme settings');
      btn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>';
      btn.addEventListener('click', () => loadModal().then(api => api?.open?.()));
      host.insertBefore(btn, qs('#craft-mobile-toggle', host) || null);
    };
    mountBtn();
    const obs = !qs('#craft-theme-toggle') ? new MutationObserver(() => { mountBtn(); if (qs('#craft-theme-toggle')) obs.disconnect(); }) : null;
    obs?.observe(document.body, {childList: true, subtree: true});
    const cyclePreset = () => {
      const c = load(), idx = PRESETS.findIndex(p => p.id === c.preset);
      const next = fromPreset(PRESETS[(idx + 1) % PRESETS.length]);
      save(next); notify(`Theme: ${byId(next.preset).name}`);
    };
    const toggleMode = () => {
      const c = load(), isDark = document.documentElement.classList.contains('dark');
      const next = {...c, mode: isDark ? 'light' : 'dark'};
      if (!isDark && byId(c.preset).mode === 'light') next.preset = 'tokyo-vivid';
      if (isDark && byId(c.preset).mode === 'dark') next.preset = 'crisp-light';
      save(next); notify(`Theme mode: ${next.mode}`);
    };
    window.__hotkeyRegister?.({id:'craft-theme-settings', label:'Theme settings (presets, colors & answerui)', group:'CRAFT · Appearance', combo:'', handler:() => { loadModal().then(a => a?.open?.()); return true; }});
    window.__hotkeyRegister?.({id:'craft-theme-cycle', label:'Cycle theme preset', group:'CRAFT · Appearance', combo:'', handler:() => { cyclePreset(); return true; }});
    window.__hotkeyRegister?.({id:'craft-theme-mode', label:'Toggle light / dark theme', group:'CRAFT · Appearance', combo:'', handler:() => { toggleMode(); return true; }});
    window.__hotkeyRegister?.({id:'craft-theme-reset', label:'Reset theme to defaults', group:'CRAFT · Appearance', combo:'', handler:() => { reset(); notify('Theme reset to defaults.'); return true; }});
    window.__craftThemeEngine = {...window.__craftThemeEngine, cyclePreset, toggleMode};
    window.craftTheme = {
      open: () => loadModal().then(a => a?.open?.()),
      preset: id => { const n = fromPreset(byId(id)); save(n); return n; },
      get: load, apply, reset, snippet: buildCss, presets: () => PRESETS.map(p => p.id),
      disable() {
        obs?.disconnect(); mq?.removeEventListener?.('change', onMq);
        qs('#craft-theme-toggle')?.remove();
        delete window.__craftThemeEngine; delete window.craftTheme;
      },
    };
  };
  window.__craftCMCore ? wire() : queueMicrotask(wire);
})();

/* %% ship/craft/03_hotkey_manager.ipynb #378fda2c */
/* ── Hotkey manager bootstrap ──────────────────────────────────────
   The shared shortcut registry lives in hotkey_manager.js (served from
   ~/.craft-assets at /static/.craft-assets/hotkey_manager.js). Load it first so the sections below
   can register their shortcuts; registrations made before it finishes
   loading are queued and replayed by the manager. */
(() => {
  window.__hotkeyQueue ||= [];
  window.__hotkeyRegister = spec => { if (window.solveitHotkeys) window.solveitHotkeys.register(spec); else window.__hotkeyQueue.push(spec); };
  for (const [src, tag] of [['/static/.craft-assets/hotkey_manager.js', '1'], ['/static/.craft-assets/hotkey_builtins.js', 'builtins']])
    if (!document.querySelector(`script[data-solveit-hotkeys="${tag}"]`)) {
      const s = document.createElement('script');
      /* The build stamp in the URL makes each deploy fetch fresh sub-assets instead of a stale cached copy. */
      s.src = `${src}?v=${window.__craftBuild || ''}`; s.dataset.solveitHotkeys = tag;
      document.head.append(s);
    }
})();

/* %% ship/craft/04_cm_core.ipynb #e5d1c771 */
(() => {
  const GUARD_KEY = 'craft-svelteit-redirect-ts';
  const toSvelteitUrl = href => {
    try {
      const u = new URL(href, location.href);
      if (u.origin !== location.origin) return null;
      if (u.pathname !== '/dialog_' && !u.pathname.startsWith('/dialog_/')) return null;
      if (u.searchParams.get('classic') === '1') return null;
      u.pathname = '/svelteit' + u.pathname;
      return u.toString();
    } catch { return null; }
  };
  window.__craftSvelteitUrl = href => toSvelteitUrl(href) || href;

  const target = toSvelteitUrl(location.href);
  if (target) {
    const now = Date.now();
    let prev = 0;
    try { prev = Number(sessionStorage.getItem(GUARD_KEY) || 0); } catch {}
    if (!prev || now - prev > 3000) {
      try { sessionStorage.setItem(GUARD_KEY, String(now)); } catch {}
      location.replace(target);
      return;
    }
  }

  window.__craftSvelteitLinkGuard?.();
  const ac = new AbortController();
  const rewriteLink = e => {
    const a = e.target?.closest?.('a[href]');
    if (!a) return;
    const next = toSvelteitUrl(a.href);
    if (next) a.href = next;
  };
  document.addEventListener('click', rewriteLink, {capture: true, signal: ac.signal});
  document.addEventListener('auxclick', rewriteLink, {capture: true, signal: ac.signal});
  document.addEventListener('contextmenu', rewriteLink, {capture: true, signal: ac.signal});
  window.__craftSvelteitLinkGuard = () => ac.abort();
})();

/* %% ship/craft/04_cm_core.ipynb #1cf3dd3a */
window.__craftCfg = Object.assign(window.__craftCfg || {}, {"cm_dark_pal": {"kw": "#f97583", "str": "#9ecbff", "re": "#dbedff", "num": "#79b8ff", "fn": "#b392f0", "tag": "#85e89d", "fg": "#e1e4e8", "inv": "#fdaeb7"}, "cm_light_pal": {"kw": "#d73a49", "str": "#032f62", "re": "#032f62", "num": "#005cc5", "fn": "#6f42c1", "tag": "#22863a", "fg": "#24292e", "inv": "#cb2431"}});

/* %% ship/craft/04_cm_core.ipynb #c38c2857 */
(() => { /* iife:cmCore */
/* #c38c2857 */
window.__craftCMCore?.disable?.();
  const syncSvelteitCls = () => document.documentElement.classList.toggle('craft-svelteit', location.pathname.startsWith('/svelteit') || !!document.querySelector('main.notebook'));
  syncSvelteitCls();
  const CM_DEPS = 'target=es2022&deps=@codemirror/state@6.5.2,@codemirror/view@6.36.5,@codemirror/language@6.11.0,@codemirror/autocomplete@6.18.6,@lezer/highlight@1.2.5,@lezer/common@1.2.3,@lezer/markdown@1.8.1';
  const CM_URLS = {
    state: 'https://esm.sh/@codemirror/state@6.5.2?target=es2022',
    view: 'https://esm.sh/@codemirror/view@6.36.5?target=es2022&deps=@codemirror/state@6.5.2',
    lang: 'https://esm.sh/@codemirror/language@6.11.0?target=es2022&deps=@codemirror/state@6.5.2,@codemirror/view@6.36.5,@lezer/highlight@1.2.5,@lezer/common@1.2.3',
    python: `https://esm.sh/@codemirror/lang-python@6.1.7?${CM_DEPS}`,
    cmds: `https://esm.sh/@codemirror/commands@6.8.1?${CM_DEPS}`,
    ac: `https://esm.sh/@codemirror/autocomplete@6.18.6?${CM_DEPS}`,
    search: 'https://esm.sh/@codemirror/search@6.5.10?target=es2022&deps=@codemirror/state@6.5.2,@codemirror/view@6.36.5',
    hl: 'https://esm.sh/@lezer/highlight@1.2.5?target=es2022&deps=@lezer/common@1.2.3',
  };

  const LANG_SPECS = {
    javascript: ['JavaScript', ['js', 'jsx'], `https://esm.sh/@codemirror/lang-javascript@6?${CM_DEPS}`, m => m.javascript({jsx: true})],
    typescript: ['TypeScript', ['ts', 'tsx'], `https://esm.sh/@codemirror/lang-javascript@6?${CM_DEPS}`, m => m.javascript({typescript: true, jsx: true})],
    html: ['HTML', ['htm'], `https://esm.sh/@codemirror/lang-html@6?${CM_DEPS}`, m => m.html()],
    css: ['CSS', ['scss'], `https://esm.sh/@codemirror/lang-css@6?${CM_DEPS}`, m => m.css()],
    json: ['JSON', ['jsonc'], `https://esm.sh/@codemirror/lang-json@6?${CM_DEPS}`, m => m.json()],
    sql: ['SQL', ['sqlite', 'postgres', 'postgresql', 'duckdb'], `https://esm.sh/@codemirror/lang-sql@6?${CM_DEPS}`, m => m.sql()],
    markdown: ['Markdown', ['md'], `https://esm.sh/@codemirror/lang-markdown@6.3.2?${CM_DEPS}`, m => m.markdown()],
    xml: ['XML', ['svg'], `https://esm.sh/@codemirror/lang-xml@6?${CM_DEPS}`, m => m.xml()],
    yaml: ['YAML', ['yml'], `https://esm.sh/@codemirror/lang-yaml@6?${CM_DEPS}`, m => m.yaml()],
    rust: ['Rust', ['rs'], `https://esm.sh/@codemirror/lang-rust@6?${CM_DEPS}`, m => m.rust()],
    cpp: ['C++', ['c', 'cpp', 'c++', 'cxx', 'h'], `https://esm.sh/@codemirror/lang-cpp@6?${CM_DEPS}`, m => m.cpp()],
    shell: ['Shell', ['bash', 'sh', 'zsh', 'shell', 'script'], `https://esm.sh/@codemirror/legacy-modes@6.5.1/mode/shell?${CM_DEPS}`, (m, cm) => new cm.lang.LanguageSupport(cm.lang.StreamLanguage.define(m.shell))],
  };
  const LANG_ALIASES = {
    py: 'python', py3: 'python', python3: 'python',
    ...Object.fromEntries(Object.entries(LANG_SPECS).flatMap(([k, [, aliases]]) => aliases.map(a => [a, k]))),
  };

  const isMac = navigator.userAgentData?.platform === 'macOS' || /Mac/.test(navigator.userAgent);
  const isDark = () => document.documentElement.classList.contains('dark');
  const normId = id => String(id || '').replace(/^_/, '');
  const cellId = el => normId(el?.dataset?.id || el?.id);
  const getCellEl = id => { const n = normId(id); return n ? document.querySelector(`article.message[data-id="${n}"]`) : null; };
  const normalizeText = s => String(s ?? '').replace(/\r\n?/g, '\n');

  const defineGhStyle = (cm, p, codeOnly = false) => {
    const t = cm.hl.tags;
    const rules = [
      {tag: [t.comment, t.lineComment, t.blockComment, t.docComment], color: p.cmt || '#6a737d'},
      {tag: [t.keyword, t.controlKeyword, t.operatorKeyword, t.definitionKeyword, t.moduleKeyword, t.operator, t.compareOperator, t.logicOperator, t.arithmeticOperator, t.bitwiseOperator, t.updateOperator], color: p.kw},
      {tag: [t.string, t.special(t.string), t.docString], color: p.str},
      {tag: [t.regexp], color: p.re},
      {tag: [t.self, t.escape, t.number, t.integer, t.float, t.bool, t.null, t.atom, t.constant(t.variableName), t.propertyName, t.attributeName, t.standard(t.variableName), t.special(t.variableName), ...(codeOnly ? [] : [t.link, t.url])], color: p.num},
      {tag: [t.function(t.variableName), t.function(t.propertyName), t.definition(t.function(t.variableName)), t.className, t.definition(t.className), t.typeName, ...(codeOnly ? [] : [t.meta]), t.annotation], color: p.fn},
      {tag: [t.tagName], color: p.tag},
      {tag: [t.invalid], color: p.inv, fontStyle: 'italic'},
    ];
    if (!codeOnly) {
      rules.push(
        {tag: [t.heading], color: p.num, fontWeight: 'bold'},
        {tag: [t.strong], fontWeight: 'bold', color: p.fg},
        {tag: [t.emphasis], fontStyle: 'italic', color: p.fg},
        {tag: [t.variableName, t.definition(t.variableName), t.punctuation, t.bracket, t.paren, t.squareBracket, t.brace], color: p.fg},
      );
    }
    return cm.lang.HighlightStyle.define(rules);
  };

  const DARK_PAL = window.__craftCfg?.cm_dark_pal || {cmt: '#9aa5ce', kw: '#f97583', str: '#9ecbff', re: '#dbedff', num: '#79b8ff', fn: '#b392f0', tag: '#85e89d', fg: '#e1e4e8', inv: '#fdaeb7'};
  const LIGHT_PAL = window.__craftCfg?.cm_light_pal || {cmt: '#57606a', kw: '#d73a49', str: '#032f62', re: '#032f62', num: '#005cc5', fn: '#6f42c1', tag: '#22863a', fg: '#24292e', inv: '#cb2431'};

  const buildStyles = cm => {
    if (cm.ghDarkStyle && cm.ghLightStyle && cm.mdCodeDarkStyle && cm.mdCodeLightStyle) return cm;
    cm.ghDarkStyle = defineGhStyle(cm, DARK_PAL, false);
    cm.ghLightStyle = defineGhStyle(cm, LIGHT_PAL, false);
    cm.mdCodeDarkStyle = defineGhStyle(cm, DARK_PAL, true);
    cm.mdCodeLightStyle = defineGhStyle(cm, LIGHT_PAL, true);
    cm.darkTheme = cm.view.EditorView.theme({'&': {lineHeight: 'var(--craft-code-lh, 1.2)'}, '.cm-scroller': {lineHeight: 'var(--craft-code-lh, 1.2)'}}, {dark: true});
    cm.lightTheme = cm.view.EditorView.theme({'&': {lineHeight: 'var(--craft-code-lh, 1.2)'}, '.cm-scroller': {lineHeight: 'var(--craft-code-lh, 1.2)'}}, {dark: false});
    cm.theme = cm.darkTheme;
    return cm;
  };

  const CODE_SURROUND = {'(': ')', '[': ']', '{': '}', '"': '"', "'": "'"};
  const autoSurroundExt = (cm, pairs = CODE_SURROUND) => cm.view.EditorView.inputHandler.of((v, _from, _to, text) => {
    if (v.state.readOnly || text.length !== 1 || !pairs[text] || !v.state.selection.ranges.some(r => !r.empty)) return false;
    const close = pairs[text];
    v.dispatch(v.state.changeByRange(r => r.empty
      ? {changes: {from: r.from, to: r.to, insert: text}, range: cm.state.EditorSelection.cursor(r.from + 1)}
      : {changes: {from: r.from, to: r.to, insert: text + v.state.doc.sliceString(r.from, r.to) + close}, range: cm.state.EditorSelection.range(r.from + 1, r.to + 1)}));
    return true;
  });

  const cmAssetUrl = name => `/static/.craft-assets/cm6/${name}?v=${window.__craftBuild || ''}`;
  const loadCoreCM = () => window.__craftCM6Promise ??= import(cmAssetUrl('core.js'))
    .then(m => buildStyles({...m, _source: 'local'}))
    .catch(() => Promise.all(Object.entries(CM_URLS).map(async ([k, u]) => [k, await import(u)]))
      .then(entries => buildStyles({...Object.fromEntries(entries), _source: 'cdn'})))
    .catch(err => {
      window.__craftCM6Promise = null;
      console.error('craftC2: failed to load CodeMirror 6', err);
      throw err;
    });

/* #0d55ecdc */
const langCache = window.__craftCM6Langs ??= new Map();
  async function loadLang(cm, langKey) {
    if (langKey === 'python') return cm.python.python();
    const spec = LANG_SPECS[langKey];
    if (!spec) return [];
    if (langCache.has(langKey)) return langCache.get(langKey);
    const mod = cm._source === 'local'
      ? (langKey === 'markdown' ? cm.md : await import(cmAssetUrl(`lang-${langKey === 'typescript' ? 'javascript' : langKey}.js`)))
      : await import(spec[2]);
    const ext = spec[3](mod, cm);
    langCache.set(langKey, ext);
    return ext;
  }

  function codeLanguages(cm) {
    const LD = cm.lang.LanguageDescription;
    return [
      LD.of({name: 'Python', alias: ['py', 'py3', 'python3'], load: async () => cm.python.python()}),
      ...Object.entries(LANG_SPECS)
        .filter(([k]) => k !== 'markdown')
        .map(([k, [name, alias]]) => LD.of({name, alias, load: () => loadLang(cm, k)})),
    ];
  }

  function syncFindBoxToView(v, cm) {
    if (!cm) return;
    const box = document.getElementById('find-box');
    if (!box || box.classList.contains('hidden')) return;
    const q = document.getElementById('search')?.value || '';
    if (!q) return;
    const isRegex = Boolean(document.getElementById('use_regex')?.checked);
    const useCase = Boolean(document.getElementById('use_case')?.checked);
    const caseSensitive = typeof window.smartCased === 'function' ? window.smartCased(q, useCase) : (useCase || /\p{Uppercase}/u.test(q));
    const replRow = document.getElementById('replace-row');
    const replace = replRow && !replRow.classList.contains('hidden') ? (document.getElementById('replace')?.value || '') : '';
    try {
      const sq = new cm.search.SearchQuery({search: q, regexp: isRegex, caseSensitive, replace});
      v.dispatch({effects: cm.search.setSearchQuery.of(sq)});
      cm.search.openSearchPanel(v);
    } catch {}
  }

  function applySelection(v, selSpec, resolveHint = null) {
    const len = v.state.doc.length;
    const clamp = n => Math.max(0, Math.min(len, n));
    if (selSpec?.anchor != null) {
      const anchor = clamp(selSpec.anchor);
      v.dispatch({selection: {anchor, head: clamp(selSpec.head ?? anchor)}});
    } else if (selSpec?.caretHint && resolveHint) {
      const matched = resolveHint(v.state.doc.toString(), selSpec.caretHint);
      if (matched != null) v.dispatch({selection: {anchor: clamp(matched)}});
      else if (selSpec.coords) {
        const pos = v.posAtCoords(selSpec.coords);
        v.dispatch({selection: {anchor: pos != null ? clamp(pos) : len}});
      }
    } else if (selSpec?.coords) {
      const pos = v.posAtCoords(selSpec.coords);
      v.dispatch({selection: {anchor: pos != null ? clamp(pos) : len}});
    } else if (selSpec?.toEnd) {
      v.dispatch({selection: {anchor: len}});
    }
  }

  const _dirtyGuards = new Set();
  let _origFollowRename = null, _followRenameWrapped = false;
  const _ensureFollowRenameWrapped = () => {
    if (_followRenameWrapped || typeof window.followRename !== 'function') return;
    _origFollowRename = window.followRename;
    _followRenameWrapped = true;
    window.followRename = async function(url) {
      for (const guard of [..._dirtyGuards]) {
        if (!(await guard())) return;
      }
      return _origFollowRename.call(this, url);
    };
  };
  const _teardownFollowRename = () => {
    if (!_followRenameWrapped) return;
    window.followRename = _origFollowRename;
    _origFollowRename = null;
    _followRenameWrapped = false;
  };
  function installDirtyGuards({dirtyIds, getContent, save, failMsg, tag = 'craft'}) {
    const onBeforeUnload = e => {
      if (!dirtyIds.size) return;
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    const guard = async () => {
      for (const k of [...dirtyIds]) {
        const content = getContent(k);
        if (content != null && !(await save(k, content))) {
          notifyErr(failMsg || 'Could not save edit before reopening renamed dialog.', tag);
          return false;
        }
      }
      return true;
    };
    _dirtyGuards.add(guard);
    _ensureFollowRenameWrapped();
    return () => {
      window.removeEventListener('beforeunload', onBeforeUnload);
      _dirtyGuards.delete(guard);
      if (!_dirtyGuards.size) _teardownFollowRename();
    };
  }

  const SOLVEIT = Object.freeze({
    sel: Object.freeze({
      dialog: 'section.messages',
      cell: 'section.messages > article.message',
      cellWithId: 'section.messages > article.message[data-id]',
      primaryCell: 'section.messages > article.message[aria-current="true"], section.messages > article.message.selected',
      selectedCell: '.selected, [aria-current="true"]',
      cardIn: '.pane.input',
      cardOut: '.pane.output',
      cardInType: 'article.message[data-type]',
      codeCard: 'article.message[data-type="code"]',
      noteCard: 'article.message[data-type="note"]',
      promptCard: 'article.message[data-type="prompt"]',
      rawCard: 'article.message[data-type="raw"]',
      cardHeader: '.message-controls',
      msgBody: '.body.message-body',
      msgContent: ':is([data-role="message-source"], .pane.output > .message-body > [data-rendered])',
      findBox: '#find-box',
      ansiRed: '.ansi-red-fg',
      collapseBtn: 'button.heading-toggle',
      pinActive: '.flags .lucide-pin',
      editBtn: '.pane .message-controls button.corner',
      running: 'header.notebook-header [aria-label="Interrupt execution"]',
    }),
    api: Object.freeze({
      rustyCells: '/rusty/api/cells/',
      rustyKernels: '/rusty/api/kernels',
      rustyMessages: '/rusty/api/messages',
      rustyContents: '/rusty/api/contents',
    }),
    cardInOf: mtype => `article.message[data-type="${mtype}"]`,
  });

  async function jumpToLastCell(exitFn) {
    await exitFn();
    const all = [...document.querySelectorAll(SOLVEIT.sel.cell)].filter(e => !e.hidden && getComputedStyle(e).display !== 'none');
    const last = all[all.length - 1];
    if (!last) return;
    const lid = cellId(last);
    if (window.craftC2?.manages?.(lid) && !last.querySelector(SOLVEIT.sel.cardIn)?.classList.contains('collapsed')) {
      last.scrollIntoView({block: 'nearest'});
      window.craftC2.edit(lid, {toEnd: true});
    } else if (window.craftMd?.manages?.(lid)) {
      last.scrollIntoView({block: 'nearest'});
      window.craftMd.edit(lid, {toEnd: true});
    }
  }
  const MODAL_OPEN_SEL = 'dialog[open], dialog.craft-overlay[open], dialog[data-craft-modal][open], .craft-overlay.open, [data-craft-modal].open';
  const BLOCKED_SEL = `input,textarea,select,[contenteditable],.monaco-editor,.composer .monaco-editor,#full_editor,${MODAL_OPEN_SEL},[role="dialog"]`;
  const kid = () => sv.kid || '';
  const typingBlocked = (extra = '') => !!document.activeElement?.closest(extra ? `${BLOCKED_SEL},${extra}` : BLOCKED_SEL);

  const patch = (node, attrs) => {
    if (!node || !attrs) return node;
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'cls' || k === 'className') { if (v != null && v !== false) node.className = v; }
      else if (k === 'classes' && typeof v === 'object') { for (const [c, flag] of Object.entries(v)) node.classList.toggle(c, !!flag); }
      else if (k === 'dataset') { for (const [dk, dv] of Object.entries(v)) { if (dv == null || dv === false) delete node.dataset[dk]; else node.dataset[dk] = String(dv); } }
      else if (k === 'style' && typeof v === 'object') Object.assign(node.style, v);
      else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k in node && !k.includes('-') && k !== 'role' && k !== 'popover' && k !== 'popovertarget') {
        if (typeof node[k] === 'boolean') node[k] = !!v;
        else if (v != null && v !== false) node[k] = v;
      } else if (v == null || v === false) node.removeAttribute(k);
      else node.setAttribute(k, v === true ? '' : String(v));
    }
    return node;
  };

  const el = (tag, attrs = {}, ...kids) => {
    const node = patch(document.createElement(tag), attrs);
    for (const c of kids.flat()) if (c != null && c !== false) node.append(c);
    return node;
  };

  const qs = (sel, root = document) => root?.querySelector(sel) || null;
  const qsa = (sel, root = document) => root ? [...root.querySelectorAll(sel)] : [];

  const on = (target, evs, fn, opts) => {
    if (!target) return () => {};
    if (typeof evs === 'object' && !Array.isArray(evs)) {
      const offs = Object.entries(evs).map(([k, h]) => on(target, k, h, fn));
      return () => offs.forEach(f => f());
    }
    const list = Array.isArray(evs) ? evs : String(evs).trim().split(/\s+/);
    for (const ev of list) target.addEventListener(ev, fn, opts);
    return () => { for (const ev of list) target.removeEventListener(ev, fn, opts); };
  };

  const rafOnce = fn => {
    let id = 0;
    const run = () => { if (!id) id = requestAnimationFrame(() => { id = 0; fn(); }); };
    run.cancel = () => { if (id) { cancelAnimationFrame(id); id = 0; } };
    return run;
  };

  const store = {
    get: (k, def = null, s = localStorage) => { try { const v = s.getItem(k); return v === null ? def : v; } catch { return def; } },
    set: (k, v, s = localStorage) => { try { if (v === null || v === undefined) s.removeItem(k); else s.setItem(k, String(v)); } catch {} },
    del: (k, s = localStorage) => { try { s.removeItem(k); } catch {} },
    json: (k, def = null, s = localStorage) => { try { const v = s.getItem(k); return v === null ? def : JSON.parse(v); } catch { return def; } },
    setJson: (k, v, s = localStorage) => { try { s.setItem(k, JSON.stringify(v)); } catch {} },
  };

  const _assetPromises = new Map();
  const loadAsset = (file, globalKey = null) => {
    if (globalKey && window[globalKey]?.__loaded) return Promise.resolve(window[globalKey]);
    if (_assetPromises.has(file)) return _assetPromises.get(file);
    const p = new Promise((resolve, reject) => {
      document.querySelector(`script[data-craft-asset="${file}"]`)?.remove();
      const s = el('script', {src: `/static/.craft-assets/${file}?v=${window.__craftBuild || ''}`, dataset: {craftAsset: file}});
      s.onload = () => { _assetPromises.delete(file); resolve(globalKey ? window[globalKey] : true); };
      s.onerror = err => { _assetPromises.delete(file); reject(err); };
      document.head.append(s);
    });
    _assetPromises.set(file, p);
    return p;
  };

  const mountTpl = (name, {htmx = false, refs = false} = {}) => {
    const html = window.__craftTpl?.[name];
    if (!html) return null;
    const t = document.createElement('template');
    t.innerHTML = html;
    const node = t.content.firstElementChild;
    if (node && htmx) window.htmx?.process?.(node);
    if (!refs || !node) return node;
    const out = {root: node};
    if (typeof refs === 'object') {
      for (const [k, sel] of Object.entries(refs)) out[k] = node.querySelector(sel);
    } else {
      for (const n of node.querySelectorAll('[data-ref]')) out[n.dataset.ref] = n;
    }
    return out;
  };

  const offsetIn = (root, node, offset) => {
    if (!root || !node || !root.contains(node)) return null;
    try {
      const r = document.createRange();
      r.selectNodeContents(root);
      r.setEnd(node, offset);
      return r.toString().length;
    } catch { return null; }
  };

/* #06a65527 */
const _composerUsers = new Set();
  let _composerAc = null, _clearingSvelteitEdit = false;
  const focusMessages = () => {
    const list = document.querySelector('section.messages');
    if (list && typeof list.focus === 'function') {
      try { list.focus({preventScroll: true}); } catch { list.focus(); }
    }
  };
  const clearSvelteitEdit = () => {
    if (_clearingSvelteitEdit || !document.querySelector('article.message.edited')) return;
    const cancelBtn = document.querySelector('section.composer button[aria-label*="Cancel" i], section.composer button[title*="Cancel" i]');
    if (cancelBtn) { cancelBtn.click(); return; }
    if (document.querySelector(MODAL_OPEN_SEL)) return;
    const ae = document.activeElement;
    if (ae && (ae.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName))) ae.blur?.();
    _clearingSvelteitEdit = true;
    try { window.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape', code: 'Escape', bubbles: true, cancelable: true})); }
    finally { _clearingSvelteitEdit = false; }
  };
  const setComposerHidden = (tag, on) => {
    if (on) _composerUsers.add(tag); else _composerUsers.delete(tag);
    const active = _composerUsers.size > 0;
    document.documentElement.classList.toggle('craft-cm6-svelteit', active);
    if (active && !_composerAc) {
      _composerAc = new AbortController();
      const cap = {capture: true, signal: _composerAc.signal};
      const isInteractive = e => e.target.closest?.('input, textarea, select, button, a, summary, .cm-editor, .craft-cm-host');
      document.addEventListener('dblclick', e => { if (e.target.closest?.('article.message') && !isInteractive(e)) { e.preventDefault(); e.stopPropagation(); } }, cap);
      document.addEventListener('mousedown', e => {
        if (e.button !== 0 || !(e.shiftKey || e.metaKey || e.ctrlKey) || !e.target.closest?.(SOLVEIT.sel.cellWithId) || isInteractive(e)) return;
        if (e.shiftKey || e.metaKey || e.ctrlKey) e.preventDefault();
        closeOtherEditors(null);
      }, cap);
      document.addEventListener('click', e => {
        if (_selectingCell || e.button !== 0 || isInteractive(e)) return;
        const hitCell = e.target.closest?.(SOLVEIT.sel.cellWithId);
        if (!hitCell) return;
        if (!e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) { _rangeAnchorId = cellId(hitCell); if (e.target === hitCell) selectCell(hitCell, {scroll: false}); return; }
        if ((e.metaKey || e.ctrlKey) && !e.shiftKey) {
          e.preventDefault(); e.stopPropagation();
          if (!hitCell.classList.toggle('selected')) hitCell.removeAttribute('aria-current');
          else { qsa('[aria-current="true"]').forEach(c => c.removeAttribute('aria-current')); hitCell.setAttribute('aria-current', 'true'); _rangeAnchorId = cellId(hitCell); }
          return;
        }
        if (e.shiftKey && _rangeAnchorId) {
          const cells = allCells({visible: true}), i0 = cells.indexOf(getCellEl(_rangeAnchorId)), i1 = cells.indexOf(hitCell);
          if (i0 >= 0 && i1 >= 0) {
            e.preventDefault(); e.stopPropagation(); window.getSelection()?.removeAllRanges(); clearSelection();
            for (let i = Math.min(i0, i1); i <= Math.max(i0, i1); i++) cells[i].classList.add('selected');
            hitCell.setAttribute('aria-current', 'true');
          }
        }
      }, cap);
      window.addEventListener('keydown', e => {
        if (_clearingSvelteitEdit || e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
        const isDel = (e.shiftKey && (e.key === 'D' || e.key === 'X')) || (!e.shiftKey && e.key === 'Delete');
        if (isDel && !typingBlocked('.cm-editor')) clearSvelteitEdit();
      }, cap);
    } else if (!active && _composerAc) {
      _composerAc.abort(); _composerAc = null;
    }
  };
  const sv = (() => {
    const sources = new Map(), pending = new Map();
    const listeners = {edit: new Set(), run: new Set()}, emit = (kind, id) => listeners[kind].forEach(fn => fn(id));
    const sid = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2);
    let _kid = '', _lang = 'python', _ws = null, _wsP = null, _initP = null, _themeObs = null, _themeAc = null, _lastDark = isDark();
    const cellTypeOf = c => c.msg_type || (c.metadata?.solveit_ai ? 'prompt' : ({markdown: 'note', raw: 'raw'}[c.cell_type] || 'code'));
    const putCell = c => {
      const id = normId(c?.id);
      if (!id) return;
      const old = sources.get(id), prev = old || {content: '', output: '', msg_type: 'note'};
      const rawSrc = c.content ?? c.source;
      const msg_type = c.msg_type || c.cell_type ? cellTypeOf(c) : prev.msg_type;
      let src = rawSrc !== undefined ? normalizeText(Array.isArray(rawSrc) ? rawSrc.join('') : rawSrc) : prev.content;
      /* Notebook-format `source` keeps Svelteit's `%%prompt` line on prompt cells. Svelteit's views drop it, and so does this cache. */
      if (c.content === undefined && rawSrc !== undefined && msg_type === 'prompt') src = src.replace(/^%%prompt(?:\n|$)/, '');
      /* Notebook-format cells keep a prompt's reply as a `text/markdown` output. */
      const nbOut = msg_type === 'prompt' && c.outputs ? (c.outputs.find(o => o.data?.['text/markdown'])?.data['text/markdown'] ?? '') : undefined;
      const rawOut = c.output ?? c.metadata?.solveit_output ?? nbOut;
      const out = rawOut !== undefined ? normalizeText([rawOut].flat().join('')) : prev.output;
      sources.set(id, {content: src, output: out, msg_type});
      if (old && src !== old.content) emit('edit', id);
    };
    const applyOps = ops => {
      for (const op of ops || []) {
        const id = normId(op.id || op.cell?.id);
        if (op.op === 'delete' || op.op === 'remove') { if (id) sources.delete(id); continue; }
        if (op.cell) putCell(op.cell);
        else if (id) putCell({id, ...(op.msg || op)});
      }
    };
    const resolveKid = async () => {
      if (_kid) return _kid;
      const uri = window.monaco?.editor?.getEditors?.()?.[0]?.getModel?.()?.uri?.toString?.() || '';
      const m = uri.match(/^svelteit:\/\/([^/]+)\//);
      if (m) { _kid = m[1]; return _kid; }
      try {
        const ks = await fetchJson(SOLVEIT.api.rustyKernels, {method: 'GET', timeoutMs: 8000});
        const want = dlgKey();
        const hit = (Array.isArray(ks) ? ks : []).find(k => (_kid && k.id === _kid) || (k.path && (k.path === want || k.path.endsWith('/' + want)))) || (!want ? ks?.[0] : null);
        if (hit) { _kid = hit.id; _lang = (hit.language || 'python').toLowerCase(); }
      } catch {}
      return _kid;
    };
    const ensureWs = async k => {
      if (_ws && _ws.readyState === WebSocket.OPEN) return _ws;
      if (_wsP) return _wsP;
      _wsP = new Promise((resolve, reject) => {
        const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
        const ws = new WebSocket(`${proto}//${location.host}${SOLVEIT.api.rustyKernels}/${k}/channels?session_id=${sid}`);
        ws.onopen = () => { _ws = ws; _wsP = null; resolve(ws); };
        ws.onerror = e => { _wsP = null; reject(e); };
        ws.onclose = () => {
          if (_ws === ws) _ws = null;
          _wsP = null;
          for (const [mid, p] of pending) { clearTimeout(p.timer); p.reject(new Error('ws closed')); pending.delete(mid); }
        };
        ws.onmessage = ev => {
          if (typeof ev.data !== 'string' || (!pending.size && !ev.data.includes('"cell_ops"') && !ev.data.includes('"execute_input"'))) return;
          let msg; try { msg = JSON.parse(ev.data); } catch { return; }
          const mt = msg.header?.msg_type;
          if (mt === 'cell_ops') { applyOps(msg.content?.ops); return; }
          if (mt === 'execute_input' && msg.metadata?.cell_id) emit('run', normId(msg.metadata.cell_id));
          const pid = msg.parent_header?.msg_id;
          const pend = pid && pending.get(pid);
          if (pend && mt === pend.replyType) {
            clearTimeout(pend.timer);
            pending.delete(pid);
            pend.resolve(msg);
          }
        };
      });
      return _wsP;
    };
    const ensure = () => _initP ??= (async () => {
      const k = await resolveKid();
      if (!k) { _initP = null; return ''; }
      try {
        const resp = await fetchJson(`${SOLVEIT.api.rustyKernels}/${k}/cells`, {method: 'GET', timeoutMs: 10000});
        for (const c of resp?.cells || []) putCell(c);
      } catch {}
      ensureWs(k).catch(() => {});
      return k;
    })().catch(() => { _initP = null; return ''; });
    const wsReq = async (msgType, content, replyType = null, {timeoutMs = 5000, signal = null} = {}) => {
      const k = await ensure();
      if (!k) throw new Error('No Svelteit kernel');
      const ws = await ensureWs(k);
      const msg_id = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2);
      const frame = {header: {msg_id, username: 'craft', session: sid, date: new Date().toISOString(), msg_type: msgType, version: '5.3'}, parent_header: {}, metadata: {}, content, channel: 'shell'};
      if (!replyType) { ws.send(JSON.stringify(frame)); return true; }
      return await new Promise((resolve, reject) => {
        const onAbort = () => { clearTimeout(timer); pending.delete(msg_id); reject(new DOMException('Aborted', 'AbortError')); };
        const timer = setTimeout(() => { signal?.removeEventListener('abort', onAbort); pending.delete(msg_id); reject(new Error(`${msgType} timeout`)); }, timeoutMs);
        if (signal) { if (signal.aborted) return onAbort(); signal.addEventListener('abort', onAbort, {once: true}); }
        pending.set(msg_id, {
          replyType, timer,
          resolve: m => { signal?.removeEventListener('abort', onAbort); resolve(m); },
          reject: e => { signal?.removeEventListener('abort', onAbort); reject(e); },
        });
        ws.send(JSON.stringify(frame));
      });
    };
    const messages = async body => {
      const k = await ensure();
      if (!k) throw new Error('No Svelteit kernel');
      return await fetchJson(`${SOLVEIT.api.rustyMessages}?kid=${encodeURIComponent(k)}`, {body});
    };
    const fim = async ({id, mtype = 'code', output = false, pfx, sfx, multiline = false, hl = '', instr = '', signal = null, timeoutMs = 15000}) => {
      const k = await ensure();
      if (!k) return {completions: []};
      return await fetchJson(`${SOLVEIT.api.rustyKernels}/${k}/fim`, {
        body: {cell: id, mtype, output, pfx, sfx, max_tokens: 7000, ...(multiline ? {multiline: true} : {}), ...(hl ? {hl, instr} : {})},
        signal, timeoutMs,
      });
    };
    const uploadAttachment = async (file, fname) => {
      const b64 = await new Promise((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(String(r.result || '').split(',')[1] || '');
        r.onerror = reject;
        r.readAsDataURL(file);
      });
      const data = await fetchJson(`${SOLVEIT.api.rustyContents}/${encodeURIComponent(fname)}?unique=true&overwrite=false`, {method: 'PUT', body: {format: 'base64', content: b64}});
      return data?.path || fname;
    };
      ensure();
      /* Svelteit sets `ui-theme` on its root for an explicit theme and otherwise follows the OS. Mirroring that as `html.dark` drives CRAFT's dark tokens and `isDark()`. */
      const darkMq = matchMedia('(prefers-color-scheme: dark)');
      const syncDark = () => {
        const theme = document.querySelector('[ui][ui-theme]')?.getAttribute('ui-theme');
        const d = theme ? theme === 'dark' : darkMq.matches;
        document.documentElement.classList.toggle('dark', d);
        if (d !== _lastDark) { _lastDark = d; document.dispatchEvent(new Event('uk-theme-switcher:change')); }
      };
      _themeAc = new AbortController();
      darkMq.addEventListener('change', syncDark, {signal: _themeAc.signal});
      _themeObs = new MutationObserver(syncDark);
      _themeObs.observe(document.body, {subtree: true, attributes: true, attributeFilter: ['ui-theme']});
      syncDark();
    return {
      get kid() { return _kid; },
      get lang() { return _lang; },
      sources, ensure, messages, wsReq, fim, uploadAttachment, putCell,
      /* `fn(id)` on each change to a known cell's source ('edit') or each cell execution ('run'), from any client; returns an unsubscribe function. */
      listen: (kind, fn) => { listeners[kind].add(fn); return () => listeners[kind].delete(fn); },
      getSource: (id, part = 'in') => {
        const rec = sources.get(normId(id));
        if (rec) return part === 'out' ? rec.output : rec.content;
        const el = getCellEl(id);
        /* An uncached reply is unknown, not empty: `null` keeps an editor from opening on it and overwriting it. */
        return part === 'out' ? null : (getCellInputText(el) || '');
      },
      disable() {
        _themeObs?.disconnect(); _themeObs = null; _themeAc?.abort();
        try { _ws?.close(); } catch {}
        _ws = null; _wsP = null;
        _composerUsers.clear();
        _composerAc?.abort(); _composerAc = null;
        document.documentElement.classList.remove('craft-cm6-svelteit', 'dark');
      },
    };
  })();

  const kernelLang = () => sv.lang;
  const codeCardOf = el => cellMtype(el) === 'code' ? el.querySelector(SOLVEIT.sel.cardIn) : null;
  const getSource = (id, part = 'in') => sv.getSource(id, part);
  const adjacentCell = (el, up = false) => {
    if (!el) return null;
    const cells = allCells({visible: true});
    const i = cells.indexOf(el);
    return i >= 0 ? (cells[i + (up ? -1 : 1)] || null) : null;
  };
  let _selectingCell = false, _rangeAnchorId = '';
  const clearSelection = () => { for (const c of selectedCells({includeOmitted: true})) { c.classList.remove('selected'); c.removeAttribute('aria-current'); } };
  const selectCell = (el, opts = {}) => {
    if (!el?.isConnected) return;
    _rangeAnchorId = cellId(el);
    if (!el.matches(SOLVEIT.sel.primaryCell) || selectedCells().length !== 1) {
      _selectingCell = true;
      try { (el.querySelector('.pane') || el).dispatchEvent(new MouseEvent('click', {bubbles: true, cancelable: true, view: window})); }
      finally { _selectingCell = false; }
      if (!el.matches(SOLVEIT.sel.primaryCell) || selectedCells().length !== 1) { clearSelection(); el.classList.add('selected'); el.setAttribute('aria-current', 'true'); }
    }
    if (opts.focus) focusMessages();
    if (opts.scroll !== false) el.scrollIntoView({block: 'nearest'});
  };
  const addCell = async ({msgid = '', position = 'after', content = '', msgType = 'code'} = {}) =>
    await sv.messages({op: 'add', msgs: [{content, msg_type: msgType}], msgid, position});
  const completeCode = async ({code, cursorPos, signal}) => {
    const reply = await sv.wsReq('complete_request', {code, cursor_pos: cursorPos}, 'complete_reply', {timeoutMs: 5000, signal});
    const c = reply?.content || {};
    const types = new Map((c.metadata?._jupyter_types_experimental || []).map(x => [x.text, x.type]));
    return {
      cursorStart: c.cursor_start, cursorEnd: c.cursor_end,
      completions: (c.matches || []).map((text, idx) => ({text, kind: types.get(text) || '', rank: idx})),
    };
  };
  const inspectCode = async ({code, cursorPos, signal}) => {
    const reply = await sv.wsReq('inspect_request', {code, cursor_pos: cursorPos, detail_level: 0}, 'inspect_reply', {timeoutMs: 5000, signal});
    return {values: reply?.content?.data?.['application/json'] || null};
  };
  const requestFim = async (opts) => await sv.fim(opts);
  const uploadAttachment = async (file) => {
    const imageId = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
    const ext = file.name?.match(/\.([a-z0-9]+)$/i)?.[1] || (file.type === 'image/jpeg' ? 'jpg' : (file.type?.split('/')[1]?.split('+')[0] || 'png'));
    return await sv.uploadAttachment(file, `pasted_file_${imageId}.${ext}`);
  };

  async function saveInputContents({id, content, tag = 'craft', part = 'in', msgType = ''}) {
    try {
      const mt = msgType || cellMtype(getCellEl(id));
      const msg = part === 'out' ? {output: content} : {content, msg_type: mt};
      await sv.messages({op: 'update', msgs: [{id: normId(id), msg}]});
      sv.putCell({id: normId(id), ...msg});
      return true;
    } catch (err) {
      console.error(`${tag}: save failed`, err);
      return false;
    }
  }

  async function splitCellAt({id, view, msgType, onSuccess, tag = 'craft'}) {
    const content = view.state.doc.toString();
    const linenos = [...new Set(view.state.selection.ranges.map(r => view.state.doc.lineAt(r.from).number))];
    try {
      await sv.messages({op: 'split', id: normId(id), content, msg_type: msgType, lines: linenos});
      onSuccess?.();
    } catch (err) {
      notifyErr('Could not split cell.', tag);
      console.error(`${tag}: split failed`, err);
    }
  }

  async function switchCellMtype({id, mtyp, onMatch, tag = 'craft'}) {
    try {
      const content = getSource(id, 'in');
      await sv.messages({op: 'update', msgs: [{id: normId(id), msg: {content, msg_type: mtyp}}]});
      sv.putCell({id: normId(id), content, msg_type: mtyp});
      if (!onMatch) return;
      const matched = await waitForHtmxSettle(() => cellMtype(getCellEl(id)) === mtyp, 2500);
      if (matched) onMatch();
    } catch (err) {
      notifyErr('Could not change cell type.', tag);
      console.error(`${tag}: set_mtyp failed`, err);
    }
  }

  async function runCellCmd({id, cmd, tag = 'craft', failMsg = ''}) {
    try {
      await sv.wsReq('execute_request', {cell_id: normId(id), silent: false, store_history: true, allow_stdin: true, stop_on_error: true, user_expressions: {}});
      if (cmd === 'alt-run') {
        const mtype = cellMtype(getCellEl(id)), before = new Set(allCells().map(cellId));
        await addCell({msgid: normId(id), position: 'after', content: '', msgType: mtype});
        const added = await waitForNewCell(before, 3000);
        if (added) {
          const nid = cellId(added);
          if (mtype === 'code') window.craftC2?.edit?.(nid, {anchor: 0, head: 0});
          else window.craftMd?.edit?.(nid, {toEnd: true});
        }
      }
      return true;
    } catch (err) {
      console.error(`${tag}: run failed`, err);
      if (failMsg) notifyErr(failMsg, tag);
      return false;
    }
  }

  function isAtVerticalEdge(v, up, tol = 2) {
    const head = v.state.selection.main.head, doc = v.state.doc;
    const cHead = v.coordsAtPos(head), cEdge = v.coordsAtPos(up ? 0 : doc.length);
    return cHead && cEdge ? Math.abs(cHead.top - cEdge.top) <= tol : doc.lineAt(head).number === (up ? 1 : doc.lines);
  }

  const _domSubs = new Set();
  const _cellSubs = new Set();
  const _pendingCells = new Set();
  const _pendingAttrCells = new Map();
  let _cellRaf = 0;
  const _DOM_ATTRS = ['class', 'style', 'hidden', 'data-mtype', 'data-type', 'aria-current', 'data-running', 'data-editing', 'data-sm', 'data-sm-header', 'data-c2-editing', 'data-md-editing', 'data-diff', 'data-wait', 'value'];
  let _domObs = null, _domObserving = false, _domCharData = false;
  const _inDialog = target => {
    const el = target instanceof Element ? target : target?.parentElement;
    return Boolean(el && el.closest(SOLVEIT.sel.dialog));
  };
  const _flushCells = () => {
    _cellRaf = 0;
    const added = [..._pendingCells].filter(c => c.isConnected);
    const attrMap = new Map(_pendingAttrCells);
    _pendingCells.clear();
    _pendingAttrCells.clear();
    if (!added.length && !attrMap.size) return;
    for (const sub of [..._cellSubs]) {
      if (!sub.attrs) {
        if (added.length) sub.fn(added);
        continue;
      }
      const hit = new Set(added);
      for (const a of sub.attrs) {
        const s = attrMap.get(a);
        if (s) for (const c of s) if (c.isConnected) hit.add(c);
      }
      if (hit.size) sub.fn([...hit]);
    }
  };
  const _collectCells = records => {
    if (!_cellSubs.size) return;
    let dirty = false;
    for (const r of records) {
      if (r.type === 'childList') {
        if (r.target instanceof Element && r.target.closest('.cm-editor, .craft-cm-host, .craft-md-host')) continue;
        for (const node of r.addedNodes) {
          if (!(node instanceof Element)) continue;
          if (node.matches(SOLVEIT.sel.cell)) { _pendingCells.add(node); dirty = true; }
          else if (node.matches?.(SOLVEIT.sel.dialog) || node.querySelector?.(SOLVEIT.sel.cell)) {
            for (const c of node.querySelectorAll(SOLVEIT.sel.cell)) { _pendingCells.add(c); dirty = true; }
          } else {
            const hostCell = node.closest?.(SOLVEIT.sel.cell);
            if (hostCell) { _pendingCells.add(hostCell); dirty = true; }
          }
        }
      } else if (r.type === 'attributes' && r.target instanceof Element) {
        if (r.target.closest('.cm-editor, .craft-cm-host, .craft-md-host')) continue;
        const hostCell = r.target.closest?.(SOLVEIT.sel.cell);
        if (hostCell) {
          let s = _pendingAttrCells.get(r.attributeName);
          if (!s) _pendingAttrCells.set(r.attributeName, s = new Set());
          s.add(hostCell);
          dirty = true;
        }
      }
    }
    if (dirty && !_cellRaf) _cellRaf = requestAnimationFrame(_flushCells);
  };
  const isCellVisible = c => !!c && !c.hidden && c.style.display !== 'none' && !c.classList.contains('craft-omitted') && !c.classList.contains('heading-hidden') && !c.classList.contains('filter-hidden');
  let _muting = 0;
  const _isLiveMut = r => r.type !== 'attributes' || !(r.target instanceof Element) || r.target.getAttribute(r.attributeName) !== r.oldValue;
  const _handleRecords = records => {
    const live = records.filter(_isLiveMut);
    if (!live.length) return;
    _collectCells(live);
    for (const sub of [..._domSubs]) {
      const hit = live.some(r =>
        (!sub.inDialog || _inDialog(r.target)) &&
        (r.type === 'childList' || (sub.charData && r.type === 'characterData') || (sub.attrs && sub.attrs.has(r.attributeName)))
      );
      if (!hit) continue;
      if (sub.delay === 0) sub.fn(live);
      else if (sub.delay === 'micro') { if (!sub.pend) { sub.pend = true; queueMicrotask(() => { sub.pend = false; if (_domSubs.has(sub)) _runMuted(sub.fn); }); } }
      else if (sub.delay === 'raf') { if (!sub.pend) sub.pend = requestAnimationFrame(() => { sub.pend = 0; if (_domSubs.has(sub)) _runMuted(sub.fn); }); }
      else if (typeof sub.delay === 'number') { if (!sub.pend) sub.pend = setTimeout(() => { sub.pend = 0; if (_domSubs.has(sub)) _runMuted(sub.fn); }, sub.delay); }
    }
  };
  const _runMuted = fn => {
    if (!_domObs || !_domObserving) return fn();
    if (!_muting) {
      const pre = _domObs.takeRecords();
      if (pre.length) _handleRecords(pre);
    }
    _muting++;
    try { return fn(); }
    finally {
      _muting--;
      if (!_muting && _domObs && _domObserving) _domObs.takeRecords();
    }
  };
  const _ensureDomObs = () => {
    syncSvelteitCls();
    if ((!_domSubs.size && !_cellSubs.size) || !document.body) return;
    const needCharData = [..._domSubs].some(s => s.charData);
    if (_domObserving && _domCharData === needCharData) return;
    if (!_domObs) _domObs = new MutationObserver(_handleRecords);
    if (_domObserving) _domObs.disconnect();
    _domObs.observe(document.body, {childList: true, subtree: true, attributes: true, attributeOldValue: true, characterData: needCharData, attributeFilter: _DOM_ATTRS});
    _domObserving = true;
    _domCharData = needCharData;
  };
  const _teardownDomObs = () => {
    document.removeEventListener('DOMContentLoaded', _ensureDomObs);
    if (_cellRaf) { cancelAnimationFrame(_cellRaf); _cellRaf = 0; }
    _cellSubs.clear();
    _pendingCells.clear();
    _pendingAttrCells.clear();
    for (const sub of _domSubs) {
      if (sub.delay === 'raf' && sub.pend) cancelAnimationFrame(sub.pend);
      else if (typeof sub.delay === 'number' && sub.pend) clearTimeout(sub.pend);
      sub.pend = 0;
    }
    _domSubs.clear();
    if (_domObs) { _domObs.disconnect(); _domObserving = false; _domCharData = false; }
  };
  function onDomChange(fn, {attrs = null, delay = 'raf', inDialog = false, charData = false} = {}) {
    const sub = {fn, attrs: attrs ? new Set(attrs) : null, delay, inDialog, charData, pend: 0};
    _domSubs.add(sub);
    if (document.body) _ensureDomObs();
    else document.addEventListener('DOMContentLoaded', _ensureDomObs, {once: true});
    return () => {
      _domSubs.delete(sub);
      if (sub.delay === 'raf' && sub.pend) cancelAnimationFrame(sub.pend);
      else if (typeof sub.delay === 'number' && sub.pend) clearTimeout(sub.pend);
      sub.pend = 0;
      if (!_domSubs.size && !_cellSubs.size && _domObs) { _domObs.disconnect(); _domObserving = false; _domCharData = false; }
      else if (sub.charData) _ensureDomObs();
    };
  }
  function onCells(fn, {attrs = null, initial = false} = {}) {
    const sub = {fn, attrs: attrs ? new Set(attrs) : null};
    _cellSubs.add(sub);
    if (document.body) _ensureDomObs();
    else document.addEventListener('DOMContentLoaded', _ensureDomObs, {once: true});
    if (initial) {
      const runInit = () => { const cs = allCells(); if (cs.length && _cellSubs.has(sub)) fn(cs); };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', runInit, {once: true});
      else runInit();
    }
    return () => {
      _cellSubs.delete(sub);
      if (!_domSubs.size && !_cellSubs.size && _domObs) { _domObs.disconnect(); _domObserving = false; _domCharData = false; }
    };
  }

  const allCells = ({visible = false} = {}) => {
    const cells = qsa(SOLVEIT.sel.cellWithId);
    return visible ? cells.filter(c => !c.classList.contains('craft-omitted') && c.offsetParent !== null) : cells;
  };
  const selectedCells = ({includeOmitted = false} = {}) => allCells().filter(e =>
    e.matches(SOLVEIT.sel.selectedCell) && (includeOmitted || !e.classList.contains('craft-omitted'))
  );
  const primaryCell = () => qs(SOLVEIT.sel.primaryCell) || selectedCells()[0] || null;
  const cellMtype = cell => cell?.dataset?.type || cell?.querySelector(SOLVEIT.sel.cardIn)?.dataset.mtype || 'note';
  const dlgKey = () => {
    const u = new URL(location.href);
    return u.searchParams.get('name') || u.pathname || 'default';
  };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const notify = (msg, opts = {}) => {
    const {status = 'primary', timeout = 2500} = typeof opts === 'string' ? {status: opts} : opts;
    if (!document.body) return (status === 'danger' || status === 'destructive' ? console.error : console.info)('craft:', msg);
    const stack = document.getElementById('craft-toasts') || document.body.appendChild(el('div', {id: 'craft-toasts', cls: 'craft-ui', role: 'status', 'aria-live': 'polite'}));
    const tone = {success: 'success', warning: 'warning', danger: 'danger', destructive: 'danger'}[status];
    const note = el('div', {card: true, alert: true, ...(tone && {[tone]: true})}, el('span', {}, String(msg || '')),
      el('button', {type: 'button', quiet: true, 'aria-label': 'Dismiss', onClick: () => note.remove()}, '×'));
    stack.append(note);
    if (timeout) setTimeout(() => note.remove(), timeout);
  };
  const notifyErr = (msg, tag = 'craft') => {
    console.error(`${tag}:`, msg);
    notify(String(msg || 'Request failed.'), {status: 'danger', timeout: 5000});
  };
  async function deleteCellEl(cell, {tag = 'craft'} = {}) {
    if (!cell || !cell.isConnected) return false;
    try {
      await sv.messages({op: 'delete', ids: [cellId(cell)]});
      return true;
    } catch (err) {
      console.error(`${tag}: delete failed`, err);
      return false;
    }
  }
  function waitForHtmxSettle(checkOrEl = null, timeoutMs = 2500) {
    const isPred = typeof checkOrEl === 'function';
    if (isPred) { const hit = checkOrEl(); if (hit) return Promise.resolve(hit); }
    return new Promise(resolve => {
      let done = false;
      const finish = val => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        offDom();
        resolve(val);
      };
      const check = () => {
        if (isPred) { const hit = checkOrEl(); if (hit) finish(hit); }
        else finish(true);
      };
      const offDom = onDomChange(check, {delay: 'micro', inDialog: true});
      const timer = setTimeout(() => finish(isPred ? (checkOrEl() || null) : false), timeoutMs);
    });
  }

  const waitForNewCell = (beforeIds, timeoutMs = 3000) =>
    waitForHtmxSettle(() => allCells().find(c => !beforeIds.has(cellId(c))) || null, timeoutMs);

  function getCellInputText(cell, {rawOnly = false} = {}) {
    if (!cell) return rawOnly ? null : '';
    const mtype = cellMtype(cell);
    if (mtype === 'code' || mtype === 'raw') {
      const pre = cell.querySelector('[data-role="message-source"] pre, pre.code');
      if (pre) return pre.textContent || '';
    }
    if (rawOnly) return null;
    return cell.querySelector('.cm-content')?.textContent || cell.querySelector(`${SOLVEIT.sel.cardIn} ${SOLVEIT.sel.msgContent}`)?.textContent?.trim() || '';
  }

  function headingLevel(cell) {
    const h = cell?.querySelector('[data-role="message-source"] :is(h1,h2,h3,h4,h5,h6)');
    return h ? Number(h.tagName[1]) || 0 : 0;
  }

  async function fetchJson(url, {method = 'POST', body = null, signal = null, timeoutMs = 15000, headers = {}} = {}) {
    const ac = new AbortController();
    const onAbort = () => ac.abort();
    if (signal) {
      if (signal.aborted) ac.abort();
      else signal.addEventListener('abort', onAbort, {once: true});
    }
    const timer = timeoutMs ? setTimeout(() => ac.abort(), timeoutMs) : 0;
    try {
      const opts = {method, signal: ac.signal, headers: {...headers}};
      if (body !== null && body !== undefined) {
        if (typeof body === 'string' || body instanceof FormData || body instanceof URLSearchParams || body instanceof Blob) opts.body = body;
        else { opts.headers['Content-Type'] ||= 'application/json'; opts.body = JSON.stringify(body); }
      }
      const res = await fetch(url, opts);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } finally {
      clearTimeout(timer);
      if (signal) signal.removeEventListener('abort', onAbort);
    }
  }
  const rustyCellsUrl = (path = dlgKey()) => `${SOLVEIT.api.rustyCells}${encodeURIComponent(path).replace(/%2F/g, '/')}`;
  const rustyCells = ({path = dlgKey(), method = 'GET', body = null, signal = null, timeoutMs = 15000} = {}) =>
    fetchJson(rustyCellsUrl(path), {method, body, signal, timeoutMs});

  function mountModal(tplOrEl, {refs = true, htmx = false, closeOnBackdrop = true, closeOnEscape = true, onOpen = null, onClose = null, signal = null} = {}) {
    const mounted = typeof tplOrEl === 'string' ? mountTpl(tplOrEl, {refs, htmx}) : {root: tplOrEl};
    const root = mounted.root || mounted;
    const isDlg = root.tagName === 'DIALOG' && typeof root.showModal === 'function';
    root.setAttribute('data-craft-modal', '');
    if (!root.isConnected && document.body) document.body.append(root);
    const localAc = new AbortController();
    const onExtAbort = () => destroy();
    if (signal) {
      if (signal.aborted) localAc.abort();
      else signal.addEventListener('abort', onExtAbort, {once: true});
    }
    const sig = {signal: localAc.signal};
    const isOpen = () => isDlg ? root.open : root.classList.contains('open');
    const syncModalCls = () => document.documentElement.classList.toggle('craft-modal-open', !!document.querySelector(MODAL_OPEN_SEL));
    const close = () => {
      if (!isOpen()) return;
      if (isDlg) root.close();
      else { root.classList.remove('open'); syncModalCls(); onClose?.(); }
    };
    const open = () => {
      if (!root.isConnected && document.body) document.body.append(root);
      if (isDlg) { if (!root.open) root.showModal(); }
      else root.classList.add('open');
      syncModalCls();
      onOpen?.();
    };
    const destroy = () => {
      if (signal) signal.removeEventListener('abort', onExtAbort);
      localAc.abort();
      if (isDlg && root.open) root.close();
      root.remove();
      syncModalCls();
    };
    if (isDlg) {
      on(root, 'close', () => { syncModalCls(); onClose?.(); }, sig);
      on(root, 'cancel', e => {
        if (!closeOnEscape) e.preventDefault();
        else e.stopPropagation();
      }, sig);
      if (closeOnEscape) {
        on(document, 'keydown', e => {
          if (e.key === 'Escape' && isOpen()) { e.preventDefault(); e.stopPropagation(); close(); }
        }, {capture: true, signal: localAc.signal});
      }
    } else if (closeOnEscape) {
      on(document, 'keydown', e => {
        if (e.key === 'Escape' && isOpen()) { e.preventDefault(); e.stopPropagation(); close(); }
      }, {capture: true, signal: localAc.signal});
    }
    if (closeOnBackdrop) {
      let backdropDown = false;
      on(root, 'pointerdown', e => { backdropDown = e.target === root; }, sig);
      on(root, 'click', e => { if (backdropDown && e.target === root) close(); backdropDown = false; }, sig);
    }
    const closeBtn = mounted.close instanceof Element ? mounted.close : null;
    if (closeBtn) on(closeBtn, 'click', close, sig);
    return {...(typeof mounted === 'object' ? mounted : {}), root, closeBtn, open, close, isOpen, destroy};
  }

  function mountMenu(tplOrEl, {refs = false, htmx = false, onOpen = null, onClose = null, signal = null} = {}) {
    const mounted = typeof tplOrEl === 'string' ? mountTpl(tplOrEl, {refs, htmx}) : {root: tplOrEl};
    const root = mounted.root || mounted;
    if (!root.hasAttribute('popover')) root.setAttribute('popover', 'auto');
    if (!root.isConnected && document.body) document.body.append(root);
    const localAc = new AbortController(), onExtAbort = () => destroy(), sig = {signal: localAc.signal};
    if (signal) { if (signal.aborted) localAc.abort(); else signal.addEventListener('abort', onExtAbort, {once: true}); }
    const isOpen = () => root.matches(':popover-open');
    const items = () => qsa('button:not(:disabled), [role="menuitem"]:not([aria-disabled="true"])', root);
    let lastFocus = null;
    const openAt = (x, y) => {
      if (!isOpen() && document.activeElement instanceof Element && !root.contains(document.activeElement)) lastFocus = document.activeElement;
      if (!root.isConnected && document.body) document.body.append(root);
      if (!isOpen()) root.showPopover();
      if (x != null && y != null) {
        const r = root.getBoundingClientRect(), pad = 8;
        root.style.left = Math.max(pad, Math.min(x, window.innerWidth - r.width - pad)) + 'px';
        root.style.top = Math.max(pad, Math.min(y, window.innerHeight - r.height - pad)) + 'px';
      }
    };
    const close = (restore = false) => {
      if (isOpen()) root.hidePopover();
      if (restore && lastFocus?.isConnected) lastFocus.focus({preventScroll: true});
    };
    const destroy = () => { if (signal) signal.removeEventListener('abort', onExtAbort); localAc.abort(); close(); root.remove(); };
    on(root, 'toggle', e => (e.newState === 'open' ? onOpen?.() : onClose?.()), sig);
    on(root, 'keydown', e => {
      const list = items();
      if (!list.length) return;
      const idx = list.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); list[(idx + 1) % list.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); list[(idx - 1 + list.length) % list.length].focus(); }
      else if (e.key === 'Home') { e.preventDefault(); list[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); list[list.length - 1].focus(); }
      else if (e.key === 'Escape') { e.stopPropagation(); close(true); }
    }, sig);
    return {...(typeof mounted === 'object' ? mounted : {}), root, openAt, close, isOpen, items, destroy};
  }

  function createFanPicker(picker, {headSel = '.craft-type-picker-head', gap = 8, margin = 8, formatHead = null} = {}) {
    let anchorRect = null, edge = 'below', hotType = null, dragging = false;
    const headEl = () => qs(headSel, picker), buttons = () => qsa('button[data-type]', picker);
    const syncHead = (override = null) => {
      const h = headEl();
      if (h) h.textContent = override ?? (formatHead ? formatHead({edge, hotType, dragging}) : (dragging ? (hotType ? `Release to insert ${hotType} ${edge}` : 'Release outside to cancel') : `Insert ${edge}`));
    };
    const setHot = type => {
      hotType = type || null; picker.toggleAttribute('data-has-hot', Boolean(hotType));
      for (const b of buttons()) b.toggleAttribute('data-hot', b.dataset.type === hotType);
      if (dragging) syncHead();
      return hotType;
    };
    const open = (rect, nextEdge, {defType = null, head = null, isDrag = false} = {}) => {
      anchorRect = rect; edge = nextEdge; dragging = Boolean(isDrag);
      picker.dataset.edge = edge; picker.toggleAttribute('data-dragging', dragging);
      if (defType != null) for (const b of buttons()) b.setAttribute('aria-pressed', String(b.dataset.type === defType));
      syncHead(head);
      if (!picker.matches(':popover-open')) picker.showPopover();
      const pw = picker.offsetWidth || 270, ph = picker.offsetHeight || 68, cx = rect.left + rect.width / 2;
      const aboveTop = rect.top - ph - gap, belowTop = rect.bottom + gap;
      picker.style.left = Math.round(Math.max(margin, Math.min(cx - pw / 2, innerWidth - pw - margin))) + 'px';
      picker.style.top = Math.round(edge === 'above' ? (aboveTop >= margin ? aboveTop : Math.min(belowTop, innerHeight - ph - margin)) : (belowTop + ph <= innerHeight - margin ? belowTop : Math.max(margin, aboveTop))) + 'px';
    };
    const setDragging = on => { dragging = Boolean(on); picker.toggleAttribute('data-dragging', dragging); syncHead(); };
    const hit = (x, y) => {
      const bs = buttons();
      if (!bs.length || !picker.matches(':popover-open')) return null;
      const pr = picker.getBoundingClientRect(), pad = 14;
      const minY = Math.min(pr.top - pad, anchorRect ? anchorRect.top - 6 : pr.top - pad), maxY = Math.max(pr.bottom + pad, anchorRect ? anchorRect.bottom + 6 : pr.bottom + pad);
      if (x < pr.left - pad || x > pr.right + pad || y < minY || y > maxY) return null;
      let best = null, bestDx = Infinity;
      for (const b of bs) { const r = b.getBoundingClientRect(), dx = x < r.left ? r.left - x : (x > r.right ? x - r.right : 0); if (dx < bestDx) { bestDx = dx; best = b.dataset.type; } }
      return best;
    };
    const close = () => { if (picker.matches(':popover-open')) picker.hidePopover(); dragging = false; anchorRect = null; picker.removeAttribute('data-dragging'); setHot(null); };
    return {picker, open, close, hit, setHot, setDragging, syncHead, get hotType() { return hotType; }, get isOpen() { return picker.matches(':popover-open'); }};
  }

  function mountBar(tplOrEl, {refs = true, htmx = false, parent = null} = {}) {
    let mounted = null;
    const ensure = () => {
      if (mounted) return mounted;
      mounted = typeof tplOrEl === 'string' ? mountTpl(tplOrEl, {refs, htmx}) : {root: tplOrEl};
      return mounted;
    };
    const show = () => {
      const m = ensure();
      const host = parent || document.body;
      if (host && !m.root.isConnected) host.append(m.root);
      m.root.hidden = false;
      return m;
    };
    const hide = () => { if (mounted?.root) mounted.root.hidden = true; };
    const destroy = () => { mounted?.root?.remove(); mounted = null; };
    const isShown = () => Boolean(mounted?.root?.isConnected && !mounted.root.hidden);
    return {ensure, show, hide, destroy, isShown, get current() { return mounted; }};
  }

  const FEATURE_KEY = 'craft-features-v1';
  const _featureRegistry = new Map();
  const _readFeatureFlags = () => {
    const raw = store.json(FEATURE_KEY, {});
    return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  };
  const features = {
    KEY: FEATURE_KEY,
    all: () => _readFeatureFlags(),
    isEnabled: id => _readFeatureFlags()[id] !== false,
    setEnabled(id, enabled) {
      const flags = _readFeatureFlags();
      if (enabled) delete flags[id];
      else flags[id] = false;
      store.setJson(FEATURE_KEY, flags);
      return enabled;
    },
    toggle: id => features.setEnabled(id, !features.isEnabled(id)),
    register(id, label = id, desc = '') {
      _featureRegistry.set(id, {id, label, desc});
      return features.isEnabled(id);
    },
    init(id, label = id, desc = '') { return features.register(id, label, desc); },
    list: () => [..._featureRegistry.values()].map(f => ({...f, enabled: features.isEnabled(f.id)})),
  };

/* #57a40547 */
const _optMap = new Map();
  let _optSuppressAutoEdit = 0;
  const optimistic = {
    isOptimistic: id => Boolean(id && String(id).replace(/^_/, '').startsWith('craftopt_')),
    isPending: id => { const r = _optMap.get(normId(id)); return Boolean(r && !r.realId && !r.failed); },
    get: id => _optMap.get(normId(id)) || null,
    register(optId, promise) {
      const k = normId(optId);
      const rec = {promise, realId: null, failed: false};
      _optMap.set(k, rec);
      promise.then(realId => { if (realId) rec.realId = normId(realId); else rec.failed = true; }, () => { rec.failed = true; });
      return rec;
    },
    resolve(optId, realId) { const rec = _optMap.get(normId(optId)); if (rec) rec.realId = normId(realId); },
    fail(optId) { const rec = _optMap.get(normId(optId)); if (rec) rec.failed = true; },
    clear(optId) { _optMap.delete(normId(optId)); },
    async waitForReal(id) {
      const rec = _optMap.get(normId(id));
      if (!rec) return optimistic.isOptimistic(id) ? null : normId(id);
      if (rec.realId) return rec.realId;
      if (rec.failed) return null;
      return await rec.promise;
    },
    suppressAutoEdit() {
      _optSuppressAutoEdit++;
      let done = false;
      return () => { if (!done) { done = true; _optSuppressAutoEdit = Math.max(0, _optSuppressAutoEdit - 1); } };
    },
    isSuppressingAutoEdit: () => _optSuppressAutoEdit > 0,
  };

  function moveNodePreservingFocus(parent, node, afterEl, view) {
    const hadFocus = Boolean(view?.hasFocus || (document.activeElement && node.contains(document.activeElement)));
    const sel = hadFocus && view ? view.state.selection : null;
    const refNode = afterEl ? afterEl.nextSibling : null;
    if (typeof parent.moveBefore === 'function') {
      try { parent.moveBefore(node, refNode); }
      catch { if (afterEl) afterEl.after(node); else parent.append(node); }
    } else {
      if (afterEl) afterEl.after(node); else parent.append(node);
    }
    if (hadFocus && view && !view.hasFocus) {
      if (sel) view.dispatch({selection: sel});
      view.focus();
    }
  }


  const _inlineEditors = new Set();
  function closeOtherEditors(keepEd, keepKey = null) {
    for (const other of _inlineEditors) {
      for (const k of [...other.views.keys()]) {
        if (other === keepEd && k === keepKey) continue;
        if (other.activeKey === k || other.views.get(k)?.view?.hasFocus) other.exitCell(k, {keepFocus: true});
      }
    }
  }
function createInlineEditor(cfg) {
    const tag = cfg.tag || 'craft';
    const keyToId = cfg.keyToId || (k => k);
    const idToInputKey = cfg.idToInputKey || (id => id);
    const normValue = cfg.normValue || (s => s);
    const saveState = cfg.saveState || ((m, k, rec) => m.set(k, rec.view.state));
    const getStateDoc = cfg.getStateDoc || (st => st.doc.toString());

    const states = new Map(), views = new Map(), pendingSaves = new Map();
    const dirtyIds = new Set(), failedSaves = new Set(), saveWaiters = new Map();
    const requests = new WeakMap();
    let activeKey = null, destroyed = false;
    const blurringKeys = new Set();

    const syncSaveState = key => {
      const st = failedSaves.has(key) ? 'error' : (pendingSaves.has(key) ? 'saving' : (dirtyIds.has(key) ? 'dirty' : ''));
      cfg.applySaveState(key, st);
    };

    async function resolveOptimisticKey(key) {
      const id = keyToId(key);
      if (!optimistic.isOptimistic(id)) return {key, id};
      const realId = await optimistic.waitForReal(id);
      return realId ? {key: idToInputKey(realId), id: realId} : null;
    }

    async function saveCell(key, content) {
      const resolved = await resolveOptimisticKey(key);
      if (!resolved) return false;
      const {key: curKey, id} = resolved;
      const el = getCellEl(id);
      if (!el) return true;
      const prev = cfg.getText(el, curKey);
      if (content === prev) {
        dirtyIds.delete(curKey);
        failedSaves.delete(curKey);
        syncSaveState(curKey);
        return pendingSaves.get(curKey) ? await pendingSaves.get(curKey) : true;
      }
      dirtyIds.add(curKey);
      failedSaves.delete(curKey);
      syncSaveState(curKey);
      const p = (async () => {
        let ok = false;
        try {
          ok = cfg.persistSave
            ? await cfg.persistSave(curKey, content, saveWaiters)
            : await saveInputContents({id, content, waitersMap: saveWaiters, key: curKey, tag});
        } finally {
          if (pendingSaves.get(curKey) === p) pendingSaves.delete(curKey);
        }
        if (ok) {
          failedSaves.delete(curKey);
          const curEl = getCellEl(id);
          const inp = cfg.getInput?.(curEl, curKey);
          if (inp && normValue(inp.value) === prev) inp.value = content;
          const curView = views.get(curKey)?.view;
          if (!curView || curView.state.doc.toString() === content) dirtyIds.delete(curKey);
        } else {
          failedSaves.add(curKey);
          notifyErr(cfg.saveFailMsg ? cfg.saveFailMsg(curKey) : 'Could not save cell edit — changes kept in editor.', tag);
        }
        syncSaveState(curKey);
        return ok;
      })();
      pendingSaves.set(curKey, p);
      syncSaveState(curKey);
      return await p;
    }

    function unmountCell(key) {
      const rec = views.get(key);
      cfg.beforeUnmount?.(key, rec);
      if (!rec) return;
      states.delete(key);
      saveState(states, key, rec);
      while (states.size > 20) states.delete(states.keys().next().value);
      const el = getCellEl(keyToId(key)), card = cfg.getCard(el, key);
      rec.view.destroy();
      rec.host.remove();
      views.delete(key);
      card?.classList.remove(cfg.mountedCls);
      cfg.setEditing(key, false, el, card);
      if (activeKey === key) activeKey = null;
    }

    const watchRender = (card, active) => {
      const target = active && card?.querySelector(SOLVEIT.sel.msgBody);
      if (!target) return {wait: () => Promise.resolve(), stop: () => {}};
      let seen = false, resolve;
      const obs = new MutationObserver(recs => {
        if (recs.some(r => !r.target.closest?.('.craft-cm-host'))) { seen = true; obs.disconnect(); resolve?.(); }
      });
      obs.observe(target, {childList: true, subtree: true, characterData: true});
      return {
        wait: (ms = 400) => seen ? Promise.resolve() : new Promise(r => {
          const t = setTimeout(() => { obs.disconnect(); r(); }, ms);
          resolve = () => { clearTimeout(t); requestAnimationFrame(r); };
        }),
        stop: () => obs.disconnect(),
      };
    };

    async function onCellBlur(key) {
      if (blurringKeys.has(key)) return;
      const rec = views.get(key);
      cfg.beforeBlur?.(key, rec);
      if (!rec) return;
      blurringKeys.add(key);
      const ref = rec.ref;
      const el = getCellEl(keyToId(ref.key)), card = cfg.getCard(el, ref.key);
      const content = rec.view.state.doc.toString();
      const changed = content !== cfg.getText(el, ref.key);
      const watch = watchRender(card, changed);
      try {
        cfg.setEditing(ref.key, false, el, card);
        if (activeKey === ref.key) activeKey = null;
        saveState(states, ref.key, rec);
        const saved = await saveCell(ref.key, content);
        if (saved && changed) await watch.wait();
        const curKey = ref.key, cur = views.get(curKey);
        if (!cur || cur.view.hasFocus || activeKey === curKey) return;
        if (!saved || dirtyIds.has(curKey) || cfg.keepMounted?.(curKey, cur)) return;
        unmountCell(curKey);
      } finally { watch.stop(); blurringKeys.delete(key); }
    }

    async function exitCell(key, {keepFocus = false} = {}) {
      if (!key) return;
      const rec = views.get(key);
      cfg.beforeExit?.(key, rec);
      const el = getCellEl(keyToId(key)), card = cfg.getCard(el, key);
      if (activeKey === key) activeKey = null;
      cfg.setEditing(key, false, el, card);
      if (rec) {
        rec._exiting = true;
        try {
          rec.view.contentDOM.blur();
          if (!keepFocus) {
            if (el) selectCell(el, {scroll: false, focus: true});
            else focusMessages();
          }
          await onCellBlur(key);
        } finally { rec._exiting = false; }
      } else if (!keepFocus) {
        if (el) selectCell(el, {scroll: false, focus: true});
        else focusMessages();
      }
      if (!keepFocus) clearSvelteitEdit();
    }

    async function saveAndRun(key, cmd) {
      const rec = views.get(key);
      if (!rec) return;
      const ref = rec.ref;
      cfg.beforeRun?.(ref.key, rec);
      const content = rec.view.state.doc.toString();
      saveState(states, ref.key, rec);
      const saved = await saveCell(ref.key, content);
      if (!saved) return;
      const curKey = ref.key, id = keyToId(curKey), el = getCellEl(id);
      if (!el) return;
      const nextEl = cmd === 'shift-run' ? adjacentCell(el, false) : null;
      const after = cmd === 'alt-run' ? (window.sectionTail?.(el) || '') : '';
      cfg.setEditing(curKey, false, el, cfg.getCard(el, curKey));
      if (activeKey === curKey) activeKey = null;
      rec.view.contentDOM.blur();
      if (cmd === 'shift-run' && nextEl) selectCell(nextEl);
      else selectCell(el, {scroll: false});
      const cur = views.get(curKey);
      if (cur && !cur.view.hasFocus && activeKey !== curKey && !dirtyIds.has(curKey) && !cfg.keepMounted?.(curKey, cur)) unmountCell(curKey);
      if (await runCellCmd({id, cmd, after, tag, failMsg: cfg.runFailMsg || ''})) schedule();
    }

    async function splitCell(key, v, msgType) {
      const resolved = await resolveOptimisticKey(key);
      if (!resolved) return;
      const {key: curKey, id} = resolved;
      cfg.beforeSplit?.(curKey, v);
      await splitCellAt({
        id, view: v, msgType, tag,
        onSuccess: () => { dirtyIds.delete(curKey); failedSaves.delete(curKey); syncSaveState(curKey); unmountCell(curKey); },
      });
    }

    async function switchCellType(key, v, mtyp, {clearState = false, onMatch} = {}) {
      const resolved = await resolveOptimisticKey(key);
      if (!resolved) return;
      const {key: curKey, id} = resolved;
      const sel = v.state.selection.main;
      const selSpec = {anchor: sel.anchor, head: sel.head};
      cfg.beforeSwitch?.(curKey, v);
      const saved = await saveCell(curKey, v.state.doc.toString());
      if (!saved) return;
      unmountCell(curKey);
      if (clearState) states.delete(curKey);
      const el = getCellEl(id);
      if (el) selectCell(el, {scroll: false});
      await switchCellMtype({id, mtyp, tag, onMatch: onMatch ? () => onMatch(id, selSpec) : null});
    }

    function stepBoundary(key, v, up, {tol = 2, canStep, beforeStep} = {}) {
      if (v.state.selection.ranges.length !== 1 || !v.state.selection.main.empty) return false;
      if (canStep && !canStep(v)) return false;
      if (!isAtVerticalEdge(v, up, tol)) return false;
      const id = keyToId(key), el = getCellEl(id);
      const nextEl = adjacentCell(el, up);
      if (!nextEl || nextEl === el) return false;
      beforeStep?.(key, v);
      const rec = views.get(key), ref = rec?.ref;
      if (rec) saveState(states, key, {...rec, view: v});
      cfg.setEditing(key, false, el, cfg.getCard(el, key));
      if (activeKey === key) activeKey = null;
      v.contentDOM.blur();
      saveCell(key, v.state.doc.toString()).then(ok => {
        const curKey = ref?.key || key, cur = views.get(curKey);
        if (ok && cur && !cur.view.hasFocus && activeKey !== curKey && !dirtyIds.has(curKey) && !cfg.keepMounted?.(curKey, cur)) unmountCell(curKey);
      });
      const nextId = cellId(nextEl);
      const edgeSel = up ? {toEnd: true} : {anchor: 0, head: 0};
      const codeCard = codeCardOf(nextEl);
      if (window.craftC2?.manages?.(nextId) && codeCard && !codeCard.classList.contains('collapsed')) {
        nextEl.scrollIntoView({block: 'nearest'});
        window.craftC2.edit(nextId, edgeSel);
      } else if (window.craftMd?.manages?.(nextId)) {
        nextEl.scrollIntoView({block: 'nearest'});
        window.craftMd.edit(nextId, edgeSel);
      } else {
        selectCell(nextEl);
      }
      return true;
    }

    function openView(key, {el, card, text, cm, selSpec = null, resolveHint = null, canReuseRec, prepareState, hostClass, extraRec, themeExts, onExisting, onMounted}) {
      const body = card?.querySelector(SOLVEIT.sel.msgBody), contentEl = body?.querySelector(SOLVEIT.sel.msgContent);
      if (!body || !contentEl) return false;
      closeOtherEditors(api, key);
      clearSvelteitEdit();
      selectCell(el, {scroll: false});
      let rec = views.get(key);
      if (rec && (!canReuseRec || canReuseRec(rec))) {
        if (!body.contains(rec.host)) { contentEl.after(rec.host); card.classList.add(cfg.mountedCls); }
        if (rec.view.state.doc.toString() !== text && !pendingSaves.has(key) && !dirtyIds.has(key)) {
          rec.view.dispatch({changes: {from: 0, to: rec.view.state.doc.length, insert: text}});
        }
        if (selSpec) applySelection(rec.view, selSpec, resolveHint);
        activeKey = key;
        cfg.setEditing(key, true, el, card);
        syncFindBoxToView(rec.view, cm);
        rec.view.focus();
        onExisting?.(rec);
        return true;
      }
      if (rec) unmountCell(key);
      const ref = {key, id: keyToId(key)};
      const {edState, activeComps, reusePrev} = prepareState(ref);
      const host = document.createElement('div');
      host.className = hostClass;
      /* Svelteit's message list focuses itself on any click in a message, which would blur and close this editor. */
      host.addEventListener('click', e => e.stopPropagation());
      contentEl.after(host);
      card.classList.add(cfg.mountedCls);
      cfg.setEditing(key, true, el, card);
      const v = new cm.view.EditorView({state: edState, parent: host});
      rec = {view: v, host, ref, ...activeComps, ...extraRec};
      attachHost(rec, host);
      views.set(key, rec);
      activeKey = key;
      cfg.setEditing(key, true, el, card);
      if (reusePrev && themeExts && activeComps.themeComp) v.dispatch({effects: activeComps.themeComp.reconfigure(themeExts)});
      onMounted?.(rec);
      applySelection(v, selSpec || (reusePrev ? null : {toEnd: true}), resolveHint);
      syncFindBoxToView(v, cm);
      v.focus();
      requestAnimationFrame(() => {
        const curKey = ref.key;
        if (!destroyed && activeKey === curKey && views.get(curKey)?.view === v && !v.hasFocus && document.activeElement === document.body) v.focus();
      });
      return true;
    }

    function attachHost(rec, host) {
      host.addEventListener('keydown', e => { e.stopPropagation(); });
      host.addEventListener('focusin', () => {
        const key = rec.ref.key;
        activeKey = key;
        const curEl = getCellEl(keyToId(key));
        cfg.setEditing(key, true, curEl, cfg.getCard(curEl, key));
      });
      host.addEventListener('focusout', () => {
        const check = () => {
          if (destroyed || rec._reparenting || rec._exiting) return;
          if (!host.isConnected) { sync(); return; }
          const ae = document.activeElement;
          if (host.contains(ae) || ae?.closest?.('.cm-tooltip')) return;
          onCellBlur(rec.ref.key);
        };
        queueMicrotask(() => {
          if (destroyed || rec._reparenting || rec._exiting) return;
          if (!host.isConnected) { sync(); return; }
          requestAnimationFrame(check);
        });
      });
    }

    function rekey(oldKey, newKey, {el, card} = {}) {
      const rec = views.get(oldKey);
      if (!rec) return false;
      const oldId = keyToId(oldKey), newId = keyToId(newKey);
      const oldEl = getCellEl(oldId), oldCard = cfg.getCard(oldEl, oldKey);
      views.delete(oldKey);
      views.set(newKey, rec);
      rec.ref.key = newKey;
      rec.ref.id = newId;
      if (states.has(oldKey)) { states.set(newKey, states.get(oldKey)); states.delete(oldKey); }
      if (dirtyIds.has(oldKey)) { dirtyIds.delete(oldKey); dirtyIds.add(newKey); }
      if (failedSaves.has(oldKey)) { failedSaves.delete(oldKey); failedSaves.add(newKey); }
      if (pendingSaves.has(oldKey)) { pendingSaves.set(newKey, pendingSaves.get(oldKey)); pendingSaves.delete(oldKey); }
      if (saveWaiters.has(oldKey)) { saveWaiters.set(newKey, saveWaiters.get(oldKey)); saveWaiters.delete(oldKey); }
      if (activeKey === oldKey) activeKey = newKey;
      cfg.onRekey?.(oldKey, newKey, rec);
      const realEl = el || getCellEl(newId), realCard = card || cfg.getCard(realEl, newKey);
      const body = realCard?.querySelector(SOLVEIT.sel.msgBody), contentEl = body?.querySelector(SOLVEIT.sel.msgContent);
      if (body && contentEl) {
        rec._reparenting = true;
        try { moveNodePreservingFocus(body, rec.host, contentEl, rec.view); }
        finally { queueMicrotask(() => { rec._reparenting = false; }); }
        realCard.classList.add(cfg.mountedCls);
        oldCard?.classList.remove(cfg.mountedCls);
        cfg.setEditing(oldKey, false, oldEl, oldCard);
        if (activeKey === newKey || rec.view.hasFocus) cfg.setEditing(newKey, true, realEl, realCard);
      }
      syncSaveState(newKey);
      return true;
    }

    const sync = () => {
      cfg.onSync?.();
      for (const [key, rec] of [...views]) {
        const el = getCellEl(keyToId(key)), card = cfg.getCard(el, key);
        if (!el || !card || !cfg.isViewValid(key, rec, el, card)) {
          rec.view.destroy();
          views.delete(key);
          dirtyIds.delete(key);
          failedSaves.delete(key);
          syncSaveState(key);
          if (activeKey === key) activeKey = null;
          continue;
        }
        const body = card.querySelector(SOLVEIT.sel.msgBody), contentEl = body?.querySelector(SOLVEIT.sel.msgContent);
        if (body && contentEl) {
          if (!body.contains(rec.host)) contentEl.after(rec.host);
          card.classList.add(cfg.mountedCls);
          if (activeKey === key) {
            cfg.setEditing(key, true, el, card);
            if (!rec.view.hasFocus || document.activeElement !== rec.view.contentDOM) rec.view.focus();
          }
        }
        cfg.onViewSynced?.(key, rec);
      }
      for (const key of [...states.keys()]) {
        if (!views.has(key) && !dirtyIds.has(key) && !pendingSaves.has(key) && !getCellEl(keyToId(key))) states.delete(key);
      }
    };
    const schedule = rafOnce(sync);


    const onKeyDown = e => {
      if (_clearingSvelteitEdit || e.isComposing) return;
      if (e.key === 'Escape' && activeKey && !document.querySelector(MODAL_OPEN_SEL) && !views.get(activeKey)?.host?.contains(document.activeElement)) {
        e.preventDefault(); e.stopPropagation();
        exitCell(activeKey);
        return;
      }
      if (!cfg.openPrimaryOnEnter) return;
      if (e.key !== 'Enter' || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
      if (typingBlocked(cfg.typingBlockedExtra || '')) return;
      const el = document.querySelector(SOLVEIT.sel.primaryCell);
      if (!el || !cfg.openPrimaryOnEnter(el, false)) return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      cfg.openPrimaryOnEnter(el, true);
    };

    const onClick = e => {
      if (_selectingCell) return;
      if (cfg.onEditClick) {
        const edit = e.target.closest?.(cfg.editClickSel || SOLVEIT.sel.editBtn);
        if (edit) {
          if (cfg.onEditClick(edit, e)) return;
        }
      }
      cfg.onExtraClick?.(e);
    };

    const onThemeChange = () => {
      if (!cfg.getThemeExts) return;
      for (const rec of views.values()) {
        const exts = cfg.getThemeExts(rec);
        if (exts && rec.themeComp) rec.view.dispatch({effects: rec.themeComp.reconfigure(exts)});
      }
    };

    const DEFAULT_POINTER_IGNORE = 'a, button, summary, input, select, textarea, label, [role="button"], .craft-cm-host, .copy-wrap > button';
    let pendingPointer = null;
    const onPointerDown = cfg.pointerEdit ? e => {
      const pe = cfg.pointerEdit;
      if (e.button !== 0 || e.shiftKey || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target.closest?.(pe.ignoreSel || DEFAULT_POINTER_IGNORE)) return;
      const cellEl = e.target.closest?.(SOLVEIT.sel.cellWithId);
      if (!document.documentElement.classList.contains('craft-mobile') && cellEl && e.clientX - cellEl.getBoundingClientRect().left < 18) {
        closeOtherEditors(null);
        return;
      }
      const hit = pe.resolveTarget(e);
      if (!hit) return;
      /* Mobile Svelteit: a tap on an unselected cell goes through to Svelteit, which selects it; the next tap edits. */
      if (document.documentElement.classList.contains('craft-mobile') && !getCellEl(hit.id)?.matches(SOLVEIT.sel.primaryCell)) return;
      pendingPointer = {...hit, x: e.clientX, y: e.clientY};
    } : null;
    const onPointerUp = cfg.pointerEdit ? e => {
      if (!pendingPointer) return;
      const p = pendingPointer;
      pendingPointer = null;
      const sel = window.getSelection();
      const suppressClick = () => {
        const off = on(document, 'click', ce => { ce.stopPropagation(); ce.stopImmediatePropagation(); }, {capture: true, once: true});
        setTimeout(off, 0);
      };
      if (p.dragSelectGuard) {
        const moved = Math.hypot(e.clientX - p.x, e.clientY - p.y);
        if (moved > 5 && sel && !sel.isCollapsed) return;
        suppressClick();
        cfg.pointerEdit.onOpen(p, {caretHint: p.caretHint, coords: {x: e.clientX, y: e.clientY}}, e);
        return;
      }
      const anchor = offsetIn(p.codeEl, sel?.anchorNode, sel?.anchorOffset);
      const head = offsetIn(p.codeEl, sel?.focusNode, sel?.focusOffset);
      if (anchor != null) sel?.removeAllRanges();
      suppressClick();
      cfg.pointerEdit.onOpen(p, anchor != null ? {anchor, head: head ?? anchor} : {coords: {x: e.clientX, y: e.clientY}}, e);
    } : null;

    const unsubDom = onDomChange(schedule, {attrs: cfg.domAttrs || null, delay: 'raf', inDialog: Boolean(cfg.inDialog)});
    const removeDirtyGuards = installDirtyGuards({
      dirtyIds,
      getContent: key => (views.get(key) ? views.get(key).view.state.doc.toString() : (states.get(key) ? getStateDoc(states.get(key)) : undefined)),
      save: saveCell,
      failMsg: cfg.failRenameMsg || 'Could not save edit before reopening renamed dialog.',
      tag,
    });
    const ac = new AbortController(), sig = {signal: ac.signal}, cap = {capture: true, signal: ac.signal};
    on(document, 'uk-theme-switcher:change', onThemeChange, sig);
    on(document, {click: onClick, keydown: onKeyDown}, cap);
    if (onPointerDown && onPointerUp) on(document, {mousedown: onPointerDown, mouseup: onPointerUp}, sig);

    const api = {
      states, views, pendingSaves, dirtyIds, failedSaves, saveWaiters,
      get activeKey() { return activeKey; },
      set activeKey(v) { activeKey = v; },
      get destroyed() { return destroyed; },
      syncSaveState, saveCell, unmountCell, onCellBlur, exitCell, saveAndRun, splitCell,
      switchCellType, stepBoundary, openView, attachHost, rekey, sync, schedule,
      disable() {
        destroyed = true;
        _inlineEditors.delete(api);
        unsubDom();
        schedule.cancel();
        removeDirtyGuards();
        pendingPointer = null;
        ac.abort();
        for (const key of [...views.keys()]) unmountCell(key);
        views.clear(); states.clear(); pendingSaves.clear(); dirtyIds.clear(); failedSaves.clear(); saveWaiters.clear();
      },
    };
    _inlineEditors.add(api);
    return api;
  }

/* #4cbe7dfe */
/**
   * @typedef {Object} CraftSolveitContract
   * @property {Readonly<Record<string, string>>} sel
   * @property {Readonly<Record<string, string>>} api
   * @property {(mtype: string) => string} cardInOf
   */
  /**
   * @typedef {Object} CraftFeatureInfo
   * @property {string} id
   * @property {string} label
   * @property {string} desc
   * @property {boolean} enabled
   */
  /**
   * @typedef {Object} CraftFeaturesApi
   * @property {string} KEY
   * @property {() => Record<string, boolean>} all
   * @property {(id: string) => boolean} isEnabled
   * @property {(id: string, enabled: boolean) => boolean} setEnabled
   * @property {(id: string) => boolean} toggle
   * @property {(id: string, label?: string, desc?: string) => boolean} register
   * @property {(id: string, label?: string, desc?: string) => boolean} init
   * @property {() => CraftFeatureInfo[]} list
   */
  /**
   * @typedef {Object} CraftPointerEditConfig
   * @property {string} [ignoreSel]
   * @property {boolean} [ignoreMods]
   * @property {(e: MouseEvent) => ({id: string, codeEl?: Element|null, caretHint?: any, dragSelectGuard?: boolean} | null)} resolveTarget
   * @property {(target: any, selSpec: any, e: MouseEvent) => void} onOpen
   */
  /**
   * @typedef {Object} CraftCMCore
   * @property {string} CM_DEPS
   * @property {Record<string, string>} CM_URLS
   * @property {Record<string, any>} LANG_SPECS
   * @property {Record<string, string>} LANG_ALIASES
   * @property {Map<string, any>} langCache
   * @property {CraftSolveitContract} SOLVEIT
   * @property {CraftFeaturesApi} features
   * @property {boolean} isMac
   * @property {() => boolean} isDark
   * @property {(id: any) => string} normId
   * @property {(id: any) => HTMLElement|null} getCellEl
   * @property {(s: any) => string} normalizeText
   * @property {(msg: string, tag?: string) => void} notifyErr
   * @property {(cm: any) => any} buildStyles
   * @property {() => Promise<any>} loadCoreCM
   * @property {(cm: any, langKey: string) => Promise<any>} loadLang
   * @property {(code: string) => string[]} codeLanguages
   * @property {(view: any, cm: any) => void} syncFindBoxToView
   * @property {(view: any, selSpec: any, resolveHint?: any) => void} applySelection
   * @property {(opts: any) => () => void} installDirtyGuards
   * @property {(exitFn: () => Promise<any>) => Promise<void>} jumpToLastCell
   * @property {string} MODAL_OPEN_SEL
   * @property {() => string} kid
   * @property {(extra?: string) => boolean} typingBlocked
   * @property {(node: any, attrs: Record<string, any>) => any} patch
   * @property {(tag: string, attrs?: Record<string, any>, ...kids: any[]) => HTMLElement} el
   * @property {(sel: string, root?: ParentNode|null) => Element|null} qs
   * @property {(sel: string, root?: ParentNode|null) => Element[]} qsa
   * @property {(target: any, evs: any, fn: any, opts?: any) => () => void} on
   * @property {(fn: () => void) => ((() => void) & {cancel: () => void})} rafOnce
   * @property {{get: Function, set: Function, del: Function, json: Function, setJson: Function}} store
   * @property {(name: string, opts?: {htmx?: boolean, refs?: boolean|Record<string, string>}) => any} mountTpl
   * @property {(root: Node|null, node: Node|null|undefined, offset: number|undefined) => number|null} offsetIn
   * @property {(opts: any) => Promise<boolean>} saveInputContents
   * @property {(opts: any) => Promise<void>} splitCellAt
   * @property {(opts: any) => Promise<void>} switchCellMtype
   * @property {(opts: any) => Promise<boolean>} runCellCmd
   * @property {(v: any, up: boolean, tol?: number) => boolean} isAtVerticalEdge
   * @property {(fn: (records?: MutationRecord[]) => void, opts?: {attrs?: string[]|null, delay?: number|'raf'|'micro', inDialog?: boolean, charData?: boolean}) => () => void} onDomChange
   * @property {(fn: (cells: HTMLElement[]) => void, opts?: {attrs?: string[]|null, initial?: boolean}) => () => void} onCells
   * @property {(cfg: any) => any} createInlineEditor
   * @property {Record<string, any>} optimistic
   * @property {(opts?: {visible?: boolean}) => HTMLElement[]} allCells
   * @property {(opts?: {includeOmitted?: boolean}) => HTMLElement[]} selectedCells
   * @property {() => HTMLElement|null} primaryCell
   * @property {(cell: Element|null) => string} cellMtype
   * @property {() => string} dlgKey
   * @property {(ms: number) => Promise<void>} sleep
   * @property {(msg: string, opts?: string|Record<string, any>) => void} notify
   * @property {(cell: Element|null, opts?: {tag?: string}) => Promise<boolean>} deleteCellEl
   * @property {(tplOrEl: string|Element, opts?: Record<string, any>) => any} mountModal
   * @property {(tplOrEl: string|Element, opts?: Record<string, any>) => any} mountMenu
   * @property {(tplOrEl: string|Element, opts?: Record<string, any>) => any} mountBar
   * @property {(checkOrEl?: any, timeoutMs?: number) => Promise<any>} waitForHtmxSettle
   * @property {(beforeIds: Set<string>, timeoutMs?: number) => Promise<HTMLElement|null>} waitForNewCell
   * @property {(cell: Element|null, opts?: {rawOnly?: boolean}) => string|null} getCellInputText
   * @property {(cell: Element|null) => number} headingLevel
   * @property {(url: string, opts?: Record<string, any>) => Promise<any>} fetchJson
   * @property {(path?: string) => string} rustyCellsUrl
   * @property {(opts?: {path?: string, method?: string, body?: any, signal?: AbortSignal|null, timeoutMs?: number}) => Promise<any>} rustyCells
   * @property {(file: string, globalKey?: string|null) => Promise<any>} loadAsset
   * @property {(cm: any, pairs?: Record<string, string>) => any} autoSurroundExt
   * @property {() => void} clearSelection
   * @property {(picker: HTMLElement, opts?: Record<string, any>) => any} createFanPicker
   * @property {(picker: HTMLElement, opts?: Record<string, any>) => any} fanPicker
   * @property {() => {cells: number, dom: number}} domSubCounts
   * @property {() => void} disable
   */
  /** @type {CraftCMCore} */
  window.__craftCMCore = {
    CM_DEPS, CM_URLS, LANG_SPECS, LANG_ALIASES, langCache,
    SOLVEIT, features,
    isMac, isDark, normId, cellId, codeCardOf, getCellEl, normalizeText, notifyErr, svelteitUrl: window.__craftSvelteitUrl,
    buildStyles, autoSurroundExt, loadCoreCM, loadLang, loadAsset, codeLanguages, syncFindBoxToView, applySelection,
    installDirtyGuards, jumpToLastCell,
    MODAL_OPEN_SEL, kid, kernelLang, getSource, adjacentCell, clearSelection, selectCell, setComposerHidden,
    sv, addCell, completeCode, inspectCode, requestFim, uploadAttachment,
    typingBlocked, patch, el, qs, qsa, on, rafOnce, store, mountTpl, offsetIn,
    saveInputContents, splitCellAt, switchCellMtype, runCellCmd, isAtVerticalEdge,
    onDomChange, onCells, createInlineEditor, optimistic, allCells, isCellVisible, selectedCells, primaryCell, cellMtype, dlgKey, sleep, notify, deleteCellEl, mountModal, mountMenu, createFanPicker, fanPicker: createFanPicker, mountBar, waitForHtmxSettle, waitForNewCell, getCellInputText, headingLevel, fetchJson, rustyCellsUrl, rustyCells,
    domSubCounts: () => ({cells: _cellSubs.size, dom: _domSubs.size}),
    disable() { _composerAc?.abort(); _composerAc = null; _composerUsers.clear(); sv.disable(); _teardownDomObs(); _dirtyGuards.clear(); _teardownFollowRename(); },
  };
})();

/* %% ship/craft/05_dialog_chrome.ipynb #6efd82c1 */
window.__craftTpl = Object.assign(window.__craftTpl || {}, {"mobile_toggle_btn": "<button class=\"craft-nav-icon-btn\" type=\"button\" id=\"craft-mobile-toggle\" name=\"craft-mobile-toggle\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"craft-icon-phone\"><rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2\"></rect><path d=\"M11 18h2\"></path></svg><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"craft-icon-desk\"><rect x=\"2\" y=\"3\" width=\"20\" height=\"14\" rx=\"2\"></rect><path d=\"M8 21h8M12 17v4\"></path></svg></button>", "launcher_root": "<dialog aria-label=\"Command palette\" id=\"solveit-launcher\" class=\"craft-ui craft-overlay\"><div stack card class=\"craft-card solveit-launcher-card\"><div class=\"solveit-launcher-head\"><input type=\"text\" placeholder=\"Run a command or open a dialog/file…\" autocomplete=\"off\" spellcheck=\"false\" aria-label=\"Search commands and files\" data-ref=\"input\"><button type=\"button\" aria-label=\"Close launcher\" data-ref=\"close\" class=\"craft-launcher-close\">×</button></div><ul role=\"listbox\" data-ref=\"list\"></ul></div></dialog>"});

/* %% ship/craft/05_dialog_chrome.ipynb #c87b8aba */
/* ── Mobile mode detection & view toggle ───────────────────────────────
   Auto-enables `html.craft-mobile` only on touch/mobile devices (`(hover: none)
   and (pointer: coarse)`), so shrinking a desktop window stays in desktop view.
   Users can explicitly switch between Desktop and Mobile at any time via the
   navbar toggle button (#craft-mobile-toggle), the launcher, or
   `window.craftMobile.setMode('auto'|'mobile'|'desktop')`. */
(() => {
  window.craftMobile?.disable?.();
  if (!window.__craftCMCore.features.init('mobile-mode', 'Mobile mode toggle', 'Auto-detect touch layout & view switcher')) return;
  const {mountTpl, qs, on, store, patch} = window.__craftCMCore;
  const ac = new AbortController(), sig = {signal: ac.signal};
  const PREF_KEY = 'craft-mobile-mode';
  const mq = matchMedia('(hover: none) and (pointer: coarse), (max-width: 640px)');
  const root = document.documentElement, listeners = new Set();
  let meta = qs('meta[name="viewport"]'), addedMeta = false, prevMeta = meta?.content;
  const VIEWPORT = 'width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content';
  if (!meta) { meta = document.createElement('meta'); meta.name = 'viewport'; document.head.append(meta); addedMeta = true; }
  if (!/width\s*=\s*device-width/.test(meta.content || '')) meta.content = VIEWPORT;
  else {
    if (!/viewport-fit/.test(meta.content)) meta.content += ', viewport-fit=cover';
    if (!/interactive-widget/.test(meta.content)) meta.content += ', interactive-widget=resizes-content';
  }
  const iOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (iOS && !/maximum-scale/.test(meta.content)) meta.content += ', maximum-scale=1';

  const readPref = () => { const v = store.get(PREF_KEY); return (v === 'mobile' || v === 'desktop') ? v : 'auto'; };
  let pref = readPref();
  const computeActive = () => pref === 'mobile' ? true : pref === 'desktop' ? false : mq.matches;

  const toggleBtn = mountTpl('mobile_toggle_btn');

  const syncToggleBtn = () => {
    const isMob = root.classList.contains('craft-mobile');
    const key = `${isMob ? 'm' : 'd'}:${pref}`;
    if (toggleBtn.dataset.state === key) return;
    const title = isMob
      ? `Switch to desktop view (current: ${pref === 'auto' ? 'auto mobile' : 'mobile'})`
      : `Switch to mobile view (current: ${pref === 'auto' ? 'auto desktop' : 'desktop'})`;
    patch(toggleBtn, {dataset: {state: key}, title, 'aria-label': title, 'aria-pressed': String(isMob)});
  };

  const mountToggleBtn = () => {
    const host = qs('header.notebook-header .global-actions') || document.body;
    if (host && toggleBtn.parentElement !== host) host.append(toggleBtn);
    syncToggleBtn();
  };

  const apply = () => {
    const on = computeActive();
    if (root.classList.contains('craft-mobile') !== on) {
      root.classList.toggle('craft-mobile', on);
      listeners.forEach(fn => { try { fn(on); } catch (err) { console.error('craftMobile listener', err); } });
    }
    mountToggleBtn();
  };

  const setMode = m => {
    pref = (m === 'mobile' || m === 'desktop') ? m : 'auto';
    store.set(PREF_KEY, pref === 'auto' ? null : pref);
    apply();
    return root.classList.contains('craft-mobile');
  };
  const toggle = () => setMode(root.classList.contains('craft-mobile') ? 'desktop' : 'mobile');
  on(toggleBtn, 'click', e => { e.preventDefault(); e.stopPropagation(); toggle(); }, sig);
  on(mq, 'change', apply, sig);
  apply();
  if (document.body) mountToggleBtn(); else on(document, 'DOMContentLoaded', mountToggleBtn, {once: true, signal: ac.signal});

  window.__hotkeyRegister?.({
    id: 'craft-toggle-mobile',
    label: 'Toggle mobile / desktop view',
    group: 'CRAFT · Layout',
    combo: '',
    handler: () => { toggle(); return true; },
  });

  window.craftMobile = {
    active: () => root.classList.contains('craft-mobile'),
    mode: () => pref,
    setMode,
    toggle,
    onChange: fn => { listeners.add(fn); return () => listeners.delete(fn); },
    reposition: () => {},
    disable() {
      ac.abort();
      toggleBtn.remove();
      root.classList.remove('craft-mobile');
      if (addedMeta) meta.remove(); else if (prevMeta != null) meta.content = prevMeta;
      listeners.clear();
      delete window.craftMobile;
    },
  };
})();

/* %% ship/craft/05_dialog_chrome.ipynb #816121ae */
/* Desktop layout preferences: slim visible header & centered measure by default, instant live toggles in Launcher. */
(() => {
  window.craftAutoNav?.disable?.();
  const {store, notify} = window.__craftCMCore;
  const root = document.documentElement;
  const bindPref = (id, key, cls, label) => {
    const sync = on => root.classList.toggle(cls, on);
    sync(store.get(key) === '1');
    window.__hotkeyRegister?.({
      id, label, group: 'CRAFT · Layout', combo: '',
      handler: () => {
        const next = !root.classList.contains(cls);
        store.set(key, next ? '1' : null);
        sync(next);
        notify(`${label}: ${next ? 'on' : 'off'}`);
        return true;
      },
    });
  };
  bindPref('craft-toggle-autohide-header', 'craft-autohide-header', 'craft-autohide-header', 'Auto-hide top header');
  bindPref('craft-toggle-wide-layout', 'craft-wide-layout', 'craft-wide-layout', 'Full-width desktop layout');
  window.craftAutoNav = {
    disable() { root.classList.remove('craft-autohide-header', 'craft-wide-layout'); delete window.craftAutoNav; },
  };
})();

/* %% ship/craft/05_dialog_chrome.ipynb #3cd92916 */
/* ── Launcher (⌘⇧P) ──────────────────────────────────────────────────
   One fuzzy box over commands (every hotkey-registry action, custom and
   Solveit built-in) and dialogs/files (whatever the file tree has loaded).
   Enter runs or opens the selection; Esc or a click outside closes. */
(() => {
  window.craftLauncher?.disable?.();
  const {el, mountModal, qsa, on, notify, notifyErr, features} = window.__craftCMCore;
  const ac = new AbortController(), sig = {signal: ac.signal};
  let modal = null, results = [], sel = 0, pool = [];

  function score(q, text) {
    if (!q) return 1;
    const t = text.toLowerCase();
    let i = 0, s = 0, run = 0, last = -2;
    for (const ch of q) {
      const j = t.indexOf(ch, i);
      if (j < 0) return 0;
      run = j === last + 1 ? run + 1 : 0;
      s += 1 + run * 2 + (j === 0 || /[\s/_.-]/.test(t[j - 1]) ? 3 : 0);
      last = j; i = j + 1;
    }
    return s - t.length * 0.01;
  }

  const where = n => { try { const u = new URL(n.href, location.href); return u.searchParams.get('name') || u.searchParams.get('fp') || decodeURIComponent(u.pathname); } catch { return ''; } };

  function build() {
    modal = mountModal('launcher_root', {refs: true, signal: ac.signal});
    on(modal.input, {
      input: () => { sel = 0; render(); },
      keydown: e => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); e.stopPropagation(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % Math.max(results.length, 1); paint(); }
        else if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); run(results[sel]); }
      },
    }, sig);
    on(modal.list, 'click', e => { const li = e.target.closest('li[data-i]'); if (li) run(results[+li.dataset.i]); }, sig);
  }

  function render() {
    const q = modal.input.value.trim().toLowerCase();
    results = pool.map(it => ({it, s: score(q, it.label + ' ' + it.detail)})).filter(r => r.s > 0).sort((a, b) => b.s - a.s).slice(0, 60).map(r => r.it);
    sel = Math.min(sel, Math.max(results.length - 1, 0));
    modal.list.replaceChildren(...(results.length ? results.map((it, i) =>
      el('li', {cls: 'kind-' + it.kind, role: 'option', dataset: {i}},
        el('span', {cls: 'label'}, it.label), el('span', {cls: 'detail'}, it.detail), el('span', {cls: 'hint'}, it.hint))
    ) : [el('li', {cls: 'empty'}, 'No matches')]));
    paint();
  }

  function paint() {
    qsa('li[data-i]', modal.list).forEach(li => { const on = +li.dataset.i === sel; li.setAttribute('aria-selected', String(on)); if (on) li.scrollIntoView({block: 'nearest'}); });
  }

  async function open() {
    if (!modal) build();
    const hk = window.solveitHotkeys;
    const cmds = (hk?.list?.() || []).filter(a => a.id !== 'launcher').map(a => ({kind: 'command', label: a.label, detail: a.group || '', hint: a.combo ? hk.formatCombo(a.combo) : '', go: () => hk.run(a.id)}));
    const toggles = (features?.list?.() || []).map(f => ({
      kind: 'feature',
      label: `Feature: ${f.label}`,
      detail: f.desc || f.id,
      hint: f.enabled ? 'On' : 'Off',
      go: () => {
        const next = features.toggle(f.id);
        notify(`${f.label}: ${next ? 'enabled' : 'disabled'} — reload page to apply.`, {status: next ? 'success' : 'warning'});
      },
    }));
    const base = cmds.concat(toggles);
    pool = base; modal.input.value = ''; sel = 0; render(); modal.open(); modal.input.focus();
    try {
      const entries = await window.solveitFileTree?.entries?.() || [];
      pool = base.concat(entries.map(n => ({kind: n.kind, label: n.name, detail: where(n), hint: n.kind, go: () => window.solveitFileTree.open(n)})));
      if (modal.isOpen()) render();
    } catch {}
  }

  const close = () => modal?.close();
  function run(item) { if (!item) return; close(); setTimeout(() => Promise.resolve().then(item.go).catch(err => { console.error('Launcher action failed', err); notifyErr('Action failed: ' + (err.message || err), 'craftLauncher'); }), 0); }

  window.__hotkeyRegister?.({id: 'launcher', label: 'Open launcher', group: 'Launcher', combo: 'Mod+Shift+P', handler: () => { if (modal?.isOpen()) close(); else open(); return true; }});
  window.craftLauncher = { open, close, disable() { ac.abort(); modal?.destroy(); modal = null; } };
})();

/* %% ship/craft/06_file_tree.ipynb #d03033ed */
(() => {
  window.solveitFileTree?.disable?.();
  const CORE = window.__craftCMCore;
  if (!CORE?.features?.init?.('file-tree', 'File tree sidebar', 'Resizable sidebar file browser (Mod+B)')) return;
  const load = () => CORE.loadAsset('craft_file_tree.js', 'solveitFileTree');
  window.__hotkeyRegister?.({id: 'file-tree-toggle', label: 'Toggle file tree', group: 'File tree', combo: 'Mod+B', handler: () => { load().then(a => a?.toggle?.()); return true; }});
  window.solveitFileTree = {
    toggle: (focus = true) => load().then(a => a?.toggle?.(focus)),
    open: node => load().then(a => a?.open?.(node)),
    close: () => {},
    isOpen: () => false,
    refresh: () => load().then(a => a?.refresh?.()),
    entries: () => load().then(a => a?.entries?.() || []),
    getCurrentContext: () => ({}),
    disable() { delete window.solveitFileTree; },
  };
  if (!window.craftMobile?.active?.() && CORE.store.get('solveit-file-tree:open', null, sessionStorage) === '1') load().catch(() => {});
})();

/* %% ship/craft/06_file_tree.ipynb #c8602651 */
(() => {
  window.craftDotPrompts?.disable?.();
  if (!window.__craftCMCore.features.init('dot-prompts', 'Dot-prompt markers', 'Compact empty or bare-dot prompt cells')) return;
  const {SOLVEIT, onCells, cellMtype} = window.__craftCMCore;
  function markDotPrompts(cells = null) {
    const list = cells || document.querySelectorAll(SOLVEIT.sel.cell);
    list.forEach(editable => {
      const prompt = cellMtype(editable) === 'prompt' ? editable.querySelector(SOLVEIT.sel.cardIn) : null;
      const body = prompt?.querySelector(SOLVEIT.sel.msgBody);
      const editing = editable.dataset.craftOptimistic === '1'
        || editable.dataset.editing === 'true'
        || editable.dataset.mdEditing === 'true'
        || !!prompt?.querySelector('.cm-editor');
      const txt = body ? body.textContent.trim() : '';
      const hasMedia = !!body?.querySelector('img,video,audio,iframe,canvas,svg');
      const response = editable.querySelector(SOLVEIT.sel.cardOut)?.querySelector(SOLVEIT.sel.msgBody);
      const hasResponse = !!response && (!!response.textContent.trim() || !!response.querySelector('img,video,audio,iframe,canvas,svg'));
      const isDot = !editing && !!body && !hasMedia && (txt === '.' || (txt === '' && hasResponse));

      editable.classList.toggle('dot-prompt', isDot);
      editable.classList.toggle('dot-prompt-response', isDot && hasResponse);
    });
  }

  const offDom = onCells(markDotPrompts, {initial: true});
  window.craftDotPrompts = {refresh: () => markDotPrompts(), disable() { offDom?.(); }};
})();

/* %% ship/craft/07_cell_presentation.ipynb #455c9f8a */
window.__craftTpl = Object.assign(window.__craftTpl || {}, {"action_menu": "<div popover=\"auto\" anchored role=\"menu\" id=\"craft-cell-action-menu\" class=\"craft-ui craft-menu craft-action-menu\"></div>", "action_trigger": "<button type=\"button\" class=\"craft-action-trigger\" aria-haspopup=\"menu\" aria-expanded=\"false\" aria-controls=\"craft-cell-action-menu\">…</button>", "omit_marker": "<button type=\"button\" class=\"craft-omit-marker\"></button>"});

/* %% ship/craft/07_cell_presentation.ipynb #68ce4acb */
(() => {
  window.craftCellChains?.disable();
  if (!window.__craftCMCore.features.init('cell-chains', 'Cell chains', 'Group consecutive notes, code, and prompts')) return;
  const {SOLVEIT, onCells, cellMtype, isCellVisible} = window.__craftCMCore;
  const sync = () => {
    const all = [...document.querySelectorAll(SOLVEIT.sel.cell)];
    const cells = all.filter(isCellVisible);
    const type = cellMtype;
    const joins = (a, b) => ['prompt', 'code', 'note'].includes(type(a)) && type(a) === type(b);
    const prev = new Set(cells.filter((e, i) => i > 0 && joins(cells[i-1], e)));
    const next = new Set(cells.filter((e, i) => i < cells.length-1 && joins(e, cells[i+1])));
    for (const e of all) {
      if (e.classList.contains('craft-chain-prev') !== prev.has(e)) e.classList.toggle('craft-chain-prev', prev.has(e));
      if (e.classList.contains('craft-chain-next') !== next.has(e)) e.classList.toggle('craft-chain-next', next.has(e));
      e.toggleAttribute('data-craft-pinned', !!e.querySelector('.flags .lucide-pin'));
      e.toggleAttribute('data-craft-exported', !!e.querySelector('.flags :is(.exported, .lucide-bookmark-check, .lucide-bookmark, .lucide-file-output)'));
    }
  };
  const offDom = onCells(sync, {attrs: ['class', 'style', 'hidden', 'data-mtype', 'data-type']});
  window.craftCellChains = {
    sync,
    disable() {
      offDom();
      document.querySelectorAll('.craft-chain-prev,.craft-chain-next,[data-craft-pinned],[data-craft-exported]').forEach(e => { e.classList.remove('craft-chain-prev', 'craft-chain-next'); e.removeAttribute('data-craft-pinned'); e.removeAttribute('data-craft-exported'); });
    }
  };
  sync();
})();

/* %% ship/craft/07_cell_presentation.ipynb #958ca2ad */
(() => {
  window.craftActionMenus?.disable();
  if (window.CRAFT_ACTION_MENUS === false || !window.__craftCMCore.features.init('action-menus', 'Compact action menus', 'Cell actions popover menu')) return;
  let current = null, hoverCell = null, menuCell = null;
  const providers = window.__craftActionMenuProviders || new Set();
  window.__craftActionMenuProviders = providers;
  const CORE = window.__craftCMCore;
  const {mountTpl, mountMenu, primaryCell, cellId, cellMtype, getSource, addCell, deleteCellEl, runCellCmd, switchCellMtype, selectCell, sv, SOLVEIT, qsa, on, el: mkEl} = CORE;
  const ac = new AbortController(), cap = {capture: true, signal: ac.signal};
  let anchorCell = null;
  const applyAnchor = target => {
    const next = target?.isConnected ? target : primaryCell();
    if (anchorCell === next) return;
    anchorCell?.removeAttribute('data-action-host');
    anchorCell = next?.isConnected ? next : null;
    if (anchorCell) anchorCell.setAttribute('data-action-host', '');
    t.hidden = !anchorCell;
  };
  const syncAnchor = next => {
    if (current || hoverCell === next) return false;
    hoverCell = next?.isConnected ? next : null;
    applyAnchor(hoverCell);
    return true;
  };
  const toggleFlag = async (cell, cid, key, hkId) => {
    try { await sv.messages({op: 'toggle', ids: [cid], key}); }
    catch { selectCell(cell, {focus: true, scroll: false}); window.solveitHotkeys?.run?.(hkId); }
  };
  const coreActions = ({cell, id: cid}) => {
    if (!cell || !cid) return [];
    const mt = cellMtype(cell), hasOut = !!cell.querySelector('.pane.output');
    const pinned = !!cell.querySelector('.flags .lucide-pin'), exported = !!cell.querySelector('.flags .exported, .flags .lucide-bookmark-check'), skipped = cell.classList.contains('skipped');
    return [
      {header: `${mt.toUpperCase()} CELL`},
      ...(mt === 'code' || mt === 'prompt' ? [{label: mt === 'prompt' ? 'Send prompt (Mod+Enter)' : 'Run cell (Mod+Enter)', onClick: () => runCellCmd({id: cid, cmd: 'run', tag: 'actionMenu', failMsg: 'Run failed.'})}] : []),
      {label: 'Edit input (Enter)', onClick: () => (mt === 'code' ? window.craftC2 : window.craftMd)?.edit?.(cid)},
      ...(mt === 'prompt' && hasOut ? [{label: 'Edit AI reply (N)', onClick: () => window.craftMd?.editOutput?.(cid)}] : []),
      {sep: true},
      {label: `${pinned ? 'Unpin' : 'Pin'} cell (P)`, onClick: () => toggleFlag(cell, cid, 'pinned', 'si-p')},
      ...(mt === 'code' || mt === 'note' ? [{label: `${exported ? 'Unmark' : 'Mark'} export (E)`, onClick: () => toggleFlag(cell, cid, 'exported', 'si-e')}] : []),
      {label: `${skipped ? 'Include in' : 'Hide from'} AI context (H)`, onClick: () => toggleFlag(cell, cid, 'skipped', 'si-h')},
      {sep: true},
      ...['code', 'note', 'prompt', 'raw'].filter(k => k !== mt).map(k => ({label: `Convert to ${k[0].toUpperCase() + k.slice(1)}`, onClick: () => switchCellMtype({id: cid, mtyp: k, tag: 'actionMenu'})})),
      {sep: true},
      {label: 'Duplicate cell below (Q)', onClick: () => addCell({msgid: cid, position: 'after', content: getSource(cid, 'in') || '', msgType: mt})},
      {label: 'Delete cell', danger: true, onClick: () => deleteCellEl(cell)},
    ];
  };
  const menuCtl = mountMenu('action_menu', {signal: ac.signal, onClose() { const trigger = current; current = menuCell = null; trigger?.setAttribute('aria-expanded', 'false'); }});
  const menu = menuCtl.root;
  const close = (restore = false) => { const trigger = current; menuCtl.close(); if (restore && trigger?.isConnected) trigger.focus({preventScroll: true}); };
  const position = trigger => {
    const r = trigger.getBoundingClientRect();
    const above = r.bottom + 4 + menu.offsetHeight > window.innerHeight - 8;
    menuCtl.openAt(r.right - menu.offsetWidth, above ? r.top - menu.offsetHeight - 4 : r.bottom + 4);
  };
  const open = (trigger, targetCell = null) => {
    if (current === trigger) return close(true);
    close();
    const cellEl = (targetCell?.isConnected ? targetCell : null) || (hoverCell?.isConnected ? hoverCell : null) || primaryCell();
    if (!cellEl) return;
    const isMob = document.documentElement.classList.contains('craft-mobile');
    menuCell = cellEl;
    if (!isMob) selectCell(cellEl, {scroll: false});
    menu.replaceChildren();
    const cid = cellId(cellEl), ctx = {cell: cellEl, card: null, id: cid, isOutput: false, close};
    if (isMob) {
      const hdr = mkEl('div', {cls: 'craft-action-sheet-hdr'},
        mkEl('span', {cls: 'craft-action-hdr'}, `${cellMtype(cellEl).toUpperCase()} CELL`),
        mkEl('button', {type: 'button', cls: 'craft-action-sheet-x', ariaLabel: 'Close', onClick: e => { e.stopPropagation(); close(false); }}, '×'),
      );
      menu.append(hdr);
    }
    for (const fn of [coreActions, ...providers]) {
      let items = null;
      try { items = fn(ctx); } catch (err) { console.error('craftActionMenus provider', err); }
      if (!Array.isArray(items) || !items.length) continue;
      if (menu.children.length > (isMob ? 1 : 0)) menu.append(mkEl('hr', {cls: 'craft-action-sep'}));
      for (const it of items) {
        if (!it) continue;
        if (it.sep) { menu.append(mkEl('hr', {cls: 'craft-action-sep'})); continue; }
        if (it.header) {
          if (isMob && fn === coreActions) continue;
          menu.append(mkEl('div', {cls: 'craft-action-hdr'}, it.header));
          continue;
        }
        menu.append(mkEl('button', {
          type: 'button', role: 'menuitem', disabled: !!it.disabled, dataset: it.danger ? {danger: ''} : {},
          onClick: e => { e.stopPropagation(); close(); try { it.onClick?.(ctx, e); } catch (err) { console.error('craftActionMenus item', err); } },
        }, it.label));
      }
    }
    current = trigger;
    trigger.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-label', trigger.getAttribute('aria-label') || 'Cell actions');
    menu.showPopover();
    if (isMob) {
      menu.style.left = ''; menu.style.top = '';
    } else {
      position(trigger);
      requestAnimationFrame(() => menu.querySelector('[role="menuitem"]:not(:disabled)')?.focus({preventScroll: true}));
    }
  };
  const t = mountTpl('action_trigger');
  t.setAttribute('aria-label', 'Cell actions');
  t.hidden = true;
  on(t, {
    click: e => { e.stopPropagation(); open(t); },
    keydown: e => { if (e.key === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); open(t); } },
  }, {signal: ac.signal});
  document.body.append(t);
  let raf = 0;
  const pin = () => {
    raf = 0;
    const cell = (menuCell?.isConnected ? menuCell : null) || (hoverCell?.isConnected ? hoverCell : null) || primaryCell(), list = cell?.parentElement;
    if (!current) applyAnchor(hoverCell);
    if (!list) return t.classList.remove('craft-stuck');
    const r = cell.getBoundingClientRect(), top = list.getBoundingClientRect().top;
    t.classList.toggle('craft-stuck', r.top < top && r.bottom > top + t.offsetHeight);
  };
  const schedule = () => { raf ||= requestAnimationFrame(pin); };
  on(document, {
    scroll: schedule, click: schedule, keyup: schedule,
    pointermove: e => {
      if (e.target?.closest?.('.craft-action-trigger, .craft-action-menu')) return;
      if (syncAnchor(e.target?.closest?.(SOLVEIT.sel.cell) || null)) schedule();
    },
  }, {capture: true, passive: true, signal: ac.signal});
  on(document, 'keydown', e => {
    if (e.key === 'Escape' && current) { e.preventDefault(); e.stopImmediatePropagation(); close(true); }
  }, cap);
  window.craftActionMenus = {
    sync: () => {},
    close,
    isOpen: () => menuCtl.isOpen(),
    openFor: (cell, anchor) => open(anchor || t, cell),
    registerProvider(fn) { providers.add(fn); return () => providers.delete(fn); },
    disable() {
      close();
      anchorCell?.removeAttribute('data-action-host'); anchorCell = hoverCell = null;
      ac.abort();
      qsa('.craft-action-trigger').forEach(e => e.remove());
      menuCtl.destroy();
    }
  };
})();

/* %% ship/craft/07_cell_presentation.ipynb #b89894f9 */
(() => {
  const {mountTpl, qs, qsa, on, onCells, notify, SOLVEIT, features, cellId, getCellEl, clearSelection} = window.__craftCMCore;
  const preserved = qsa(`${SOLVEIT.sel.cell}.craft-omitted`).map(cellId);
  window.craftOmit?.disable();
  if (!features.init('cell-omit', 'Whole-cell omit', 'Hide selected cells locally with U')) return;
  const omitted = new Set(preserved), markers = new Map();
  let approach = 1;
  const root = () => qs(SOLVEIT.sel.dialog);
  const cells = () => qsa(SOLVEIT.sel.cell);
  const eligible = e => !e.hidden && !e.matches('.filter-hidden,.heading-hidden,.hidden');
  const marker = () => document.activeElement?.closest('.craft-omit-marker');
  const blocked = () => window.__craftCMCore.typingBlocked();
  const selected = () => cells().filter(e => e.matches(SOLVEIT.sel.selectedCell) && e.offsetParent !== null);
  const choose = (e, direction = 1) => {
    if (!e) return;
    approach = direction;
    if (e.matches('.craft-omit-marker')) {
      e.focus({preventScroll: true});
      e.scrollIntoView({block: 'nearest'});
    } else {
      marker()?.blur();
      e.click(); e.scrollIntoView({block: 'nearest'});
      document.activeElement?.closest('.craft-omit-marker')?.blur();
    }
  };
  const restore = button => {
    const ids = JSON.parse(button.dataset.omitIds);
    ids.forEach(id => { omitted.delete(id); window.craftParts?.restoreCell(id); });
    const target = getCellEl(approach < 0 ? ids.at(-1) : ids[0]);
    sync();
    if (target) choose(target);
    return true;
  };
  const sync = () => {
    const all = cells(), runs = [];
    let run;
    for (const e of all) {
      const hide = omitted.has(cellId(e)) || !!window.craftParts?.fullyHidden(e);
      if (e.classList.contains('craft-omitted') !== hide) e.classList.toggle('craft-omitted', hide);
      if (!eligible(e) || !hide) { run = null; continue; }
      if (!run) { run = []; runs.push(run); }
      run.push(e);
    }
    const keys = new Set();
    for (const group of runs) {
      const key = cellId(group[0]), ids = group.map(cellId);
      keys.add(key);
      let button = markers.get(key);
      if (!button) {
        button = mountTpl('omit_marker');
        on(button, {click: () => restore(button), focus: clearSelection});
        markers.set(key, button);
      }
      const text = `▸ ${ids.length} ${ids.length === 1 ? 'cell' : 'cells'} omitted`, label = `Expand ${ids.length} omitted ${ids.length === 1 ? 'cell' : 'cells'}`;
      if (button.textContent !== text) button.textContent = text;
      if (button.getAttribute('aria-label') !== label) {
        button.setAttribute('aria-label', label);
        button.title = label + ' · Right arrow, Enter, or Omit';
      }
      button.setAttribute('aria-expanded', 'false');
      button.dataset.omitIds = JSON.stringify(ids);
      if (button.nextElementSibling !== group[0]) group[0].before(button);
    }
    for (const [key, button] of markers) {
      if (keys.has(key)) continue;
      const focused = document.activeElement === button;
      const ids = JSON.parse(button.dataset.omitIds);
      button.remove();
      markers.delete(key);
      if (focused) {
        const replacement = [...markers.values()].find(b => JSON.parse(b.dataset.omitIds).some(id => ids.includes(id)));
        replacement?.focus();
      }
    }
    window.craftCellChains?.sync();
  };
  const toggle = () => {
    if (blocked()) return false;
    if (marker()) return restore(marker());
    const targets = selected();
    if (!targets.length) return false;
    if (targets.some(e => e.dataset.editing === 'true' || e.dataset.c2Editing === 'true' || e.dataset.mdEditing === 'true')) {
      notify('Finish editing the cell before omitting it.', {status: 'warning'});
      return true;
    }
    targets.forEach(e => omitted.add(cellId(e)));
    sync();
    const button = [...markers.values()].find(b => JSON.parse(b.dataset.omitIds).includes(cellId(targets[0])));
    choose(button);
    return true;
  };
  const stop = e => { e.preventDefault(); e.stopImmediatePropagation(); };
  const keys = e => {
    if (blocked() || e.isComposing) return;
    const current = marker();
    if (!e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey) {
      if (current && ['ArrowRight', 'Enter', ' '].includes(e.key)) { stop(e); restore(current); return; }
      const direction = ['ArrowDown','j'].includes(e.key) ? 1 : ['ArrowUp','k'].includes(e.key) ? -1 : 0;
      if (direction) {
        const visible = [...(root()?.children || [])].filter(n => n.matches(`${SOLVEIT.sel.cell},.craft-omit-marker`) && n.offsetParent !== null);
        const active = current || qs(SOLVEIT.sel.primaryCell);
        const index = visible.indexOf(active), next = visible[index + direction];
        if (current || next?.matches('.craft-omit-marker')) { stop(e); choose(next, direction); return; }
      }
      if (current && ['Home','End'].includes(e.key)) {
        const visible = [...root().children].filter(n => n.matches(`${SOLVEIT.sel.cell},.craft-omit-marker`) && n.offsetParent !== null);
        stop(e); choose(e.key === 'Home' ? visible[0] : visible.at(-1)); return;
      }
    }
    if (current && e.key !== 'Tab') stop(e);
  };
  const pointer = e => { if (marker() && !e.target.closest('.craft-omit-marker')) marker().blur(); };
  const ac = new AbortController();
  const offDom = onCells(() => sync(), {attrs: ['class', 'hidden', 'data-sm-header']});
  on(document, {keydown: keys, pointerdown: pointer}, {capture: true, signal: ac.signal});
  window.__hotkeyRegister?.({id: 'cell-omit', label: 'Toggle omit cells', group: 'Dialog · Presentation', combo: 'u', handler: () => window.craftOmit?.toggle() === true});
  const offMenu = window.craftActionMenus?.registerProvider?.(ctx => ctx.isOutput || !ctx.cell ? [] : [{label: 'Omit selected cells (U)', onClick: () => toggle()}]);
  window.craftOmit = {
    toggle, sync,
    disable() {
      offMenu?.();
      offDom();
      ac.abort();
      markers.forEach(b => b.remove());
      cells().forEach(e => e.classList.remove('craft-omitted'));
      window.craftCellChains?.sync();
    }
  };
  sync();
})();

/* %% ship/craft/07_cell_presentation.ipynb #c0e4c55d */
/* Svelteit: an add-as-code-cell button on each fenced code block in prompt replies, like Classic's per-block button. Svelteit's W extracts every block at once. */
(() => {
  window.craftFenceAdd?.disable?.();
  const CORE = window.__craftCMCore;
  if (!CORE) return;
  const {el, qsa, on, onCells, notifyErr, getCellEl, normId} = CORE;
  const ac = new AbortController();
  const REPLY_PRE = '.pane.output [prose] pre';
  /* The last cell added from each reply, so blocks added in turn keep their order below the prompt. */
  const lastAdded = new Map();
  const sync = (cells = null) => {
    for (const pre of cells ? cells.filter(c => c.dataset.type === 'prompt').flatMap(c => qsa(REPLY_PRE, c)) : qsa(`article.message[data-type="prompt"] ${REPLY_PRE}`)) {
      if (pre.querySelector(':scope > .craft-fence-add')) continue;
      pre.classList.add('copy-wrap');
      pre.append(el('button', {type: 'button', cls: 'craft-fence-add', title: 'Add as a code cell (W adds every block)', 'aria-label': 'Add this code block as a code cell'}));
    }
  };
  on(document, 'click', async e => {
    const btn = e.target.closest?.('.craft-fence-add');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const pid = normId(btn.closest('article.message').dataset.id), prev = lastAdded.get(pid);
    const code = (btn.parentElement.querySelector('code') || btn.parentElement).textContent.replace(/\n$/, '');
    try {
      const res = await CORE.addCell({msgid: prev && getCellEl(prev) ? prev : pid, position: 'after', content: code, msgType: 'code'});
      if (res?.added_ids?.[0]) lastAdded.set(pid, res.added_ids[0]);
      btn.classList.add('copied');
      setTimeout(() => btn.classList.remove('copied'), 1200);
    } catch (err) { notifyErr('Could not add the code block as a cell.', 'craftFenceAdd'); }
  }, {capture: true, signal: ac.signal});
  const offCells = onCells(sync);
  sync();
  window.craftFenceAdd = {sync, disable() { ac.abort(); offCells(); qsa('.craft-fence-add').forEach(b => b.remove()); }};
})();

/* %% ship/craft/07_cell_presentation.ipynb #b67dcdfa */
/* Svelteit: render single-dollar inline math, `$...$`. Svelteit's Markdown renderer only recognises `\(...\)`, `\[...\]` and `$$...$$`, and renders those with KaTeX. This loads the same KaTeX build and marks its spans `data-mathed`, which Svelteit's KaTeX pass skips. Pandoc's rules keep prices as text: no space after the opening `$`, and no space before or digit after the closing `$`. */
(() => {
  window.craftDollarMath?.disable?.();
  const CORE = window.__craftCMCore;
  if (!CORE) return;
  const {qsa, onCells} = CORE;
  const KATEX = 'https://cdn.jsdelivr.net/npm/katex@0.16.22/dist/katex';
  const DOLLAR = /\$(?![\s$])((?:\\.|[^$\\\n])+?)(?<![\s\\])\$(?!\d)/g;
  const SKIP = 'pre, code, .math, .katex, [data-streaming], .craft-md-host';
  let katex;
  const load = () => katex ??= import(`${KATEX}.mjs`).then(m => {
    if (!document.querySelector(`link[href="${KATEX}.min.css"]`)) document.head.append(Object.assign(document.createElement('link'), {rel: 'stylesheet', href: `${KATEX}.min.css`}));
    return m.default;
  });
  const hasMath = n => n.data.includes('$') && [...n.data.matchAll(DOLLAR)].length > 0 && !n.parentElement.closest(SKIP);
  const textNodes = root => {
    const out = [], walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n; (n = walker.nextNode());) if (hasMath(n)) out.push(n);
    return out;
  };
  const renderNode = (k, n) => {
    const frag = document.createDocumentFragment();
    let last = 0;
    for (const m of n.data.matchAll(DOLLAR)) {
      const span = Object.assign(document.createElement('span'), {className: 'math inline'});
      span.dataset.mathed = '';
      k.render(m[1], span, {throwOnError: false});
      frag.append(n.data.slice(last, m.index), span);
      last = m.index + m[0].length;
    }
    frag.append(n.data.slice(last));
    n.replaceWith(frag);
  };
  const render = async (cells = null) => {
    const nodes = (cells ? cells.flatMap(c => qsa('[prose]', c)) : qsa('section.messages [prose]')).flatMap(textNodes);
    if (!nodes.length) return;
    const k = await load().catch(() => null);
    if (k) for (const n of nodes) if (n.isConnected) renderNode(k, n);
  };
  const offCells = onCells(render);
  render();
  window.craftDollarMath = {render, load, pattern: DOLLAR, disable: offCells};
})();

/* %% ship/craft/07_cell_presentation.ipynb #0ef67c86 */
(() => {
  window.craftParts?.disable();
  if (!window.__craftCMCore.features.init('cell-parts', 'Three-state part minimize', 'Cycle input/output between expanded, collapsed, and hidden')) return;
  const states = new Map(), controls = new Map();
  const originals = window.solveitHotkeys?.list().filter(s => ['si-i','si-o'].includes(s.id)) || [];
  const {qsa, onCells, notify, SOLVEIT, cellId, getCellEl, el: mkEl} = window.__craftCMCore;
  const cells = () => qsa(SOLVEIT.sel.cell);
  const card = (e, side) => e.querySelector(side === 'input' ? SOLVEIT.sel.cardIn : SOLVEIT.sel.cardOut);
  const present = (e, side) => side === 'input' ? !!card(e, side) : !!card(e, side)?.querySelector(SOLVEIT.sel.msgBody);
  const blocked = () => window.__craftCMCore.typingBlocked();
  const busy = e => e.dataset.editing === 'true' || e.dataset.c2Editing === 'true' || e.dataset.mdEditing === 'true';
  const getState = id => states.get(id) || {collapsed: new Set(), hidden: new Set(), last: 'input'};
  const saveState = (id, st) => {
    if (!st.collapsed.size && !st.hidden.size) states.delete(id);
    else states.set(id, st);
  };
  const restore = (id, side) => {
    const state = states.get(id), e = getCellEl(id);
    if (!state || !e) return;
    state.collapsed.delete(side);
    state.hidden.delete(side);
    saveState(id, state);
    sync();
    e.click();
  };
  const restoreCell = id => {
    const state = states.get(id);
    if (state) restore(id, state.last);
  };
  const fullyHidden = e => {
    const state = states.get(cellId(e));
    return !!state && ['input','output'].filter(s => present(e, s)).every(s => state.hidden.has(s));
  };
  const focusMarker = id => {
    const b = [...document.querySelectorAll('.craft-omit-marker')].find(n => JSON.parse(n.dataset.omitIds).includes(id));
    b?.focus({preventScroll: true});
  };
  const sync = () => {
    const live = new Set();
    for (const e of cells()) {
      const id = cellId(e), state = states.get(id), full = fullyHidden(e);
      for (const side of ['input','output']) {
        const c = card(e, side), hidden = !!state?.hidden.has(side), collapsed = !hidden && !!state?.collapsed.has(side), key = id + ':' + side;
        if (c) {
          c.classList.toggle('craft-part-hidden', hidden);
          c.classList.toggle('craft-part-collapsed', collapsed);
        }
        if (!hidden || !c || full) continue;
        live.add(key);
        let b = controls.get(key);
        if (!b) {
          b = mkEl('button', {
            type: 'button', cls: 'craft-part-restore', title: `Restore ${side}`,
            'aria-label': `Restore ${side}`, onClick: () => restore(id, side),
          }, side === 'input' ? '⌃' : '⌄');
          controls.set(key, b);
        }
        if (side === 'input') {
          const output = card(e, 'output');
          if (output && b.nextElementSibling !== output) output.before(b);
        } else if (b.previousElementSibling !== card(e, 'input')) card(e, 'input')?.after(b);
      }
    }
    for (const [key, b] of controls) if (!live.has(key)) { b.remove(); controls.delete(key); }
    window.craftOmit?.sync();
  };
  const cycleOne = (e, side) => {
    if (!present(e, side)) return;
    if (busy(e)) {
      notify('Finish editing before minimizing this cell.', {status: 'warning'});
      return;
    }
    const id = cellId(e), st = getState(id);
    st.last = side;
    if (st.hidden.has(side)) {
      restore(id, side);
      return;
    }
    if (st.collapsed.has(side)) {
      st.collapsed.delete(side);
      st.hidden.add(side);
    } else {
      st.collapsed.add(side);
    }
    saveState(id, st);
    sync();
    if (fullyHidden(e)) focusMarker(id);
  };
  const cycle = side => {
    if (blocked()) return false;
    const marker = document.activeElement?.closest('.craft-omit-marker');
    if (marker) {
      for (const id of JSON.parse(marker.dataset.omitIds)) if (states.get(id)?.hidden.has(side)) restore(id, side);
      return true;
    }
    const selected = cells().filter(e => e.matches(SOLVEIT.sel.selectedCell) && e.offsetParent !== null);
    selected.forEach(e => cycleOne(e, side));
    return !!selected.length;
  };
  const offDom = onCells(() => sync(), {attrs: ['class']});
  window.__hotkeyRegister?.({id: 'si-i', label: 'Cycle input: expanded / collapsed / hidden', group: 'Solveit · Dialog (selection mode)', combo: 'i', handler: () => cycle('input')});
  window.__hotkeyRegister?.({id: 'si-o', label: 'Cycle output: expanded / collapsed / hidden', group: 'Solveit · Dialog (selection mode)', combo: 'o', handler: () => cycle('output')});
  window.craftParts = {
    cycle, sync, fullyHidden, restoreCell,
    disable() {
      offDom();
      controls.forEach(b => b.remove());
      states.clear();
      qsa('.craft-part-hidden,.craft-part-collapsed').forEach(c => c.classList.remove('craft-part-hidden', 'craft-part-collapsed'));
      originals.forEach(s => window.__hotkeyRegister?.({...s, handler: () => true}));
      window.craftOmit?.sync();
    }
  };
  sync();
})();

/* %% ship/craft/09_cell_insertion.ipynb #99c8fe76 */
window.__craftTpl = Object.assign(window.__craftTpl || {}, {"insert_trigger": "<button class=\"craft-nav-icon-btn\" type=\"button\" hidden popovertarget=\"craft-insert-preview-menu\" id=\"craft-insert-preview\" name=\"craft-insert-preview\"></button>", "insert_menu": "<div popover=\"auto\" anchored id=\"craft-insert-preview-menu\" class=\"craft-ui craft-menu\"><small>New cell type</small><button type=\"button\" data-kind=\"Code\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 6l-6 6 6 6m8-12 6 6-6 6M14 4l-4 16\"></path></svg>Code</button><button type=\"button\" data-kind=\"Note\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 3h10l4 4v14H5z M15 3v5h4M8 12h8m-8 4h8\"></path></svg>Note</button><button type=\"button\" data-kind=\"Raw\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18v14H3z M7 9v6\"></path></svg>Raw</button><button type=\"button\" data-kind=\"Prompt\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 4h18v12H9l-6 4z M7 10h.01m5 0h.01m5 0h.01\"></path></svg>Prompt</button></div>", "desk_edge_above": "<button type=\"button\" class=\"craft-ui craft-desk-edge\" data-edge=\"above\" aria-label=\"Insert cell above (drag or hold to pick type)\"><span class=\"craft-desk-edge-pill\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"12\" height=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 6v12M6 12h12\"></path></svg><span class=\"craft-desk-edge-kind\"></span></span></button>", "desk_edge_below": "<button type=\"button\" class=\"craft-ui craft-desk-edge\" data-edge=\"below\" aria-label=\"Insert cell below (drag or hold to pick type)\"><span class=\"craft-desk-edge-pill\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"12\" height=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 6v12M6 12h12\"></path></svg><span class=\"craft-desk-edge-kind\"></span></span></button>", "desk_seam": "<div class=\"craft-ui craft-desk-seam\" hidden></div>", "desk_picker": "<div popover=\"auto\" anchored role=\"menu\" id=\"craft-desk-picker\" class=\"craft-ui craft-menu craft-type-picker\"><div class=\"craft-type-picker-head craft-desk-picker-head\"></div><menu group class=\"craft-type-picker-opts craft-desk-picker-opts\"><li><button role=\"menuitem\" data-type=\"Code\" type=\"button\" secondary data-size=\"sm\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 6l-6 6 6 6m8-12 6 6-6 6M14 4l-4 16\"></path></svg><span>Code</span><kbd>C</kbd></button></li><li><button role=\"menuitem\" data-type=\"Note\" type=\"button\" secondary data-size=\"sm\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 3h10l4 4v14H5z M15 3v5h4M8 12h8m-8 4h8\"></path></svg><span>Note</span><kbd>N</kbd></button></li><li><button role=\"menuitem\" data-type=\"Prompt\" type=\"button\" secondary data-size=\"sm\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 4h18v12H9l-6 4z M7 10h.01m5 0h.01m5 0h.01\"></path></svg><span>Prompt</span><kbd>P</kbd></button></li><li><button role=\"menuitem\" data-type=\"Raw\" type=\"button\" secondary data-size=\"sm\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18v14H3z M7 9v6\"></path></svg><span>Raw</span><kbd>R</kbd></button></li></menu></div>", "empty_add": "<div stack card id=\"craft-empty-add\" class=\"craft-card craft-ui\"><span class=\"craft-empty-add-label\">Empty dialog — press a/b or add your first cell</span><menu group class=\"craft-empty-add-btns\"><li><button data-type=\"Code\" type=\"button\" secondary data-size=\"sm\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 6l-6 6 6 6m8-12 6 6-6 6M14 4l-4 16\"></path></svg><span>Code</span></button></li><li><button data-type=\"Note\" type=\"button\" secondary data-size=\"sm\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 3h10l4 4v14H5z M15 3v5h4M8 12h8m-8 4h8\"></path></svg><span>Note</span></button></li><li><button data-type=\"Prompt\" type=\"button\" secondary data-size=\"sm\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 4h18v12H9l-6 4z M7 10h.01m5 0h.01m5 0h.01\"></path></svg><span>Prompt</span></button></li><li><button data-type=\"Raw\" type=\"button\" secondary data-size=\"sm\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18v14H3z M7 9v6\"></path></svg><span>Raw</span></button></li></menu></div>", "cell_icon_Code": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 6l-6 6 6 6m8-12 6 6-6 6M14 4l-4 16\"></path></svg>", "cell_icon_Note": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 3h10l4 4v14H5z M15 3v5h4M8 12h8m-8 4h8\"></path></svg>", "cell_icon_Raw": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18v14H3z M7 9v6\"></path></svg>", "cell_icon_Prompt": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 4h18v12H9l-6 4z M7 10h.01m5 0h.01m5 0h.01\"></path></svg>", "desk_icon_Code": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"11\" height=\"11\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 6l-6 6 6 6m8-12 6 6-6 6M14 4l-4 16\"></path></svg>", "desk_icon_Note": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"11\" height=\"11\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 3h10l4 4v14H5z M15 3v5h4M8 12h8m-8 4h8\"></path></svg>", "desk_icon_Raw": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"11\" height=\"11\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18v14H3z M7 9v6\"></path></svg>", "desk_icon_Prompt": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"11\" height=\"11\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 4h18v12H9l-6 4z M7 10h.01m5 0h.01m5 0h.01\"></path></svg>"});
window.__craftCfg = Object.assign(window.__craftCfg || {}, {"cell_types": ["Code", "Note", "Prompt", "Raw"], "key_to_type": {"c": "Code", "n": "Note", "p": "Prompt", "r": "Raw"}, "slash_map": {"c": "Code", "code": "Code", "n": "Note", "note": "Note", "p": "Prompt", "prompt": "Prompt", "r": "Raw", "raw": "Raw"}});

/* %% ship/craft/09_cell_insertion.ipynb #6d845b7d */
(() => {
  window.craftInsertPreview?.disable();
  const CORE = window.__craftCMCore;
  if (!CORE?.features?.init?.('insert-preview', 'Insert type picker', 'Typed A/B cell insertion')) return;
  const {mountTpl, qs, qsa, on, store, patch, onDomChange, SOLVEIT, allCells, cellId, cellMtype, getCellEl, primaryCell} = CORE;
  const types = {Code: 1, Note: 1, Raw: 1, Prompt: 1};
  const icon = name => window.__craftTpl?.[`cell_icon_${name}`] || '';
  const key = 'craft-insert-preview:v1:' + (new URLSearchParams(location.search).get('name') || location.pathname);
  const ac = new AbortController(), sig = {signal: ac.signal}, cap = {capture: true, signal: ac.signal};
  const trigger = mountTpl('insert_trigger'), menu = mountTpl('insert_menu'), emptyAdd = mountTpl('empty_add');
  let current;
  const select = name => {
    current = name;
    const title = `A/B inserts: ${name}`;
    patch(trigger, {innerHTML: icon(name), title, 'aria-label': title});
    for (const option of qsa('button', menu)) option.setAttribute('aria-pressed', String(option.dataset.kind === name));
  };
  const saved = store.get(key);
  const svDefault = qs('header.notebook-header [aria-label^="Default new messages"]')?.getAttribute('aria-pressed');
  select(Object.hasOwn(types, saved) ? saved : (svDefault === 'true' ? 'Code' : 'Prompt'));
  let scroller;
  const sync = () => {
    const next = qs(SOLVEIT.sel.dialog);
    if (scroller !== next) {
      scroller?.classList.remove('craft-insert-preview');
      scroller = next;
      trigger.hidden = !scroller;
      scroller?.classList.add('craft-insert-preview');
      window.craftMobile?.reposition?.();
    }
    const showEmpty = scroller && !allCells().some(c => !c.hidden && !c.classList.contains('craft-omitted'));
    if (showEmpty) { if (scroller.lastElementChild !== emptyAdd) scroller.append(emptyAdd); }
    else if (emptyAdd.isConnected) emptyAdd.remove();
  };
  const choose = name => {
    select(name);
    store.set(key, name);
  };
  const activeCells = () => allCells().filter(el => el.matches(SOLVEIT.sel.selectedCell) && el.getClientRects().length);
  const cellType = el => cellMtype(el);
  const notify = error => {
    console.error('CRAFT insertion:', error);
    window.__craftCMCore.notify(error.message, {status: 'danger'});
  };
  const waitFor = (check, timeout = 5000) => {
    if (ac.signal.aborted) return Promise.resolve(null);
    const immediate = check();
    if (immediate) return Promise.resolve(immediate);
    return new Promise(resolve => {
      let done = false;
      const onAbort = () => finish(null);
      const finish = val => {
        if (done) return;
        done = true;
        ac.signal.removeEventListener('abort', onAbort);
        offDomWait();
        clearInterval(tick);
        clearTimeout(cap);
        resolve(val);
      };
      const probe = () => { const r = check(); if (r) finish(r); };
      ac.signal.addEventListener('abort', onAbort, {once: true});
      const offDomWait = onDomChange(probe, {attrs: ['data-type', 'aria-current', 'class', 'hidden'], delay: 0});
      const tick = setInterval(probe, 100);
      const cap = setTimeout(() => finish(null), timeout);
    });
  };
  const setType = async (id, type) => {
    const el = getCellEl(id);
    if (cellType(el) === type) return;
    await CORE.switchCellMtype({id: CORE.normId(id), mtyp: type, tag: 'craftInsertPreview'});
    if (!(await waitFor(() => cellType(getCellEl(id)) === type))) {
      throw new Error(`Could not switch cell to ${type}.`);
    }
  };
  const blocked = () => window.__craftCMCore.typingBlocked('.cm-editor,#craft-insert-preview-menu');
  let busy = false;
  const execute = action => {
    if (!busy) {
      busy = true;
      Promise.resolve().then(action).catch(notify).finally(() => { busy = false; });
    }
    return true;
  };
  const mode = name => {
    if (blocked()) return false;
    choose(name);
    const cells = activeCells();
    if (cells.length !== 1) return true;
    return execute(async () => {
      await setType(cellId(cells[0]), name.toLowerCase());
    });
  };
  let serverQueue = Promise.resolve();

  // opts.type ('Code'|'Note'|'Prompt'|'Raw') overrides the picker; opts.cell targets a cell other than the
  // selection; opts.force skips the focus guard (the mobile toolbar has already closed any editor).
  const insert = (where, opts = {}) => {
    if (!opts.force && blocked()) return false;
    const name = Object.hasOwn(types, opts.type || '') ? opts.type : current;
    const type = name.toLowerCase();
    const all = allCells();
    const primary = opts.cell || primaryCell() || activeCells()[0] || null;
    const anchor = primary || (all.length ? all[where === 'above' ? 0 : all.length - 1] : null);
    const msgid = anchor ? cellId(anchor) : '';
    const position = !anchor ? 'end' : (where === 'above' ? 'before' : 'after');
    const runSv = async () => {
      const oldIds = new Set(allCells().map(cellId));
      await CORE.addCell({msgid, position, content: '', msgType: type});
      const added = await waitFor(() => allCells().find(el => !oldIds.has(cellId(el))), 5000);
      if (!added) throw new Error(`Could not confirm ${name} insertion.`);
      const newId = cellId(added);
      added.scrollIntoView({block: 'nearest'});
      if (type === 'code') window.craftC2?.edit?.(newId, {anchor: 0, head: 0});
      else window.craftMd?.edit?.(newId, {toEnd: true});
    };
    serverQueue = serverQueue.then(runSv, runSv).catch(notify);
    return true;
  };
  const defs = [
    ['si-a', 'a', 'Add message above', () => insert('above')],
    ['si-b', 'b', 'Add message below', () => insert('below')],
    ...['Code','Note','Prompt','Raw'].map((name,i) => [`si-mode-${name.toLowerCase()}`, `Mod+Shift+${'JKL;'[i]}`, `Switch message to ${name.toLowerCase()}`, () => mode(name)]),
  ].map(([id,combo,label,handler]) => ({id,combo,label,handler,group:'Solveit · Dialog (selection mode)'}));
  const registerBindings = () => defs.forEach(spec => window.__hotkeyRegister?.(spec));
  registerBindings();
  on(menu, 'click', e => {
    const option = e.target.closest('button[data-kind]');
    if (!option) return;
    choose(option.dataset.kind);
    menu.hidePopover(); trigger.focus();
  }, sig);
  document.body.append(trigger, menu);
  on(emptyAdd, 'click', e => {
    const opt = e.target.closest('button[data-type]');
    if (!opt) return;
    e.preventDefault(); e.stopPropagation();
    insert('below', {type: opt.dataset.type, cell: allCells().slice(-1)[0] || null, force: true});
  }, sig);
  const offDom = onDomChange(sync, {delay: 'raf'});
  window.craftInsertPreview = {
    insert: (where, opts) => insert(where, opts),
    choose,
    setType,
    type: () => current,
    isBusy: () => busy,
    disable() {
    ac.abort();
    offDom();
    defs.forEach(spec => window.__hotkeyRegister?.({...spec, builtin:true, handler:() => true}));
    scroller?.classList.remove('craft-insert-preview');
    trigger.remove(); menu.remove(); emptyAdd.remove(); delete window.craftInsertPreview;
  }};
  sync();
})();

/* %% ship/craft/09_cell_insertion.ipynb #55053b2e */
/* ── Desktop UX: hover-edge drag/hold-to-insert, click-margin escape, Alt+Shift+A/B seam picker & slash-morph ── */
(() => {
  window.craftDesktopUX?.disable?.();
  const CORE = window.__craftCMCore;
  if (!CORE?.features?.init?.('desktop-ux', 'Desktop insertion UX', 'Hover-edge drag/hold handle, Alt+Shift+A/B seam picker, slash-morph')) return;
  const {mountTpl, qs, on, SOLVEIT, allCells, cellMtype, getCellEl, primaryCell, normId, createFanPicker} = CORE;
  const ac = new AbortController(), sig = {signal: ac.signal}, cap = {capture: true, signal: ac.signal};
  const isMobile = () => !!window.craftMobile?.active?.();
  const dialog = () => qs(SOLVEIT.sel.dialog);
  const KEY_TO_TYPE = window.__craftCfg?.key_to_type || {c: 'Code', n: 'Note', p: 'Prompt', r: 'Raw'};
  const SLASH_RE = /^\/(c|code|n|note|p|prompt|r|raw)[ \t\n]$/i;
  const SLASH_MAP = window.__craftCfg?.slash_map || {c: 'Code', code: 'Code', n: 'Note', note: 'Note', p: 'Prompt', prompt: 'Prompt', r: 'Raw', raw: 'Raw'};

  const hAbove = mountTpl('desk_edge_above'), hBelow = mountTpl('desk_edge_below'), seam = mountTpl('desk_seam');
  const picker = mountTpl('desk_picker');
  const fan = createFanPicker(picker, {headSel: '.craft-desk-picker-head', gap: 6, margin: 8});
  for (const h of [hAbove, hBelow]) { h.classList.add('craft-desk-edge-float'); h.hidden = true; }
  document.body.append(picker, seam, hAbove, hBelow);

  const syncHandleKinds = () => {
    const t = window.craftInsertPreview?.type?.() || 'Code';
    const ico = window.__craftTpl?.[`desk_icon_${t}`] || window.__craftTpl?.desk_icon_Code || '';
    for (const h of [hAbove, hBelow]) {
      const k = h.querySelector('.craft-desk-edge-kind');
      if (k) k.innerHTML = ico;
      h.title = `Click to insert ${t} ${h.dataset.edge} · Hold or drag to choose type · Alt+drop sets default`;
    }
  };
  let hostCell = null, pState = null;
  const positionSeam = (cell, edge, cancel = false) => {
    if (!cell?.isConnected) { seam.hidden = true; return; }
    const r = cell.getBoundingClientRect(), y = edge === 'above' ? r.top : r.bottom;
    Object.assign(seam.style, {left: Math.round(r.left) + 'px', width: Math.round(r.width) + 'px', top: Math.round(y - 1) + 'px'});
    seam.toggleAttribute('data-cancel', Boolean(cancel)); seam.hidden = false;
  };
  const positionFloatHandle = () => {
    if (!hostCell?.isConnected || hostCell.matches('[data-c2-editing="true"], [data-md-editing="true"]')) { hAbove.hidden = hBelow.hidden = true; return; }
    const r = hostCell.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) { hAbove.hidden = hBelow.hidden = true; return; }
    let firstVis = null, seenHost = false, nextVis = null;
    for (const c of hostCell.parentElement?.children || []) {
      if (!c.matches?.(SOLVEIT.sel.cell) || !CORE.isCellVisible(c)) continue;
      if (!firstVis) firstVis = c;
      if (seenHost) { nextVis = c; break; }
      if (c === hostCell) seenHost = true;
    }
    const isFirstVis = firstVis === hostCell;
    const cx = Math.round(r.left + r.width / 2) + 'px', w = Math.round(r.width) + 'px';
    const belowY = nextVis ? Math.round((r.bottom + nextVis.getBoundingClientRect().top) / 2) : Math.round(r.bottom + 9);
    Object.assign(hBelow.style, {left: cx, width: w, top: belowY + 'px'});
    hBelow.dataset.hostHover = 'true'; hBelow.hidden = false;
    if (isFirstVis) {
      Object.assign(hAbove.style, {left: cx, width: w, top: Math.round(r.top - 9) + 'px'});
      hAbove.dataset.hostHover = 'true'; hAbove.hidden = false;
    } else { hAbove.hidden = true; hAbove.removeAttribute('data-host-hover'); }
  };
  const detachHandles = () => { for (const h of [hAbove, hBelow]) { h.hidden = true; h.removeAttribute('data-host-hover'); } hostCell = null; };
  const attachHandles = cell => { if (isMobile() || !cell?.isConnected) return detachHandles(); if (hostCell === cell) return; hostCell = cell; syncHandleKinds(); positionFloatHandle(); };
  const closePicker = () => {
    if (pState?.holdTimer) clearTimeout(pState.holdTimer);
    hAbove.removeAttribute('data-active'); hBelow.removeAttribute('data-active');
    document.documentElement.classList.remove('craft-desk-grabbing');
    seam.hidden = true; seam.removeAttribute('data-cancel'); fan.close(); pState = null;
  };
  async function commitEditors() {
    if (window.craftC2?.active?.()) await window.craftC2.exit();
    if (window.craftMd?.active?.()) await window.craftMd.exit();
  }
  async function doInsert(edge, cell, type, persistDefault = false) {
    if (type && persistDefault) window.craftInsertPreview?.choose?.(type);
    syncHandleKinds(); await commitEditors();
    window.craftInsertPreview?.insert?.(edge, {type: type || window.craftInsertPreview?.type?.(), cell, force: true});
  }
  const openDragFan = handle => {
    if (!pState || pState.dragged || pState.keyMode) return;
    pState.dragged = true;
    fan.open(handle.getBoundingClientRect(), pState.edge, {defType: window.craftInsertPreview?.type?.() || 'Code', isDrag: true});
    positionSeam(pState.cell, pState.edge, !fan.setHot(fan.hit(pState.lastX, pState.lastY)));
  };
  const onHandleDown = e => {
    if (isMobile() || e.button !== 0 || !hostCell) return;
    e.preventDefault(); e.stopPropagation(); closePicker();
    const handle = e.currentTarget, edge = handle.dataset.edge, cell = hostCell;
    handle.dataset.active = 'true'; document.documentElement.classList.add('craft-desk-grabbing');
    handle.setPointerCapture?.(e.pointerId); positionSeam(cell, edge, false);
    pState = {edge, cell, handle, pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, lastX: e.clientX, lastY: e.clientY, dragged: false, keyMode: false, holdTimer: setTimeout(() => openDragFan(handle), 180)};
  };
  const onHandleMove = e => {
    if (!pState || e.pointerId !== pState.pointerId || pState.keyMode) return;
    pState.lastX = e.clientX; pState.lastY = e.clientY;
    if (!pState.dragged && Math.hypot(e.clientX - pState.startX, e.clientY - pState.startY) > 5) { clearTimeout(pState.holdTimer); openDragFan(pState.handle); }
    if (pState.dragged) positionSeam(pState.cell, pState.edge, !fan.setHot(fan.hit(e.clientX, e.clientY)));
  };
  const onHandleUp = e => {
    if (!pState || e.pointerId !== pState.pointerId || pState.keyMode) return;
    clearTimeout(pState.holdTimer);
    const {edge, cell, dragged} = pState, hotType = fan.hotType;
    closePicker();
    if (!dragged) doInsert(edge, cell, null, false);
    else if (hotType) doInsert(edge, cell, hotType, e.altKey);
  };
  const onHandleCancel = e => { if (pState && e.pointerId === pState.pointerId) closePicker(); };
  const onHandleClick = e => { e.preventDefault(); e.stopPropagation(); };
  for (const h of [hAbove, hBelow]) on(h, {pointerdown: onHandleDown, pointermove: onHandleMove, pointerup: onHandleUp, pointercancel: onHandleCancel, click: onHandleClick}, sig);
  on(picker, 'click', e => {
    const b = e.target.closest('button[data-type]');
    if (!b || !pState) return;
    e.preventDefault(); e.stopPropagation();
    const {edge, cell} = pState; closePicker(); doInsert(edge, cell, b.dataset.type, e.altKey);
  }, sig);
  on(picker, 'toggle', e => { if (e.newState === 'closed' && pState) closePicker(); }, sig);
  const onDialogOver = e => {
    if (isMobile() || pState || !(e.target instanceof Element) || e.target.closest('.craft-desk-edge')) return;
    const cell = e.target.closest(SOLVEIT.sel.cellWithId);
    if (cell) attachHandles(cell); else if (!e.target.closest(SOLVEIT.sel.dialog)) detachHandles();
  };
  on(document, 'mouseover', onDialogOver, sig);
  let posRaf = 0;
  const schedPos = () => { posRaf ||= requestAnimationFrame(() => { posRaf = 0; positionFloatHandle(); }); };
  on(document, 'scroll', schedPos, {capture: true, passive: true, signal: ac.signal});
  on(window, 'resize', schedPos, {passive: true, signal: ac.signal});
  const onDocMouseDown = e => {
    if (isMobile() || e.button !== 0 || !(window.craftC2?.active?.() || window.craftMd?.active?.())) return;
    const t = e.target;
    if (!(t instanceof Element) || !t.closest(SOLVEIT.sel.dialog)) return;
    if (t.closest('#solveit-file-tree-panel, #solveit-temp-editor, #solveit-launcher, .craft-action-menu, #craft-desk-picker, #craft-empty-add, .craft-desk-edge, .cm-editor, .cm-tooltip, header.notebook-header')) return;
    const inCell = t.closest(SOLVEIT.sel.cellWithId);
    if (!inCell || (t.closest('.message-id') && !t.closest('button, a, input, select'))) commitEditors();
  };
  on(document, 'mousedown', onDocMouseDown, cap);
  const blocked = () => window.__craftCMCore.typingBlocked('.cm-editor');
  const openSeamPicker = edge => {
    if (isMobile() || blocked()) return false;
    const cell = primaryCell() || allCells().slice(-1)[0] || null;
    const dlgRect = !cell ? dialog()?.getBoundingClientRect() : null;
    if (!cell && !dlgRect) return false;
    const r = cell ? cell.getBoundingClientRect() : dlgRect;
    const y = !cell ? r.top + Math.min(120, r.height / 2) : (edge === 'above' ? r.top : r.bottom);
    pState = {edge, cell, handle: null, pointerId: null, startX: 0, startY: 0, lastX: 0, lastY: 0, dragged: false, keyMode: true, holdTimer: 0};
    if (cell) positionSeam(cell, edge, false);
    fan.open({left: r.left, width: r.width, top: y, bottom: y}, edge, {defType: window.craftInsertPreview?.type?.() || 'Code', head: `Insert ${edge} · press C / N / P / R`, isDrag: false});
    return true;
  };
  for (const [id, combo, edge] of [['craft-seam-above', 'Alt+Shift+A', 'above'], ['craft-seam-below', 'Alt+Shift+B', 'below']])
    window.__hotkeyRegister?.({id, combo, label: `Insert cell ${edge} (choose type)`, group: 'CRAFT · Cells', handler: () => openSeamPicker(edge)});
  const onKeyDown = e => {
    if (isMobile() || e.isComposing || !pState) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); closePicker(); return; }
    if (!pState.keyMode) return;
    const t = KEY_TO_TYPE[e.key.toLowerCase()];
    if (t && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault(); e.stopImmediatePropagation();
      const {edge, cell} = pState;
      closePicker();
      doInsert(edge, cell, t, false);
    }
  };
  on(document, 'keydown', onKeyDown, cap);

  /* Slash-morph on empty cells: typing /c, /code, /n, /note, /p, /prompt, /r, /raw + Space/Enter morphs the cell */
  let morphing = false;
  const checkSlashMorph = () => {
    if (morphing || isMobile()) return;
    let id = null, view = null;
    const c2Id = window.craftC2?.active?.();
    if (c2Id) {
      view = window.craftC2.view(c2Id);
      if (view?.hasFocus) id = normId(c2Id);
    }
    if (!id) {
      const mdKey = window.craftMd?.active?.();
      if (mdKey && mdKey.endsWith(':in')) {
        view = window.craftMd.view(mdKey);
        if (view?.hasFocus) id = normId(mdKey.split(':')[0]);
      }
    }
    if (!id || !view) return;
    const text = view.state.doc.toString();
    const m = SLASH_RE.exec(text);
    if (!m) return;
    const targetName = SLASH_MAP[m[1].toLowerCase()];
    const targetType = targetName.toLowerCase();
    const el = getCellEl(id);
    const curType = cellMtype(el);
    if (!el || curType === targetType) return;
    morphing = true;
    view.dispatch({changes: {from: 0, to: text.length, insert: ''}});
    (async () => {
      try {
        await commitEditors();
        window.craftInsertPreview?.choose?.(targetName);
        if (window.craftInsertPreview?.setType) {
          await window.craftInsertPreview.setType(id, targetType);
        }
        if (targetType === 'code') window.craftC2?.edit?.(id, {anchor: 0, head: 0});
        else window.craftMd?.edit?.(id, {toEnd: true});
      } catch (err) {
        console.error('craftDesktopUX: slash-morph failed', err);
      } finally { morphing = false; }
    })();
  };
  let slashPend = false;
  const onSlashInput = e => {
    const t = e.target;
    if (!(t instanceof Element) || !t.closest('.cm-content, .cm-editor')) return;
    if (slashPend) return;
    slashPend = true;
    queueMicrotask(() => { slashPend = false; checkSlashMorph(); });
  };
  on(document, 'input', onSlashInput, cap);

  const offMobile = window.craftMobile?.onChange?.(active => { if (active) { closePicker(); detachHandles(); } });
  window.craftDesktopUX = {
    disable() {
      offMobile?.(); closePicker(); detachHandles(); hAbove.remove(); hBelow.remove(); seam.remove(); picker.remove();
      ac.abort();
      delete window.craftDesktopUX;
    },
  };
})();

/* %% ship/craft/09_cell_insertion.ipynb #dc465295 */
(() => {
  window.craftImageDrop?.disable();
  if (!window.__craftCMCore.features.init('image-drop', 'Image drop upload', 'Drop images onto code/note/prompt cards')) return;
  const {on, notify: coreNotify, SOLVEIT, getSource, saveInputContents, uploadAttachment, cellMtype, cellId} = window.__craftCMCore;
  /* Svelteit accepts dropped files only inside its own editor, which CRAFT's editors replace, so this handles drops on both frontends. */
  const KINDS = ['code', 'note', 'prompt'];
  const target = e => {
    const cell = e.target.closest?.(SOLVEIT.sel.cell), card = cell?.querySelector(SOLVEIT.sel.cardIn);
    return card?.contains(e.target) && KINDS.includes(cellMtype(cell)) ? card : null;
  };
  const notify = message => coreNotify(message, {status: 'warning'});
  let busy = false, disabled = false;

  const dragover = e => {
    if (!target(e)) return;
    const items = [...(e.dataTransfer?.items || [])];
    if (!items.some(i => i.kind === 'file' && (!i.type || i.type.startsWith('image/'))) && (items.length || !e.dataTransfer?.types.includes('Files'))) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };

  const insertIntoActiveView = (id, md) => {
    const view = window.craftC2?.view?.(id) || window.craftMd?.view?.(`${id}:in`) || window.craftMd?.view?.(id);
    if (!view) return false;
    const {from, to} = view.state.selection.main;
    const ins = `\n${md}\n`;
    view.dispatch({changes: {from, to, insert: ins}, selection: {anchor: from + ins.length}});
    view.focus();
    return true;
  };

  const attach = async (e, card, file) => {
    e.preventDefault();
    e.stopPropagation();
    if (busy) return notify('Wait for the current image upload to finish.');
    const cell = card.closest(SOLVEIT.sel.cell), id = cellId(cell), kind = cellMtype(cell);
    busy = true;
    try {
      const ref = await uploadAttachment(file, {id, kind});
      if (disabled) return;
      const md = `![${(file.name || 'image').replace(/[\[\]]/g, '')}](${ref})`;
      if (insertIntoActiveView(id, md)) return;
      const cur = getSource(id);
      const next = cur ? `${cur.replace(/\n*$/, '')}\n${md}\n` : `${md}\n`;
      if (!await saveInputContents({id, content: next, msgType: kind, tag: 'craftImageDrop'})) throw new Error('save failed');
    } catch (err) {
      console.error('CRAFT image attachment:', err);
      notify('Could not attach the image.');
    } finally { busy = false; }
  };

  const drop = e => {
    const card = target(e), file = e.dataTransfer?.files[0];
    if (card && file?.type.startsWith('image/')) attach(e, card, file);
  };
  const ac = new AbortController();
  on(window, {dragover, drop}, {capture: true, signal: ac.signal});
  window.craftImageDrop = {disable() {
    disabled = true;
    ac.abort();
    delete window.craftImageDrop;
  }};
})();

/* %% ship/craft/10_code_editor_c2.ipynb #e2023303 */
window.__craftTpl = Object.assign(window.__craftTpl || {}, {"c2_tooltip_portal": "<div id=\"craft-c2-tooltips\" class=\"craft-c2-tooltips\"></div>", "c2_ai_form": "<form class=\"craft-ui craft-c2-ai-form\"><input name=\"query\" autocomplete=\"off\" placeholder=\"Enter your query... (Enter to apply, Esc to cancel)\" type=\"text\" class=\"craft-c2-ai-input\"></form>", "c2_spinner": "<span spinner class=\"craft-ui craft-c2-spinner\">Loading…</span>", "c2_sighelp": "<div class=\"craft-c2-sighelp\"><div class=\"craft-c2-sig-head\"><span class=\"craft-c2-sig-label\"></span><span class=\"craft-c2-sig-nav\" hidden><button type=\"button\" data-dir=\"-1\">▲</button><span class=\"craft-c2-sig-count\"></span><button type=\"button\" data-dir=\"1\">▼</button></span></div><div class=\"craft-c2-sig-meta\" hidden></div><pre class=\"craft-c2-sig-doc\" hidden></pre></div>"});

/* %% ship/craft/10_code_editor_c2.ipynb #d0e1d53d */
(() => { /* iife:craftC2 */
/* #d0e1d53d */
window.craftC2?.disable();
  const CORE = window.__craftCMCore;
  if (!CORE?.features?.init?.('code-editor', 'Inline Code Editor (C2)', 'CodeMirror 6 inline editing for code cells')) return;
  CORE.setComposerHidden('craftC2', true);
  const {SOLVEIT, mountTpl, qsa, on, store, patch, isMac, normId, cellId, LANG_ALIASES, langCache, isDark, buildStyles} = CORE;
  const staticHlText = new WeakMap(), smartSelHist = new WeakMap();
  const ghostTimers = new Map(), ghostAborts = new Map(), sigAborts = new Map();
  const getTooltipPortal = () => {
    let p = document.getElementById('craft-c2-tooltips');
    if (!p) { p = mountTpl('c2_tooltip_portal'); document.body.append(p); }
    return p;
  };

  let cmCache = null;

  const kernelLang = () => CORE.kernelLang();
  const fimEnabled = () => kernelLang() === 'python';
  const dialogMode = () => document.querySelector('[name=mode]')?.value || '';
  const notifyErr = msg => CORE.notifyErr(msg, 'craftC2');
  const loadCM = () => CORE.loadCoreCM().then(cm => {
    const first = !cmCache;
    cmCache = cm;
    if (first) { reconcileCells(CORE.allCells()); schedule(); }
    return cm;
  });
  const warmCM = () => setTimeout(() => { if (!ed.destroyed) loadCM().catch(() => {}); }, 1200);
  if (document.readyState === 'complete') warmCM();
  else window.addEventListener('load', warmCM, {once: true});

  let cmExtras = null;
  const ensureCMExtras = cm => {
    if (!cm.ghLightStyle) buildStyles(cm);
    if (cmExtras) return cmExtras;
    const {state, view} = cm;
    const setGhost = state.StateEffect.define();
    const setSigHelp = state.StateEffect.define();
    const setAiEdit = state.StateEffect.define();

    class GhostWidget extends view.WidgetType {
      constructor(text) { super(); this.text = text; }
      eq(other) { return other.text === this.text; }
      toDOM() {
        return CORE.el('span', {cls: 'craft-c2-ghost'}, this.text);
      }
      ignoreEvent() { return true; }
    }

    const ghostField = state.StateField.define({
      create: () => null,
      update(val, tr) {
        for (const e of tr.effects) if (e.is(setGhost)) return e.value;
        if (!val) return null;
        if (tr.docChanged) {
          let next = null, count = 0;
          tr.changes.iterChanges((fromA, toA, _fromB, _toB, inserted) => {
            count++;
            if (count === 1 && fromA === toA && fromA === val.pos) {
              const ins = inserted.toString();
              if (ins && val.text.startsWith(ins) && ins.length < val.text.length) {
                next = {pos: val.pos + ins.length, text: val.text.slice(ins.length)};
              }
            }
          });
          return count === 1 ? next : null;
        }
        if (tr.selection) return null;
        return val;
      },
      provide: f => view.EditorView.decorations.from(f, g => (
        g ? view.Decoration.set([view.Decoration.widget({widget: new GhostWidget(g.text), side: 1}).range(g.pos)]) : view.Decoration.none
      )),
    });

    const buildSigTooltip = val => ({
      pos: val.pos,
      above: true,
      strictSide: false,
      arrow: false,
      create(edView) {
        const {el, mountTpl} = CORE;
        const {root: dom, label: sigEl, nav, count, meta, doc} = mountTpl('c2_sighelp', {refs: {
          label: '.craft-c2-sig-label', nav: '.craft-c2-sig-nav', count: '.craft-c2-sig-count',
          meta: '.craft-c2-sig-meta', doc: '.craft-c2-sig-doc',
        }});
        let latest = val;
        nav.addEventListener('mousedown', e => {
          const btn = e.target.closest('button[data-dir]');
          if (!btn || !latest?.values?.length) return;
          e.preventDefault();
          const n = latest.values.length;
          edView.dispatch({effects: setSigHelp.of({...latest, active: (latest.active + Number(btn.dataset.dir) + n) % n})});
        });
        const render = cur => {
          latest = cur;
          const s = cur.values[cur.active] || cur.values[0];
          if (!s) return;
          const descs = (s.params || []).map(p => typeof p === 'string' ? p : String(p.desc || p.name || '').replace(/^param /, ''));
          const fullLabel = String(s.label || ''), openIdx = fullLabel.indexOf('('), closeIdx = fullLabel.lastIndexOf(')');
          sigEl.replaceChildren(
            (openIdx >= 0 ? fullLabel.slice(0, openIdx) : fullLabel) + '(',
            ...descs.flatMap((d, i) => [i > 0 ? ', ' : null, i === s.idx ? el('strong', {cls: 'craft-c2-sig-active'}, d) : d]),
            closeIdx >= 0 ? fullLabel.slice(closeIdx) : ')');
          nav.hidden = cur.values.length <= 1;
          if (!nav.hidden) count.textContent = ` ${cur.active + 1}/${cur.values.length} `;
          meta.hidden = !(s.typ || s.mod);
          meta.replaceChildren(
            ...(s.typ ? [el('b', {}, 'Type: '), el('kbd', {}, s.typ), ' '] : []),
            ...(s.mod ? [el('b', {}, 'Module: '), el('kbd', {}, s.mod)] : []));
          doc.hidden = !s.doc;
          doc.textContent = s.doc || '';
        };
        render(val);
        return {
          dom,
          update(u) {
            const next = u.state.field(sigHelpField, false);
            if (next) render(next);
          },
        };
      },
    });

    const sigHelpField = state.StateField.define({
      create: () => null,
      update(val, tr) {
        for (const e of tr.effects) if (e.is(setSigHelp)) return e.value;
        if (tr.docChanged || tr.selection) return null;
        return val;
      },
      provide: f => view.showTooltip.from(f, val => val ? buildSigTooltip(val) : null),
    });

    class AiEditWidget extends view.WidgetType {
      constructor(spec) { super(); this.spec = spec; }
      eq(other) { return other.spec === this.spec; }
      toDOM() {
        const form = CORE.mountTpl('c2_ai_form');
        const input = form.querySelector('input');
        form.addEventListener('submit', e => {
          e.preventDefault();
          e.stopPropagation();
          this.spec.onSubmit(input.value);
        });
        input.addEventListener('keydown', e => {
          e.stopPropagation();
          if (e.key === 'Escape') {
            e.preventDefault();
            this.spec.onCancel();
          }
        });
        requestAnimationFrame(() => input.focus());
        return form;
      }
      ignoreEvent() { return true; }
    }

    const aiEditField = state.StateField.define({
      create: () => null,
      update(val, tr) {
        for (const e of tr.effects) if (e.is(setAiEdit)) return e.value;
        return val;
      },
      provide: f => view.EditorView.decorations.from(f, spec => (
        spec ? view.Decoration.set([view.Decoration.widget({widget: new AiEditWidget(spec), block: true, side: -1}).range(spec.lineFrom)]) : view.Decoration.none
      )),
    });

    const t = cm.hl.tags;
    const staticHighlighter = cm.hl.tagHighlighter([
      {tag: [t.comment, t.lineComment, t.blockComment, t.docComment], class: 'color:light-dark(#57606a,#9aa5ce)'},
      {tag: [t.keyword, t.controlKeyword, t.operatorKeyword, t.definitionKeyword, t.moduleKeyword, t.operator, t.compareOperator, t.logicOperator, t.arithmeticOperator, t.bitwiseOperator, t.updateOperator], class: 'color:light-dark(#d73a49,#f97583)'},
      {tag: [t.string, t.special(t.string), t.docString], class: 'color:light-dark(#032f62,#9ecbff)'},
      {tag: [t.regexp], class: 'color:light-dark(#032f62,#dbedff)'},
      {tag: [t.self, t.escape, t.number, t.integer, t.float, t.bool, t.null, t.atom, t.constant(t.variableName), t.propertyName, t.attributeName, t.standard(t.variableName), t.special(t.variableName), t.link, t.url], class: 'color:light-dark(#005cc5,#79b8ff)'},
      {tag: [t.function(t.variableName), t.function(t.propertyName), t.definition(t.function(t.variableName)), t.className, t.definition(t.className), t.typeName, t.meta, t.annotation], class: 'color:light-dark(#6f42c1,#b392f0)'},
      {tag: [t.tagName], class: 'color:light-dark(#22863a,#85e89d)'},
      {tag: [t.heading], class: 'color:light-dark(#005cc5,#79b8ff);font-weight:700'},
      {tag: [t.strong], class: 'color:light-dark(#24292e,#e1e4e8);font-weight:700'},
      {tag: [t.emphasis], class: 'color:light-dark(#24292e,#e1e4e8);font-style:italic'},
      {tag: [t.variableName, t.definition(t.variableName), t.punctuation, t.bracket, t.paren, t.squareBracket, t.brace], class: 'color:light-dark(#24292e,#e1e4e8)'},
      {tag: [t.invalid], class: 'color:light-dark(#cb2431,#fdaeb7);font-style:italic'},
    ]);

    const igDeco = view.Decoration.mark({class: 'craft-c2-ig'});
    const buildIndentGuides = edView => {
      const builder = new state.RangeSetBuilder();
      const doc = edView.state.doc;
      const seen = new Set();
      for (const {from, to} of edView.visibleRanges) {
        let pos = from;
        while (pos <= to) {
          const line = doc.lineAt(pos);
          if (!seen.has(line.number)) {
            seen.add(line.number);
            const m = line.text.match(/^ +/);
            if (m && m[0].length < line.text.length) {
              const spaces = m[0].length;
              for (let col = 0; col + 4 <= spaces; col += 4) {
                builder.add(line.from + col, line.from + col + 1, igDeco);
              }
            }
          }
          if (line.to >= doc.length) break;
          pos = line.to + 1;
        }
      }
      return builder.finish();
    };
    const indentGuidesExt = view.ViewPlugin.fromClass(class {
      constructor(edView) { this.decorations = buildIndentGuides(edView); }
      update(u) { if (u.docChanged || u.viewportChanged) this.decorations = buildIndentGuides(u.view); }
    }, {decorations: p => p.decorations});

    const brDecos = [
      view.Decoration.mark({class: 'craft-c2-br-0'}),
      view.Decoration.mark({class: 'craft-c2-br-1'}),
      view.Decoration.mark({class: 'craft-c2-br-2'}),
    ];
    const brErrDeco = view.Decoration.mark({class: 'craft-c2-br-err'});
    const BR_OPEN = {'(': ')', '[': ']', '{': '}'};
    const BR_CLOSE = new Set([')', ']', '}']);
    const SKIP_NODES = new Set(['Comment', 'LineComment', 'BlockComment', 'String', 'FormatString', 'TemplateString', 'RegExp', 'RawString']);
    const buildRainbowBrackets = edView => {
      const st = edView.state;
      const doc = st.doc;
      if (doc.length > 50_000) return view.Decoration.none;
      const visible = edView.visibleRanges;
      if (!visible.length) return view.Decoration.none;
      const maxTo = visible[visible.length - 1].to;
      const tree = cm.lang.syntaxTree(st);
      const skips = [];
      tree.iterate({from: 0, to: maxTo, enter(n) { if (SKIP_NODES.has(n.name)) { skips.push(n.from, n.to); return false; } }});
      const builder = new state.RangeSetBuilder();
      const stack = [];
      let vIdx = 0, sIdx = 0, pos = 0;
      for (const iter = doc.iterRange(0, maxTo); !iter.next().done; ) {
        const chunk = iter.value;
        for (let k = 0; k < chunk.length; k++, pos++) {
          while (sIdx < skips.length && skips[sIdx + 1] <= pos) sIdx += 2;
          if (sIdx < skips.length && pos >= skips[sIdx]) {
            const jump = Math.min(skips[sIdx + 1] - pos, chunk.length - k) - 1;
            if (jump > 0) { k += jump; pos += jump; }
            continue;
          }
          const ch = chunk[k], isOpen = Boolean(BR_OPEN[ch]);
          if (!isOpen && !BR_CLOSE.has(ch)) continue;
          while (vIdx < visible.length && visible[vIdx].to <= pos) vIdx++;
          const inVis = vIdx < visible.length && pos >= visible[vIdx].from && pos < visible[vIdx].to;
          if (isOpen) {
            const depth = stack.length;
            stack.push({close: BR_OPEN[ch], depth});
            if (inVis) builder.add(pos, pos + 1, brDecos[depth % 3]);
          } else {
            let matched = null;
            for (let j = stack.length - 1; j >= 0; j--) {
              if (stack[j].close === ch) { matched = stack.splice(j)[0]; break; }
            }
            if (inVis) builder.add(pos, pos + 1, matched ? brDecos[matched.depth % 3] : brErrDeco);
          }
        }
      }
      return builder.finish();
    };
    const rainbowBracketsExt = view.ViewPlugin.fromClass(class {
      constructor(edView) { this.decorations = buildRainbowBrackets(edView); }
      update(u) { if (u.docChanged || u.viewportChanged || cm.lang.syntaxTree(u.startState) !== cm.lang.syntaxTree(u.state)) this.decorations = buildRainbowBrackets(u.view); }
    }, {decorations: p => p.decorations});

    cmExtras = {setGhost, ghostField, setSigHelp, sigHelpField, setAiEdit, aiEditField, staticHighlighter, indentGuidesExt, rainbowBracketsExt};
    return cmExtras;
  };

/* #618f0173 */
const themeExtensions = cm => {
    ensureCMExtras(cm);
    return [
      cm.lang.syntaxHighlighting(isDark() ? cm.ghDarkStyle : cm.ghLightStyle),
      isDark() ? cm.darkTheme : cm.lightTheme,
    ];
  };

  const detectLangKey = text => {
    const kl = kernelLang();
    if (kl === 'python') {
      const m = String(text || '').match(/^%%(\w+)/)?.[1]?.toLowerCase();
      if (m) return LANG_ALIASES[m] || m;
    }
    return LANG_ALIASES[kl] || kl;
  };

    async function resolveLangExt(cm, langKey) {
    try { return await CORE.loadLang(cm, langKey); }
    catch (err) { console.warn('craftC2: language fallback to plaintext for', langKey, err); return []; }
  }

  async function syncCellLanguage(id, v) {
    const rec = views.get(id);
    if (!rec || !cmCache) return;
    const want = detectLangKey(v.state.doc.toString());
    if (rec.langKey === want) return;
    rec.langKey = want;
    const ext = await resolveLangExt(cmCache, want);
    const cur = views.get(id);
    if (!cur || cur !== rec || cur.langKey !== want) return;
    cur.view.dispatch({effects: cur.langComp.reconfigure(ext)});
  }

  function renderStaticHighlight(codeEl, text, tree, langKey) {
    if (!cmCache || !codeEl || !tree) return;
    const {staticHighlighter} = ensureCMExtras(cmCache);
    const frag = document.createDocumentFragment();
    let pos = 0;
    cmCache.hl.highlightTree(tree, staticHighlighter, (from, to, cls) => {
      if (from > pos) frag.append(document.createTextNode(text.slice(pos, from)));
      if (cls) {
        frag.append(CORE.el('span', {style: cls.trim().replace(/\s+/g, ';')}, text.slice(from, to)));
      } else {
        frag.append(document.createTextNode(text.slice(from, to)));
      }
      pos = to;
    });
    if (pos < text.length) frag.append(document.createTextNode(text.slice(pos)));
    codeEl.replaceChildren(frag);
    codeEl.dataset.highlighted = 'true';
    staticHlText.set(codeEl, {text, langKey, first: codeEl.firstChild});
  }

  function ensureStaticHighlighted(card) {
    if (!cmCache || !card) return;
    /* Svelteit renders static code as `pre[data-role="message-source"]` filled by its own highlighter, with one `span.line` per line. */
    const codeEl = card.querySelector('pre[data-role="message-source"]');
    if (!codeEl || codeEl.querySelector('span.line, span[style]')) return;
    const text = codeEl.textContent || '';
    if (!text.trim()) return;
    const langKey = detectLangKey(text);
    const prev = staticHlText.get(codeEl);
    /* Skip only while CRAFT's own output is still in place: Svelteit's highlighter can re-render the same text after CRAFT, replacing every child. */
    if (prev && prev.text === text && prev.langKey === langKey && prev.first === codeEl.firstChild) return;
    if (langKey === 'python') {
      const parser = cmCache.python.pythonLanguage?.parser || cmCache.python.python().language?.parser;
      if (parser) renderStaticHighlight(codeEl, text, parser.parse(text), langKey);
      return;
    }
    const cached = langCache.get(langKey);
    const parser = cached?.language?.parser || cached?.parser;
    if (parser) {
      renderStaticHighlight(codeEl, text, parser.parse(text), langKey);
      return;
    }
    resolveLangExt(cmCache, langKey).then(ext => {
      if (ed.destroyed || !codeEl.isConnected) return;
      const curCard = codeEl.closest(SOLVEIT.sel.cardInType);
      if (curCard?.classList.contains('craft-c2-mounted')) return;
      if ((codeEl.textContent || '') !== text) return;
      const p = ext?.language?.parser || ext?.parser;
      if (p) renderStaticHighlight(codeEl, text, p.parse(text), langKey);
    });
  }

    const syncFindBoxToView = v => CORE.syncFindBoxToView(v, cmCache);

  function smartExpandSelection(v) {
    if (!cmCache) return false;
    const st = v.state;
    const sel = st.selection.main;
    const tree = cmCache.lang.ensureSyntaxTree(st, st.doc.length, 150) || cmCache.lang.syntaxTree(st);
    let node = tree.resolveInner(sel.from, 1);
    if (!node || (node.from === sel.from && node.to === sel.to && sel.from > 0)) {
      const alt = tree.resolveInner(sel.from, -1);
      if (alt) node = alt;
    }
    while (node && !(node.from <= sel.from && node.to >= sel.to && (node.from < sel.from || node.to > sel.to))) {
      node = node.parent;
    }
    if (!node) return false;
    let hist = smartSelHist.get(v);
    const cur = {from: sel.from, to: sel.to};
    if (!hist || hist.doc !== st.doc || !hist.last || hist.last.from !== cur.from || hist.last.to !== cur.to) {
      hist = {doc: st.doc, stack: [], last: null};
    }
    hist.stack.push(cur);
    hist.last = {from: node.from, to: node.to};
    smartSelHist.set(v, hist);
    v.dispatch({selection: {anchor: node.from, head: node.to}, scrollIntoView: true});
    return true;
  }

  function smartShrinkSelection(v) {
    const hist = smartSelHist.get(v);
    const sel = v.state.selection.main;
    if (!hist || hist.doc !== v.state.doc || !hist.stack.length || !hist.last || hist.last.from !== sel.from || hist.last.to !== sel.to) {
      return false;
    }
    const prev = hist.stack.pop();
    hist.last = hist.stack.length ? prev : null;
    v.dispatch({selection: {anchor: prev.from, head: prev.to}, scrollIntoView: true});
    return true;
  }

  async function switchCellType(id, v, mtyp) {
    if (mtyp === 'code') return;
    await ed.switchCellType(id, v, mtyp, {
      onMatch: window.craftMd ? (cid, selSpec) => window.craftMd.edit(cid, selSpec) : null,
    });
  }

/* #564ce3de */
const jumpToLastCell = id => CORE.jumpToLastCell(() => exitCell(id));

  const getCellEl = CORE.getCellEl;
  const getCardIn = CORE.codeCardOf;
  const getCellText = el => CORE.getSource(cellId(el), 'in');
  const hasDiff = el => !!(el && (el.dataset.diff || el.querySelector('[data-diff]')));
  let nonCodeInsertion = null;
  const isNonCodeInsertion = id => nonCodeInsertion && !nonCodeInsertion.has(id);
  const isC2El = el => !!el && !isNonCodeInsertion(cellId(el)) && !!getCardIn(el) && !hasDiff(el);
  const typingBlocked = () => CORE.typingBlocked();

  const ed = CORE.createInlineEditor({
    tag: 'craftC2',
    mountedCls: 'craft-c2-mounted',
    getCard: el => getCardIn(el),
    getText: el => getCellText(el),
    applySaveState: (id, st) => {
      const el = getCellEl(id);
      if (!el) return;
      if (st) el.dataset.c2Save = st;
      else delete el.dataset.c2Save;
    },
    setEditing: (_id, on, el) => {
      if (!el) return;
      if (on) el.dataset.c2Editing = 'true';
      else delete el.dataset.c2Editing;
    },
    beforeUnmount: (id, rec) => {
      cancelGhost(id);
      const ab = sigAborts.get(id);
      if (ab) { ab.abort(); sigAborts.delete(id); }
    },
    beforeBlur: id => cancelGhost(id),
    beforeExit: id => cancelGhost(id),
    beforeRun: id => cancelGhost(id),
    beforeSplit: (id, v) => cancelGhost(id, v),
    onRekey: oldId => {
      cancelGhost(oldId);
      const ab = sigAborts.get(oldId);
      if (ab) { ab.abort(); sigAborts.delete(oldId); }
    },
    keepMounted: (_id, rec) => Boolean(cmCache && hasFolds(cmCache, rec.view.state)),
    isViewValid: (_id, _rec, el) => !hasDiff(el) && isC2El(el),
    onSync: () => {
      reconcileAutoEdits();
      driveAutoEdit();
    },
    openPrimaryOnEnter: (el, run) => {
      if (!isC2El(el)) return false;
      const card = getCardIn(el);
      if (!card || card.classList.contains('collapsed')) return false;
      if (run) openCell(cellId(el));
      return true;
    },
    onEditClick: (edit, e) => {
      const cell = edit.closest(SOLVEIT.sel.cell), cid = cellId(cell), codeCard = getCardIn(cell);
      if (!cid || !codeCard || hasDiff(cell) || isNonCodeInsertion(cid) || codeCard.classList.contains('collapsed')) return false;
      if (!edit.closest('.pane.input')) return false;
      e.preventDefault(); e.stopImmediatePropagation();
      openCell(cid);
      return true;
    },
    getThemeExts: () => (cmCache ? themeExtensions(cmCache) : null),
    beforeSwitch: (id, v) => cancelGhost(id, v),
    failRenameMsg: 'Could not save code edit before reopening renamed dialog.',
    domAttrs: ['data-type', 'data-diff'],
    inDialog: false,
    pointerEdit: {
      ignoreSel: 'button, a, .craft-c2-host',
      resolveTarget: e => {
        const content = e.target.closest?.('article.message[data-type="code"] .pane.input [data-role="message-source"]');
        if (!content) return null;
        const el = content.closest(SOLVEIT.sel.cell);
        if (!isC2El(el)) return null;
        return {id: cellId(el), codeEl: content.querySelector('pre code') || content};
      },
      onOpen: (p, selSpec) => openCell(p.id, selSpec),
    },
  });
  const {states, views, pendingSaves, dirtyIds, failedSaves, syncSaveState, saveCell, unmountCell, exitCell, saveAndRun, sync, schedule} = ed;
  function reconcileCells(cells) {
    for (const el of cells) {
      const card = el.querySelector(SOLVEIT.sel.cardIn);
      if (!card) continue;
      syncSaveState(cellId(el));
      if (el.dataset.type === 'code' && !card.classList.contains('craft-c2-mounted') && !card.closest('[data-streaming]')) {
        ensureStaticHighlighted(card);
      }
    }
  }
  const unsubCells = CORE.onCells(reconcileCells, {attrs: ['data-type'], initial: true});
  const splitCell = (id, v) => ed.splitCell(id, v, 'code');

  const pendingAutoEdits = [];
  let autoEditGuard = null;

  const clearAutoEditGuard = () => { autoEditGuard = null; };

  const queueAutoEdit = ({forceCode = false, ttl = 6000} = {}) => {
    clearAutoEditGuard();
    const existing = new Set(qsa(SOLVEIT.sel.cellWithId).map(cellId));
    pendingAutoEdits.push({existing, forceCode, expires: Date.now() + ttl});
  };

  const claimNewCell = (nid, {forceCode = false} = {}) => {
    clearAutoEditGuard();
    autoEditGuard = {id: nid, forceCode, wantOpen: true, converted: false, expires: Date.now() + 4000};
    driveAutoEdit();
  };

  const driveAutoEdit = () => {
    if (!autoEditGuard) return;
    const g = autoEditGuard;
    if (Date.now() > g.expires) { clearAutoEditGuard(); return; }
    const el = getCellEl(g.id);
    const card = el?.querySelector(SOLVEIT.sel.cardIn);
    const isCode = el?.dataset?.type === 'code';
    if (el && card && !isCode) {
      if (g.forceCode) {
        if (!g.converted) {
          g.converted = true;
          CORE.switchCellMtype({id: g.id, mtyp: 'code', tag: 'craftC2'});
        }
        return;
      }
      clearAutoEditGuard();
      return;
    }
    if (el && isCode && !hasDiff(el) && g.wantOpen) {
      g.wantOpen = false;
      if (el.dataset.editing) delete el.dataset.editing;
      el.scrollIntoView({block: 'nearest'});
      openCell(g.id, {anchor: 0, head: 0});
    }
  };

  const reconcileAutoEdits = () => {
    if (!pendingAutoEdits.length) return;
    const now = Date.now();
    for (let i = pendingAutoEdits.length - 1; i >= 0; i--) {
      if (pendingAutoEdits[i].expires < now) pendingAutoEdits.splice(i, 1);
    }
    if (!pendingAutoEdits.length) return;
    const cells = qsa(SOLVEIT.sel.cellWithId);
    for (let i = 0; i < pendingAutoEdits.length; i++) {
      const req = pendingAutoEdits[i];
      const added = cells.filter(el => !isNonCodeInsertion(cellId(el)) && !req.existing.has(cellId(el)) && (req.forceCode ? Boolean(el.querySelector(SOLVEIT.sel.cardIn)) : Boolean(getCardIn(el))));
      if (!added.length) continue;
      pendingAutoEdits.splice(i, 1);
      claimNewCell(cellId(added[0]), req);
      break;
    }
  };

  async function newCodeCell() {
    if (ed.destroyed) return false;
    if (ed.activeKey) await exitCell(ed.activeKey);
    const allCells = qsa(SOLVEIT.sel.cellWithId);
    const last = allCells[allCells.length - 1];
    queueAutoEdit({forceCode: false});
    try {
      await CORE.addCell({msgid: last ? cellId(last) : '', position: last ? 'after' : 'end', content: '', msgType: 'code'});
      schedule();
      const existing = new Set(allCells.map(cellId));
      const added = await CORE.waitForHtmxSettle(() => CORE.allCells().find(el => !existing.has(cellId(el)) && isC2El(el)) || null, 4000);
      if (added) { openCell(cellId(added), {anchor: 0, head: 0}); return true; }
      return false;
    } catch (err) { clearAutoEditGuard(); console.error('craftC2: newCodeCell failed', err); return false; }
  }

  function stepBoundary(id, v, up) {
    if (!cmCache || !cmExtras) return false;
    const {sigHelpField, aiEditField} = cmExtras;
    return ed.stepBoundary(id, v, up, {
      tol: 2,
      canStep: view => !(cmCache.ac.completionStatus(view.state) || view.state.field(sigHelpField, false) || view.state.field(aiEditField, false)),
      beforeStep: (cid, view) => cancelGhost(cid, view),
    });
  }

/* #f79e8477 */
const hasFolds = (cm, state) => {
    let any = false;
    cm.lang.foldedRanges(state).between(0, state.doc.length, () => { any = true; return false; });
    return any;
  };

  const TRIGGER_CHARS = new Set(['.', '(', '[', '{', '@', ',', ' ', '+', '-', '/', '*', '%', '^']);
  const SURROUND_PAIRS = {'(': ')', '[': ']', '{': '}', "'": "'", '"': '"'};

  const inCommentOrString = (cm, st, pos) => {
    const name = cm.lang.syntaxTree(st).resolveInner(pos, -1)?.name || '';
    return name === 'Comment' || name === 'String' || name === 'FormatString';
  };

  const kindMap = {
    Function: 'function', Method: 'method', Class: 'class', Module: 'namespace',
    Variable: 'variable', Property: 'property', Keyword: 'keyword', Constant: 'constant',
    Field: 'property', Interface: 'interface', Enum: 'enum', File: 'text', Folder: 'text',
  };

  async function kernelComplete(context) {
    if (window.svCopts?.scon === false) return null;
    if (!context.explicit && cmCache && inCommentOrString(cmCache, context.state, context.pos)) return null;
    const word = context.matchBefore(/[\w./]+/);
    const prevCh = context.pos > 0 ? context.state.doc.sliceString(context.pos - 1, context.pos) : '';
    if (!context.explicit && !word && !TRIGGER_CHARS.has(prevCh)) return null;
    const doc = context.state.doc;
    const code = doc.toString();
    if (!code) return null;
    const ctrl = new AbortController();
    let timer = null;
    context.addEventListener('abort', () => { clearTimeout(timer); ctrl.abort(); });
    await new Promise(resolve => { timer = setTimeout(resolve, 250); });
    if (context.aborted) return null;
    const line = doc.lineAt(context.pos);
    try {
      const {completions, cursorStart, cursorEnd} = await CORE.completeCode({code, cursorPos: context.pos, lineNo: line.number, colNo: context.pos - line.from + 1, signal: ctrl.signal});
      if (!Array.isArray(completions) || !completions.length || context.aborted) return null;
      const clamp = n => Math.max(0, Math.min(doc.length, n));
      const toPos = (ln, col) => clamp(doc.line(Math.max(1, Math.min(doc.lines, ln))).from + Math.max(0, col - 1));
      let from = cursorStart != null ? clamp(cursorStart) : (word ? word.from : context.pos);
      let to = cursorEnd != null ? clamp(cursorEnd) : context.pos;
      const firstRange = completions[0]?.range;
      if (firstRange) {
        from = toPos(firstRange.startLineNumber, firstRange.startColumn);
        to = toPos(firstRange.endLineNumber, firstRange.endColumn);
      }
      const options = completions.map(c => {
        let apply = c.text;
        if (c.range) {
          const itemFrom = toPos(c.range.startLineNumber, c.range.startColumn);
          const itemTo = toPos(c.range.endLineNumber, c.range.endColumn);
          if (itemFrom !== from || itemTo !== to) {
            apply = (edView, _comp, _curFrom, curTo) => {
              const delta = curTo - to;
              const maxLen = edView.state.doc.length;
              const a = Math.max(0, Math.min(maxLen, itemFrom));
              const b = Math.max(a, Math.min(maxLen, itemTo + delta));
              edView.dispatch({changes: {from: a, to: b, insert: c.text}, selection: {anchor: a + c.text.length}});
            };
          }
        }
        return {
          label: c.text,
          apply,
          detail: c.detail || undefined,
          type: kindMap[c.kind] || 'variable',
          boost: -(Number(c.rank) || 0),
        };
      });
      return {from, to, options, validFor: /^\w*$/};
    } catch { return null; }
  }

  function wordComplete(context) {
    if (!context.explicit && cmCache && inCommentOrString(cmCache, context.state, context.pos)) return null;
    const word = context.matchBefore(context.explicit ? /[A-Za-z_]\w*/ : /[A-Za-z_]\w+/);
    if (!word) return null;
    const seen = new Set([word.text]);
    const options = [];
    const text = context.state.doc.toString();
    for (const m of text.matchAll(/\b[A-Za-z_]\w+\b/g)) {
      const w = m[0];
      if (seen.has(w)) continue;
      seen.add(w);
      options.push({label: w, type: 'text', boost: -100});
      if (options.length >= 200) break;
    }
    return options.length ? {from: word.from, to: word.to, options, validFor: /^\w*$/} : null;
  }

  function cancelGhost(id, v = null) {
    clearTimeout(ghostTimers.get(id));
    ghostTimers.delete(id);
    const ab = ghostAborts.get(id);
    if (ab) { ab.abort(); ghostAborts.delete(id); }
    const edView = v || views.get(id)?.view;
    if (edView && cmExtras && edView.state.field(cmExtras.ghostField, false)) {
      edView.dispatch({effects: cmExtras.setGhost.of(null)});
    }
  }

  async function requestGhost(id, v, explicit = false) {
    if (ed.destroyed || !cmCache || !fimEnabled()) return;
    const copts = window.svCopts;
    if (copts?.scon === false) return;
    if (!v.hasFocus || !v.state.selection.main.empty || v.state.readOnly) return;
    if (v.state.doc.length > 32_000) return;
    if (!explicit && dialogMode() === 'learning') return;
    if (cmCache.ac.selectedCompletionIndex(v.state) != null) return;
    const pos = v.state.selection.main.head;
    const doc = v.state.doc;
    const line = doc.lineAt(pos);
    const triggerChars = typeof copts?.triggerc === 'string' ? (() => { try { return JSON.parse(copts.triggerc); } catch { return []; } })() : copts?.triggerc;
    const prevAb = ghostAborts.get(id);
    if (prevAb) prevAb.abort();
    const ctrl = new AbortController();
    ghostAborts.set(id, ctrl);
    const pfx = doc.sliceString(0, pos), sfx = doc.sliceString(pos);
    const prevLine = doc.line(Math.max(line.number - 1, 1)).text;
    const origText = doc.toString();
    try {
      const {completions} = await CORE.requestFim({id, mtype: 'code', output: false, pfx, sfx, signal: ctrl.signal});
      if (!Array.isArray(completions) || !completions.length || ctrl.signal.aborted) return;
      const cur = views.get(id);
      if (!cur || cur.view !== v || !v.hasFocus || v.state.doc.toString() !== origText || v.state.selection.main.head !== pos || !v.state.selection.main.empty) return;
      const first = completions[0].text;
      if (!first) return;
      if (/^\s*$/.test(first) && copts?.acceptichars && !sfx.length && !/^\s*$/.test(prevLine)) {
        v.dispatch({changes: {from: pos, to: pos, insert: first}, selection: {anchor: pos + first.length}});
        if (fimEnabled() && copts?.triggeronaccept && dialogMode() !== 'learning') {
          clearTimeout(ghostTimers.get(id));
          ghostTimers.set(id, setTimeout(() => {
            ghostTimers.delete(id);
            if (!ed.destroyed) requestGhost(id, v, false);
          }, 50));
        }
        return;
      }
      const {setGhost} = ensureCMExtras(cmCache);
      v.dispatch({effects: setGhost.of({pos, text: first})});
    } catch (err) {
      if (err?.name !== 'AbortError') console.error('craftC2: ghost error', err);
    } finally {
      if (ghostAborts.get(id) === ctrl) ghostAborts.delete(id);
    }
  }

  function scheduleGhost(id, v) {
    clearTimeout(ghostTimers.get(id));
    const prevAb = ghostAborts.get(id);
    if (prevAb) { prevAb.abort(); ghostAborts.delete(id); }
    if (!fimEnabled() || window.svCopts?.scon === false || dialogMode() === 'learning') return;
    ghostTimers.set(id, setTimeout(() => {
      ghostTimers.delete(id);
      const cur = views.get(id);
      if (cur && cur.view === v && v.hasFocus) requestGhost(id, v, false);
    }, 1500));
  }

  function acceptGhost(id, v) {
    if (!cmExtras || !v.state.selection.main.empty) return false;
    const {ghostField, setGhost} = cmExtras;
    const g = v.state.field(ghostField, false);
    if (!g) return false;
    v.dispatch({
      changes: {from: g.pos, to: g.pos, insert: g.text},
      selection: {anchor: g.pos + g.text.length},
      effects: setGhost.of(null),
    });
    if (fimEnabled() && window.svCopts?.triggeronaccept && dialogMode() !== 'learning') {
      clearTimeout(ghostTimers.get(id));
      ghostTimers.set(id, setTimeout(() => {
        ghostTimers.delete(id);
        const cur = views.get(id);
        if (!ed.destroyed && cur && cur.view === v && v.hasFocus) requestGhost(id, v, false);
      }, 50));
    }
    return true;
  }

  async function triggerSigHelp(id, v) {
    if (!cmCache || !fimEnabled() || !v.state.selection.main.empty) return false;
    const {sigHelpField, setSigHelp} = ensureCMExtras(cmCache);
    if (v.state.field(sigHelpField, false)) return false;
    const prevAb = sigAborts.get(id);
    if (prevAb) prevAb.abort();
    const ctrl = new AbortController();
    sigAborts.set(id, ctrl);
    const pos = v.state.selection.main.head;
    const doc = v.state.doc;
    const line = doc.lineAt(pos);
    const origText = doc.toString();
    try {
      const {values} = await CORE.inspectCode({code: origText, cursorPos: pos, lineNo: line.number, colNo: pos - line.from, signal: ctrl.signal});
      if (ctrl.signal.aborted) return false;
      let items = [], active = 0;
      if (Array.isArray(values)) {
        items = values.map(s => ({
          label: String(s.label || ''),
          params: (s.params || []).map(p => String(p.desc || p.name || '').replace(/^param /, '')),
          idx: s.idx ?? 0,
          typ: s.typ || '',
          mod: s.mod || '',
          doc: s.doc || '',
        }));
      } else if (values && Array.isArray(values.signatures)) {
        active = values.activeSignature || 0;
        items = values.signatures.map(s => ({
          label: String(s.label || ''),
          params: (s.parameters || []).map(p => (typeof p === 'string' ? p : String(p.label || ''))),
          idx: s.activeParameter ?? values.activeParameter ?? 0,
          typ: s.typ || '',
          mod: s.mod || '',
          doc: typeof s.documentation === 'string' ? s.documentation : (s.documentation?.value || ''),
        }));
      }
      if (!items.length) return false;
      const cur = views.get(id);
      if (!cur || cur.view !== v || v.state.doc.toString() !== origText || v.state.selection.main.head !== pos) return false;
      cmCache.ac.closeCompletion(v);
      v.dispatch({effects: setSigHelp.of({pos, values: items, active: Math.max(0, Math.min(items.length - 1, active))})});
      return true;
    } catch (err) {
      if (err?.name !== 'AbortError') console.error('craftC2: sig_help error', err);
      return false;
    } finally {
      if (sigAborts.get(id) === ctrl) sigAborts.delete(id);
    }
  }

  function setCellSpinner(rec, on) {
    if (!rec?.host) return;
    let sp = rec.host.querySelector('.craft-c2-spinner');
    if (on && !sp) {
      sp = CORE.mountTpl('c2_spinner');
      rec.host.append(sp);
    } else if (!on && sp) sp.remove();
  }

  async function runSuperComplete(id, v, hl, instr, from, to) {
    const rec = views.get(id);
    if (!rec || !cmCache || !fimEnabled()) return;
    v.dispatch({effects: rec.readOnlyComp.reconfigure(cmCache.state.EditorState.readOnly.of(true))});
    setCellSpinner(rec, true);
    try {
      const doc = v.state.doc;
      const pfx = doc.sliceString(0, from), sfx = doc.sliceString(to);
      const {completions} = await CORE.requestFim({id, mtype: 'code', output: false, pfx, sfx, multiline: !hl, hl, instr, timeoutMs: 60000});
      const cur = views.get(id);
      if (cur && cur.view === v) {
        v.dispatch({effects: rec.readOnlyComp.reconfigure(cmCache.state.EditorState.readOnly.of(false))});
        if (Array.isArray(completions) && completions.length) {
          const txt = completions[0].text;
          v.dispatch({changes: {from, to, insert: txt}, selection: {anchor: from + txt.length}});
        }
        v.focus();
      }
    } catch (err) {
      const cur = views.get(id);
      if (cur && cur.view === v) {
        v.dispatch({effects: rec.readOnlyComp.reconfigure(cmCache.state.EditorState.readOnly.of(false))});
        v.focus();
      }
      notifyErr(err?.message || 'Completion request failed.');
    } finally {
      setCellSpinner(views.get(id), false);
    }
  }

  function triggerSuperComplete(id, v) {
    const rec = views.get(id);
    if (!rec || !cmCache || !fimEnabled() || v.state.readOnly) return false;
    cancelGhost(id, v);
    const {setAiEdit} = ensureCMExtras(cmCache);
    const sel = v.state.selection.main;
    if (sel.empty) {
      runSuperComplete(id, v, '', '', sel.from, sel.to);
      return true;
    }
    const lineFrom = v.state.doc.lineAt(sel.from).from;
    const hl = v.state.doc.sliceString(sel.from, sel.to);
    const dismiss = () => {
      const cur = views.get(id);
      if (!cur || cur.view !== v) return;
      v.dispatch({effects: [setAiEdit.of(null), rec.readOnlyComp.reconfigure(cmCache.state.EditorState.readOnly.of(false))]});
    };
    v.dispatch({
      effects: [
        rec.readOnlyComp.reconfigure(cmCache.state.EditorState.readOnly.of(true)),
        setAiEdit.of({
          lineFrom,
          onCancel() {
            dismiss();
            v.focus();
          },
          onSubmit(instr) {
            v.dispatch({effects: setAiEdit.of(null)});
            runSuperComplete(id, v, hl, instr, sel.from, sel.to);
          },
        }),
      ],
    });
    return true;
  }

/* #f3ed72d7 */
function buildExtensions(cm, idOrRef, comps) {
    const ref = typeof idOrRef === 'string' ? {id: idOrRef, key: idOrRef} : idOrRef;
    const {state, view, lang, python, cmds, ac, search} = cm;
    const {ghostField, sigHelpField, setSigHelp, aiEditField, indentGuidesExt, rainbowBracketsExt} = ensureCMExtras(cm);
    const {langComp, themeComp, readOnlyComp} = comps;

    const autoSurroundExt = CORE.autoSurroundExt(cm, SURROUND_PAIRS);

    const sigKeyHandler = view.EditorView.domEventHandlers({
      keydown(e, v) {
        const cur = v.state.field(sigHelpField, false);
        if (!cur) return false;
        if (['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return false;
        if (cur.values.length > 1 && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
          e.preventDefault();
          const n = cur.values.length;
          const delta = e.key === 'ArrowDown' ? 1 : -1;
          v.dispatch({effects: setSigHelp.of({...cur, active: (cur.active + delta + n) % n})});
          return true;
        }
        v.dispatch({effects: setSigHelp.of(null)});
        return e.key === 'Escape';
      },
    });

    const smartExpandKey = isMac ? 'Ctrl-Shift-ArrowRight' : 'Alt-Shift-ArrowRight';
    const smartShrinkKey = isMac ? 'Ctrl-Shift-ArrowLeft' : 'Alt-Shift-ArrowLeft';
    const jumpLastKey = isMac ? 'Ctrl-Shift-ArrowUp' : 'Mod-Shift-ArrowUp';
    const acceptOrPickFirst = v => {
      if (ac.completionStatus(v.state) !== 'active') return false;
      if (ac.selectedCompletionIndex(v.state) == null) {
        if (!ac.currentCompletions(v.state).length) return false;
        v.dispatch({effects: ac.setSelectedCompletion(0)});
      }
      return ac.acceptCompletion(v);
    };

    const solveitKeys = state.Prec.high(view.keymap.of([
      {key: 'Shift-Enter', run: () => { saveAndRun(ref.id, 'shift-run'); return true; }},
      {key: 'Mod-Enter', run: () => { saveAndRun(ref.id, 'run'); return true; }},
      {key: 'Alt-Enter', run: () => { saveAndRun(ref.id, 'alt-run'); return true; }},
      {key: 'Mod-Shift-Enter', run: () => { saveAndRun(ref.id, 'continue'); return true; }},
      {key: 'Alt-.', run: v => { requestGhost(ref.id, v, true); return true; }},
      {key: 'ArrowRight', run: v => acceptGhost(ref.id, v)},
      {key: 'ArrowUp', run: v => stepBoundary(ref.id, v, true)},
      {key: 'ArrowDown', run: v => stepBoundary(ref.id, v, false)},
      {key: 'Mod-Shift-.', run: v => triggerSuperComplete(ref.id, v)},
      {key: 'Mod-Shift->', run: v => triggerSuperComplete(ref.id, v)},
      {key: 'Ctrl-Shift--', run: v => { splitCell(ref.id, v); return true; }},
      {key: 'Ctrl-Shift-_', run: v => { splitCell(ref.id, v); return true; }},
      {key: 'Mod-Shift-j', run: () => true},
      {key: 'Mod-Shift-k', run: v => { switchCellType(ref.id, v, 'note'); return true; }},
      {key: 'Mod-Shift-l', run: v => { switchCellType(ref.id, v, 'prompt'); return true; }},
      {key: 'Mod-Shift-;', run: v => { switchCellType(ref.id, v, 'raw'); return true; }},
      {key: 'Mod-Shift-d', run: () => { document.getElementById('brain-btn')?.click(); return true; }},
      {key: smartExpandKey, run: v => smartExpandSelection(v)},
      {key: smartShrinkKey, run: v => smartShrinkSelection(v)},
      {key: jumpLastKey, run: () => { jumpToLastCell(ref.id); return true; }},
      {key: 'Alt-Shift-n', run: () => { newCodeCell(); return true; }},
      {key: 'Shift-Escape', run: () => { exitCell(ref.id); return true; }},
      {key: 'Enter', run: v => {
        if (ac.completionStatus(v.state) !== 'active') return false;
        if (ac.selectedCompletionIndex(v.state) != null) return ac.acceptCompletion(v);
        return false;
      }},
      {key: 'Escape', run: v => {
        if (v.state.field(sigHelpField, false)) { v.dispatch({effects: setSigHelp.of(null)}); return true; }
        if (ac.completionStatus(v.state)) return ac.closeCompletion(v);
        if (v.state.field(ghostField, false)) { cancelGhost(ref.id, v); return true; }
        if (search.searchPanelOpen(v.state)) return search.closeSearchPanel(v);
        if (v.state.selection.ranges.length > 1) return cmds.simplifySelection(v);
        exitCell(ref.id);
        return true;
      }},
      {key: 'Tab', run: v => {
        if (acceptOrPickFirst(v)) return true;
        return cmds.indentWithTab.run(v);
      }, shift: v => {
        if (v.state.selection.main.empty && fimEnabled() && !v.state.field(sigHelpField, false)) {
          triggerSigHelp(ref.id, v);
          return true;
        }
        return cmds.indentWithTab.shift(v);
      }},
    ]));

    const vscodeKeys = view.keymap.of([
      {key: 'Mod-/', run: cmds.toggleLineComment},
      {key: 'Mod-d', run: search.selectNextOccurrence, preventDefault: true},
      {key: 'Mod-Shift-b', run: search.selectSelectionMatches},
      {key: 'Alt-ArrowUp', run: cmds.moveLineUp},
      {key: 'Alt-ArrowDown', run: cmds.moveLineDown},
      {key: 'Shift-Alt-ArrowUp', run: cmds.copyLineUp},
      {key: 'Shift-Alt-ArrowDown', run: cmds.copyLineDown},
      {key: 'Mod-]', run: cmds.indentMore},
      {key: 'Mod-[', run: cmds.indentLess},
      {key: 'Mod-Shift-[', run: lang.foldCode},
      {key: 'Mod-Shift-]', run: lang.unfoldCode},
      {key: 'Mod-Alt-[', run: lang.foldCode},
      {key: 'Mod-Alt-]', run: lang.unfoldCode},
      {key: 'Mod-f', run: search.openSearchPanel},
      {key: 'Mod-h', run: search.openSearchPanel},
      {key: 'Mod-g', run: search.findNext},
      {key: 'Mod-Shift-g', run: search.findPrevious},
      {key: 'F3', run: search.findNext},
      {key: 'Shift-F3', run: search.findPrevious},
      {key: 'Mod-Space', run: ac.startCompletion},
      {key: 'Mod-i', run: ac.startCompletion},
      ...ac.completionKeymap.filter(k => k.key !== 'Enter'),
      ...search.searchKeymap,
      ...cmds.historyKeymap,
      ...cmds.defaultKeymap,
      ...lang.foldKeymap,
    ]);

    return [
      solveitKeys,
      vscodeKeys,
      langComp.of(python.python()),
      themeComp.of(themeExtensions(cm)),
      readOnlyComp.of(state.EditorState.readOnly.of(false)),
      ghostField,
      sigHelpField,
      aiEditField,
      autoSurroundExt,
      sigKeyHandler,
      cmds.history(),
      state.EditorState.allowMultipleSelections.of(true),
      view.drawSelection(),
      view.dropCursor(),
      view.rectangularSelection(),
      view.crosshairCursor(),
      view.highlightActiveLine(),
      view.placeholder(`${(kernelLang() || 'python').replace(/^./, c => c.toUpperCase())}…`),
      view.EditorView.lineWrapping,
      lang.indentUnit.of('    '),
      lang.indentOnInput(),
      lang.bracketMatching(),
      lang.codeFolding({placeholderText: '…'}),
      indentGuidesExt,
      rainbowBracketsExt,
      search.search({top: false}),
      search.highlightSelectionMatches(),
      ac.autocompletion({
        override: [kernelComplete, wordComplete],
        activateOnTyping: true,
        defaultKeymap: false,
        selectOnOpen: false,
        interactionDelay: 0,
      }),
      view.tooltips({parent: getTooltipPortal(), position: 'fixed'}),
      view.EditorView.updateListener.of(u => {
        const curId = ref.id;
        states.set(curId, u.state);
        if (u.docChanged) {
          const el = getCellEl(curId);
          if (el) {
            if (u.state.doc.toString() !== getCellText(el)) dirtyIds.add(curId);
            else { dirtyIds.delete(curId); failedSaves.delete(curId); }
            syncSaveState(curId);
          }
          if (u.view.hasFocus && u.state.selection.main.empty) scheduleGhost(curId, u.view);
          else cancelGhost(curId, u.view);
          let line1Changed = false;
          const l1End = u.startState.doc.line(1).to;
          u.changes.iterChangedRanges(fromA => { if (fromA <= l1End) line1Changed = true; });
          if (line1Changed) syncCellLanguage(curId, u.view);
        } else if (u.selectionSet) {
          clearTimeout(ghostTimers.get(curId));
          ghostTimers.delete(curId);
        }
        if (!u.view.hasFocus && ed.activeKey !== curId && !pendingSaves.has(curId) && !dirtyIds.has(curId) && !hasFolds(cm, u.state) && !CORE.optimistic?.isPending?.(curId)) {
          queueMicrotask(() => {
            const k = ref.id, cur = views.get(k);
            if (cur && !cur.view.hasFocus && ed.activeKey !== k && !pendingSaves.has(k) && !dirtyIds.has(k) && !hasFolds(cm, cur.view.state) && !CORE.optimistic?.isPending?.(k)) unmountCell(k);
          });
        }
      }),
    ];
  }

/* #0f3850db */
async function openCell(id, selSpec = null) {
    if (ed.destroyed) return;
    const cm = cmCache || await loadCM();
    cmCache = cm;
    if (ed.destroyed) return;
    const el = getCellEl(id), card = getCardIn(el);
    if (!el || !card || hasDiff(el) || card.classList.contains('collapsed')) return;
    if (autoEditGuard && autoEditGuard.id !== id) clearAutoEditGuard();
    const text = getCellText(el);
    ed.openView(id, {
      el, card, text, cm, selSpec,
      hostClass: 'craft-cm-host craft-c2-host',
      extraRec: {langKey: 'python'},
      themeExts: themeExtensions(cm),
      prepareState: ref => {
        const comps = {
          langComp: new cm.state.Compartment(), themeComp: new cm.state.Compartment(),
          readOnlyComp: new cm.state.Compartment(),
        };
        const prev = states.get(id);
        const reusePrev = Boolean(prev && prev.doc.toString() === text && prev._c2Comps?.langComp);
        const edState = reusePrev ? prev : cm.state.EditorState.create({doc: text, extensions: buildExtensions(cm, ref, comps)});
        const activeComps = reusePrev ? prev._c2Comps : comps;
        edState._c2Comps = activeComps;
        return {edState, activeComps, reusePrev};
      },
      onExisting: rec => syncCellLanguage(id, rec.view),
      onMounted: rec => { syncCellLanguage(id, rec.view); },
    });
  }


  const onKernelConnected = () => {
    for (const [id, rec] of views) syncCellLanguage(id, rec.view);
  };

  const ac = new AbortController(), sig = {signal: ac.signal};
  on(document.body, 'kernel-connected', onKernelConnected, sig);

  window.__hotkeyRegister?.({
    id: 'c2-new-code', combo: 'Alt+Shift+N', label: 'New code cell at bottom', group: 'Code',
    handler: () => { newCodeCell(); return true; },
  });

  window.craftC2 = {
    manages: id => isC2El(getCellEl(normId(id))),
    edit: (id, opts) => openCell(normId(id), opts),
    active: () => ed.activeKey,
    view: id => views.get(normId(id ?? ed.activeKey))?.view || null,
    exit: id => exitCell(normId(id ?? ed.activeKey)),
    run: (id, cmd = 'run') => saveAndRun(normId(id ?? ed.activeKey), cmd),
    newCodeCell,
    rekey: (oldId, newId, opts) => ed.rekey(normId(oldId), normId(newId), opts),
    abortOptimistic: id => { const nid = normId(id); dirtyIds.delete(nid); failedSaves.delete(nid); states.delete(nid); unmountCell(nid); },
    expectCodeInsertion: () => queueAutoEdit({forceCode: true}),
    guardNonCodeInsertion(existing) {
      nonCodeInsertion = existing;
      return () => { if (nonCodeInsertion === existing) { nonCodeInsertion = null; schedule(); } };
    },
    dirty: () => [...dirtyIds],
    source: () => cmCache?._source || 'pending',
    disable() {
      CORE.setComposerHidden('craftC2', false);
      clearAutoEditGuard();
      ac.abort();
      for (const t of ghostTimers.values()) clearTimeout(t);
      ghostTimers.clear();
      for (const c of ghostAborts.values()) c.abort();
      ghostAborts.clear();
      for (const c of sigAborts.values()) c.abort();
      sigAborts.clear();
      pendingAutoEdits.length = 0;
      unsubCells();
      ed.disable();
      qsa('article.message[data-c2-save]').forEach(el => patch(el, {dataset: {c2Editing: null, c2Save: null}}));
      qsa('#craft-c2-tooltips').forEach(el => el.remove());
    },
  };
  sync();
})();

/* %% ship/craft/11_markdown_editor.ipynb #6c51ec83 */
(() => {
  window.craftInlineNote?.disable?.();
  window.craftInlineText?.disable?.();
  const CORE = window.__craftCMCore;
  if (!CORE?.features?.init?.('markdown-editor', 'Inline Markdown & Raw Editor', 'Obsidian-style Live Preview CM6 editor for note, prompt, and raw cells')) return;
  CORE.loadAsset('craft_md.js', 'craftMd');
})();

/* %% ship/craft/12_mobile.ipynb #c96c2988 */
(() => {
  window.craftMobileBar?.disable?.();
  const CORE = window.__craftCMCore;
  if (!CORE?.features?.init?.('mobile-bar', 'Mobile Bottom Toolbar', 'Mobile editing bar, cell-edge insertion bulges, and tap-to-select')) return;
  const load = () => CORE.loadAsset('craft_mobile.js', 'craftMobileBar');
  const offChange = window.craftMobile?.onChange?.(active => { if (active) load().catch(() => {}); });
  window.craftMobileBar = {
    addCell: (...args) => load().then(a => a?.addCell?.(...args)),
    disable() { offChange?.(); delete window.craftMobileBar; },
  };
  if (window.craftMobile?.active?.()) load().catch(() => {});
})();

/* %% ship/craft/13_context_control.ipynb #1dc6810b */
window.__craftTpl = Object.assign(window.__craftTpl || {}, {"ctx_staging_bar": "<div id=\"craft-ab-bar\" class=\"craft-ui\" role=\"region\" aria-label=\"All-But context staging\"><span class=\"craft-ab-summary\" data-ref=\"summary\"></span><select aria-label=\"Context presets\" data-ref=\"preset\" class=\"craft-ab-preset\"><option value=\"\">Presets…</option></select><button data-ref=\"save\" type=\"button\" secondary data-size=\"xs\" class=\"craft-ab-save\">Save preset</button><button data-ref=\"perm\" type=\"button\" secondary data-size=\"xs\" class=\"craft-ab-perm\">Apply perm</button><button data-ref=\"run\" type=\"button\" data-size=\"xs\" class=\"craft-ab-run\">Run prompt</button><button data-ref=\"cancel\" type=\"button\" secondary data-size=\"xs\" class=\"craft-ab-cancel\">Cancel</button></div>", "ctx_recover_bar": "<div id=\"craft-ab-recover\" class=\"craft-ui\" role=\"alert\"><span class=\"craft-ab-rec-msg\" data-ref=\"msg\">Pre-All-But cell visibility snapshot detected.</span><button data-ref=\"restore\" type=\"button\" data-size=\"xs\">Restore pre-All-But visibility</button><button data-ref=\"dismiss\" type=\"button\" secondary data-size=\"xs\">Dismiss</button></div>", "ctx_meter": "<button type=\"button\" aria-label=\"Active AI context budget\" id=\"craft-ctx-meter\" class=\"craft-ctx-meter\" title=\"Active AI context budget (click to preview what the AI sees)\" name=\"craft-ctx-meter\"><span class=\"craft-ctx-meter-val\" data-ref=\"val\">0 tok</span></button>", "ctx_preview_modal": "<dialog aria-label=\"What the AI Sees preview\" id=\"craft-ai-preview\" class=\"craft-ui craft-overlay\"><div stack card class=\"craft-card craft-ctx-prev-card\"><div class=\"craft-modal-head\"><strong>What the AI Sees</strong><span class=\"craft-ctx-prev-total\" data-ref=\"total\"></span><button aria-label=\"Close\" data-ref=\"close\" type=\"button\" quiet class=\"craft-modal-x\">×</button></div><div class=\"craft-ctx-prev-note\">Approximation of dialog cells sent to the AI. Server-side system prompts, tool schemas, and CRAFT.ipynb injections are not inspectable from the client.</div><div class=\"craft-ctx-prev-list\" data-ref=\"list\"></div><div class=\"craft-modal-foot\"><button data-ref=\"heat\" type=\"button\" secondary data-size=\"xs\">Toggle heat strip</button><button data-ref=\"savePreset\" type=\"button\" secondary data-size=\"xs\">Save as preset</button><button data-ref=\"done\" type=\"button\" data-size=\"xs\">Close</button></div></div></dialog>", "ctx_tb_fix_btn": "<button type=\"button\" class=\"craft-tb-fix-btn\" title=\"Insert a prompt below and run All-But scoped to this failing cell and traceback\">Ask AI about this error</button>", "ctx_prompt_modal": "<dialog aria-label=\"Context preset prompt\" id=\"craft-ctx-prompt\" class=\"craft-ui craft-overlay\"><div stack card class=\"craft-card craft-ctx-prompt-card\"><div class=\"craft-modal-head\"><strong data-ref=\"title\">Context Preset</strong><button aria-label=\"Close\" data-ref=\"close\" type=\"button\" quiet class=\"craft-modal-x\">×</button></div><form data-ref=\"form\"><div class=\"craft-ctx-prompt-body\"><input placeholder=\"Preset name\" data-ref=\"input\" type=\"text\"><select data-ref=\"select\" class=\"craft-ab-preset\"></select></div><div class=\"craft-modal-foot\"><button data-ref=\"cancel\" type=\"button\" secondary data-size=\"xs\">Cancel</button><button type=\"submit\" data-ref=\"ok\" data-size=\"xs\">OK</button></div></form></div></dialog>"});

/* %% ship/craft/13_context_control.ipynb #ac60963d */
(() => { /* iife:craftContext */
/* #ac60963d */
const parseTokenNum = raw => {
  const s = String(raw || '').replace(/,/g, '').trim();
  const m = s.match(/(\d+(?:\.\d+)?)\s*([kKmM])?/);
  if (!m) return 0;
  let n = parseFloat(m[1]);
  if (m[2]?.toLowerCase() === 'k') n *= 1000;
  else if (m[2]?.toLowerCase() === 'm') n *= 1e6;
  return Math.round(n);
};
const fmtTok = n => n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n);

/* #8e750387 */
window.craftContext?.disable?.();
if (!document.querySelector('main.notebook')) return;

const CORE = window.__craftCMCore;
if (!CORE || !CORE.features.init('context-control', 'Context Control', 'All-But scoping, Context Lenses, Presets, Budget Meter, Traceback Quick-Fix')) return;
const {
  el, isMac, qs, qsa, on, store, mountTpl, mountModal, onCells, onDomChange, SOLVEIT,
  notify, notifyErr, kid, normId, cellId, getCellEl, typingBlocked,
  allCells, selectedCells, primaryCell, cellMtype, dlgKey,
  sv, addCell, waitForNewCell, headingLevel, mountBar,
} = CORE;
const ac = new AbortController(), sig = {signal: ac.signal}, cap = {capture: true, signal: ac.signal};

const snapKey = () => `craft-allbut:${kid() || dlgKey()}`;
const presetKey = () => `craft-ctx-presets:${dlgKey()}`;
const HEAT_KEY = 'craft-ctx-heat';

const isHiddenFromAI = cell => !!cell?.matches('.skipped');
const isPinned = cell => !!cell?.querySelector(SOLVEIT.sel.pinActive);
const hasTraceback = cell => {
  const out = cell?.querySelector(SOLVEIT.sel.cardOut);
  if (!out) return false;
  if (out.querySelector(`pre.error, ${SOLVEIT.sel.ansiRed}, .ansi-red-intense-fg`)) return true;
  return /Traceback \(most recent call last\)/i.test(out.textContent || '');
};


const cellTokens = cell => {
  if (!cell) return 0;
  const cornerTok = qsa('button.corner[title]', cell).reduce((n, b) => n + parseTokenNum(b.title.match(/≈\s*([\d.,]+\s*[kKmM]?) tokens/)?.[1]), 0);
  if (cornerTok > 0) return cornerTok;
  const id = cellId(cell);
  const inp = sv.getSource(id) || '', out = sv.getSource(id, 'out') ?? (cell.querySelector(SOLVEIT.sel.cardOut)?.textContent || '');
  return Math.ceil((inp.length + out.length) / 4);
};


async function setHiddenFromAI(cell, wantHidden) {
  if (!cell || !cell.isConnected) return false;
  if (isHiddenFromAI(cell) === wantHidden) return true;
  await setHidden([cell], () => wantHidden);
  return true;
}

/* Bring each cell's AI visibility to `wantHidden(cell)`. Svelteit's `toggle` sets every listed cell to the opposite of the first one's state, so it takes one request per direction. */
async function setHidden(cells, wantHidden) {
  const todo = cells.filter(c => c?.isConnected && isHiddenFromAI(c) !== wantHidden(c));
  for (const want of [true, false]) {
    const ids = todo.filter(c => wantHidden(c) === want).map(cellId);
    if (ids.length) await sv.messages({op: 'toggle', ids, key: 'skipped'}).catch(err => console.error('craftContext: toggle skipped failed', err));
  }
}

const getHeadingLevel = cell => {
  const sh = cell?.getAttribute('data-sm-header');
  return (sh && /^[1-6]$/.test(sh)) ? +sh : headingLevel(cell);
};

const getSectionCells = startCell => {
  const all = allCells();
  const idx = all.indexOf(startCell);
  if (idx < 0) return [];
  let headIdx = idx, headLvl = getHeadingLevel(startCell);
  if (!headLvl) {
    for (let i = idx - 1; i >= 0; i--) {
      const l = getHeadingLevel(all[i]);
      if (l) { headIdx = i; headLvl = l; break; }
    }
  }
  if (!headLvl) return [startCell];
  const out = [all[headIdx]];
  for (let i = headIdx + 1; i < all.length; i++) {
    const l = getHeadingLevel(all[i]);
    if (l && l <= headLvl) break;
    out.push(all[i]);
  }
  return out;
};

/* ── Saved Context Presets (1.3) ───────────────────────────────────── */
const loadPresets = () => {
  const raw = store.json(presetKey(), {}) || {};
  const existing = new Set(allCells().map(cellId));
  const cleaned = {};
  let mutated = false;
  for (const [name, ids] of Object.entries(raw)) {
    if (!Array.isArray(ids)) continue;
    const valid = ids.map(normId).filter(id => !existing.size || existing.has(id));
    if (valid.length !== ids.length) mutated = true;
    cleaned[name] = valid;
  }
  if (mutated && existing.size) store.setJson(presetKey(), cleaned);
  return cleaned;
};

const savePreset = (name, ids) => {
  const n = String(name || '').trim();
  if (!n) return false;
  const presets = loadPresets();
  presets[n] = [...new Set(ids.map(normId))];
  store.setJson(presetKey(), presets);
  return true;
};

const deletePreset = name => {
  const presets = loadPresets();
  if (!(name in presets)) return false;
  delete presets[name];
  store.setJson(presetKey(), presets);
  return true;
};

/* #b57c3759 */
/* ── Staging & Transactional Apply/Restore (1.1) ───────────────────── */
let staging = null; // {scopeIds: Set<id>, preHiddenIds: Set<id>, label: string, applying: bool, running: bool}
const stagingBar = mountBar('ctx_staging_bar'), recoverBar = mountBar('ctx_recover_bar');
let stagingWired = false, recoverWired = false, restoreWatch = null, promptModal = null, promptResolve = null;

function askCtxDialog({title, value = '', choices = null, okLabel = 'OK'}) {
  if (!promptModal) {
    promptModal = mountModal('ctx_prompt_modal', {
      refs: true, signal: ac.signal,
      onClose: () => { if (promptResolve) { const r = promptResolve; promptResolve = null; r(null); } },
    });
    on(promptModal.cancel, 'click', () => promptModal.close(), sig);
    on(promptModal.form, 'submit', e => {
      e.preventDefault();
      const val = promptModal.select.hidden ? promptModal.input.value.trim() : promptModal.select.value;
      const r = promptResolve; promptResolve = null;
      promptModal.close();
      r?.(val || null);
    }, sig);
  }
  if (promptResolve) { const prev = promptResolve; promptResolve = null; prev(null); }
  promptModal.title.textContent = title;
  promptModal.ok.textContent = okLabel;
  if (Array.isArray(choices)) {
    promptModal.input.hidden = true;
    promptModal.select.hidden = false;
    promptModal.select.replaceChildren(...choices.map(c => el('option', {value: c}, c)));
    promptModal.select.value = choices[0] || '';
  } else {
    promptModal.select.hidden = true;
    promptModal.input.hidden = false;
    promptModal.input.value = value;
  }
  return new Promise(resolve => {
    promptResolve = resolve;
    promptModal.open();
    const ctrl = Array.isArray(choices) ? promptModal.select : promptModal.input;
    ctrl.focus(); ctrl.select?.();
  });
}

const readSnapshot = () => store.json(snapKey(), null, sessionStorage);
const writeSnapshot = snap => snap ? store.setJson(snapKey(), snap, sessionStorage) : store.del(snapKey(), sessionStorage);

function clearStagingVisuals() {
  document.documentElement.classList.remove('craft-ab-staging');
  for (const c of allCells()) c.removeAttribute('data-craft-ab');
}

function syncStagingUI(refreshPresets = true) {
  if (!staging) {
    clearStagingVisuals();
    stagingBar.hide();
    return;
  }
  document.documentElement.classList.add('craft-ab-staging');
  const cells = allCells();
  let scopeTok = 0, totalTok = 0;
  for (const c of cells) {
    const id = cellId(c);
    const inc = staging.scopeIds.has(id);
    c.toggleAttribute('data-craft-ab', inc);
    const t = cellTokens(c);
    totalTok += t;
    if (inc) scopeTok += t;
  }
  const b = stagingBar.show();
  if (!stagingWired) {
    stagingWired = true;
    on(b.cancel, 'click', () => cancelStaging(), sig);
    on(b.run, 'click', () => applyAndRun(), sig);
    on(b.perm, 'click', () => applyPermanent(), sig);
    on(b.save, 'click', async () => {
      const name = await askCtxDialog({title: 'Save current context selection as preset', okLabel: 'Save'});
      if (name && savePreset(name, [...staging.scopeIds])) {
        refreshPresetDropdown();
        notify(`Saved preset "${name}".`, 'success');
      }
    }, sig);
    on(b.preset, 'change', () => {
      const name = b.preset.value;
      if (!name) return;
      const presets = loadPresets();
      if (presets[name]) {
        staging.scopeIds = new Set(presets[name]);
        staging.label = `Preset: ${name}`;
        syncStagingUI(false);
      }
      b.preset.value = '';
    }, sig);
  }
  b.summary.textContent = `${staging.label}: ${staging.scopeIds.size} ${staging.scopeIds.size === 1 ? 'cell' : 'cells'} · ~${fmtTok(scopeTok)} / ${fmtTok(totalTok)} tokens · Click / Shift+Click cells · Esc to cancel`;
  if (refreshPresets) refreshPresetDropdown();
}

function refreshPresetDropdown() {
  const b = stagingBar.current;
  if (!b?.preset) return;
  const presets = loadPresets();
  b.preset.replaceChildren(
    el('option', {value: ''}, 'Presets…'),
    ...Object.keys(presets).sort().map(n => el('option', {value: n}, `${n} (${presets[n].length})`))
  );
}

function enterStaging(ids, label = 'All-But') {
  const scopeIds = new Set(ids.map(normId).filter(Boolean));
  const preHiddenIds = new Set(allCells().filter(isHiddenFromAI).map(cellId));
  staging = {scopeIds, preHiddenIds, label, applying: false, running: false};
  writeSnapshot({kid: kid(), preHiddenIds: [...preHiddenIds], scopeIds: [...scopeIds], label, applied: false, ts: Date.now()});
  syncStagingUI();
}

function cancelStaging() {
  if (!staging) return;
  staging = null; writeSnapshot(null); syncStagingUI();
}

async function applyPermanent(ids = null) {
  const scope = new Set((ids || (staging ? [...staging.scopeIds] : [])).map(normId));
  if (!scope.size) return;
  staging = null; writeSnapshot(null); syncStagingUI();
  await setHidden(allCells(), c => !scope.has(cellId(c)));
  updateMeter();
}

async function restoreFromSnapshot(snap = null) {
  const s = snap || readSnapshot();
  if (!s) return;
  const preHidden = new Set((s.preHiddenIds || []).map(normId));
  await setHidden(allCells(), c => preHidden.has(cellId(c)));
  writeSnapshot(null); setRecoverVisible(false); staging = null;
  syncStagingUI(); updateMeter();
}

function watchRunCompletion(snap) {
  if (restoreWatch) { restoreWatch(); restoreWatch = null; }
  let sawBusy = false, idleTicks = 0, done = false;
  const cleanup = () => {
    if (done) return;
    done = true; clearInterval(timer); offStop?.(); offReq?.(); restoreWatch = null;
  };
  const finish = async () => { if (!done) { cleanup(); await restoreFromSnapshot(snap); } };
  const isRunning = () => !!qs(SOLVEIT.sel.running);
  const offReq = sv.listen('run', () => { sawBusy = true; });
  const timer = setInterval(() => {
    if (isRunning()) { sawBusy = true; idleTicks = 0; return; }
    idleTicks++;
    if (sawBusy && idleTicks >= 3) finish();
    else if (!sawBusy && idleTicks >= 25) { cleanup(); checkRecoveryBanner(); }
  }, 400);
  const offStop = on(window, 'keydown', e => {
    if (e.shiftKey && e.key.toLowerCase() === 's' && !typingBlocked()) setTimeout(finish, 300);
  }, {capture: true, signal: ac.signal});
  restoreWatch = cleanup;
}

async function applyDiffForOneShot() {
  if (!staging || staging.applying) return null;
  staging.applying = true;
  const snap = {kid: kid(), preHiddenIds: [...staging.preHiddenIds], scopeIds: [...staging.scopeIds], label: staging.label, applied: true, ts: Date.now()};
  writeSnapshot(snap);
  const scope = staging.scopeIds;
  await setHidden(allCells(), c => !scope.has(cellId(c)));
  staging.running = true;
  clearStagingVisuals(); stagingBar.hide(); staging = null; updateMeter();
  return snap;
}

async function applyAndRun(promptCellId = null) {
  if (!staging) return;
  const targetId = normId(promptCellId) || [...staging.scopeIds].reverse().find(id => cellMtype(getCellEl(id)) === 'prompt') || [...staging.scopeIds].at(-1);
  const snap = await applyDiffForOneShot();
  if (!snap) return;
  if (targetId && getCellEl(targetId)) await CORE.runCellCmd({id: targetId, cmd: 'run', tag: 'craftContext'});
  watchRunCompletion(snap);
}

function setRecoverVisible(vis) {
  document.documentElement.classList.toggle('craft-ab-recover-open', !!vis);
  if (!vis) recoverBar.hide();
}

function checkRecoveryBanner() {
  const snap = readSnapshot();
  if (!snap || !snap.applied || staging) { setRecoverVisible(false); return; }
  const b = recoverBar.show();
  document.documentElement.classList.add('craft-ab-recover-open');
  if (!recoverWired) {
    recoverWired = true;
    on(b.restore, 'click', () => restoreFromSnapshot(), sig);
    on(b.dismiss, 'click', () => { writeSnapshot(null); setRecoverVisible(false); }, sig);
  }
}

let lastStagedCell = null;
/* Intercept clicks in staging mode to toggle cell inclusion (Shift+Click toggles range), and Esc to cancel */
on(document, 'click', e => {
  if (!staging) return;
  if (stagingBar?.root?.contains(e.target) || e.target.closest?.('dialog[open], .craft-ui')) return;
  const cell = e.target.closest?.(SOLVEIT.sel.cellWithId);
  if (!cell) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  const id = cellId(cell), nextInc = !staging.scopeIds.has(id);
  if (e.shiftKey && lastStagedCell?.isConnected) {
    const cells = allCells();
    const a = cells.indexOf(lastStagedCell), bIdx = cells.indexOf(cell);
    if (a >= 0 && bIdx >= 0) {
      const [lo, hi] = a < bIdx ? [a, bIdx] : [bIdx, a];
      for (let i = lo; i <= hi; i++) {
        const cid = cellId(cells[i]);
        if (nextInc) staging.scopeIds.add(cid);
        else staging.scopeIds.delete(cid);
      }
      lastStagedCell = cell;
      syncStagingUI(false);
      return;
    }
  }
  if (nextInc) staging.scopeIds.add(id);
  else staging.scopeIds.delete(id);
  lastStagedCell = cell;
  syncStagingUI(false);
}, cap);

on(window, 'keydown', e => {
  if (!staging) return;
  if (e.key === 'Escape' && !e.isComposing) {
    e.preventDefault();
    e.stopImmediatePropagation();
    cancelStaging();
  }
}, cap);

/* Intercept Mod+Enter on prompt cells while staging so running triggers All-But */
on(window, 'keydown', e => {
  if (!staging || staging.applying || e.isComposing) return;
  if (!(isMac ? e.metaKey : e.ctrlKey) || e.key !== 'Enter' || e.shiftKey || e.altKey) return;
  const cell = document.activeElement?.closest?.(SOLVEIT.sel.cellWithId) || primaryCell();
  const id = cell ? cellId(cell) : '';
  if (id && cellMtype(cell) === 'prompt') {
    e.preventDefault();
    e.stopImmediatePropagation();
    staging.scopeIds.add(id);
    applyAndRun(id);
  }
}, cap);

/* ── Context Lenses (1.2) ──────────────────────────────────────────── */
const lensAllBut = (cell = primaryCell()) => {
  const sel = selectedCells();
  const targets = sel.length > 1 ? sel : (cell ? [cell] : []);
  if (!targets.length) return notifyErr('Select a cell first for All-But.', 'craftContext');
  enterStaging(targets.map(cellId), 'All-But');
};

const lensHeadingSection = (cell = primaryCell()) => {
  const target = cell || primaryCell();
  if (!target) return notifyErr('Select a cell first.', 'craftContext');
  const sec = getSectionCells(target);
  enterStaging(sec.map(cellId), 'Section Lens');
};

const lensPinnedPlus = (cell = primaryCell()) => {
  const ids = allCells().filter(isPinned).map(cellId);
  if (cell) ids.push(cellId(cell));
  if (!ids.length) return notifyErr('No pinned or selected cells found.', 'craftContext');
  enterStaging(ids, 'Pinned + Cell');
};

const lensCodeAndErrors = () => {
  const ids = allCells().filter(c => cellMtype(c) === 'code' || hasTraceback(c)).map(cellId);
  if (!ids.length) return notifyErr('No code or traceback cells found.', 'craftContext');
  enterStaging(ids, 'Code + Errors');
};

const lensLastN = async (n = null) => {
  let count = n;
  if (count == null) {
    const raw = await askCtxDialog({title: 'Include last N cells in context', value: '5', okLabel: 'Stage'});
    if (raw == null) return;
    count = Math.max(1, parseInt(raw, 10) || 5);
  }
  const cells = allCells().slice(-count);
  if (!cells.length) return;
  enterStaging(cells.map(cellId), `Last ${cells.length}`);
};

/* #850ecdad */
/* ── Context Budget Meter (1.4) & Heat Strip ───────────────────────── */
let meter = null;
let heatEnabled = store.get(HEAT_KEY, '0') === '1';

function mountMeter() {
  if (!meter) {
    meter = mountTpl('ctx_meter', {refs: true});
    on(meter.root, 'click', e => { e.preventDefault(); e.stopPropagation(); openPreview(); }, sig);
  }
  const nav = qs('header.notebook-header');
  if (nav && !nav.contains(meter.root)) {
    const right = nav.querySelector('.right, .controls, :scope > div:last-child') || nav;
    right.prepend(meter.root);
  } else if (!nav && !meter.root.isConnected && document.body) {
    document.body.append(meter.root);
  }
}

function updateMeter() {
  mountMeter();
  const cells = allCells();
  let activeTok = 0, hiddenTok = 0;
  const cellList = [];
  for (const c of cells) {
    const t = cellTokens(c);
    const hid = isHiddenFromAI(c);
    if (hid) hiddenTok += t;
    else activeTok += t;
    cellList.push({c, t, hid});
  }
  if (meter?.val) {
    const nextTxt = `~${fmtTok(activeTok)} tok`;
    if (meter.val.textContent !== nextTxt) meter.val.textContent = nextTxt;
    const lvl = activeTok >= 120000 ? 'high' : activeTok >= 50000 ? 'warn' : 'ok';
    if (meter.root.dataset.level !== lvl) meter.root.dataset.level = lvl;
    const nextTitle = `Active AI context: ~${activeTok.toLocaleString()} tokens (${hiddenTok.toLocaleString()} hidden) · Click to preview`;
    if (meter.root.title !== nextTitle) meter.root.title = nextTitle;
  }
  if (document.documentElement.classList.contains('craft-ctx-heat-on') !== heatEnabled) {
    document.documentElement.classList.toggle('craft-ctx-heat-on', heatEnabled);
  }
  for (const {c, t, hid} of cellList) {
    if (heatEnabled && !hid && activeTok > 0) {
      const share = Math.min(1, t / Math.max(activeTok, 1));
      const heatVal = (0.12 + share * 0.88).toFixed(2);
      if (c.style.getPropertyValue('--craft-heat') !== heatVal) c.style.setProperty('--craft-heat', heatVal);
      if (!c.classList.contains('craft-ctx-heat-cell')) c.classList.add('craft-ctx-heat-cell');
    } else {
      if (c.classList.contains('craft-ctx-heat-cell')) c.classList.remove('craft-ctx-heat-cell');
      if (c.style.getPropertyValue('--craft-heat')) c.style.removeProperty('--craft-heat');
    }
  }
}

/* ── "What the AI Sees" Preview Modal (1.5) ────────────────────────── */
let prevModal = null;

function renderPreview() {
  if (!prevModal) return;
  const cells = allCells();
  let activeTok = 0, includedCount = 0;
  const rows = cells.map((c, idx) => {
    const hid = isHiddenFromAI(c);
    const pin = isPinned(c);
    const tok = cellTokens(c);
    if (!hid) { activeTok += tok; includedCount++; }
    const mtype = cellMtype(c);
    const snippet = (c.querySelector(`${SOLVEIT.sel.cardIn} ${SOLVEIT.sel.msgContent}`)?.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 90) || '(empty)';
    return el('div', {cls: `craft-ctx-prev-row${hid ? ' is-hidden' : ''}${pin ? ' is-pinned' : ''}`},
      el('span', {cls: 'craft-ctx-prev-idx'}, `#${idx + 1}`),
      el('span', {cls: `craft-ctx-prev-type type-${mtype}`}, mtype),
      pin ? el('span', {cls: 'craft-ctx-prev-pin', title: 'Pinned'}, '📌') : null,
      el('span', {cls: 'craft-ctx-prev-snip'}, snippet),
      el('span', {cls: 'craft-ctx-prev-tok'}, `~${fmtTok(tok)}`),
      el('button', {
        type: 'button', secondary: true, 'data-size': 'xs', cls: 'craft-ctx-prev-tog',
        onClick: async () => { await setHiddenFromAI(c, !hid); renderPreview(); updateMeter(); },
      }, hid ? 'Include' : 'Hide'),
    );
  });
  prevModal.total.textContent = `${includedCount}/${cells.length} cells · ~${activeTok.toLocaleString()} tokens`;
  prevModal.list.replaceChildren(...(rows.length ? rows : [el('div', {cls: 'craft-empty-state'}, 'No cells in dialog.')]));
}

function openPreview() {
  if (!prevModal) {
    prevModal = mountModal('ctx_preview_modal', {refs: true, signal: ac.signal});
    on(prevModal.done, 'click', () => prevModal.close(), sig);
    on(prevModal.heat, 'click', () => {
      heatEnabled = !heatEnabled;
      store.set(HEAT_KEY, heatEnabled ? '1' : '0');
      updateMeter();
    }, sig);
    on(prevModal.savePreset, 'click', async () => {
      const ids = allCells().filter(c => !isHiddenFromAI(c)).map(cellId);
      const name = await askCtxDialog({title: 'Save currently included cells as preset', okLabel: 'Save'});
      if (name && savePreset(name, ids)) { refreshPresetDropdown(); notify(`Saved preset "${name}".`, 'success'); }
    }, sig);
  }
  renderPreview();
  prevModal.open();
}

/* ── Traceback Quick-Fix (1.6) ─────────────────────────────────────── */
async function askAiAboutTraceback(codeCell) {
  if (!codeCell) return;
  const codeId = cellId(codeCell);
  const before = new Set(allCells().map(cellId));
  const promptText = 'Explain and fix the traceback error in the code cell above.';
  try {
    await addCell({msgid: codeId, position: 'after', content: promptText, msgType: 'prompt'});
  } catch (err) {
    notifyErr('Could not insert prompt cell below traceback.', 'craftContext');
    return;
  }
  const newCell = await waitForNewCell(before, 3000);
  if (!newCell) return;
  const newId = cellId(newCell);
  enterStaging([codeId, newId], 'Traceback Fix');
  newCell.scrollIntoView({block: 'nearest'});
}

function syncTracebackButtons(cells = allCells()) {
  for (const cell of cells) {
    const out = cell.querySelector(SOLVEIT.sel.cardOut);
    if (!out || !hasTraceback(cell) || out.querySelector(':scope > .craft-tb-fix-btn')) continue;
    const btn = mountTpl('ctx_tb_fix_btn');
    on(btn, 'click', e => {
      e.preventDefault(); e.stopPropagation();
      askAiAboutTraceback(cell);
    }, sig);
    out.prepend(btn);
  }
}

/* #d22c0165 */
/* ── Action Menu & Hotkey Registration ─────────────────────────────── */
const offMenu = window.craftActionMenus?.registerProvider?.(ctx => {
  if (ctx.isOutput || !ctx.cell) return [];
  return [
    {header: 'Context Control'},
    {label: 'All-But this cell (one-shot)', onClick: () => lensAllBut(ctx.cell)},
    {label: 'Lens: This heading section', onClick: () => lensHeadingSection(ctx.cell)},
    {label: 'Lens: Pinned + this cell', onClick: () => lensPinnedPlus(ctx.cell)},
    {label: 'Lens: Code + errors only', onClick: () => lensCodeAndErrors()},
  ];
});

const reg = spec => window.__hotkeyRegister?.(spec);
reg({id: 'ctx-all-but', label: 'All-But this cell (one-shot minimal context)', group: 'CRAFT · Context', combo: '', handler: () => { lensAllBut(); return true; }});
reg({id: 'ctx-lens-section', label: 'Context Lens: This heading section only', group: 'CRAFT · Context', combo: '', handler: () => { lensHeadingSection(); return true; }});
reg({id: 'ctx-lens-pinned', label: 'Context Lens: Pinned cells + this cell', group: 'CRAFT · Context', combo: '', handler: () => { lensPinnedPlus(); return true; }});
reg({id: 'ctx-lens-code-err', label: 'Context Lens: Code cells + error outputs only', group: 'CRAFT · Context', combo: '', handler: () => { lensCodeAndErrors(); return true; }});
reg({id: 'ctx-lens-last-n', label: 'Context Lens: Last N cells', group: 'CRAFT · Context', combo: '', handler: () => { lensLastN(); return true; }});
reg({id: 'ctx-preview', label: 'What the AI sees (context preview)', group: 'CRAFT · Context', combo: '', handler: () => { openPreview(); return true; }});
reg({id: 'ctx-heat-toggle', label: 'Toggle context token heat strip', group: 'CRAFT · Context', combo: '', handler: () => { heatEnabled = !heatEnabled; store.set(HEAT_KEY, heatEnabled ? '1' : '0'); updateMeter(); return true; }});
const withPickedPreset = (title, okLabel, fn) => {
  const presets = loadPresets(), names = Object.keys(presets).sort();
  if (!names.length) return (notifyErr('No saved presets for this dialog.', 'craftContext'), true);
  askCtxDialog({title, choices: names, okLabel}).then(pick => { if (pick && presets[pick]) fn(pick, presets[pick]); });
  return true;
};
reg({id: 'ctx-preset-save', label: 'Save context preset (visible cells)', group: 'CRAFT · Context', combo: '', handler: () => {
  const ids = (staging ? [...staging.scopeIds] : allCells().filter(c => !isHiddenFromAI(c)).map(cellId));
  askCtxDialog({title: 'Save context preset', okLabel: 'Save'}).then(name => {
    if (name && savePreset(name, ids)) { refreshPresetDropdown(); notify(`Saved preset "${name}".`, 'success'); }
  });
  return true;
}});
reg({id: 'ctx-preset-load', label: 'Load context preset (one-shot All-But)', group: 'CRAFT · Context', combo: '', handler: () => withPickedPreset('Stage context preset (All-But)', 'Stage', (k, ids) => enterStaging(ids, `Preset: ${k}`))});
reg({id: 'ctx-preset-apply', label: 'Apply context preset permanently', group: 'CRAFT · Context', combo: '', handler: () => withPickedPreset('Apply context preset permanently', 'Apply', (_, ids) => applyPermanent(ids))});
reg({id: 'ctx-preset-del', label: 'Delete context preset', group: 'CRAFT · Context', combo: '', handler: () => withPickedPreset('Delete context preset', 'Delete', k => { if (deletePreset(k)) { refreshPresetDropdown(); notify(`Deleted preset "${k}".`, 'success'); } })});

const offCells = onCells(cells => { syncTracebackButtons(cells); if (staging) syncStagingUI(false); }, {attrs: ['class']});
const offMeter = onDomChange(updateMeter, {inDialog: true, attrs: ['class'], delay: 200});

updateMeter(); syncTracebackButtons(); checkRecoveryBanner();

window.craftContext = {
  allCells, isHiddenFromAI, isPinned, cellTokens, parseTokenNum, fmtTok, setHiddenFromAI, setHidden, getSectionCells,
  stageScope: enterStaging, cancelStaging, applyPermanent, restoreFromSnapshot,
  lensAllBut, lensHeadingSection, lensPinnedPlus, lensCodeAndErrors, lensLastN,
  loadPresets, savePreset, deletePreset, openPreview, updateMeter, askAiAboutTraceback,
  disable() {
    ac.abort(); offCells?.(); offMeter?.(); offMenu?.(); restoreWatch?.();
    clearStagingVisuals(); document.documentElement.classList.remove('craft-ab-recover-open');
    stagingBar.destroy(); recoverBar.destroy(); meter?.root?.remove(); prevModal?.destroy?.(); promptModal?.destroy?.();
    qsa('.craft-tb-fix-btn').forEach(b => b.remove());
    qsa('.craft-ctx-heat-cell').forEach(c => { c.classList.remove('craft-ctx-heat-cell'); c.style.removeProperty('--craft-heat'); });
    delete window.craftContext;
  },
};
})();

/* %% ship/craft/14_font_settings.ipynb #6c6c311e */
(() => {
  window.craftFonts?.disable?.();
  const CORE = window.__craftCMCore;
  if (!CORE || !CORE.features.init('font-settings', 'Font Settings', 'Per-cell-type font family, size, line-height, and weight')) return;
  const {store} = CORE;
  const STORE_KEY = 'craft-font-settings-v1';
  // Apply persisted font CSS variables immediately without loading modal code
  const saved = store.json(STORE_KEY, null);
  if (saved && typeof saved === 'object') {
    const root = document.documentElement.style;
    for (const k of ['prompt', 'response', 'note', 'code', 'raw']) {
      const c = saved[k];
      if (!c) continue;
      if (c.family) root.setProperty(`--craft-font-${k}-family`, c.family);
      if (c.size != null) root.setProperty(`--craft-font-${k}-size`, `${c.size}px`);
      if (c.lh != null) root.setProperty(`--craft-font-${k}-lh`, String(c.lh));
      if (c.weight != null) root.setProperty(`--craft-font-${k}-weight`, String(c.weight));
    }
    if (saved.code) {
      if (saved.code.size != null) root.setProperty('--craft-code', `${saved.code.size}px`);
      if (saved.code.lh != null) root.setProperty('--craft-code-lh', String(saved.code.lh));
      if (saved.code.family) root.setProperty('--craft-code-family', saved.code.family);
    }
  }
  const load = () => CORE.loadAsset('craft_fonts.js', 'craftFonts');
  window.__hotkeyRegister?.({id: 'craft-font-settings', label: 'Font settings (by cell type)', group: 'CRAFT · Appearance', combo: '', handler: () => { load().then(api => api?.open?.()); return true; }});
  window.__hotkeyRegister?.({id: 'craft-font-reset', label: 'Reset font settings to defaults', group: 'CRAFT · Appearance', combo: '', handler: () => { load().then(api => api?.reset?.()); return true; }});
  window.craftFonts = {
    open: () => load().then(api => api?.open?.()),
    reset: () => load().then(api => api?.reset?.()),
    get: () => load().then(api => api?.get?.()),
    apply: cfg => load().then(api => api?.apply?.(cfg)),
    snippet: () => load().then(api => api?.snippet?.()),
    disable() { delete window.craftFonts; },
  };
})();

/* %% ship/craft/15_structural_ops.ipynb #c190c6dc */
window.__craftTpl = Object.assign(window.__craftTpl || {}, {"struct_batch_bar": "<div id=\"craft-batch-bar\" class=\"craft-ui\" role=\"toolbar\" aria-label=\"Multi-cell batch actions\"><span class=\"craft-batch-count\" data-ref=\"count\">0 selected</span><button data-act=\"run\" type=\"button\" secondary data-size=\"xs\">Run</button><button data-act=\"copy\" type=\"button\" secondary data-size=\"xs\">Copy</button><select aria-label=\"Change selected cell types\" data-ref=\"typeSel\" class=\"craft-ab-preset craft-batch-type\"><option value=\"\">Type…</option><option value=\"code\">Code</option><option value=\"note\">Note</option><option value=\"prompt\">Prompt</option><option value=\"raw\">Raw</option></select><button data-act=\"allbut\" type=\"button\" secondary data-size=\"xs\">All-But</button><button data-act=\"omit\" type=\"button\" secondary data-size=\"xs\">Omit</button><button data-act=\"hide\" type=\"button\" secondary data-size=\"xs\">Hide AI</button><button data-act=\"partition\" type=\"button\" secondary data-size=\"xs\">Partition</button><button data-act=\"merge\" data-ref=\"mergeBtn\" type=\"button\" secondary data-size=\"xs\">Merge</button><button data-act=\"up\" aria-label=\"Move selection up\" type=\"button\" secondary data-size=\"xs\" title=\"Move up (Alt+Up)\">↑</button><button data-act=\"down\" aria-label=\"Move selection down\" type=\"button\" secondary data-size=\"xs\" title=\"Move down (Alt+Down)\">↓</button><button data-act=\"send\" type=\"button\" secondary data-size=\"xs\">Send to…</button><button data-act=\"delete\" data-ref=\"delBtn\" type=\"button\" danger data-size=\"xs\">Delete</button><button type=\"button\" data-act=\"clear\" aria-label=\"Clear selection\" class=\"craft-modal-x craft-batch-x\" title=\"Clear selection\">×</button></div>", "struct_partition_modal": "<dialog aria-label=\"Partition Dialog\" id=\"craft-partition-modal\" class=\"craft-ui craft-overlay\"><div stack card class=\"craft-card craft-part-card\"><div class=\"craft-modal-head\"><strong>Partition Dialog</strong><button aria-label=\"Close\" data-ref=\"close\" type=\"button\" quiet class=\"craft-modal-x\">×</button></div><div class=\"craft-part-body\"><div class=\"craft-ctx-prev-note\">Note: Each Solveit dialog owns its own kernel (kid). The newly created dialog will start with a fresh kernel state.</div><div class=\"craft-part-modes\" data-ref=\"modes\"><label class=\"craft-part-opt\"><input type=\"radio\" name=\"craft-part-mode\" value=\"split\" checked><span> Split here — keep cells above, move cut &amp; below to new dialog</span></label><label class=\"craft-part-opt\"><input type=\"radio\" name=\"craft-part-mode\" value=\"fork\"><span> Fork from here — duplicate dialog and drop everything below cut</span></label><label class=\"craft-part-opt\"><input type=\"radio\" name=\"craft-part-mode\" value=\"extract\"><span> Extract selection — copy or move selected cells to new dialog</span></label></div><div class=\"craft-part-field\"><label class=\"craft-part-lbl\">New dialog name</label><input placeholder=\"new_dialog.ipynb\" data-ref=\"name\" type=\"text\"></div><div class=\"craft-part-extra\" data-ref=\"extractOpts\"><label class=\"craft-part-opt craft-part-move-opt\"><input type=\"checkbox\" data-ref=\"moveSel\"><span> Remove extracted cells from current dialog (move)</span></label><label class=\"craft-part-opt craft-part-link-opt\"><input type=\"checkbox\" data-ref=\"leaveLink\" checked><span> Leave a note with a link to the new dialog</span></label></div></div><div class=\"craft-modal-foot\"><button data-ref=\"cancel\" type=\"button\" secondary data-size=\"xs\">Cancel</button><button data-ref=\"go\" type=\"button\" data-size=\"xs\">Create dialog</button></div></div></dialog>", "struct_send_modal": "<dialog aria-label=\"Send cells to another dialog\" id=\"craft-send-dialog-modal\" class=\"craft-ui craft-overlay\"><div stack card class=\"craft-card craft-part-card\"><div class=\"craft-modal-head\"><strong>Send Cell(s) to Another Dialog</strong><button aria-label=\"Close\" data-ref=\"close\" type=\"button\" quiet class=\"craft-modal-x\">×</button></div><div class=\"craft-part-body\"><input placeholder=\"Filter dialogs…\" data-ref=\"filter\" type=\"text\"><label class=\"craft-part-opt\"><input type=\"checkbox\" data-ref=\"moveFlag\"><span> Move (delete from current dialog after copying)</span></label><div class=\"craft-send-list\" data-ref=\"list\"></div></div><div class=\"craft-modal-foot\"><button data-ref=\"cancel\" type=\"button\" secondary data-size=\"xs\">Cancel</button></div></div></dialog>"});

/* %% ship/craft/15_structural_ops.ipynb #bec07fa5 */
(() => { /* iife:craftStruct */
/* #bec07fa5 */
/* ── 2.2 Merge Cells ───────────────────────────────────────────────── */
function canMerge(cells = selectedCells(), all = allCells(), typeOf = cellMtype) {
  if (cells.length < 2) return false;
  const idxs = cells.map(c => all.indexOf(c));
  if (idxs.some(i => i < 0)) return false;
  for (let i = 1; i < idxs.length; i++) if (idxs[i] !== idxs[i - 1] + 1) return false;
  const t0 = typeOf(cells[0]);
  return cells.every(c => typeOf(c) === t0);
}

/* #f52d5c1c */
window.craftStruct?.disable?.();
if (!document.querySelector('main.notebook')) return;

const CORE = window.__craftCMCore;
if (!CORE || !CORE.features.init('structural-ops', 'Structural Ops', 'Batch bar, Merge, Partition, Send to Dialog, Reorder')) return;
const {
  el, qsa, on, store, mountTpl, mountModal, onCells, SOLVEIT,
  notify, notifyErr, normId, cellId, typingBlocked,
  allCells, selectedCells, clearSelection, primaryCell, cellMtype, deleteCellEl,
  sv, addCell, getSource, saveInputContents, fetchJson, mountBar,
} = CORE;
const ac = new AbortController(), sig = {signal: ac.signal}, cap = {capture: true, signal: ac.signal};
const DRAG_MOD_KEY = 'craft-reorder-mod'; // 'alt' (default) | 'hyper'

async function commitEditors() {
  if (window.craftC2?.active?.()) await window.craftC2.exit();
  if (window.craftMd?.active?.()) await window.craftMd.exit();
}


async function loadDialogRawSources() {
  const nb = await fetchDialogNb(currentDlgPath());
  const map = new Map();
  for (const c of nb?.cells || []) {
    const cid = normId(c?.id || '');
    if (!cid) continue;
    map.set(cid, Array.isArray(c.source) ? c.source.join('') : String(c.source ?? ''));
  }
  return map;
}

async function deleteCells(cells) {
  const ids = cells.map(cellId).filter(Boolean);
  if (!ids.length) return true;
  try { await sv.messages({op: 'delete', ids}); return true; }
  catch {
    let ok = true;
    for (let i = cells.length - 1; i >= 0; i--) if (!await deleteCellEl(cells[i], {tag: 'craftStruct'})) ok = false;
    return ok;
  }
}

async function mergeSelectedCells(cells = selectedCells()) {
  if (!canMerge(cells)) { notifyErr('Select 2 or more consecutive cells of the same type to merge.', 'craftStruct'); return false; }
  await commitEditors();
  const isPrompt = cellMtype(cells[0]) === 'prompt';
  let rawMap = null;
  const parts = [], outParts = [];
  for (const c of cells) {
    const id = cellId(c);
    let txt = getSource(id);
    if (txt === null) { rawMap ||= await loadDialogRawSources(); if (rawMap.has(id)) txt = rawMap.get(id); }
    if (txt === null) { notifyErr('Could not read raw source for one or more cells; save or open them before merging.', 'craftStruct'); return false; }
    parts.push(txt);
    if (isPrompt) {
      const outTxt = (getSource(id, 'out') ?? (c.querySelector(SOLVEIT.sel.cardOut)?.textContent || '')).trim();
      if (outTxt) outParts.push(outTxt);
    }
  }
  const firstId = cellId(cells[0]);
  try {
    if (!await saveInputContents({id: firstId, content: parts.join('\n\n'), tag: 'craftStruct'})) throw new Error('save failed');
    if (isPrompt && outParts.length) await saveInputContents({id: firstId, content: outParts.join('\n\n---\n\n'), part: 'out', tag: 'craftStruct'});
    await deleteCells(cells.slice(1));
    notify(`Merged ${cells.length} cells.`, 'success');
    return true;
  } catch (err) {
    notifyErr('Could not merge cells.', 'craftStruct'); console.error('craftStruct: merge failed', err); return false;
  }
}

/* ── .ipynb helpers for Partition (2.1) & Send-to-Dialog (2.6) ─────── */
function currentDlgPath() {
  const ctx = window.solveitFileTree?.getCurrentContext?.();
  if (ctx?.dlgPath) return ctx.dlgPath;
  const name = new URL(location.href).searchParams.get('name');
  return name ? (name.endsWith('.ipynb') ? name : `${name}.ipynb`) : null;
}

const parentDirOf = p => { const parts = String(p || '').replace(/^\/+/, '').split('/').filter(Boolean); parts.pop(); return parts.length ? parts.join('/') : '.'; };
const staticUrl = relPath => '/static/' + String(relPath || '').replace(/^\/+/, '').split('/').map(encodeURIComponent).join('/');
const contentsUrl = relPath => `${SOLVEIT.api.rustyContents}/${String(relPath || '').replace(/^\/+/, '').split('/').filter(Boolean).map(encodeURIComponent).join('/')}`;
const joinDlgPath = (folder, filename) => { const f = filename.endsWith('.ipynb') ? filename : `${filename}.ipynb`; return folder && folder !== '.' ? `${folder}/${f}` : f; };

function domCellToNbCell(cell) {
  const mtype = cellMtype(cell), id = cellId(cell);
  const src = getSource(id) ?? (cell.querySelector(`${SOLVEIT.sel.cardIn} ${SOLVEIT.sel.msgContent}`)?.textContent || '').trim();
  if (mtype === 'prompt') {
    const reply = (getSource(id, 'out') ?? (cell.querySelector(SOLVEIT.sel.cardOut)?.textContent || '')).trim();
    return {cell_type: 'code', id, metadata: {solveit_ai: true}, execution_count: null, source: (`%%prompt\n${src}`).split(/(?<=\n)/),
      outputs: reply ? [{output_type: 'display_data', data: {'text/markdown': reply.split(/(?<=\n)/)}, metadata: {}}] : []};
  }
  return {cell_type: mtype === 'code' ? 'code' : (mtype === 'raw' ? 'raw' : 'markdown'), id, metadata: {}, source: src.split(/(?<=\n)/),
    ...(mtype === 'code' ? {execution_count: null, outputs: []} : {})};
}

async function dialogExists(folder, filename) {
  try { return (await fetch(`${contentsUrl(joinDlgPath(folder, filename))}?content=0`, {credentials: 'same-origin', cache: 'no-store'})).ok; }
  catch { return false; }
}

async function fetchDialogNb(relPath) {
  if (!relPath) return null;
  try {
    const d = await fetchJson(`${contentsUrl(relPath)}?content=1`, {method: 'GET'}).catch(() => null);
    if (d?.content) return typeof d.content === 'string' ? JSON.parse(d.content) : d.content;
    const r = await fetch(staticUrl(relPath), {credentials: 'same-origin', cache: 'no-store'});
    return r.ok ? await r.json() : null;
  } catch { return null; }
}

async function uploadDialogNb(folder, filename, nbObj) {
  const relPath = joinDlgPath(folder, filename);
  await fetchJson(contentsUrl(relPath), {method: 'PUT', body: {type: 'file', format: 'text', content: JSON.stringify(nbObj, null, 1)}});
  window.solveitFileTree?.refresh?.();
  return relPath;
}

/* #dbeba606 */
/* ── 2.1 Partition Dialog Modal ────────────────────────────────────── */
let partModal = null, partTargetCells = [];

async function executePartition({mode, name, moveSel, leaveLink, allowOverwrite = false}) {
  const cleanName = String(name || '').trim().replace(/\.ipynb$/i, '');
  if (!cleanName) return notifyErr('Enter a name for the new dialog.', 'craftStruct');
  await commitEditors();
  const dlgPath = currentDlgPath();
  const folder = parentDirOf(dlgPath);
  const baseNb = (await fetchDialogNb(dlgPath)) || {cells: allCells().map(domCellToNbCell), metadata: {}, nbformat: 4, nbformat_minor: 5};
  const all = allCells();
  const cutCell = partTargetCells[0] || primaryCell() || all[0];
  const cutIdx = Math.max(0, all.indexOf(cutCell));
  const findNbCells = domList => {
    const ids = new Set(domList.map(cellId)), matched = (baseNb.cells || []).filter(c => ids.has(normId(c.id)));
    return matched.length ? matched : domList.map(domCellToNbCell);
  };
  let newCells = [], toDelete = [];
  if (mode === 'split') { const below = all.slice(cutIdx); newCells = findNbCells(below); toDelete = below; }
  else if (mode === 'fork') newCells = findNbCells(all.slice(0, cutIdx + 1));
  else { const chosen = partTargetCells.length ? partTargetCells : [cutCell]; newCells = findNbCells(chosen); if (moveSel) toDelete = chosen; }
  if (!allowOverwrite && await dialogExists(folder, cleanName)) return 'EXISTS';
  const delSet = new Set(toDelete);
  let linkAnchorId = '', linkPos = 'after';
  const wantLink = leaveLink && (mode === 'extract' || mode === 'split');
  if (wantLink) {
    const beforeSurv = all.slice(0, cutIdx + 1).reverse().find(c => !delSet.has(c)), afterSurv = all.slice(cutIdx + 1).find(c => !delSet.has(c));
    if (beforeSurv) { linkAnchorId = cellId(beforeSurv); linkPos = 'after'; }
    else if (afterSurv) { linkAnchorId = cellId(afterSurv); linkPos = 'before'; }
  }
  try {
    const newPath = await uploadDialogNb(folder, cleanName, {...baseNb, cells: newCells});
    if (toDelete.length) await deleteCells(toDelete);
    const dlgUrl = `/svelteit/dialog_?name=${encodeURIComponent(newPath.replace(/\.ipynb$/, ''))}`;
    if (wantLink) {
      const linkText = `> ${mode === 'split' ? 'Split' : 'Extracted'} ${newCells.length} cell(s) to [${cleanName}](${dlgUrl})`;
      await addCell({msgid: linkAnchorId, position: linkPos, content: linkText, msgType: 'note'});
    }
    notify(`Created dialog "${cleanName}" (${newCells.length} cells).`, {status: 'success', timeout: 6000});
    const toast = document.getElementById('craft-toasts')?.lastElementChild;
    if (toast) toast.insertBefore(el('a', {href: dlgUrl, target: '_blank', rel: 'noopener', cls: 'craft-toast-link'}, 'Open ↗'), toast.lastElementChild);
    return newPath;
  } catch (err) {
    notifyErr(`Partition failed: ${err.message || err}`, 'craftStruct');
    console.error('craftStruct: partition failed', err);
    return null;
  }
}

function openPartitionModal(cells = null) {
  partTargetCells = cells?.length ? cells : (selectedCells().length ? selectedCells() : [primaryCell()].filter(Boolean));
  if (!partTargetCells.length) return notifyErr('Select a cell first.', 'craftStruct');
  if (!partModal) {
    partModal = mountModal('struct_partition_modal', {refs: true, signal: ac.signal});
    on(partModal.cancel, 'click', () => partModal.close(), sig);
    const syncMode = () => { partModal.root.dataset.mode = partModal.modes.querySelector('input:checked')?.value || 'split'; };
    on(partModal.modes, 'change', syncMode, sig);
    on(partModal.name, 'input', () => { delete partModal.go.dataset.overwrite; partModal.go.textContent = 'Create dialog'; }, sig);
    on(partModal.go, 'click', async () => {
      const mode = partModal.modes.querySelector('input:checked')?.value || 'split';
      const allowOverwrite = partModal.go.dataset.overwrite === '1';
      const res = await executePartition({
        mode, name: partModal.name.value,
        moveSel: partModal.moveSel.checked, leaveLink: partModal.leaveLink.checked, allowOverwrite,
      });
      if (res === 'EXISTS') { partModal.go.dataset.overwrite = '1'; partModal.go.textContent = 'Overwrite existing?'; return; }
      if (res) partModal.close();
    }, sig);
  }
  delete partModal.go.dataset.overwrite;
  partModal.go.textContent = 'Create dialog';
  const dlgPath = currentDlgPath(), folder = parentDirOf(dlgPath);
  const base = (dlgPath || 'dialog').split('/').pop().replace(/\.ipynb$/, ''), defName = `${base}_part`;
  partModal.name.value = defName;
  if (partTargetCells.length > 1) { const rad = partModal.modes.querySelector('input[value="extract"]'); if (rad) rad.checked = true; }
  partModal.root.dataset.mode = partModal.modes.querySelector('input:checked')?.value || 'split';
  partModal.open();
  partModal.name.focus(); partModal.name.select();
  fetchJson(`${folder && folder !== '.' ? contentsUrl(folder) : SOLVEIT.api.rustyContents}?content=1`, {method: 'GET'}).then(data => {
    const names = new Set((data?.content || []).map(i => String(i?.name || '')));
    if (!names.has(`${defName}.ipynb`) || partModal.name.value !== defName) return;
    let n = 2; while (names.has(`${base}_part_${n}.ipynb`)) n++;
    partModal.name.value = `${base}_part_${n}`; partModal.name.select();
  }).catch(() => {});
}

/* ── 2.6 Send Cell(s) to Another Dialog ────────────────────────────── */
let sendModal = null, sendCells = [], sendEntries = [];
const freshCellId = () => (crypto.randomUUID?.().replace(/-/g, '') || (Math.random().toString(16).slice(2) + '00000000')).slice(0, 8);

async function listWorkspaceDialogs() {
  const fromTree = await window.solveitFileTree?.entries?.();
  if (Array.isArray(fromTree) && fromTree.length) return fromTree;
  const data = await fetchJson(`${SOLVEIT.api.rustyContents}?content=1`, {method: 'GET'}).catch(() => null);
  return (data?.content || []).filter(i => String(i?.name || '').endsWith('.ipynb')).map(i => ({kind: 'dialog', name: i.name.replace(/\.ipynb$/, ''), path: String(i.path || i.name).replace(/^\/+/, '')}));
}

async function sendCellsToTarget(targetNode, move) {
  await commitEditors();
  const srcPath = currentDlgPath();
  const srcNb = await fetchDialogNb(srcPath);
  const targetPath = targetNode.path.endsWith('.ipynb') ? targetNode.path : `${targetNode.path}.ipynb`;
  const ids = new Set(sendCells.map(cellId));
  const nbCells = srcNb?.cells?.filter(c => ids.has(normId(c.id))) || [];
  const rawList = nbCells.length ? nbCells : sendCells.map(domCellToNbCell);
  const toAppend = rawList.map(c => move ? c : {...c, id: freshCellId()});
  try {
    let appendedLive = false;
    const losslessLive = toAppend.every(c => !(c.outputs?.length) && Object.keys(c.metadata || {}).every(k => k === 'solveit_ai'));
    if (losslessLive) {
      try {
        const sessions = await fetchJson(SOLVEIT.api.rustySessions || '/rusty/api/sessions', {method: 'GET'});
        const cleanTarget = targetPath.replace(/^\/+/, '');
        if (Array.isArray(sessions) && sessions.some(s => String(s?.path || s?.notebook?.path || '').replace(/^\/+/, '') === cleanTarget)) {
          const ops = toAppend.map(c => ({
            op: 'add_msg',
            source: (Array.isArray(c.source) ? c.source.join('') : String(c.source || '')).replace(/^%%prompt\n/, ''),
            msg_type: c.metadata?.solveit_ai ? 'prompt' : (c.cell_type === 'markdown' ? 'note' : c.cell_type),
          }));
          await CORE.rustyCells({path: cleanTarget, method: 'POST', body: {ops}});
          appendedLive = true;
        }
      } catch {}
    }
    if (!appendedLive) {
      const targetNb = (await fetchDialogNb(targetPath)) || {cells: [], metadata: {}, nbformat: 4, nbformat_minor: 5};
      targetNb.cells = [...(targetNb.cells || []), ...toAppend];
      await uploadDialogNb(parentDirOf(targetPath), targetPath.split('/').pop(), targetNb);
    }
    if (move) await deleteCells(sendCells);
    notify(`${move ? 'Moved' : 'Copied'} ${toAppend.length} cell(s) to ${targetNode.name}.`, 'success');
  } catch (err) {
    notifyErr(`Could not send cells: ${err.message || err}`, 'craftStruct');
  }
}

function renderSendList(loading = false) {
  if (!sendModal) return;
  if (loading) { sendModal.list.replaceChildren(el('div', {cls: 'craft-empty-state'}, 'Loading dialogs…')); return; }
  const q = (sendModal.filter.value || '').trim().toLowerCase();
  const cur = currentDlgPath();
  const matches = sendEntries.filter(n => n.kind === 'dialog' && n.path !== cur && (!q || n.name.toLowerCase().includes(q) || n.path.toLowerCase().includes(q)));
  sendModal.list.replaceChildren(...(matches.length ? matches.slice(0, 50).map(n => el('button', {
    type: 'button', cls: 'craft-send-row',
    onClick: async () => {
      sendModal.close();
      await sendCellsToTarget(n, sendModal.moveFlag.checked);
    },
  }, el('strong', {}, n.name), el('span', {cls: 'craft-send-path'}, n.path))) : [el('div', {cls: 'craft-empty-state'}, 'No matching dialogs found.')]));
}

async function openSendModal(cells = null) {
  sendCells = cells?.length ? cells : (selectedCells().length ? selectedCells() : [primaryCell()].filter(Boolean));
  if (!sendCells.length) return notifyErr('Select a cell first.', 'craftStruct');
  if (!sendModal) {
    sendModal = mountModal('struct_send_modal', {refs: true, signal: ac.signal});
    on(sendModal.cancel, 'click', () => sendModal.close(), sig);
    on(sendModal.filter, 'input', () => renderSendList(false), sig);
  }
  sendModal.filter.value = '';
  renderSendList(true);
  sendModal.open();
  sendModal.filter.focus();
  sendEntries = await listWorkspaceDialogs();
  renderSendList(false);
}

/* #b4c32199 */
/* ── 2.3 Keyboard & Drag-Modifier Cell Reordering ──────────────────── */
async function moveBlock(block, anchorId, position) {
  const ids = block.map(cellId).filter(Boolean);
  if (!ids.length || !anchorId) return false;
  try {
    await sv.messages({op: 'move', ids, msgid: anchorId, position});
    return true;
  } catch (err) {
    console.error('craftStruct: move failed', err);
    notifyErr('Could not reorder cells without risking outputs.', 'craftStruct');
    return false;
  }
}

async function moveCells(cells, delta) {
  const all = allCells();
  const ordered = cells.filter(c => all.includes(c)).sort((a, b) => all.indexOf(a) - all.indexOf(b));
  if (!ordered.length || !delta) return false;
  const firstIdx = all.indexOf(ordered[0]), lastIdx = all.indexOf(ordered.at(-1));
  const targetIdx = delta < 0 ? firstIdx + delta : lastIdx + delta;
  if (targetIdx < 0 || targetIdx >= all.length) return false;
  await commitEditors();
  try {
    const anchor = all[targetIdx];
    if (!anchor) return false;
    return await moveBlock(ordered, cellId(anchor), delta < 0 ? 'before' : 'after');
  } catch (err) {
    console.error('craftStruct: reorder failed', err);
    return false;
  }
}

let dragState = null;
const dropLine = el('div', {cls: 'craft-drop-line', hidden: true});
document.body.append(dropLine);

const hasDragMod = e => {
  const mode = store.get(DRAG_MOD_KEY, 'alt');
  return mode === 'hyper' ? (e.ctrlKey && e.altKey && e.shiftKey && e.metaKey) : (e.altKey && !e.ctrlKey && !e.metaKey);
};

function cancelDrag() {
  if (!dragState) return;
  for (const c of dragState.group) c.classList.remove('craft-dragging');
  dragState = null;
  dropLine.hidden = true;
}

on(document, 'pointerdown', e => {
  if (window.craftMobile?.active?.() || e.button !== 0 || !hasDragMod(e) || typingBlocked()) return;
  const cell = e.target.closest?.(SOLVEIT.sel.cellWithId);
  if (!cell) return;
  e.preventDefault();
  const sel = selectedCells();
  const group = sel.includes(cell) && sel.length > 1 ? sel : [cell];
  dragState = {cell, group, startY: e.clientY, active: false, targetCell: null, before: true, noop: true};
}, cap);

const buildDragTargets = st => {
  const all = allCells(), gSet = new Set(st.group);
  st.g0 = all.indexOf(st.group[0]); st.g1 = all.indexOf(st.group.at(-1));
  st.contig = st.g1 - st.g0 + 1 === st.group.length;
  st.targets = [];
  for (let i = 0; i < all.length; i++) {
    const c = all[i];
    if (gSet.has(c) || !CORE.isCellVisible(c)) continue;
    const r = c.getBoundingClientRect();
    st.targets.push({c, idx: i, top: r.top, bottom: r.bottom, left: r.left, width: r.width});
  }
};
on(document, 'scroll', () => { if (dragState?.active) buildDragTargets(dragState); }, {capture: true, passive: true, signal: ac.signal});
on(document, 'pointermove', e => {
  if (!dragState) return;
  if (!dragState.active && Math.abs(e.clientY - dragState.startY) > 6) {
    dragState.active = true;
    for (const c of dragState.group) c.classList.add('craft-dragging');
    buildDragTargets(dragState);
  }
  if (!dragState.active) return;
  let best = null, before = true, bestDist = Infinity;
  for (const t of dragState.targets || []) {
    const dTop = Math.abs(e.clientY - t.top), dBot = Math.abs(e.clientY - t.bottom);
    if (dTop < bestDist) { bestDist = dTop; best = t; before = true; }
    if (dBot < bestDist) { bestDist = dBot; best = t; before = false; }
  }
  if (!best) { dropLine.hidden = true; dragState.noop = true; return; }
  const noop = dragState.contig && ((before && best.idx === dragState.g1 + 1) || (!before && best.idx === dragState.g0 - 1));
  dragState.targetCell = best.c; dragState.before = before; dragState.noop = noop;
  dropLine.hidden = noop;
  if (!noop) Object.assign(dropLine.style, {left: best.left + 'px', width: best.width + 'px', top: (before ? best.top : best.bottom) + 'px'});
}, sig);

on(document, 'pointercancel', cancelDrag, sig);
on(window, 'blur', cancelDrag, sig);
on(window, 'keydown', e => { if (dragState && e.key === 'Escape') { e.preventDefault(); cancelDrag(); } }, cap);

on(document, 'pointerup', async () => {
  if (!dragState) return;
  const st = dragState;
  cancelDrag();
  if (!st.active || !st.targetCell || st.noop) return;
  await commitEditors();
  await moveBlock(st.group, cellId(st.targetCell), st.before ? 'before' : 'after');
}, sig);

/* #a170e981 */
/* ── 2.4 Contextual Multi-Cell Batch Bar ───────────────────────────── */
const batchBar = mountBar('struct_batch_bar');
let batchWired = false, batchBusy = false, delArmTimer = 0;

const disarmDelete = b => {
  clearTimeout(delArmTimer); delArmTimer = 0;
  if (b?.delBtn) { delete b.delBtn.dataset.armed; b.delBtn.textContent = 'Delete'; }
};

const clearGroupSelection = () => { clearSelection(); syncBatchBar(); };

async function runWithBatchLock(b, fn) {
  if (batchBusy) return;
  batchBusy = true;
  b.root.toggleAttribute('data-busy', true);
  try { await fn(); }
  finally { batchBusy = false; b.root.removeAttribute('data-busy'); syncBatchBar(); }
}

async function runBatchAction(act, {mtyp = ''} = {}) {
  const cur = selectedCells();
  if (!cur.length) return;
  if (act === 'clear') return clearGroupSelection();
  if (act === 'allbut') return window.craftContext?.stageScope?.(cur.map(cellId), 'All-But');
  if (act === 'omit') return window.craftOmit?.toggle?.();
  if (act === 'partition') return openPartitionModal(cur);
  if (act === 'send') return openSendModal(cur);
  const b = batchBar.current;
  if (batchBusy) return;
  batchBusy = true;
  b?.root?.toggleAttribute('data-busy', true);
  try {
    if (act === 'type' && mtyp) {
      await commitEditors();
      const msgs = cur.map(c => ({id: cellId(c), msg: {content: getSource(cellId(c)) ?? '', msg_type: mtyp}}));
      await sv.messages({op: 'update', msgs});
      for (const m of msgs) sv.putCell({id: m.id, ...m.msg});
    } else if (act === 'run') {
      for (const c of cur) if (['code', 'prompt'].includes(cellMtype(c))) await CORE.runCellCmd({id: cellId(c), cmd: 'run', tag: 'craftStruct'});
    } else if (act === 'copy') {
      await navigator.clipboard.writeText(cur.map(c => getSource(cellId(c)) ?? '').join('\n\n'));
      notify(`Copied ${cur.length} cells.`, 'success');
    } else if (act === 'hide') {
      const anyVisible = cur.some(c => !window.craftContext?.isHiddenFromAI?.(c));
      await window.craftContext?.setHidden?.(cur, () => anyVisible);
      window.craftContext?.updateMeter?.();
    } else if (act === 'merge') await mergeSelectedCells(cur);
    else if (act === 'up') await moveCells(cur, -1);
    else if (act === 'down') await moveCells(cur, 1);
    else if (act === 'delete') { disarmDelete(b); await deleteCells(cur); }
  } finally {
    batchBusy = false;
    b?.root?.removeAttribute('data-busy');
    syncBatchBar();
  }
}

function syncBatchBar() {
  const sel = selectedCells(), isMob = document.documentElement.classList.contains('craft-mobile');
  const show = !isMob && sel.length >= 2 && !typingBlocked() && !document.documentElement.classList.contains('craft-ab-staging');
  document.documentElement.classList.toggle('craft-batch-open', show);
  if (!show) { disarmDelete(batchBar.current); batchBar.hide(); return; }
  const b = batchBar.show();
  if (!batchWired) {
    batchWired = true;
    on(b.typeSel, 'change', async () => {
      const mtyp = b.typeSel.value;
      b.typeSel.value = '';
      if (mtyp) await runBatchAction('type', {mtyp});
    }, sig);
    on(b.root, 'click', async e => {
      const btn = e.target.closest('button[data-act]');
      if (!btn || batchBusy) return;
      e.preventDefault(); e.stopPropagation();
      const cur = selectedCells(), act = btn.dataset.act;
      if (act !== 'delete') disarmDelete(b);
      if (act === 'delete' && btn.dataset.armed !== '1') {
        btn.dataset.armed = '1'; btn.textContent = `Confirm (${cur.length})?`;
        delArmTimer = setTimeout(() => disarmDelete(b), 3000);
        return;
      }
      await runBatchAction(act);
    }, sig);
  }
  b.count.textContent = `${sel.length} selected`;
  if (b.mergeBtn) b.mergeBtn.disabled = !canMerge(sel);
}

/* Heading section actions (§) are hidden — to re-explore: planned for redesign and rebuild. */
qsa('.craft-sec-trigger').forEach(b => b.remove());

/* ── Action Menu & Hotkeys ─────────────────────────────────────────── */
const offMenu = window.craftActionMenus?.registerProvider?.(ctx => {
  if (ctx.isOutput || !ctx.cell) return [];
  const items = [
    {header: 'Structure'},
    {label: 'Partition dialog from here…', onClick: () => openPartitionModal([ctx.cell])},
    {label: 'Send cell to another dialog…', onClick: () => openSendModal([ctx.cell])},
    {label: 'Move cell up', onClick: () => moveCells([ctx.cell], -1)},
    {label: 'Move cell down', onClick: () => moveCells([ctx.cell], 1)},
  ];
  if (canMerge()) items.splice(1, 0, {label: 'Merge selected cells', onClick: () => mergeSelectedCells()});
  return items;
});

const reg = spec => window.__hotkeyRegister?.(spec);
reg({id: 'cell-merge', label: 'Merge selected consecutive cells', group: 'CRAFT · Structure', combo: '', handler: () => { mergeSelectedCells(); return true; }});
reg({id: 'cell-partition', label: 'Partition dialog (Split / Fork / Extract)', group: 'CRAFT · Structure', combo: '', handler: () => { openPartitionModal(); return true; }});
reg({id: 'cell-send-dialog', label: 'Send cell(s) to another dialog', group: 'CRAFT · Structure', combo: '', handler: () => { openSendModal(); return true; }});
reg({id: 'cell-move-up', label: 'Move cell(s) up', group: 'CRAFT · Structure', combo: 'Alt+ArrowUp', handler: () => { if (typingBlocked()) return false; const s = selectedCells(); if (!s.length) return false; moveCells(s, -1); return true; }});
reg({id: 'cell-move-down', label: 'Move cell(s) down', group: 'CRAFT · Structure', combo: 'Alt+ArrowDown', handler: () => { if (typingBlocked()) return false; const s = selectedCells(); if (!s.length) return false; moveCells(s, 1); return true; }});
reg({id: 'cell-drag-mod', label: 'Toggle drag-reorder modifier (Alt vs Hyper)', group: 'CRAFT · Structure', combo: '', handler: () => {
  const next = store.get(DRAG_MOD_KEY, 'alt') === 'alt' ? 'hyper' : 'alt';
  store.set(DRAG_MOD_KEY, next);
  notify(`Drag-reorder modifier set to ${next === 'hyper' ? 'Hyper (Ctrl+Alt+Shift+Cmd)' : 'Alt'}.`);
  return true;
}});

const offCells = onCells(() => syncBatchBar(), {attrs: ['aria-current', 'class']});
on(document, 'focusin focusout', () => setTimeout(syncBatchBar, 30), sig);

syncBatchBar();

window.craftStruct = {
  canMerge, mergeSelectedCells, openPartitionModal, openSendModal, moveCells, syncBatchBar, runBatchAction,
  disable() {
    ac.abort(); offCells?.(); offMenu?.(); clearTimeout(delArmTimer); document.documentElement.classList.remove('craft-batch-open');
    batchBar.destroy(); partModal?.destroy?.(); sendModal?.destroy?.();
    dropLine.remove();
    qsa('.craft-sec-trigger').forEach(b => b.remove());
    delete window.craftStruct;
  },
};
})();

/* %% ship/craft/16_navigation_reference.ipynb #6ff334b4 */
window.__craftTpl = Object.assign(window.__craftTpl || {}, {"nav_minimap": "<aside id=\"craft-minimap\" class=\"craft-ui\" role=\"navigation\" aria-label=\"Dialog outline and minimap\"><div class=\"craft-rail-head\"><strong>Outline</strong><button type=\"button\" aria-label=\"Close outline rail\" data-ref=\"close\" class=\"craft-modal-x\">×</button></div><div class=\"craft-rail-list\" data-ref=\"list\"></div></aside>", "nav_ref_pane": "<aside id=\"craft-ref-pane\" class=\"craft-ui\" role=\"complementary\" aria-label=\"Pinned reference cells\"><div class=\"craft-ref-resizer\" aria-hidden=\"true\" title=\"Drag to resize reference pane\" data-ref=\"resizer\"></div><div class=\"craft-rail-head\"><strong>Reference Pane</strong><button type=\"button\" aria-label=\"Close reference pane\" data-ref=\"close\" class=\"craft-modal-x\">×</button></div><div class=\"craft-ref-list\" data-ref=\"list\"></div></aside>"});

/* %% ship/craft/16_navigation_reference.ipynb #79923e1b */
(() => { /* iife:craftNavRef */
/* #79923e1b */
window.craftNavRef?.disable?.();
if (!document.querySelector('main.notebook')) return;

const CORE = window.__craftCMCore;
if (!CORE || !CORE.features.init('nav-reference', 'Navigation & Reference', 'Minimap rail, Sticky Reference Pane, Stale-Output badges, Scratchpad flags')) return;
const {el, qsa, on, store, mountTpl, onCells, SOLVEIT, notify, notifyErr, normId, getCellEl, allCells, primaryCell, cellMtype, dlgKey, deleteCellEl, headingLevel} = CORE;
const ac = new AbortController(), sig = {signal: ac.signal};

const MAP_OPEN_KEY = 'craft-minimap-open';
const REF_W_KEY = 'craft-ref-width';
const SCRATCH_KEY = () => `craft-scratch:${dlgKey()}`;

/* ── 3.1 Minimap / Outline Rail ────────────────────────────────────── */
let mapEl = null;
let mapOpen = store.get(MAP_OPEN_KEY, '0') === '1';

function renderMinimap() {
  if (!mapOpen) { mapEl?.root?.classList.remove('open'); return; }
  if (!mapEl) {
    mapEl = mountTpl('nav_minimap', {refs: true});
    on(mapEl.close, 'click', () => setMinimapOpen(false), sig);
    document.body.append(mapEl.root);
  }
  mapEl.root.classList.add('open');
  const cells = allCells();
  const rows = cells.map((c, idx) => {
    const cellId = normId(c.dataset?.id || c.id);
    const mtype = cellMtype(c);
    const lvl = headingLevel(c);
    const h = lvl ? c.querySelector('[data-role="message-source"] :is(h1,h2,h3,h4,h5,h6)') : null;
    const isErr = !!c.querySelector(`${SOLVEIT.sel.cardOut} :is(pre.error, ${SOLVEIT.sel.ansiRed}, .ansi-red-intense-fg)`);
    const isHid = !!window.craftContext?.isHiddenFromAI?.(c);
    const isOmit = c.classList.contains('craft-omitted');
    const isSel = c.matches(SOLVEIT.sel.selectedCell);
    const label = h ? h.textContent.trim() : ((c.querySelector(`${SOLVEIT.sel.cardIn} ${SOLVEIT.sel.msgContent}`)?.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 36) || `${mtype} #${idx + 1}`);
    return el('button', {
      type: 'button',
      cls: `craft-map-item type-${mtype}${lvl ? ` is-h is-h${lvl}` : ''}${isErr ? ' is-err' : ''}${isHid ? ' is-hid' : ''}${isOmit ? ' is-omit' : ''}${isSel ? ' is-sel' : ''}`,
      title: `${mtype}${isErr ? ' (error)' : ''}${isHid ? ' (hidden from AI)' : ''}: ${label}`,
      onClick: () => {
        const live = getCellEl(cellId);
        if (!live) return;
        live.scrollIntoView({behavior: 'smooth', block: 'center'});
        live.click();
        if (window.craftMobile?.active?.()) setMinimapOpen(false);
      },
    },
      el('span', {cls: 'craft-map-tick'}),
      el('span', {cls: 'craft-map-lbl'}, label),
      isErr ? el('span', {cls: 'craft-map-err', title: 'Traceback error'}, '!') : null,
    );
  });
  mapEl.list.replaceChildren(...(rows.length ? rows : [el('div', {cls: 'craft-empty-state'}, 'Empty dialog')]));
}

function setMinimapOpen(open) {
  mapOpen = !!open;
  store.set(MAP_OPEN_KEY, mapOpen ? '1' : '0');
  document.documentElement.classList.toggle('craft-minimap-open', mapOpen);
  renderMinimap();
  syncRightRails();
}

/* #91338d0c */
/* ── 3.2 Sticky Reference Pane (Pin Cell to Side) ──────────────────── */
const pinnedRefIds = []; // max 2 cells
let refPane = null;

function sanitizeRefClone(node) {
  const clone = node.cloneNode(true);
  clone.querySelectorAll('.craft-cm-host, .craft-md-host, .cm-editor').forEach(n => n.remove());
  clone.querySelectorAll('[data-role="message-source"], [data-rendered]').forEach(n => { n.style.display = ''; });
  for (const elNode of [clone, ...qsa('*', clone)]) {
    elNode.removeAttribute?.('id');
    for (const attr of [...(elNode.attributes || [])]) {
      if (attr.name.startsWith('hx-') || attr.name.startsWith('data-hx-')) elNode.removeAttribute(attr.name);
    }
  }
  return clone;
}

let refWidth = Math.min(760, Math.max(220, parseInt(store.get(REF_W_KEY, '360'), 10) || 360));
function syncRightRails() {
  const root = document.documentElement.style;
  if (pinnedRefIds.length) root.setProperty('--craft-ref-w', `${refWidth}px`);
  else root.removeProperty('--craft-ref-w');
  const total = (mapOpen ? 220 : 0) + (pinnedRefIds.length ? refWidth : 0);
  if (total > 0) root.setProperty('--craft-right-rail-w', `${total}px`);
  else root.removeProperty('--craft-right-rail-w');
}

function renderRefPane() {
  const valid = pinnedRefIds.filter(id => getCellEl(id));
  pinnedRefIds.length = 0; pinnedRefIds.push(...valid);
  if (!pinnedRefIds.length) {
    refPane?.root?.classList.remove('open');
    document.documentElement.classList.remove('craft-ref-open');
    syncRightRails();
    return;
  }
  if (!refPane) {
    refPane = mountTpl('nav_ref_pane', {refs: true});
    refPane.root.style.width = refWidth + 'px';
    on(refPane.close, 'click', () => { pinnedRefIds.length = 0; renderRefPane(); }, sig);
    let dragging = false, startX = 0, startW = refWidth;
    on(refPane.resizer, 'pointerdown', e => {
      if (e.button !== 0) return;
      e.preventDefault(); dragging = true; startX = e.clientX; startW = refPane.root.offsetWidth || refWidth;
    }, sig);
    on(window, 'pointermove', e => {
      if (!dragging) return;
      refWidth = Math.max(220, Math.min(760, startW + (startX - e.clientX)));
      refPane.root.style.width = refWidth + 'px';
      syncRightRails();
    }, sig);
    const stopDrag = () => {
      if (!dragging) return;
      dragging = false;
      store.set(REF_W_KEY, String(refWidth));
    };
    on(window, 'pointerup pointercancel blur', stopDrag, sig);
    document.body.append(refPane.root);
  }
  refPane.root.classList.add('open');
  document.documentElement.classList.add('craft-ref-open');
  syncRightRails();
  const existing = new Map([...refPane.list.children].map(n => [n.dataset.refId, n]));
  const nextNodes = pinnedRefIds.map(id => {
    const src = getCellEl(id);
    const inPart = src.querySelector(`${SOLVEIT.sel.cardIn} ${SOLVEIT.sel.msgContent}`) || src.querySelector(SOLVEIT.sel.cardIn);
    const outPart = src.querySelector(`${SOLVEIT.sel.cardOut} ${SOLVEIT.sel.msgBody}`) || src.querySelector(SOLVEIT.sel.cardOut);
    const sigKey = `${cellMtype(src)}|${inPart?.innerHTML?.length || 0}:${inPart?.textContent?.slice(0, 120) || ''}|${outPart?.innerHTML?.length || 0}:${outPart?.textContent?.slice(-120) || ''}`;
    const prev = existing.get(id);
    if (prev && prev.dataset.refSig === sigKey) return prev;
    const body = el('div', {cls: 'craft-ref-clone'});
    for (const part of [inPart, outPart]) if (part && (part.textContent?.trim() || part.querySelector('img, svg, canvas, table, iframe'))) body.append(sanitizeRefClone(part));
    return el('div', {cls: 'craft-ref-item craft-ref-card', 'data-mtype': cellMtype(src), 'data-ref-id': id, 'data-ref-sig': sigKey},
      el('div', {cls: 'craft-ref-item-head'},
        el('span', {cls: 'craft-ref-type'}, `${cellMtype(src)} #${id.slice(0, 6)}`),
        el('button', {type: 'button', secondary: true, 'data-size': 'xs', onClick: () => getCellEl(id)?.scrollIntoView({behavior: 'smooth', block: 'center'})}, 'Jump'),
        el('button', {type: 'button', secondary: true, 'data-size': 'xs', onClick: () => unpinRef(id)}, 'Unpin'),
      ),
      body,
    );
  });
  const sameOrder = nextNodes.length === refPane.list.children.length && nextNodes.every((n, i) => refPane.list.children[i] === n);
  if (!sameOrder) refPane.list.replaceChildren(...nextNodes);
}

function pinRef(cell) {
  const id = normId(cell?.dataset?.id || cell?.id);
  if (!id) return;
  const i = pinnedRefIds.indexOf(id);
  if (i >= 0) { pinnedRefIds.splice(i, 1); renderRefPane(); return; }
  if (pinnedRefIds.length >= 2) pinnedRefIds.shift();
  pinnedRefIds.push(id);
  renderRefPane();
}

function unpinRef(id) {
  const i = pinnedRefIds.indexOf(normId(id));
  if (i >= 0) pinnedRefIds.splice(i, 1);
  renderRefPane();
}

/* #7da86f17 */
/* ── 3.4 Stale-Output Badges (Session-Scoped) ──────────────────────── */
const lastEditTs = new Map(), lastRunTs = new Map(), lastRunSrc = new Map();

const markEdit = id => { const c = getCellEl(id); if (c && cellMtype(c) === 'code') { lastEditTs.set(id, Date.now()); syncStaleBadges(); } };
const markRun = id => {
  lastRunTs.set(id, Date.now());
  const src = CORE.getSource?.(id);
  if (typeof src === 'string') lastRunSrc.set(id, src);
  syncStaleBadges();
};
const offs = [CORE.sv.listen('edit', markEdit), CORE.sv.listen('run', markRun)];
ac.signal.addEventListener('abort', () => offs.forEach(off => off()));

function syncStaleBadges(cells = allCells()) {
  for (const c of cells) {
    if (cellMtype(c) !== 'code') { c.classList.remove('craft-is-stale'); continue; }
    const id = normId(c.dataset?.id || c.id);
    const outEl = c.querySelector(`${SOLVEIT.sel.cardOut} ${SOLVEIT.sel.msgBody}`) || c.querySelector(SOLVEIT.sel.cardOut);
    const hasOut = !!(outEl && (outEl.childElementCount || outEl.firstChild));
    const curSrc = CORE.getSource?.(id);
    const edited = (lastEditTs.get(id) || 0) > (lastRunTs.get(id) || 0) && (!lastRunSrc.has(id) || curSrc !== lastRunSrc.get(id));
    c.classList.toggle('craft-is-stale', hasOut && edited);
  }
}

/* ── 3.5 Scratchpad / Ephemeral Cell Flag ──────────────────────────── */
const loadScratch = () => new Set((store.json(SCRATCH_KEY(), []) || []).map(normId));
const saveScratch = set => store.setJson(SCRATCH_KEY(), [...set]);

async function toggleScratch(cell) {
  if (!cell) return;
  const id = normId(cell.dataset?.id || cell.id);
  const set = loadScratch();
  if (set.has(id)) {
    set.delete(id);
    saveScratch(set);
  } else {
    set.add(id);
    saveScratch(set);
    await window.craftContext?.setHiddenFromAI?.(cell, true);
  }
  syncScratchBadges();
}

async function clearAllScratch() {
  const set = loadScratch();
  const targets = allCells().filter(c => set.has(normId(c.dataset?.id || c.id)));
  if (!targets.length) return notifyErr('No scratch cells in this dialog.', 'craftNavRef');
  const ids = targets.map(c => normId(c.dataset?.id || c.id)).filter(Boolean);
  const kept = new Set();
  try {
    await CORE.sv.messages({op: 'delete', ids});
  } catch {
    for (let i = targets.length - 1; i >= 0; i--) if (!await deleteCellEl(targets[i], {tag: 'craftNavRef'})) kept.add(normId(targets[i].dataset?.id || targets[i].id));
  }
  saveScratch(kept);
  syncScratchBadges();
  if (kept.size) notifyErr(`Could not delete ${kept.size} scratch cell(s).`, 'craftNavRef');
  else notify(`Cleared ${targets.length} scratch cell(s).`, 'success');
}

function syncScratchBadges(cells = allCells()) {
  const set = loadScratch();
  for (const c of cells) {
    const isScr = set.has(normId(c.dataset?.id || c.id));
    c.classList.toggle('craft-scratch-cell', isScr);
  }
}

/* #398a4812 */
/* ── Action Menu, Hotkeys & Lifecycle ──────────────────────────────── */
const offMenu = window.craftActionMenus?.registerProvider?.(ctx => {
  if (ctx.isOutput || !ctx.cell) return [];
  const isPinnedSide = pinnedRefIds.includes(ctx.id);
  const isScr = loadScratch().has(ctx.id);
  return [
    {header: 'Reference & Flags'},
    {label: isPinnedSide ? 'Unpin from side pane' : 'Pin to side pane', onClick: () => pinRef(ctx.cell)},
    {label: isScr ? 'Unmark scratch cell' : 'Mark as scratch', onClick: () => toggleScratch(ctx.cell)},
  ];
});

const reg = spec => window.__hotkeyRegister?.(spec);
reg({id: 'craft-minimap-toggle', label: 'Toggle minimap / outline rail', group: 'CRAFT · Navigation', combo: '', handler: () => { setMinimapOpen(!mapOpen); return true; }});
reg({id: 'craft-ref-pin', label: 'Pin selected cell to side reference pane', group: 'CRAFT · Navigation', combo: '', handler: () => {
  const c = primaryCell();
  if (c) pinRef(c);
  return true;
}});
reg({id: 'craft-scratch-toggle', label: 'Toggle scratchpad flag on selected cell', group: 'CRAFT · Navigation', combo: '', handler: () => {
  const c = primaryCell();
  if (c) toggleScratch(c);
  return true;
}});
reg({id: 'craft-scratch-clear', label: 'Clear all scratch cells', group: 'CRAFT · Navigation', combo: '', handler: () => { clearAllScratch(); return true; }});

const offCells = onCells(cells => {
  if (mapOpen) renderMinimap();
  if (pinnedRefIds.length) renderRefPane();
  syncStaleBadges(cells);
  syncScratchBadges(cells);
}, {attrs: ['data-sm', 'class', 'aria-current']});
const offOut = CORE.onDomChange?.(() => {
  if (pinnedRefIds.length) renderRefPane();
  syncStaleBadges();
}, {inDialog: true, delay: 120});

if (mapOpen) setMinimapOpen(true);
syncStaleBadges();
syncScratchBadges();

window.craftNavRef = {
  setMinimapOpen, toggleMinimap: () => setMinimapOpen(!mapOpen),
  pinRef, unpinRef, toggleScratch, clearAllScratch, syncStaleBadges,
  disable() {
    ac.abort(); offCells?.(); offOut?.(); offMenu?.();
    document.documentElement.classList.remove('craft-minimap-open', 'craft-ref-open');
    document.documentElement.style.removeProperty('--craft-right-rail-w');
    document.documentElement.style.removeProperty('--craft-ref-w');
    mapEl?.root?.remove(); refPane?.root?.remove();
    qsa('.craft-is-stale, .craft-scratch-cell').forEach(c => c.classList.remove('craft-is-stale', 'craft-scratch-cell'));
    delete window.craftNavRef;
  },
};
})();

/* %% ship/craft/17_cell_history.ipynb #d8270fe6 */
(() => {
  window.craftHistory?.disable?.();
  const CORE = window.__craftCMCore;
  if (!CORE || !CORE.qs(CORE.SOLVEIT.sel.dialog) || !CORE.features.init('cell-history', 'Cell History', 'Session cell version snapshots and AI edit diff review')) return;
  const load = () => CORE.loadAsset('craft_history.js', 'craftHistory');
  const offMenu = window.craftActionMenus?.registerProvider?.(ctx => {
    if (ctx.isOutput || !ctx.cell) return [];
    return [{label: 'Cell history…', onClick: () => load().then(api => api?.open?.(ctx.cell))}];
  });
  window.__hotkeyRegister?.({id: 'craft-cell-history', label: 'Cell version history (session)', group: 'CRAFT · History', combo: '', handler: () => { load().then(api => api?.open?.()); return true; }});
  window.craftHistory = {
    open: cell => load().then(api => api?.open?.(cell)),
    snapshots: () => [],
    recordSnapshot: (...args) => load().then(api => api?.recordSnapshot?.(...args)),
    restoreText: (...args) => load().then(api => api?.restoreText?.(...args)),
    disable() { offMenu?.(); delete window.craftHistory; },
  };
  /* Load at page start so snapshots cover the whole session, not only edits made after the history is first opened. */
  load();
})();

/* %% ship/craft/18_tts_reader.ipynb #cc0d8e58 */
(() => {
  window.craftTTS?.disable?.();
  const CORE = window.__craftCMCore;
  if (!CORE || !CORE.qs(CORE.SOLVEIT.sel.dialog) || !CORE.features.init('tts-reader', 'TTS Reader', 'Read notes and AI responses aloud with Web Speech API')) return;
  const load = () => CORE.loadAsset('craft_tts.js', 'craftTTS');
  const offMenu = window.craftActionMenus?.registerProvider?.(ctx => {
    if (!ctx.cell || ['code', 'raw'].includes(CORE.cellMtype(ctx.cell))) return [];
    return [
      {header: 'Read Aloud'},
      {label: 'Read aloud', onClick: () => load().then(api => api?.readCell?.(ctx.cell, ctx.isOutput))},
      {label: 'Read from here', onClick: () => load().then(api => api?.readFromHere?.(ctx.cell))},
    ];
  });
  const reg = spec => window.__hotkeyRegister?.(spec);
  reg({id: 'craft-tts-cell', label: 'Read selected cell aloud (TTS)', group: 'CRAFT · Reading', combo: '', handler: () => { load().then(api => api?.readCell?.()); return true; }});
  reg({id: 'craft-tts-from', label: 'Read dialog from selected cell (TTS)', group: 'CRAFT · Reading', combo: '', handler: () => { load().then(api => api?.readFromHere?.()); return true; }});
  reg({id: 'craft-tts-stop', label: 'Stop text-to-speech reader', group: 'CRAFT · Reading', combo: '', handler: () => { if (window.craftTTS?.__loaded) window.craftTTS.stop(); return true; }});
  window.craftTTS = {
    readCell: (...args) => load().then(api => api?.readCell?.(...args)),
    readFromHere: (...args) => load().then(api => api?.readFromHere?.(...args)),
    togglePause: () => { if (window.craftTTS?.__loaded) window.craftTTS.togglePause(); },
    stop: () => { if (window.craftTTS?.__loaded) window.craftTTS.stop(); },
    disable() { offMenu?.(); delete window.craftTTS; },
  };
})();

/* %% ship/craft/19_bug_capture.ipynb #35f3f088 */
(() => {
  window.craftBugCapture?.disable?.();
  const CORE = window.__craftCMCore;
  if (!CORE || !CORE.features.init('bug-capture', 'Bug Capture', 'In-app bug-report modal with sanitized DOM and console capture')) return;
  const {store} = CORE;
  const ENABLED_KEY = 'craft-bug-capture:enabled';
  const isEnabled = () => store.get(ENABLED_KEY) === '1';
  const load = () => CORE.loadAsset('craft_bug_capture.js', 'craftBugCapture');
  window.__hotkeyRegister?.({
    id: 'craft-bug-toggle-icon',
    label: 'Toggle bug-report help icon',
    group: 'CRAFT · Support',
    combo: '',
    handler: () => { load().then(api => api?.setEnabled?.(!api.isEnabled())); return true; },
  });
  window.__hotkeyRegister?.({
    id: 'craft-bug-open-form',
    label: 'Report a bug (open support form)',
    group: 'CRAFT · Support',
    combo: '',
    handler: () => { load().then(api => api?.open?.()); return true; },
  });
  window.craftBugCapture = {
    isEnabled,
    setEnabled: val => load().then(api => api?.setEnabled?.(val)),
    open: () => load().then(api => api?.open?.()),
    close: () => { if (window.craftBugCapture?.__loaded) window.craftBugCapture.close(); },
    getRecentErrors: () => [],
    disable() { delete window.craftBugCapture; },
  };
  if (isEnabled()) load();
})();

/* %% ship/craft/20_diagnostics.ipynb #0262eb5d */
(() => {
  window.craftDiag?.disable?.();
  const CORE = window.__craftCMCore;
  if (!CORE?.features.init('diagnostics', 'Diagnostics', 'Stale-file check and a debug report saved to the instance')) return;
  const {SOLVEIT, on, notify, notifyErr, fetchJson, isDark, allCells, cellId, primaryCell, cellMtype} = CORE;
  const ac = new AbortController(), sig = {signal: ac.signal};

  /* Stale-file check, CSS self-heal, and automatic cache refresh on new CRAFT deploys. */
  const isSvelteit = () => location.pathname.startsWith('/svelteit') || !!document.querySelector('main.notebook');
  const endsWith = (u, name) => { try { return new URL(u).pathname.endsWith('/' + name); } catch { return false; } };
  const assetUrl = name => [...document.querySelectorAll('link[href], script[src]')].map(e => e.href || e.src).find(u => endsWith(u, name));
  const cssLinks = () => [...document.querySelectorAll('link[rel="stylesheet"][href]')].filter(el => endsWith(el.href, 'CRAFT.css'));
  const cssBaseUrl = () => {
    const el = cssLinks()[0];
    if (el) { const u = new URL(el.href); u.search = ''; return u.href; }
    return isSvelteit() ? new URL('/rusty/files/CRAFT.css', location.origin).href : '';
  };
  const jsBaseUrl = css => assetUrl('CRAFT.js') || (css ? css.replace(/\/CRAFT\.css$/, '/CRAFT.js') : '');
  const STALE_TS_KEY = 'craft-diag:stale-ts', RELOAD_KEY = 'craft-diag:reloaded', STALE_TTL_MS = 30_000;
  const build = {js: window.__craftBuild || '', css: '', server: ''};
  const readCssBuild = () => getComputedStyle(document.documentElement).getPropertyValue('--craft-build').trim().replace(/^"|"$/g, '');
  const waitLink = (el, ms) => !el || el.sheet ? Promise.resolve() : new Promise(r => { const done = () => { clearTimeout(t); r(); }; const t = setTimeout(done, ms); el.addEventListener('load', done, {once: true}); el.addEventListener('error', done, {once: true}); });
  let healing = false;
  const dedupeCss = (keep = null) => {
    const links = cssLinks();
    if (links.length <= 1) return;
    const winner = keep || links.find(el => el.dataset.craftCss === build.js) || links.find(el => el.dataset.craftCss) || links[0];
    for (const el of links) if (el !== winner) el.remove();
  };
  async function healCss(target = build.js) {
    const css = cssBaseUrl();
    if (!css) return readCssBuild();
    if (!readCssBuild()) { await waitLink(cssLinks().find(el => !el.sheet), 1500); await new Promise(r => requestAnimationFrame(r)); }
    build.css = readCssBuild();
    if (!target || (build.css === target && cssLinks().length) || healing) { dedupeCss(); return build.css; }
    healing = true;
    try {
      let link = document.head.querySelector(`link[data-craft-css="${target}"]`);
      if (!link) {
        link = Object.assign(document.createElement('link'), {rel: 'stylesheet', href: `${css}?v=${encodeURIComponent(target)}`});
        link.dataset.craftCss = target;
        document.head.appendChild(link);
      }
      await waitLink(link, 3000);
      await new Promise(r => requestAnimationFrame(r));
      dedupeCss(link);
      build.css = readCssBuild();
    } finally { healing = false; }
    return build.css;
  }
  const headObs = new MutationObserver(() => {
    if (!isSvelteit() || healing) return;
    const n = cssLinks().length;
    if (!n) queueMicrotask(() => healCss());
    else if (n > 1) dedupeCss();
  });
  headObs.observe(document.head, {childList: true});
  async function checkStale({quiet = false, force = false} = {}) {
    const css = cssBaseUrl(), js = jsBaseUrl(css);
    if (!css) return build;
    build.css = await healCss();
    const now = Date.now(), prev = Number(sessionStorage.getItem(STALE_TS_KEY) || 0);
    if (!force && prev && (now - prev) < STALE_TTL_MS) return build;
    try {
      sessionStorage.setItem(STALE_TS_KEY, String(now));
      const res = await fetch(css, {cache: 'no-store', headers: {Range: 'bytes=0-255'}});
      build.server = (await res.text()).match(/--craft-build:\s*"([^"]+)"/)?.[1] || '';
      if (build.server && build.js && build.server !== build.js) {
        if (quiet) return build;
        if (sessionStorage.getItem(RELOAD_KEY) !== build.server) {
          sessionStorage.setItem(RELOAD_KEY, build.server);
          notify('Updating CRAFT to latest version…', {status: 'info', timeout: 3000});
          await Promise.all([js && fetch(js, {cache: 'reload'}).catch(() => {}), fetch(css, {cache: 'reload'}).catch(() => {})]);
          location.reload();
        } else {
          notify('CRAFT was updated. Hard-reload (Cmd+Shift+R) to use the new version.', {status: 'warning', timeout: 0});
        }
      } else if (build.server && build.css !== build.server) await healCss(build.server);
    } catch (err) { console.error('craftDiag: stale-file check failed', err); }
    return build;
  }

  /* Interaction, console.error, and long-task buffers kept from page load (shared with craftBugCapture). */
  const trace = [], errors = [], longTasks = [];
  const push = (list, item, max) => { list.push({t: Math.round(performance.now()), ...item}); if (list.length > max) list.shift(); };
  const describe = target => {
    if (!(target instanceof Element)) return '';
    const cell = target.closest(SOLVEIT.sel.cell);
    return [target.tagName.toLowerCase() + [...target.classList].slice(0, 3).map(c => '.' + c).join(''), target.getAttribute('aria-label'), cell && `cell ${cellId(cell)}`].filter(Boolean).join(' ');
  };
  const keyName = e => e.key.length === 1 && !e.metaKey && !e.ctrlKey ? 'char' : [e.metaKey && 'Meta', e.ctrlKey && 'Ctrl', e.altKey && 'Alt', e.shiftKey && 'Shift', e.key].filter(Boolean).join('+');
  on(document, {
    pointerdown: e => push(trace, {ev: 'pointerdown', target: describe(e.target)}, 60),
    keydown: e => push(trace, {ev: 'key', key: keyName(e), target: describe(e.target)}, 60),
  }, {capture: true, passive: true, signal: ac.signal});
  on(window, {
    error: e => push(errors, {ts: new Date().toISOString(), msg: String(e.message), at: `${e.filename}:${e.lineno}`}, 50),
    unhandledrejection: e => push(errors, {ts: new Date().toISOString(), msg: String(e.reason?.stack || e.reason).slice(0, 500)}, 50),
  }, sig);
  const origConsoleError = console.error, boundConsoleError = origConsoleError.bind(console);
  const wrappedConsoleError = (...args) => {
    try {
      const msg = args.map(a => (a instanceof Error ? (a.stack || a.message) : typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' ').slice(0, 600);
      if (msg) push(errors, {ts: new Date().toISOString(), msg}, 50);
    } catch {}
    return boundConsoleError(...args);
  };
  console.error = wrappedConsoleError;
  let perfObs = null;
  try {
    if (typeof PerformanceObserver === 'function') {
      perfObs = new PerformanceObserver(list => {
        for (const e of list.getEntries()) push(longTasks, {start: Math.round(e.startTime), dur: Math.round(e.duration), name: e.name}, 30);
      });
      perfObs.observe({type: 'longtask', buffered: true});
    }
  } catch {}

  /* Debug report: a JSON snapshot of the tab, saved to `.craft-debug/` on the instance. */
  const STYLE_KEYS = ['fontFamily', 'fontSize', 'fontWeight', 'fontStretch', 'lineHeight', 'letterSpacing', 'whiteSpace', 'color'];
  const blocks = els => els.slice(0, 12).map(b => {
    const r = b.getBoundingClientRect(), cs = getComputedStyle(b);
    return {tag: b.tagName.toLowerCase(), cls: String(b.className).slice(0, 60), text: b.textContent.slice(0, 40), top: Math.round(r.top), left: Math.round(r.left), w: Math.round(r.width), h: Math.round(r.height), style: Object.fromEntries(STYLE_KEYS.map(k => [k, cs[k]]))};
  });
  const cellInfo = () => {
    const cell = primaryCell();
    if (!cell) return null;
    const view = cell.querySelector(':is([prose], pre[data-role="message-source"]):not(.cm-editor *)');
    return {
      id: cellId(cell), type: cellMtype(cell), editing: window.craftMd?.active?.() || window.craftC2?.active?.() || null,
      view: blocks(view ? [...view.children] : []), editor: blocks([...cell.querySelectorAll('.cm-line')]),
    };
  };
  const frontendName = () => isSvelteit() ? 'svelteit' : 'classic';
  const getErrors = () => errors.map(e => `[${e.ts || e.t}] ${e.msg}${e.at ? ` (${e.at})` : ''}`);
  const HEALTH_GLOBALS = [
    'craftC2', 'craftMd', 'craftOmit', 'craftParts', 'craftActionMenus', 'craftCellChains',
    'craftInsertPreview', 'craftDesktopUX', 'craftImageDrop',
    'craftMobile', 'craftMobileBar', 'craftContext', 'craftFonts', 'craftStruct', 'craftNavRef',
    'craftHistory', 'craftTTS', 'craftBugCapture', 'craftDiag', 'solveitHotkeys', 'solveitFileTree', '__hotkeyRegister',
  ];
  const health = () => {
    const cells = allCells(), cellCounts = {};
    for (const c of cells) { const t = cellMtype(c) || 'unknown'; cellCounts[t] = (cellCounts[t] || 0) + 1; }
    const cs = getComputedStyle(document.documentElement);
    const cssVars = Object.fromEntries(['--craft-prose', '--craft-code', '--craft-prose-family', '--craft-code-family']
      .map(k => [k, cs.getPropertyValue(k).trim()]));
    const craftTags = [...document.querySelectorAll('script[src], link[href]')]
      .map(el => el.getAttribute('src') || el.getAttribute('href'))
      .filter(u => u && (/CRAFT\.(js|css)/i.test(u) || u.includes('.craft-assets')));
    return {
      hasDialogContainer: !!document.querySelector(SOLVEIT.sel.dialog),
      hasFileTreePanel: Boolean(document.getElementById('solveit-file-tree-panel') || window.solveitFileTree),
      hasLauncher: Boolean(document.getElementById('solveit-launcher') || window.craftLauncher),
      build: {js: build.js, css: readCssBuild()},
      domSubs: CORE.domSubCounts?.() ?? null,
      isMobile: document.documentElement.classList.contains('craft-mobile'),
      totalCells: cells.length, cellCounts,
      hotkeyCount: window.solveitHotkeys?.list?.()?.length ?? null,
      globals: Object.fromEntries(HEALTH_GLOBALS.map(k => [k, window[k] == null ? null : typeof window[k]])),
      cssVars, craftTags,
    };
  };
  const report = async () => ({
    when: new Date().toISOString(), url: location.href, frontend: frontendName(),
    build: await checkStale({quiet: true, force: true}),
    subs: CORE.domSubCounts?.() || null,
    longTasks: [...longTasks],
    window: {w: innerWidth, h: innerHeight, dpr: devicePixelRatio, dark: isDark(), htmlClass: document.documentElement.className, ua: navigator.userAgent},
    cell: cellInfo(),
    settings: Object.fromEntries(Object.keys(localStorage).filter(k => /craft|solveit|hotkey/i.test(k)).map(k => [k, String(localStorage.getItem(k)).slice(0, 300)])),
    trace: [...trace], errors: [...errors],
  });
  async function save() {
    const name = `report-${new Date().toISOString().replace(/[:.]/g, '-')}.json`, base = `${SOLVEIT.api.rustyContents}/.craft-debug`;
    try {
      const data = JSON.stringify(await report(), null, 1);
      await fetchJson(base, {method: 'PUT', body: {type: 'directory'}}).catch(() => {});
      await fetchJson(`${base}/${name}`, {method: 'PUT', body: {type: 'file', format: 'text', content: data}});
      notify(`Debug report saved to .craft-debug/${name}`, {status: 'success', timeout: 6000});
    } catch (err) { notifyErr('Could not save the debug report.', 'craftDiag'); }
  }

  window.__hotkeyRegister?.({id: 'craft-debug-report', label: 'Save a debug report', group: 'CRAFT · Diagnostics', combo: '', handler: () => { save(); return true; }});
  if (document.readyState === 'complete') checkStale(); else on(window, 'load', () => checkStale(), {once: true, signal: ac.signal});
  on(document, 'visibilitychange', () => { if (document.visibilityState === 'visible') checkStale(); }, sig);
  window.craftDiag = {
    build, checkStale, healCss, health, report, save, getErrors,
    disable() {
      ac.abort(); perfObs?.disconnect(); headObs.disconnect();
      if (console.error === wrappedConsoleError) console.error = origConsoleError;
      delete window.craftDiag;
    },
  };
})();
