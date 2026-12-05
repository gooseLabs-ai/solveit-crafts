/* %% ship/craft/06_file_tree.ipynb #654a40d5 */
window.__craftTpl = Object.assign(window.__craftTpl || {}, {"ft_upload_icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"></path><polyline points=\"17 8 12 3 7 8\"></polyline><line x1=\"12\" y1=\"3\" x2=\"12\" y2=\"15\"></line></svg>", "ft_collapse_icon": "<svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"7 20 12 15 17 20\"></polyline><polyline points=\"7 4 12 9 17 4\"></polyline><line x1=\"4\" y1=\"12\" x2=\"20\" y2=\"12\"></line></svg>", "ft_temp_editor": "<dialog id=\"solveit-temp-editor\" class=\"craft-ui craft-overlay\"><div cluster class=\"solveit-temp-editor-bar\"><strong></strong><button aria-label=\"Close editor\" type=\"button\" quiet data-size=\"xs\">×</button></div><iframe title=\"Temporary file editor\"></iframe></dialog>", "ft_create_form": "<form class=\"solveit-tree-create\"><input autocomplete=\"off\" spellcheck=\"false\" enterkeyhint=\"done\" aria-describedby=\"solveit-tree-create-error\" type=\"text\"><div id=\"solveit-tree-create-error\" role=\"alert\" danger></div></form>", "ft_upload_pop": "<div stack card role=\"dialog\" popover=\"auto\" class=\"craft-card craft-ui solveit-tree-upload-pop\"><div cluster class=\"solveit-tree-upload-head\"><span class=\"solveit-tree-upload-dest\"></span><button aria-label=\"Close\" type=\"button\" quiet data-size=\"xs\" class=\"solveit-tree-upload-x\">×</button></div><div class=\"solveit-tree-upload-drop\">Drop files or folders here</div><div cluster class=\"solveit-tree-upload-actions\"><button type=\"button\" secondary data-size=\"sm\" class=\"solveit-tree-upload-pick-files\">Files…</button><button type=\"button\" secondary data-size=\"sm\" class=\"solveit-tree-upload-pick-dir\">Folder…</button></div><input type=\"file\" multiple hidden class=\"solveit-tree-upload-input-files\"><input type=\"file\" webkitdirectory multiple hidden class=\"solveit-tree-upload-input-dir\"></div>", "ft_panel": "<aside class=\"craft-ui\" id=\"solveit-file-tree-panel\" role=\"complementary\" aria-label=\"Files\"><div cluster class=\"solveit-tree-brand\"><span class=\"solveit-tree-appname\">solveit</span></div><header cluster><strong>Files</strong><kbd badge secondary class=\"solveit-tree-shortcut\" data-hotkey=\"file-tree-toggle\">⌘B</kbd><button aria-label=\"New dialog, file, or folder\" type=\"button\" quiet data-size=\"xs\" class=\"solveit-tree-new\" title=\"New dialog, file, or folder (name/ for folder)\">+</button><button aria-label=\"Upload files or folders\" type=\"button\" quiet data-size=\"xs\" class=\"solveit-tree-upload\" title=\"Upload files or folders\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"></path><polyline points=\"17 8 12 3 7 8\"></polyline><line x1=\"12\" y1=\"3\" x2=\"12\" y2=\"15\"></line></svg></button><button aria-label=\"Collapse all folders\" type=\"button\" quiet data-size=\"xs\" class=\"solveit-tree-collapse\" title=\"Collapse all folders\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"7 20 12 15 17 20\"></polyline><polyline points=\"7 4 12 9 17 4\"></polyline><line x1=\"4\" y1=\"12\" x2=\"20\" y2=\"12\"></line></svg></button><button aria-pressed=\"true\" type=\"button\" quiet data-size=\"xs\" class=\"solveit-tree-dots\">.*</button><button aria-label=\"Refresh files\" type=\"button\" quiet data-size=\"xs\" class=\"solveit-tree-refresh\" title=\"Refresh files\">↻</button><a href=\"/svelteit/\" button quiet data-size=\"xs\" class=\"solveit-tree-home\" aria-label=\"Dialogs home\" title=\"Dialogs home\">⌂</a></header><input type=\"search\" placeholder=\"Filter loaded files…\" autocomplete=\"off\" class=\"solveit-tree-filter\"><div class=\"solveit-tree-status\" role=\"status\"></div><div cluster class=\"solveit-tree-rootbar\" title=\"Right-click to create/paste/upload in root; drop here to move or upload to root\"><span class=\"solveit-tree-rootbar-path\">~/</span><span class=\"solveit-tree-rootbar-hint\">root · drop / right-click</span><button aria-label=\"Upload into root\" type=\"button\" quiet data-size=\"xs\" class=\"solveit-tree-row-upload\" title=\"Upload into root\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"></path><polyline points=\"17 8 12 3 7 8\"></polyline><line x1=\"12\" y1=\"3\" x2=\"12\" y2=\"15\"></line></svg></button><button aria-label=\"Actions for root\" type=\"button\" quiet data-size=\"xs\" class=\"solveit-tree-row-more\" title=\"New dialog, file, folder…\">⋯</button></div><div id=\"solveit-file-tree\" role=\"tree\"></div><div class=\"solveit-tree-resizer\" aria-hidden=\"true\" title=\"Drag to resize · Double-click to reset\"></div></aside>", "ft_menu": "<div popover=\"auto\" anchored role=\"menu\" class=\"craft-ui craft-menu solveit-tree-menu\"></div>"});

/* %% ship/craft/06_file_tree.ipynb #bdd93cf1 */
(() => { /* iife:fileTree */
/* #bdd93cf1 */
window.solveitFileTree?.disable?.();
  if (!window.__craftCMCore?.features?.isEnabled?.('file-tree')) return;
  const {mountTpl, mountModal, mountMenu, qs, on, store, patch, SOLVEIT} = window.__craftCMCore;
  const DOTS_KEY = 'solveit-file-tree:hide-dots';
  const CACHE_KEY = 'solveit-file-tree:v4', CLIP_KEY = 'solveit-file-tree:clipboard', CACHE_MAX_AGE = 180000;
  let panel, rendered = false, filterText = '', previousFocus;
  let refreshTimer, busy = false, menu = null, uploadPop = null, tempEditor = null, lastTreeDir = null;
  const UPLOAD_SVG = window.__craftTpl?.ft_upload_icon || '', COLLAPSE_SVG = window.__craftTpl?.ft_collapse_icon || '';
  let draggedNode = null, dropHighlightEl = null, hoverExpandTimer = null, hoverExpandPath = null;

  let hideDots = store.get(DOTS_KEY, '1') === '1';

  const OPEN_KEY = 'solveit-file-tree:open';
  const saveOpen = open => store.set(OPEN_KEY, open ? '1' : '0', sessionStorage);
  window.__hotkeyRegister?.({id: 'file-tree-toggle', label: 'Toggle file tree', group: 'File tree', combo: 'Mod+B', handler: () => { toggle(); return true; }});

  const rowsByPath = new Map(), fetchedAtByPath = new Map(), expandedPaths = new Set(), loadingPaths = new Set();
  const nodeByPath = new Map(), liByPath = new Map();
  const cached = store.json(CACHE_KEY, null, sessionStorage);
  if (cached) {
    cached.rows?.forEach(([path, rows]) => rowsByPath.set(path, rows.map(r => r.kind === 'dialog' && r.path ? {...r, href: `/svelteit/dialog_?name=${encodeURIComponent(r.path)}`} : r)));
    cached.fetchedAt?.forEach(([path, time]) => fetchedAtByPath.set(path, time));
    cached.expanded?.forEach(path => expandedPaths.add(path));
  }
  const saveCache = () => store.setJson(CACHE_KEY, {rows: [...rowsByPath], fetchedAt: [...fetchedAtByPath], expanded: [...expandedPaths]}, sessionStorage);

  /* ── Path & clipboard helpers ──────────────────────────────────────── */
  const normPath = p => {
    const s = String(p || '').trim().replace(/^\/+/, '').replace(/^\.\//, '').replace(/\/+$/, '');
    return s || '.';
  };
  const parentOf = p => {
    const n = normPath(p);
    if (n === '.') return '.';
    const i = n.lastIndexOf('/');
    return i > 0 ? n.slice(0, i) : '.';
  };
  const baseOf = p => {
    const n = normPath(p);
    if (n === '.') return '.';
    const i = n.lastIndexOf('/');
    return i >= 0 ? n.slice(i + 1) : n;
  };
  const joinPath = (dir, name) => (!dir || dir === '.' ? name : `${dir}/${name}`);
  const staticUrl = p => '/static/' + normPath(p).split('/').map(encodeURIComponent).join('/') + '?download=true';
  const ancestorsOf = dir => {
    const n = normPath(dir);
    if (n === '.') return ['.'];
    const parts = n.split('/'), out = ['.'];
    for (let i = 0; i < parts.length; i++) out.push(parts.slice(0, i + 1).join('/'));
    return out;
  };
  function getCurrentContext() {
    const params = new URLSearchParams(location.search);
    if (location.pathname.startsWith('/dialog_') || location.pathname.startsWith('/svelteit/dialog_')) {
      const raw = normPath(params.get('name') || '');
      if (raw !== '.') {
        const dlgPath = raw.endsWith('.ipynb') ? raw : `${raw}.ipynb`;
        return {dir: parentOf(dlgPath), dlgPath};
      }
    }
    if (location.pathname === '/' || location.pathname === '/svelteit/' || location.pathname === '/svelteit') return {dir: normPath(params.get('at') || '.'), dlgPath: null};
    return {dir: '.', dlgPath: null};
  }
  const getClipboard = () => store.json(CLIP_KEY, null, sessionStorage);
  const setClipboard = item => item ? store.setJson(CLIP_KEY, item, sessionStorage) : store.del(CLIP_KEY, sessionStorage);
  function setStatus(msg) {
    const el = qs('.solveit-tree-status', panel);
    if (el) el.textContent = msg || '';
  }

/* #c4b5814f */
/* ── Minimal ZIP builders (for mkdir & renamed recursive folder copy) ── */
  function makeEmptyDirZip(dirName) {
    const nameBytes = new TextEncoder().encode(dirName.replace(/\/+$/, '') + '/');
    const n = nameBytes.length;
    const lfh = new Uint8Array(30 + n), lv = new DataView(lfh.buffer);
    lv.setUint32(0, 0x04034b50, true); lv.setUint16(4, 20, true); lv.setUint16(26, n, true);
    lfh.set(nameBytes, 30);
    const cdh = new Uint8Array(46 + n), cv = new DataView(cdh.buffer);
    cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 0x0314, true); cv.setUint16(6, 20, true);
    cv.setUint16(28, n, true); cv.setUint32(38, 0x41ed0010, true); cv.setUint32(42, 0, true);
    cdh.set(nameBytes, 46);
    const eocd = new Uint8Array(22), ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true); ev.setUint16(8, 1, true); ev.setUint16(10, 1, true);
    ev.setUint32(12, cdh.length, true); ev.setUint32(16, lfh.length, true);
    return new Blob([lfh, cdh, eocd], {type: 'application/zip'});
  }
  function renameZipTopDir(bytes, oldTop, newTop) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const dec = new TextDecoder(), enc = new TextEncoder();
    let eocd = bytes.length - 22;
    while (eocd >= 0 && view.getUint32(eocd, true) !== 0x06054b50) eocd--;
    if (eocd < 0) throw new Error('Invalid zip archive');
    const cdCount = view.getUint16(eocd + 10, true);
    if (cdCount === 0xffff) throw new Error('ZIP64 archives are not supported');
    const cdOff = view.getUint32(eocd + 16, true);
    const entries = [];
    let p = cdOff;
    for (let i = 0; i < cdCount; i++) {
      const nLen = view.getUint16(p + 28, true);
      const exLen = view.getUint16(p + 30, true);
      const cmLen = view.getUint16(p + 32, true);
      const lfhOff = view.getUint32(p + 42, true);
      const name = dec.decode(bytes.subarray(p + 46, p + 46 + nLen));
      entries.push({cdOff: p, cdLen: 46 + nLen + exLen + cmLen, nLen, lfhOff, name});
      p += 46 + nLen + exLen + cmLen;
    }
    const byLfh = [...entries].sort((a, b) => a.lfhOff - b.lfhOff);
    const prefix = oldTop.replace(/\/+$/, '') + '/';
    const newPrefix = newTop.replace(/\/+$/, '') + '/';
    const localParts = [];
    let curOff = 0;
    for (let i = 0; i < byLfh.length; i++) {
      const e = byLfh[i];
      const nextOff = i + 1 < byLfh.length ? byLfh[i + 1].lfhOff : cdOff;
      const origLfhNameLen = view.getUint16(e.lfhOff + 26, true);
      const renamed = e.name.startsWith(prefix) ? newPrefix + e.name.slice(prefix.length) : newPrefix + e.name;
      e.newNameBytes = enc.encode(renamed);
      e.newLfhOff = curOff;
      const head = new Uint8Array(bytes.subarray(e.lfhOff, e.lfhOff + 30));
      new DataView(head.buffer).setUint16(26, e.newNameBytes.length, true);
      const rest = bytes.subarray(e.lfhOff + 30 + origLfhNameLen, nextOff);
      localParts.push(head, e.newNameBytes, rest);
      curOff += head.length + e.newNameBytes.length + rest.length;
    }
    const newCdOff = curOff, cdParts = [];
    let newCdSize = 0;
    for (const e of entries) {
      const head = new Uint8Array(bytes.subarray(e.cdOff, e.cdOff + 46));
      const hv = new DataView(head.buffer);
      hv.setUint16(28, e.newNameBytes.length, true);
      hv.setUint32(42, e.newLfhOff, true);
      const rest = bytes.subarray(e.cdOff + 46 + e.nLen, e.cdOff + e.cdLen);
      cdParts.push(head, e.newNameBytes, rest);
      newCdSize += head.length + e.newNameBytes.length + rest.length;
    }
    const newEocd = new Uint8Array(bytes.subarray(eocd));
    const ev = new DataView(newEocd.buffer);
    ev.setUint32(12, newCdSize, true);
    ev.setUint32(16, newCdOff, true);
    return new Blob([...localParts, ...cdParts, newEocd], {type: 'application/zip'});
  }

/* #18757c3f */
/* ── Backend requests ──────────────────────────────────────────────── */
  async function getRows(dirPath) {
    const cleanDir = normPath(dirPath);
    const q = cleanDir === '.' ? '' : `?path=${encodeURIComponent(cleanDir)}`;
    const r = await fetch(`/svelteit/files${q}`, {credentials: 'same-origin'});
    if (!r.ok) throw new Error(`File listing failed: ${r.status}`);
    const {entries = []} = await r.json();
    return entries.map(e => {
      const relPath = normPath(e.path || joinPath(cleanDir, e.name));
      const isDir = e.type === 'directory', isDlg = !isDir && relPath.endsWith('.ipynb');
      const kind = isDir ? 'directory' : isDlg ? 'dialog' : 'file';
      return {
        id: relPath, name: isDlg ? e.name.replace(/\.ipynb$/, '') : e.name, filename: e.name, kind,
        href: isDlg ? `/svelteit/dialog_?name=${encodeURIComponent(relPath)}` : (isDir ? null : `/file_editor_?fp=${encodeURIComponent(relPath)}`),
        path: relPath, parentPath: parentOf(relPath), delUrl: null, dlUrl: null,
      };
    });
  }

  async function uploadBlob(folder, filename, blob, extract = false) {
    const fd = new FormData();
    fd.append('files', new File([blob], filename, {type: blob.type || 'application/octet-stream'}));
    if (extract) fd.append('extract_archives', 'on');
    const r = await fetch(`/upload_file_?folder=${encodeURIComponent(normPath(folder))}`, {
      method: 'POST', credentials: 'same-origin', headers: {'HX-Request': 'true'}, body: fd,
    });
    if (!r.ok) throw new Error(`Upload failed: HTTP ${r.status} ${(await r.text()).trim()}`);
  }

  async function downloadBytes(node) {
    const url = node.dlUrl || staticUrl(node.path);
    const r = await fetch(new URL(url, location.href), {credentials: 'same-origin'});
    if (!r.ok) throw new Error(`Download failed: HTTP ${r.status}`);
    return new Uint8Array(await r.arrayBuffer());
  }

  async function deleteRecursive(node) {
    if (node.kind === 'directory') {
      const children = await getRows(node.path);
      for (const child of children) await deleteRecursive(child);
    }
    const url = node.delUrl || (node.kind === 'dialog'
      ? `/rm_dialog_?name=${encodeURIComponent(node.path)}`
      : `/delete_file_?filename=${encodeURIComponent(node.path)}`);
    const r = await fetch(new URL(url, location.href), {method: 'POST', credentials: 'same-origin', headers: {'HX-Request': 'true'}});
    if (!r.ok) {
      const detail = (await r.text()).trim();
      throw new Error(detail || `HTTP ${r.status}`);
    }
  }

  function purgeDirCache(dirPath) {
    const prefix = dirPath + '/';
    [...rowsByPath.keys()].filter(p => p === dirPath || p.startsWith(prefix)).forEach(p => {
      rowsByPath.delete(p); fetchedAtByPath.delete(p); expandedPaths.delete(p);
    });
  }

/* #b73a2155 */
/* ── Tree rendering & navigation ───────────────────────────────────── */
  const KIND_ORDER = {directory: 0, dialog: 1, file: 2};
  function nodesFor(path, curAncestors) {
    return (rowsByPath.get(path) || [])
      .filter(n => {
        const fname = n.filename || n.name || '';
        if (!hideDots || !fname.startsWith('.')) return true;
        return n.kind === 'directory' && curAncestors.has(n.path);
      })
      .sort((a, b) => {
        const ka = KIND_ORDER[a.kind] ?? 3, kb = KIND_ORDER[b.kind] ?? 3;
        if (ka !== kb) return ka - kb;
        return (a.name || '').localeCompare(b.name || '', undefined, {numeric: true, sensitivity: 'base'});
      })
      .map(node => node.kind !== 'directory' ? node : ({
        ...node,
        children: rowsByPath.has(node.path)
          ? nodesFor(node.path, curAncestors)
          : [{id: `loading:${node.path}`, name: 'Loading…', kind: 'loading', selectable: false}],
      }));
  }

  const findNode = path => liByPath.get(path) || null;
  const rowOf = li => li?.querySelector(':scope > details > summary.solveit-tree-row, :scope > .solveit-tree-row') || null;
  const folderDetailsOf = li => li?.querySelector(':scope > details.solveit-tree-folder') || null;
  const nodeOf = target => {
    const li = target?.closest?.('li.solveit-tree-item[data-path]');
    return li ? nodeByPath.get(li.dataset.path) || null : null;
  };

  function focusPath(path) {
    const row = rowOf(findNode(path));
    if (!row) return false;
    row.scrollIntoView({block: 'nearest'});
    row.focus();
    return true;
  }

  function filterNodes(nodes, q) {
    const out = [];
    for (const node of nodes) {
      const selfMatch = (node.name || '').toLowerCase().includes(q) || (node.path || '').toLowerCase().includes(q);
      if (node.kind === 'directory') {
        const kids = filterNodes(node.children || [], q);
        if (selfMatch || kids.length) out.push({...node, children: kids.length ? kids : (selfMatch ? node.children : []), _forceOpen: kids.length > 0});
      } else if (selfMatch) out.push(node);
    }
    return out;
  }

  function buildRow(node, {dir, dlgPath, touch}) {
    const {el} = window.__craftCMCore;
    const isDir = node.kind === 'directory';
    const row = el(isDir ? 'summary' : 'div', {cls: `solveit-tree-row solveit-tree-${node.kind}`, role: 'treeitem', tabIndex: 0});
    if (node.kind !== 'loading' && !touch) row.draggable = true;
    if ((dlgPath && node.path === dlgPath) || (!dlgPath && dir !== '.' && node.path === dir)) row.classList.add('solveit-tree-current');
    row.append(el('span', {cls: isDir ? 'solveit-tree-caret' : 'solveit-tree-caret-spacer', 'aria-hidden': 'true'}, isDir ? '▸' : ''));
    if (node.kind !== 'loading') {
      if (isDir) {
        row.append(el('span', {cls: 'solveit-tree-icon solveit-tree-folder-icon', 'aria-hidden': 'true'}));
      } else {
        const fname = node.filename || node.name || '';
        const ext = fname.includes('.') ? fname.split('.').pop().toLowerCase() : '';
        const icons = {js: 'file_type_js.svg', css: 'file_type_css.svg', json: 'file_type_json.svg'};
        const icon = node.kind === 'dialog' ? 'file_type_ipynb.svg' : (icons[ext] || 'default_file.svg');
        row.append(el('img', {cls: 'solveit-tree-icon', src: `/static/.craft-assets/vscode-icons/${icon}`, alt: ''}));
      }
    }
    row.append(el('span', {cls: 'solveit-tree-label'}, node.name));
    if (isDir) {
      const up = el('button', {
        type: 'button', cls: 'solveit-tree-row-upload', quiet: '', 'data-size': 'xs', tabIndex: -1,
        title: `Upload into ${node.name}`, 'aria-label': `Upload into ${node.name}`,
      });
      up.innerHTML = UPLOAD_SVG;
      row.append(up);
    }
    if (touch && node.kind !== 'loading') {
      const t = `Actions for ${node.name}`;
      row.append(el('button', {type: 'button', cls: 'solveit-tree-row-more', quiet: '', 'data-size': 'xs', tabIndex: -1, title: t, 'aria-label': t}, '⋯'));
    }
    return row;
  }

  function buildList(nodes, ctx) {
    const {el} = window.__craftCMCore;
    const ul = el('ul', {cls: 'solveit-tree-list', role: 'group'});
    for (const node of nodes) {
      const li = el('li', {cls: 'solveit-tree-item', role: 'none'});
      if (node.path) {
        li.dataset.path = node.path;
        nodeByPath.set(node.path, node);
        liByPath.set(node.path, li);
      }
      const row = buildRow(node, ctx);
      if (node.kind === 'directory') {
        const details = el('details', {cls: 'solveit-tree-folder'});
        if (expandedPaths.has(node.path) || node._forceOpen) details.open = true;
        details.append(row, buildList(node.children || [], ctx));
        details.addEventListener('toggle', () => {
          if (!details.isConnected) return;
          if (details.open) loadFolder(node.path);
          if (!filterText.trim()) {
            if (details.open) expandedPaths.add(node.path);
            else expandedPaths.delete(node.path);
            saveCache();
          }
        });
        li.append(details);
      } else {
        li.append(row);
      }
      ul.append(li);
    }
    return ul;
  }

  function renderTree() {
    if (!panel) return;
    const treeEl = panel.querySelector('#solveit-file-tree');
    const prevScroll = treeEl ? treeEl.scrollTop : 0;
    const focused = createDraft?.input;
    const draftFocus = focused && document.activeElement === focused ? [focused.selectionStart, focused.selectionEnd] : null;
    const activePath = panel.contains(document.activeElement)
      ? document.activeElement?.closest?.('li.solveit-tree-item[data-path]')?.dataset.path
      : null;
    const ctx = {...getCurrentContext(), touch: !!window.craftMobile?.active()};
    const curAncestors = new Set(ancestorsOf(ctx.dir));
    const q = filterText.trim().toLowerCase();
    const data = q ? filterNodes(nodesFor('.', curAncestors), q) : nodesFor('.', curAncestors);
    nodeByPath.clear(); liByPath.clear();
    treeEl.replaceChildren(buildList(data, ctx));
    rendered = true;
    mountCreate();
    if (draftFocus && createDraft?.input.isConnected) {
      const input = createDraft.input;
      input.focus({preventScroll: true});
      input.setSelectionRange(...draftFocus);
    } else if (activePath) {
      rowOf(findNode(activePath))?.focus({preventScroll: true});
    }
    const rootLabel = panel.querySelector('.solveit-tree-rootbar-path');
    if (rootLabel) rootLabel.textContent = ctx.dir === '.' ? '~/' : `~/${ctx.dir}`;
    if (treeEl && prevScroll) treeEl.scrollTop = prevScroll;
  }

  async function loadFolder(path, force = false) {
    const clean = normPath(path);
    if ((!force && rowsByPath.has(clean)) || loadingPaths.has(clean)) return;
    loadingPaths.add(clean);
    try {
      rowsByPath.set(clean, await getRows(clean));
      fetchedAtByPath.set(clean, Date.now());
      saveCache();
      renderTree();
    } catch (err) { setStatus(`Could not load folder: ${err.message || err}`); }
    finally { loadingPaths.delete(clean); }
  }

  async function refreshDirs(...dirs) {
    const targets = [...new Set(dirs.map(normPath))];
    await Promise.all(targets.map(async p => {
      rowsByPath.set(p, await getRows(p));
      fetchedAtByPath.set(p, Date.now());
    }));
    saveCache();
    renderTree();
  }

  function activeRefreshPaths() {
    const set = new Set(['.']);
    for (const p of expandedPaths) set.add(p);
    return [...set];
  }

  async function refreshTree() {
    const button = panel.querySelector('.solveit-tree-refresh');
    button.disabled = true; setStatus('Refreshing files…');
    try {
      const keys = activeRefreshPaths();
      const results = await Promise.allSettled(keys.map(async p => [p, await getRows(p)]));
      let changed = false;
      results.forEach((res, i) => {
        if (res.status === 'fulfilled') {
          const [p, rows] = res.value;
          const prev = rowsByPath.get(p);
          if (!prev || JSON.stringify(prev) !== JSON.stringify(rows)) changed = true;
          rowsByPath.set(p, rows); fetchedAtByPath.set(p, Date.now());
        } else if (keys[i] !== '.') {
          rowsByPath.delete(keys[i]); fetchedAtByPath.delete(keys[i]); expandedPaths.delete(keys[i]);
          changed = true;
        }
      });
      saveCache();
      if (changed || !rendered) renderTree();
      setStatus('');
    } catch (err) { setStatus(`Could not refresh files: ${err.message || err}`); }
    finally { button.disabled = false; }
  }

  async function ensureCurrentDirLoaded() {
    const {dir} = getCurrentContext();
    const chain = ancestorsOf(dir);
    const missing = [];
    for (const p of chain) {
      if (p !== '.') expandedPaths.add(p);
      if (!rowsByPath.has(p)) missing.push(p);
    }
    if (missing.length) {
      const results = await Promise.all(missing.map(async p => [p, await getRows(p)]));
      const now = Date.now();
      for (const [p, rows] of results) {
        rowsByPath.set(p, rows);
        fetchedAtByPath.set(p, now);
      }
    }
    saveCache();
  }

  function openNode(node) {
    if (!node.href) return;
    // On a phone the drawer covers the content: get it out of the way (and don't restore it after navigation).
    if (window.craftMobile?.active() && panel?.classList.contains('open')) closePanel();
    if (node.kind === 'dialog') { location.href = node.href; return; }
    const url = new URL(node.href, location.href); url.pathname = '/file_editor_';
    if (!tempEditor) {
      tempEditor = mountModal('ft_temp_editor', {
        refs: {close: 'button', frame: 'iframe'},
        closeOnBackdrop: false,
        onClose: () => { document.documentElement.classList.remove('craft-temp-editor-open'); tempEditor.frame.src = 'about:blank'; },
      });
      const {frame} = tempEditor;
      on(frame, 'load', () => {
        on(frame.contentWindow, 'keydown', e => {
          if (window.solveitHotkeys?.dispatch(e)) { e.preventDefault(); e.stopImmediatePropagation(); }
        }, true);
        // Phone: the overlay bar already names the file and closes it, so give Monaco the page's own header room too.
        const fd = frame.contentDocument;
        if (window.craftMobile?.active() && fd?.head && !fd.getElementById('craft-mobile-file-editor')) {
          const st = fd.createElement('style'); st.id = 'craft-mobile-file-editor';
          st.textContent = 'body > div.h-screen > header { display: none !important; } body > div.h-screen { padding: 0 !important; gap: 0 !important; } #file_editor { border: 0 !important; }';
          fd.head.append(st);
          frame.contentWindow.dispatchEvent(new Event('resize'));
        }
      });
    }
    qs('strong', tempEditor.root).textContent = url.searchParams.get('fp') || 'File editor';
    document.documentElement.classList.add('craft-temp-editor-open'); tempEditor.open(); tempEditor.frame.src = url.href;
  }

  function handleTreeClick(e) {
    if (e.target.closest('.solveit-tree-create')) return;
    const li = e.target.closest('li.solveit-tree-item[data-path]');
    if (!li) return;
    const node = nodeByPath.get(li.dataset.path);
    if (!node) return;
    const moreBtn = e.target.closest('.solveit-tree-row-more');
    if (moreBtn) {
      e.preventDefault(); e.stopPropagation();
      const row = rowOf(li) || moreBtn;
      showMenu({target: row, currentTarget: moreBtn, clientX: 0, clientY: 0, preventDefault() {}, stopPropagation() {}});
      return;
    }
    const upBtn = e.target.closest('.solveit-tree-row-upload');
    if (upBtn && node.kind === 'directory') {
      e.preventDefault(); e.stopPropagation();
      openUploadPop(node.path, upBtn);
      return;
    }
    if (node.kind !== 'directory' && node.href) openNode(node);
  }

/* #73352039 */
/* ── File operations: Create, Delete, Copy/Paste, Drag-Move ────────── */
  function validateName(raw, kind) {
    const trimmed = raw.trim();
    if (!trimmed) throw new Error('Enter a name.');
    if (trimmed === '.' || trimmed === '..' || /[\\/]/.test(trimmed)) throw new Error('Name cannot be "." or ".." or contain slashes.');
    if (kind === 'dialog') return trimmed.endsWith('.ipynb') ? trimmed : `${trimmed}.ipynb`;
    return trimmed;
  }

  function uniqueName(existingSet, filename, kind) {
    if (!existingSet.has(filename)) return filename;
    let stem = filename, ext = '';
    if (kind !== 'directory') {
      const dot = filename.lastIndexOf('.');
      if (dot > 0) { stem = filename.slice(0, dot); ext = filename.slice(dot); }
    }
    let candidate = `${stem} copy${ext}`, n = 2;
    while (existingSet.has(candidate)) candidate = `${stem} copy ${n++}${ext}`;
    return candidate;
  }

  async function withBusy(label, fn) {
    if (busy) { setStatus('Wait for the current file action to finish…'); return; }
    busy = true; setStatus(label);
    try { return await fn(); }
    catch (err) { setStatus(err.message || String(err)); }
    finally { busy = false; }
  }

  async function createItem(targetDir, kind, filename) {
    const existing = await getRows(targetDir);
    if (existing.some(r => r.filename === filename)) throw new Error(`'${filename}' already exists in this folder.`);
  if (kind === 'directory') {
    await uploadBlob(targetDir, '__mkdir__.zip', makeEmptyDirZip(filename), true);
  } else if (kind === 'dialog') {
    const nb = JSON.stringify({cells: [], metadata: {solveit: {mode: 'learning'}}, nbformat: 4, nbformat_minor: 5}, null, 1);
    await uploadBlob(targetDir, filename, new Blob([nb], {type: 'application/json'}), false);
  } else {
    await uploadBlob(targetDir, filename, new Blob([''], {type: 'text/plain'}), false);
  }
  }

  let createDraft;
  function dismissCreate(restoreFocus = false) {
    if (!createDraft) return;
    const {form, dir, targetPath} = createDraft;
    createDraft = null;
    form.remove();
    if (restoreFocus && !focusPath(targetPath || dir)) panel?.querySelector('.solveit-tree-filter')?.focus();
  }

  function mountCreate() {
    if (!createDraft) return;
    const {dir, targetPath, form} = createDraft;
    if (targetPath) rowOf(findNode(targetPath))?.after(form);
    else if (dir === '.') panel.querySelector('#solveit-file-tree').prepend(form);
    else findNode(dir)?.querySelector(':scope > details > summary')?.after(form);
  }

  function openInlineForm({dir, targetPath = null, label, value = '', selEnd = null}, onSubmit) {
    if (busy) { setStatus('Wait for the current file action to finish…'); return null; }
    dismissCreate();
    const {root: form, input, error} = mountTpl('ft_create_form', {refs: {input: 'input', error: '[role="alert"]'}});
    if (value) input.value = value; else input.placeholder = label;
    input.setAttribute('aria-label', label);
    const setError = msg => { error.textContent = msg; input.setAttribute('aria-invalid', String(!!msg)); };
    const draft = createDraft = {dir, targetPath, form, input};
    on(form, 'keydown', e => { e.stopPropagation(); if (e.key === 'Escape' && !e.isComposing && !input.readOnly) { e.preventDefault(); dismissCreate(true); } });
    on(input, 'input', () => setError(''));
    on(form, 'submit', async e => { e.preventDefault(); if (!input.readOnly && !busy) { setError(''); await onSubmit({input, setError, draft}); } });
    if (!targetPath && dir !== '.') { const d = folderDetailsOf(findNode(dir)); if (d && !d.open) d.open = true; }
    mountCreate(); input.focus();
    if (selEnd != null) input.setSelectionRange(0, selEnd);
    return draft;
  }

  function beginCreate(dir, kind) {
    const label = {dialog: 'New dialog name', file: 'New file name', directory: 'New folder name', auto: 'New name (.ipynb by default)'}[kind];
    openInlineForm({dir, label}, async ({input, setError, draft}) => {
      const raw = input.value.trim(), resolvedKind = kind === 'auto' ? (/^.+\.[^.]+$/.test(raw) && !raw.endsWith('.ipynb') ? 'file' : 'dialog') : kind;
      let filename;
      try { filename = validateName(raw, resolvedKind); } catch (err) { setError(err.message); return; }
      input.readOnly = busy = true; setStatus(`Creating '${filename}'…`);
      try { await createItem(dir, resolvedKind, filename); }
      catch (err) { setStatus(''); setError(err.message || String(err)); if (createDraft === draft) input.focus(); return; }
      finally { input.readOnly = busy = false; }
      if (createDraft === draft) dismissCreate();
      if (dir !== '.') expandedPaths.add(dir);
      try { await refreshDirs(dir); } catch (err) { setStatus(`Created '${filename}', but could not refresh: ${err.message || err}`); return; }
      if (!createDraft && panel?.classList.contains('open')) focusPath(joinPath(dir, filename));
      setStatus(hideDots && filename.startsWith('.') ? `Created '${filename}' (hidden by .* filter)` : `Created '${filename}'`);
    });
  }

  async function deleteNode(node) {
    const {dlgPath} = getCurrentContext();
    const affectsActive = dlgPath && (dlgPath === node.path || (node.kind === 'directory' && dlgPath.startsWith(node.path + '/')));
    const msg = node.kind === 'directory'
      ? `Delete folder '${node.name}' and all its contents? This cannot be undone.`
      : `Delete '${node.filename || node.name}'? This cannot be undone.`;
    if (!confirm(affectsActive ? `${msg}\n\nNote: This includes the currently open dialog.` : msg)) return;
    await withBusy(`Deleting '${node.filename || node.name}'…`, async () => {
      await deleteRecursive(node);
      if (node.kind === 'directory') purgeDirCache(node.path);
      const clip = getClipboard();
      if (clip && (clip.path === node.path || (node.kind === 'directory' && clip.path.startsWith(node.path + '/')))) {
        setClipboard(null);
      }
      await refreshDirs(node.parentPath || '.');
      setStatus(`Deleted '${node.filename || node.name}'`);
      if (affectsActive) location.href = '/svelteit/';
    });
  }

  function copyNode(node) {
    setClipboard({
      path: node.path,
      filename: node.filename || baseOf(node.path),
      name: node.name,
      kind: node.kind,
      dlUrl: node.dlUrl || staticUrl(node.path),
      parentPath: node.parentPath || parentOf(node.path),
    });
    setStatus(`Copied '${node.filename || node.name}'`);
  }

  function canPaste(src, destDir) {
    if (!src) return false;
    const d = normPath(destDir);
    if (src.kind === 'directory' && (d === src.path || d.startsWith(src.path + '/'))) return false;
    return true;
  }

  async function pasteNodeInto(src, destDir) {
    const targetDir = normPath(destDir);
    if (!canPaste(src, targetDir)) { setStatus('Cannot paste a folder into itself.'); return; }
    await withBusy(`Pasting '${src.filename}'…`, async () => {
      const existing = await getRows(targetDir);
      const existingNames = new Set(existing.map(r => r.filename));
      const targetName = uniqueName(existingNames, src.filename, src.kind);
      const bytes = await downloadBytes(src);
      if (src.kind === 'directory') {
        const zipBlob = targetName === src.filename
          ? new Blob([bytes], {type: 'application/zip'})
          : renameZipTopDir(bytes, src.filename, targetName);
        await uploadBlob(targetDir, `${targetName}.zip`, zipBlob, true);
      } else {
        await uploadBlob(targetDir, targetName, new Blob([bytes]), false);
      }
      if (targetDir !== '.') expandedPaths.add(targetDir);
      await refreshDirs(targetDir);
      const newPath = joinPath(targetDir, targetName);
      focusPath(newPath);
      setStatus(`Pasted '${targetName}'`);
    });
  }

  function canDrop(src, destDir) {
    if (!src || src.kind === 'loading') return false;
    const d = normPath(destDir);
    if ((src.parentPath || parentOf(src.path)) === d) return false;
    if (src.kind === 'directory' && (d === src.path || d.startsWith(src.path + '/'))) return false;
    return true;
  }

  async function relocateNode(node, targetDir, newName, {confirmVerb, busyLabel, abortVerb, doneLabel, existsMsg, matchKind = false, transformDirBytes = null}) {
    const {dlgPath} = getCurrentContext();
    const affectsActive = dlgPath && (dlgPath === node.path || (node.kind === 'directory' && dlgPath.startsWith(node.path + '/')));
    if (affectsActive && !confirm(`'${node.filename}' includes the currently open dialog. ${confirmVerb} it will reload at the new location. Continue?`)) return;

    await withBusy(busyLabel, async () => {
      const destBefore = await getRows(targetDir);
      if (destBefore.some(r => r.filename === newName)) throw new Error(existsMsg);

      const bytes = await downloadBytes(node);
      if (node.kind === 'directory') {
        const zipBlob = transformDirBytes ? transformDirBytes(bytes) : new Blob([bytes], {type: 'application/zip'});
        await uploadBlob(targetDir, `${newName}.zip`, zipBlob, true);
      } else {
        await uploadBlob(targetDir, newName, new Blob([bytes]), false);
      }
      const destAfter = await getRows(targetDir);
      const created = destAfter.find(r => r.filename === newName && (!matchKind || r.kind === node.kind));
      if (!created) throw new Error(`${abortVerb} aborted: '${newName}' did not appear`);

      await deleteRecursive(node);
      const wasExpanded = node.kind === 'directory' && expandedPaths.has(node.path);
      if (node.kind === 'directory') purgeDirCache(node.path);
      const newPath = joinPath(targetDir, newName);
      if (wasExpanded) expandedPaths.add(newPath);
      if (targetDir !== '.') expandedPaths.add(targetDir);

      const clip = getClipboard();
      if (clip && (clip.path === node.path || (node.kind === 'directory' && clip.path.startsWith(node.path + '/')))) setClipboard(null);

      rowsByPath.set(targetDir, destAfter); fetchedAtByPath.set(targetDir, Date.now());
      const srcDir = node.parentPath || parentOf(node.path) || '.';
      const dirsToRefresh = srcDir === targetDir ? [targetDir] : [srcDir];
      if (wasExpanded) dirsToRefresh.push(newPath);
      await refreshDirs(...dirsToRefresh);
      focusPath(newPath);
      setStatus(doneLabel);

      if (affectsActive) {
        const nextDlg = dlgPath === node.path ? newPath : newPath + dlgPath.slice(node.path.length);
        location.href = `/svelteit/dialog_?name=${encodeURIComponent(nextDlg)}`;
      }
    });
  }

  async function moveNode(src, destDir) {
    const targetDir = normPath(destDir);
    if (!canDrop(src, targetDir)) return;
    const destDisp = targetDir === '.' ? '~/' : targetDir + '/';
    await relocateNode(src, targetDir, src.filename, {
      confirmVerb: 'Moving',
      busyLabel: `Moving '${src.filename}' to ${destDisp}…`,
      abortVerb: 'Move',
      doneLabel: `Moved '${src.filename}' to ${destDisp}`,
      existsMsg: `Cannot move: '${src.filename}' already exists in ${targetDir === '.' ? '~/' : targetDir}`,
      matchKind: true,
    });
  }

  function renameNode(node) {
    if (!node || node.kind === 'loading') return;
    const oldName = node.filename || baseOf(node.path), dir = node.parentPath || parentOf(node.path);
    const dot = node.kind !== 'directory' ? oldName.lastIndexOf('.') : -1;
    openInlineForm({dir, targetPath: node.path, label: `Rename ${oldName}`, value: oldName, selEnd: dot > 0 ? dot : oldName.length}, async ({input, setError, draft}) => {
      let newName;
      try { newName = validateName(input.value, 'file'); } catch (err) { setError(err.message || 'Invalid name.'); return; }
      if (newName === oldName) { dismissCreate(true); return; }
      input.readOnly = true;
      try {
        await relocateNode(node, dir, newName, {
          confirmVerb: 'Renaming', busyLabel: `Renaming '${oldName}' to '${newName}'…`, abortVerb: 'Rename',
          doneLabel: `Renamed '${oldName}' to '${newName}'`, existsMsg: `'${newName}' already exists in ${dir === '.' ? '~/' : dir}`,
          transformDirBytes: bytes => renameZipTopDir(bytes, oldName, newName),
        });
      } finally { input.readOnly = false; if (createDraft === draft) dismissCreate(); }
    });
  }

/* #e08775ac */
/* ── Upload (files & folders, via drag-and-drop or Upload popover) ─── */
  function snapshotDataTransfer(dt) {
    const entries = dt?.items
      ? [...dt.items].filter(it => it.kind === 'file').map(it => it.webkitGetAsEntry?.()).filter(Boolean)
      : [];
    const files = dt?.files ? [...dt.files] : [];
    return {entries, files};
  }

  function readAllDirEntries(dirEntry) {
    return new Promise((resolve, reject) => {
      const reader = dirEntry.createReader(), all = [];
      const next = () => reader.readEntries(batch => {
        if (!batch.length) resolve(all);
        else { all.push(...batch); next(); }
      }, reject);
      next();
    });
  }

  async function collectFromEntries(entries) {
    const items = [];
    for (const entry of entries) {
      if (!entry) continue;
      if (entry.isFile) {
        const file = await new Promise((res, rej) => entry.file(res, rej));
        items.push({kind: 'file', name: entry.name || file.name, file});
      } else if (entry.isDirectory) {
        const dirs = [], files = [];
        const walk = async (dirEntry, relDir) => {
          const children = await readAllDirEntries(dirEntry);
          for (const child of children) {
            if (child.isDirectory) {
              const nextRel = relDir ? `${relDir}/${child.name}` : child.name;
              dirs.push(nextRel);
              await walk(child, nextRel);
            } else if (child.isFile) {
              const file = await new Promise((res, rej) => child.file(res, rej));
              files.push({relDir, name: child.name || file.name, file});
            }
          }
        };
        await walk(entry, '');
        items.push({kind: 'directory', name: entry.name, dirs, files});
      }
    }
    return items;
  }

  function collectFromFileList(fileList) {
    const files = [...(fileList || [])];
    const dirsByTop = new Map(), items = [];
    for (const file of files) {
      const rel = (file.webkitRelativePath || '').replace(/^\/+/, '');
      if (rel && rel.includes('/')) {
        const parts = rel.split('/'), top = parts[0];
        if (!dirsByTop.has(top)) {
          const rec = {kind: 'directory', name: top, dirs: new Set(), files: []};
          dirsByTop.set(top, rec);
          items.push(rec);
        }
        const rec = dirsByTop.get(top);
        let acc = '';
        for (const seg of parts.slice(1, -1)) { acc = acc ? `${acc}/${seg}` : seg; rec.dirs.add(acc); }
        rec.files.push({relDir: acc, name: parts[parts.length - 1], file});
      } else {
        items.push({kind: 'file', name: file.name, file});
      }
    }
    return items.map(it => it.kind === 'directory' ? {...it, dirs: [...it.dirs]} : it);
  }

  async function handleDroppedTransfer(destDir, snap) {
    try {
      const items = snap.entries.length ? await collectFromEntries(snap.entries) : collectFromFileList(snap.files);
      await uploadItemsTo(destDir, items);
    } catch (err) {
      setStatus('Upload failed: ' + (err.message || err));
    }
  }

  async function uploadItemsTo(targetDir, items) {
    const dest = normPath(targetDir);
    if (!items.length) { setStatus('No files found to upload.'); return; }
    await withBusy(`Uploading to ${dest === '.' ? '~/' : dest + '/'}…`, async () => {
      const existing = await getRows(dest);
      const existingNames = new Set(existing.map(r => r.filename));
      const createdPaths = [], dirsToRefresh = new Set([dest]);
      let uploadedFiles = 0, createdDirs = 0;

      for (const item of items) {
        if (item.kind === 'file') {
          const targetName = uniqueName(existingNames, item.name, 'file');
          existingNames.add(targetName);
          setStatus(`Uploading '${targetName}'…`);
          await uploadBlob(dest, targetName, item.file, false);
          uploadedFiles++;
          createdPaths.push(joinPath(dest, targetName));
        } else {
          const targetDirName = uniqueName(existingNames, item.name, 'directory');
          existingNames.add(targetDirName);
          const rootCreated = joinPath(dest, targetDirName);
          setStatus(`Creating folder '${targetDirName}'…`);
          await uploadBlob(dest, '__mkdir__.zip', makeEmptyDirZip(targetDirName), true);
          createdDirs++;
          createdPaths.push(rootCreated);

          const sortedDirs = [...new Set(item.dirs)].sort((a, b) => a.split('/').length - b.split('/').length);
          for (const relSub of sortedDirs) {
            const parentSub = parentOf(relSub);
            const parentFull = parentSub === '.' ? rootCreated : joinPath(rootCreated, parentSub);
            await uploadBlob(parentFull, '__mkdir__.zip', makeEmptyDirZip(baseOf(relSub)), true);
            createdDirs++;
          }
          for (const f of item.files) {
            const fileParent = f.relDir ? joinPath(rootCreated, f.relDir) : rootCreated;
            setStatus(`Uploading '${f.name}'…`);
            await uploadBlob(fileParent, f.name, f.file, false);
            uploadedFiles++;
          }
          if (rowsByPath.has(rootCreated)) dirsToRefresh.add(rootCreated);
        }
      }

      if (dest !== '.') expandedPaths.add(dest);
      await refreshDirs(...dirsToRefresh);
      if (createdPaths.length) focusPath(createdPaths[createdPaths.length - 1]);
      const parts = [];
      if (uploadedFiles) parts.push(`${uploadedFiles} file${uploadedFiles === 1 ? '' : 's'}`);
      if (createdDirs) parts.push(`${createdDirs} folder${createdDirs === 1 ? '' : 's'}`);
      const hiddenCount = hideDots ? createdPaths.filter(p => baseOf(p).startsWith('.')).length : 0;
      const suffix = hiddenCount ? ' (hidden by .* filter)' : '';
      setStatus(`Uploaded ${parts.join(', ')} to ${dest === '.' ? '~/' : dest + '/'}${suffix}`);
    });
  }

  function closeUploadPop() {
    if (!uploadPop) return false;
    const pop = uploadPop;
    uploadPop = null;
    const wasOpen = pop.matches(':popover-open');
    if (wasOpen) pop.hidePopover();
    pop.remove();
    return wasOpen;
  }

  function openUploadPop(targetDir, anchorEl = null) {
    const dest = normPath(targetDir);
    closeMenu(); closeUploadPop();
    const {root: pop, dest: destEl, files: filesInput, dir: dirInput, drop: dropZone, close: closeBtn, pickFiles, pickDir} = mountTpl('ft_upload_pop', {refs: {
      dest: '.solveit-tree-upload-dest', files: '.solveit-tree-upload-input-files',
      dir: '.solveit-tree-upload-input-dir', drop: '.solveit-tree-upload-drop',
      close: '.solveit-tree-upload-x', pickFiles: '.solveit-tree-upload-pick-files',
      pickDir: '.solveit-tree-upload-pick-dir',
    }});
    uploadPop = pop;
    pop.setAttribute('aria-label', `Upload to ${dest === '.' ? '~/' : dest}`);
    const labelPath = dest === '.' ? '~/' : `~/${dest}/`;
    destEl.textContent = `Upload to ${labelPath}`; destEl.title = labelPath;

    closeBtn.onclick = () => closeUploadPop();
    pickFiles.onclick = () => { filesInput.value = ''; filesInput.click(); };
    pickDir.onclick = () => { dirInput.value = ''; dirInput.click(); };

    const onPicked = input => () => {
      const items = collectFromFileList(input.files);
      closeUploadPop();
      if (items.length) uploadItemsTo(dest, items);
    };
    on(filesInput, 'change', onPicked(filesInput));
    on(dirInput, 'change', onPicked(dirInput));

    on(dropZone, {
      dragover: e => {
        e.preventDefault(); e.stopPropagation();
        e.dataTransfer.dropEffect = 'copy';
        dropZone.classList.add('dragover');
      },
      dragleave: e => {
        if (!dropZone.contains(e.relatedTarget)) dropZone.classList.remove('dragover');
      },
      drop: e => {
        e.preventDefault(); e.stopPropagation();
        dropZone.classList.remove('dragover');
        const snap = snapshotDataTransfer(e.dataTransfer);
        closeUploadPop();
        handleDroppedTransfer(dest, snap);
      },
    });

    document.body.append(pop);
    on(pop, 'toggle', e => {
      if (e.newState === 'closed' && uploadPop === pop) { pop.remove(); uploadPop = null; }
    });
    pop.showPopover();
    const b = anchorEl?.getBoundingClientRect?.() || panel.getBoundingClientRect();
    const r = pop.getBoundingClientRect();
    pop.style.left = Math.max(4, Math.min(b.left, innerWidth - r.width - 4)) + 'px';
    pop.style.top = Math.max(4, Math.min(b.bottom + 4, innerHeight - r.height - 4)) + 'px';
    pop.querySelector('.solveit-tree-upload-pick-files')?.focus();
  }

  function collapseAllFolders() {
    closeMenu(); closeUploadPop(); dismissCreate();
    expandedPaths.clear();
    saveCache();
    if (rendered) renderTree();
    setStatus('Collapsed all folders');
  }

/* #8c1d01d4 */
/* ── Context menu ──────────────────────────────────────────────────── */
  function closeMenu() { if (!menu?.isOpen()) return false; menu.close(); return true; }

  async function copyNodePath(node) {
    const path = `/app/data/${node.path}`;
    try {
      await navigator.clipboard.writeText(path);
      setStatus(`Copied path: ${path}`);
    } catch (err) { setStatus(`Could not copy path: ${err.message}`); }
  }

  function showMenu(e, forcedDir = null) {
    if (e.target.closest('.solveit-tree-create')) return;
    const li = forcedDir ? null : e.target.closest('li.solveit-tree-item[data-path]');
    const node = li ? nodeByPath.get(li.dataset.path) || null : null;
    if (node?.kind === 'loading') return;
    e.preventDefault(); e.stopPropagation(); closeMenu();

    const clip = getClipboard();
    menu ||= mountMenu('ft_menu');
    menu.root.replaceChildren();
    const item = (label, fn, {disabled = false, title = '', danger = false} = {}) => {
      menu.root.append(window.__craftCMCore.el('button', {
        type: 'button', role: 'menuitem', quiet: '', disabled, title: title || null, cls: danger ? 'danger' : null, danger: danger ? '' : null,
        onClick: ev => { ev.stopPropagation(); closeMenu(); fn(); },
      }, label));
    };
    const sep = () => { menu.root.append(window.__craftCMCore.el('hr', {cls: 'solveit-tree-menu-sep'})); };

    if (!node || node.kind === 'directory') {
      const targetDir = forcedDir ? normPath(forcedDir) : (node ? node.path : '.');
      item('New Dialog…', () => beginCreate(targetDir, 'dialog'));
      item('New File…', () => beginCreate(targetDir, 'file'));
      item('New Folder…', () => beginCreate(targetDir, 'directory'));
      item('Upload…', () => openUploadPop(targetDir, li || e.currentTarget));
      sep();
      if (node) {
        item('Rename…', () => renameNode(node));
        item('Copy', () => copyNode(node));
        item('Copy Path', () => copyNodePath(node));
      }
      item(clip ? `Paste '${clip.filename}'` : 'Paste', () => pasteNodeInto(clip, targetDir), {
        disabled: !clip || !canPaste(clip, targetDir),
        title: !clip ? 'Copy a file, dialog, or folder first' : (!canPaste(clip, targetDir) ? 'Cannot paste a folder into itself' : ''),
      });
      if (node) {
        sep();
        item('Delete…', () => deleteNode(node), {danger: true});
      }
    } else {
      const targetDir = node.parentPath || '.';
      item('Open', () => openNode(node), {disabled: !node.href});
      item('Upload…', () => openUploadPop(targetDir, li || e.currentTarget));
      sep();
      item('Rename…', () => renameNode(node));
      item('Copy', () => copyNode(node));
      item('Copy Path', () => copyNodePath(node));
      item(clip ? `Paste '${clip.filename}'` : 'Paste', () => pasteNodeInto(clip, targetDir), {
        disabled: !clip || !canPaste(clip, targetDir),
        title: !clip ? 'Copy a file, dialog, or folder first' : (!canPaste(clip, targetDir) ? 'Cannot paste a folder into itself' : ''),
      });
      item('Duplicate', () => pasteNodeInto(node, targetDir));
      sep();
      item('Delete…', () => deleteNode(node), {danger: true});
    }

    const anchor = li || e.currentTarget;
    const at = (e.clientX || e.clientY) ? {x: e.clientX, y: e.clientY} : (b => ({x: b.left + 24, y: b.bottom}))(anchor.getBoundingClientRect());
    menu.openAt(at.x, at.y);
    menu.items()[0]?.focus();
  }

  /* ── Drag and drop ─────────────────────────────────────────────────── */
  function clearDropState() {
    if (dropHighlightEl) { dropHighlightEl.classList.remove('solveit-tree-drop-target'); dropHighlightEl = null; }
    clearTimeout(hoverExpandTimer); hoverExpandTimer = null; hoverExpandPath = null;
  }

  function resolveDropTarget(targetEl) {
    const rootbar = panel?.querySelector('.solveit-tree-rootbar');
    if (targetEl.closest?.('.solveit-tree-rootbar')) return {destDir: '.', highlightEl: rootbar, dirLi: null};
    const li = targetEl.closest?.('li.solveit-tree-item[data-path]');
    if (!li) return {destDir: '.', highlightEl: rootbar, dirLi: null};
    const node = nodeByPath.get(li.dataset.path);
    if (!node || node.kind === 'loading') return null;
    if (node.kind === 'directory') return {destDir: node.path, highlightEl: rowOf(li), dirLi: li};
    const destDir = node.parentPath || '.';
    const parentLi = destDir === '.' ? null : findNode(destDir);
    return {destDir, highlightEl: parentLi ? rowOf(parentLi) : rootbar, dirLi: parentLi};
  }

  function wireDragAndDrop(treeEl, rootbar) {
    treeEl.addEventListener('dragstart', e => {
      const li = e.target.closest('li.solveit-tree-item[data-path]');
      const node = li ? nodeByPath.get(li.dataset.path) : null;
      if (!node || node.kind === 'loading') { e.preventDefault(); return; }
      closeMenu();
      draggedNode = node;
      li.classList.add('solveit-tree-dragging');
      e.dataTransfer.effectAllowed = 'move';
      try {
        e.dataTransfer.setData('application/x-solveit-node', JSON.stringify(node));
        e.dataTransfer.setData('text/plain', node.path);
      } catch {}
    });

    const isExternalFileDrag = e => !draggedNode && [...(e.dataTransfer?.types || [])].includes('Files');

    const onDragOver = e => {
      const external = isExternalFileDrag(e);
      if (!draggedNode && !external) return;
      if (e.target.closest?.('.solveit-tree-upload-pop')) return;
      const target = resolveDropTarget(e.target);
      if (!target || (!external && !canDrop(draggedNode, target.destDir))) {
        clearDropState();
        e.dataTransfer.dropEffect = 'none';
        return;
      }
      e.preventDefault();
      e.dataTransfer.dropEffect = external ? 'copy' : 'move';
      if (dropHighlightEl !== target.highlightEl) {
        if (dropHighlightEl) dropHighlightEl.classList.remove('solveit-tree-drop-target');
        dropHighlightEl = target.highlightEl;
        dropHighlightEl?.classList.add('solveit-tree-drop-target');
      }
      const dirDetails = folderDetailsOf(target.dirLi);
      if (dirDetails && !dirDetails.open && target.destDir !== '.') {
        if (hoverExpandPath !== target.destDir) {
          clearTimeout(hoverExpandTimer);
          hoverExpandPath = target.destDir;
          hoverExpandTimer = setTimeout(() => {
            if (dirDetails.isConnected && !dirDetails.open) dirDetails.open = true;
          }, 600);
        }
      } else {
        clearTimeout(hoverExpandTimer); hoverExpandTimer = null; hoverExpandPath = null;
      }
    };

    const onDrop = e => {
      const external = isExternalFileDrag(e);
      if (!draggedNode && !external) return;
      if (e.target.closest?.('.solveit-tree-upload-pop')) return;
      e.preventDefault(); e.stopPropagation();
      const target = resolveDropTarget(e.target);
      clearDropState();
      if (external) {
        const snap = snapshotDataTransfer(e.dataTransfer);
        if (target) handleDroppedTransfer(target.destDir, snap);
        return;
      }
      const src = draggedNode;
      panel?.querySelectorAll('li.solveit-tree-dragging').forEach(el => el.classList.remove('solveit-tree-dragging'));
      draggedNode = null;
      if (target && canDrop(src, target.destDir)) moveNode(src, target.destDir);
    };

    const onDragEnd = () => {
      clearDropState();
      panel?.querySelectorAll('li.solveit-tree-dragging').forEach(el => el.classList.remove('solveit-tree-dragging'));
      draggedNode = null;
    };

    const onDragLeave = e => {
      if (!panel.contains(e.relatedTarget)) clearDropState();
    };

    on(panel, {dragover: onDragOver, drop: onDrop, dragleave: onDragLeave});
    on(treeEl, 'dragend', onDragEnd);
  }

/* #4d083eaf */
/* ── Panel construction & lifecycle ────────────────────────────────── */
  function updateDotsBtn() {
    const dots = qs('.solveit-tree-dots', panel);
    if (!dots) return;
    const lbl = hideDots ? 'Hidden files are hidden (click to show)' : 'Showing all files (click to hide dot files)';
    patch(dots, {'aria-pressed': String(hideDots), title: lbl, 'aria-label': lbl});
  }

  /* iOS Safari never fires contextmenu for a touch hold, so hold-to-open is done by hand.
     Android fires both: whichever comes first wins and the other is swallowed. */
  function wireTouchLongPress(panel, rootbar) {
    let lpTimer = null, lpStart = null, lpFiredAt = 0;
    const lpCancel = () => { clearTimeout(lpTimer); lpTimer = null; };
    panel.addEventListener('touchstart', e => {
      lpCancel();
      if (e.touches.length !== 1) return;
      const t = e.target, onRoot = rootbar.contains(t);
      if (t.closest('button, input, .solveit-tree-create') || !(onRoot || t.closest('li.solveit-tree-item[data-path]'))) return;
      const {clientX, clientY} = e.touches[0];
      lpStart = {x: clientX, y: clientY};
      lpTimer = setTimeout(() => {
        lpTimer = null; lpFiredAt = Date.now();
        navigator.vibrate?.(10);
        showMenu({target: t, currentTarget: t, clientX, clientY, preventDefault() {}, stopPropagation() {}}, onRoot ? '.' : null);
      }, 500);
    }, {passive: true});
    panel.addEventListener('touchmove', e => {
      const p = e.touches[0];
      if (lpTimer && Math.hypot(p.clientX - lpStart.x, p.clientY - lpStart.y) > 10) lpCancel();
    }, {passive: true});
    panel.addEventListener('touchend', e => { lpCancel(); if (Date.now() - lpFiredAt < 800) e.preventDefault(); });  // the hold must not also open the row
    panel.addEventListener('touchcancel', lpCancel, {passive: true});
    panel.addEventListener('contextmenu', e => {
      lpCancel();
      if (Date.now() - lpFiredAt < 1000) { e.preventDefault(); e.stopImmediatePropagation(); }
    }, true);
  }

  function wirePanelResizer(panel, resizer) {
    const WIDTH_KEY = 'solveit-file-tree:width';
    const applyWidth = px => {
      if (!px) { panel.style.removeProperty('--solveit-tree-w'); document.documentElement.style.removeProperty('--solveit-tree-w'); return; }
      const clamped = Math.max(200, Math.min(Math.round(px), Math.round(innerWidth * 0.6)));
      panel.style.setProperty('--solveit-tree-w', clamped + 'px');
      document.documentElement.style.setProperty('--solveit-tree-w', clamped + 'px');
    };
    const savedW = Number(store.get(WIDTH_KEY)); if (savedW >= 200) applyWidth(savedW);
    on(resizer, {
      pointerdown: e => {
        if (e.button !== 0 || window.craftMobile?.active?.()) return;
        e.preventDefault(); e.stopPropagation();
        resizer.setPointerCapture?.(e.pointerId);
        panel.classList.add('resizing'); document.documentElement.classList.add('craft-tree-resizing');
        const startX = e.clientX, startW = panel.getBoundingClientRect().width;
        const onMove = ev => applyWidth(startW + (ev.clientX - startX));
        let offDrag;
        const onUp = () => {
          panel.classList.remove('resizing'); document.documentElement.classList.remove('craft-tree-resizing');
          offDrag?.();
          store.set(WIDTH_KEY, Math.round(panel.getBoundingClientRect().width));
        };
        offDrag = on(resizer, {pointermove: onMove, pointerup: onUp, pointercancel: onUp});
      },
      dblclick: e => {
        e.preventDefault(); e.stopPropagation();
        applyWidth(0);
        store.del(WIDTH_KEY);
      },
    });
  }

  function makePanel() {
    if (panel) return panel;
    const r = mountTpl('ft_panel', {refs: {
      brand: '.solveit-tree-brand', btnNew: '.solveit-tree-new', btnUpload: '.solveit-tree-upload',
      btnCollapse: '.solveit-tree-collapse', btnRefresh: '.solveit-tree-refresh', btnDots: '.solveit-tree-dots',
      filter: '.solveit-tree-filter', treeEl: '#solveit-file-tree',
      rootbar: '.solveit-tree-rootbar', resizer: '.solveit-tree-resizer',
    }});
    panel = r.root;
    const {treeEl, rootbar, resizer} = r;

    on(panel, 'click', e => e.stopPropagation());
    r.btnNew.onclick = () => beginCreate(lastTreeDir || getCurrentContext().dir, 'auto');
    r.btnUpload.onclick = e => openUploadPop(lastTreeDir || getCurrentContext().dir, e.currentTarget);
    r.btnCollapse.onclick = collapseAllFolders;
    r.btnRefresh.onclick = refreshTree;
    updateDotsBtn();
    r.btnDots.onclick = () => {
      hideDots = !hideDots;
      updateDotsBtn();
      store.set(DOTS_KEY, hideDots ? '1' : '0');
      if (rendered) renderTree();
    };
    window.solveitHotkeys?.refreshChips();
    let filterTimer = null;
    on(r.filter, 'input', e => {
      filterText = e.target.value;
      clearTimeout(filterTimer);
      if (!filterText) { if (rendered) renderTree(); return; }
      filterTimer = setTimeout(() => { if (rendered) renderTree(); }, 80);
    });
    rootbar.querySelector('.solveit-tree-row-upload').onclick = e => {
      e.stopPropagation();
      openUploadPop('.', e.currentTarget);
    };
    rootbar.querySelector('.solveit-tree-row-more').onclick = e => {
      e.stopPropagation();
      const b = e.currentTarget;
      showMenu({target: b, currentTarget: b, clientX: 0, clientY: 0, preventDefault() {}, stopPropagation() {}}, '.');
    };
    treeEl.addEventListener('focusin', e => {
      const node = nodeOf(e.target);
      if (!node || node.kind === 'loading') return;
      lastTreeDir = node.kind === 'directory' ? node.path : (node.parentPath || '.');
    });
    treeEl.addEventListener('contextmenu', e => showMenu(e));
    rootbar.addEventListener('contextmenu', e => showMenu(e, '.'));
    panel.addEventListener('contextmenu', e => {
      if (e.target === panel || e.target.matches('.solveit-tree-status')) showMenu(e, '.');
    });
    wireTouchLongPress(panel, rootbar);
    panel.addEventListener('dblclick', e => {
      if (e.target.closest('.solveit-tree-row-upload, .solveit-tree-upload-pop')) return;
      const atRoot = rootbar.contains(e.target);
      const onBlank = e.target === panel || e.target.matches('.solveit-tree-status') || (treeEl.contains(e.target) && !e.target.closest('li.solveit-tree-item[data-path], .solveit-tree-create'));
      if (!atRoot && !onBlank) return;
      e.preventDefault(); e.stopPropagation();
      closeMenu();
      beginCreate(atRoot ? '.' : getCurrentContext().dir, 'auto');
    });
    treeEl.addEventListener('click', handleTreeClick, true);
    wireDragAndDrop(treeEl, rootbar);
    wirePanelResizer(panel, resizer);

    panel.inert = true;
    document.body.append(panel);
    return panel;
  }

/* #d864989a */
async function toggle(focus = true) {
    const p = makePanel(), opening = !p.classList.contains('open');
    if (!opening) { closePanel(); return; }
    previousFocus = document.activeElement; p.inert = false; p.classList.add('open'); document.documentElement.classList.add('craft-tree-open');
    saveOpen(true);
    if (!refreshTimer) refreshTimer = setInterval(() => {
      if (panel?.classList.contains('open') && activeRefreshPaths().some(path => Date.now() - (fetchedAtByPath.get(path) || 0) > CACHE_MAX_AGE)) refreshTree();
    }, CACHE_MAX_AGE);
    try {
      setStatus('Loading files…');
      await ensureCurrentDirLoaded();
      renderTree(); setStatus('');
      if (focus && p.classList.contains('open')) {
        const {dir, dlgPath} = getCurrentContext();
        if (!(dlgPath && focusPath(dlgPath)) && !(dir !== '.' && focusPath(dir))) p.querySelector('#solveit-file-tree .solveit-tree-row')?.focus();
      }
      if (activeRefreshPaths().some(path => Date.now() - (fetchedAtByPath.get(path) || 0) > CACHE_MAX_AGE)) refreshTree();
    } catch (err) { setStatus('Unable to load files: ' + (err.message || err)); }
  }

  function handleTreeKeys(e) {
    const current = e.target.closest?.('.solveit-tree-row');
    if (!current) return;
    const li = current.closest('li.solveit-tree-item[data-path]');
    const node = li ? nodeByPath.get(li.dataset.path) : null;
    if (!node) return;
    const details = folderDetailsOf(li);
    const items = [...panel.querySelectorAll('#solveit-file-tree .solveit-tree-row')].filter(row => {
      let d = row.parentElement.closest('details.solveit-tree-folder');
      if (row.tagName === 'SUMMARY' && d === row.parentElement) d = d.parentElement.closest('details.solveit-tree-folder');
      while (d) { if (!d.open) return false; d = d.parentElement.closest('details.solveit-tree-folder'); }
      return true;
    });
    const index = items.indexOf(current);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      items[Math.max(0, Math.min(items.length - 1, index + (e.key === 'ArrowDown' ? 1 : -1)))]?.focus();
    } else if (e.key === 'ArrowRight' && node.kind === 'directory') {
      e.preventDefault();
      if (details?.open) details.querySelector(':scope > ul.solveit-tree-list .solveit-tree-row')?.focus();
      else if (details) details.open = true;
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (node.kind === 'directory' && details?.open) details.open = false;
      else rowOf(li.parentElement.closest('li.solveit-tree-item[data-path]'))?.focus();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (node.kind === 'directory' && details) details.open = !details.open;
      else if (node.href) openNode(node);
    } else if (e.key === 'F2') {
      e.preventDefault(); renameNode(node);
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault(); deleteNode(node);
    } else if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === 'c') {
      e.preventDefault(); copyNode(node);
    } else if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === 'v') {
      e.preventDefault();
      const clip = getClipboard();
      if (clip) pasteNodeInto(clip, node.kind === 'directory' ? node.path : (node.parentPath || '.'));
    } else if (e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10')) {
      e.preventDefault(); showMenu({target: current, currentTarget: current, clientX: 0, clientY: 0, preventDefault() {}, stopPropagation() {}});
    }
  }

  function closePanel() {
    if (!panel) return;
    closeMenu(); closeUploadPop(); dismissCreate(); clearDropState(); panel.classList.remove('open'); document.documentElement.classList.remove('craft-tree-open', 'craft-tree-resizing'); panel.inert = true; previousFocus?.focus();
    saveOpen(false);
  }

  const onDocPointerDown = e => {
    if (createDraft && !createDraft.input.readOnly && !createDraft.form.contains(e.target)) dismissCreate();
  };
  const onWinKeyDown = e => {
    if (document.querySelector('#solveit-launcher[open], #solveit-launcher.open')) return;
    if (e.target.closest?.('.solveit-tree-create')) return;
    if (e.key === 'Escape' && (closeUploadPop() || closeMenu())) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    const active = panel?.classList.contains('open') && panel.contains(document.activeElement);
    const isTreeMod = (e.metaKey || e.ctrlKey) && !e.altKey && ['c', 'v'].includes(e.key.toLowerCase());
    if (active && !menu?.isOpen() && !e.target.closest?.('.solveit-tree-filter') && (isTreeMod || ['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Enter', ' ', 'ContextMenu', 'F10', 'F2', 'Delete', 'Backspace'].includes(e.key))) {
      if (e.key === 'F10' && !e.shiftKey) return;
      e.stopImmediatePropagation();
      handleTreeKeys(e);
      return;
    }
  };
  const ac = new AbortController(), cap = {capture: true, signal: ac.signal};
  on(document, 'pointerdown', onDocPointerDown, cap);
  on(window, 'keydown', onWinKeyDown, cap);

  function disable() {
    clearInterval(refreshTimer); refreshTimer = null;
    menu?.destroy(); menu = null; closeUploadPop(); tempEditor?.destroy(); tempEditor = null; dismissCreate(); clearDropState();
    ac.abort();
    document.documentElement.style.removeProperty('--solveit-tree-w');
    panel?.remove();
    panel = null; rendered = false; nodeByPath.clear(); liByPath.clear();
  }

  const offMobile = window.craftMobile?.onChange(() => { if (rendered) renderTree(); });
  window.solveitFileTree = {
    __loaded: true,
    refresh: () => refreshTree(),
    getCurrentContext,
    toggle, open: openNode, close: closePanel,
    isOpen: () => !!panel?.classList.contains('open'),
    disable() { offMobile?.(); disable(); },
    async entries() {  // every loaded dialog/file, for the launcher
      if (!rowsByPath.has('.')) { rowsByPath.set('.', await getRows('.')); fetchedAtByPath.set('.', Date.now()); saveCache(); }
      return [...rowsByPath.entries()]
        .filter(([p]) => !hideDots || !p.split('/').some(part => part !== '.' && part.startsWith('.')))
        .flatMap(([, rows]) => rows)
        .filter(n => n.kind !== 'directory' && (!hideDots || !(n.filename || n.name).startsWith('.')));
    },
  };
  function restoreOpen() {
    if (window.craftMobile?.active()) return;  // a drawer popping open over the page on load is just in the way on a phone
    if (store.get(OPEN_KEY, null, sessionStorage) === '1' && !panel?.classList.contains('open')) toggle(false);
  }
  if (document.readyState === 'loading') on(document, 'DOMContentLoaded', restoreOpen, {once: true, signal: ac.signal});
  else restoreOpen();
})();
