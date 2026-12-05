/* %% ship/craft/12_mobile.ipynb #83f4bb08 */
window.__craftTpl = Object.assign(window.__craftTpl || {}, {"mb_bar": "<nav id=\"craft-mbar\" aria-label=\"Mobile toolbar\" data-mode=\"idle\"><div class=\"craft-mbar-row\" data-row=\"idle\"><button type=\"button\" data-act=\"nav\" aria-label=\"Menu\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"19\" height=\"19\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 6h16M4 12h16M4 18h16\"></path></svg><span>Menu</span></button><button type=\"button\" data-act=\"files\" aria-label=\"Files\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"19\" height=\"19\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z\"></path></svg><span>Files</span></button><button type=\"button\" data-act=\"launcher\" aria-label=\"Launch\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"19\" height=\"19\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 17l6-5-6-5M12 19h8\"></path></svg><span>Launch</span></button><button type=\"button\" data-act=\"select\" aria-label=\"Select\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"19\" height=\"19\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11\"></path></svg><span>Select</span></button><button type=\"button\" data-act=\"options\" aria-label=\"Cell\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"19\" height=\"19\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 12a1.2 1.2 0 1 0 2.4 0 1.2 1.2 0 1 0-2.4 0m5.8 0a1.2 1.2 0 1 0 2.4 0 1.2 1.2 0 1 0-2.4 0m5.8 0a1.2 1.2 0 1 0 2.4 0 1.2 1.2 0 1 0-2.4 0\"></path></svg><span>Cell</span></button><button type=\"button\" data-act=\"stop\" aria-label=\"Stop\" hidden><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"19\" height=\"19\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 6h12v12H6z\"></path></svg><span>Stop</span></button></div><div class=\"craft-mbar-row\" data-row=\"edit\"><button type=\"button\" data-act=\"tab\" aria-label=\"Tab\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"19\" height=\"19\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 12h13m-4-4 4 4-4 4M20 6v12\"></path></svg><span>Tab</span></button><button type=\"button\" data-act=\"undo\" aria-label=\"Undo\" hidden><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"19\" height=\"19\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 7v6h6M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13\"></path></svg><span>Undo</span></button><button type=\"button\" data-act=\"options\" aria-label=\"Options\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"19\" height=\"19\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 12a1.2 1.2 0 1 0 2.4 0 1.2 1.2 0 1 0-2.4 0m5.8 0a1.2 1.2 0 1 0 2.4 0 1.2 1.2 0 1 0-2.4 0m5.8 0a1.2 1.2 0 1 0 2.4 0 1.2 1.2 0 1 0-2.4 0\"></path></svg><span>Options</span></button><button type=\"button\" data-act=\"run\" aria-label=\"Run\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"19\" height=\"19\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 5v14l11-7z\"></path></svg><span>Run</span></button><button type=\"button\" data-act=\"stop\" aria-label=\"Stop\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"19\" height=\"19\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 6h12v12H6z\"></path></svg><span>Stop</span></button><button type=\"button\" data-act=\"done\" aria-label=\"Done\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"19\" height=\"19\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 12.5l4.5 4.5L19 7.5\"></path></svg><span>Done</span></button></div><div class=\"craft-mbar-row\" data-row=\"select\"><div class=\"craft-mbar-sel-top\"><span class=\"craft-mbar-count\">0 selected</span><span class=\"craft-mbar-spacer\"></span><button type=\"button\" data-act=\"range\" aria-label=\"Select range\">Range</button><button type=\"button\" data-act=\"select-all\" aria-label=\"Select all\">All</button><button type=\"button\" data-act=\"select-clear\" aria-label=\"Clear selection\">Clear</button><button type=\"button\" data-act=\"select-done\" aria-label=\"Done\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"19\" height=\"19\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 12.5l4.5 4.5L19 7.5\"></path></svg><span>Done</span></button></div><div class=\"craft-mbar-sel-acts\"><button type=\"button\" data-act=\"sel-run\" aria-label=\"Run\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"19\" height=\"19\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 5v14l11-7z\"></path></svg><span>Run</span></button><button type=\"button\" data-act=\"sel-up\" aria-label=\"Up\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"19\" height=\"19\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 19V5m-6 6 6-6 6 6\"></path></svg><span>Up</span></button><button type=\"button\" data-act=\"sel-down\" aria-label=\"Down\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"19\" height=\"19\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14m-6-6 6 6 6-6\"></path></svg><span>Down</span></button><button type=\"button\" data-act=\"sel-more\" aria-label=\"More\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"19\" height=\"19\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 12a1.2 1.2 0 1 0 2.4 0 1.2 1.2 0 1 0-2.4 0m5.8 0a1.2 1.2 0 1 0 2.4 0 1.2 1.2 0 1 0-2.4 0m5.8 0a1.2 1.2 0 1 0 2.4 0 1.2 1.2 0 1 0-2.4 0\"></path></svg><span>More</span></button><button type=\"button\" data-act=\"sel-delete\" aria-label=\"Delete\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"19\" height=\"19\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 6h18m-2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"></path></svg><span>Delete</span></button></div></div></nav>", "mb_batch_sheet": "<div id=\"craft-mobile-batch-sheet\" class=\"craft-menu craft-action-menu\" popover=\"auto\" role=\"menu\" aria-label=\"Group actions\"><div class=\"craft-action-sheet-hdr\"><span class=\"craft-action-hdr\">GROUP ACTIONS</span><button type=\"button\" data-batch-close=\"1\" aria-label=\"Close\" class=\"craft-action-sheet-x\">×</button></div><div class=\"craft-action-hdr\">Context</div><button type=\"button\" role=\"menuitem\" data-batch=\"allbut\">All-But (focus AI context)</button><button type=\"button\" role=\"menuitem\" data-batch=\"omit\">Toggle Omit selected</button><button type=\"button\" role=\"menuitem\" data-batch=\"hide\">Toggle Hide from AI</button><hr class=\"craft-action-sep\"><div class=\"craft-action-hdr\">Transform</div><button type=\"button\" role=\"menuitem\" data-batch=\"type\" data-mtyp=\"code\">Convert to Code</button><button type=\"button\" role=\"menuitem\" data-batch=\"type\" data-mtyp=\"note\">Convert to Note</button><button type=\"button\" role=\"menuitem\" data-batch=\"type\" data-mtyp=\"prompt\">Convert to Prompt</button><button type=\"button\" role=\"menuitem\" data-batch=\"type\" data-mtyp=\"raw\">Convert to Raw</button><button type=\"button\" role=\"menuitem\" data-batch=\"merge\" data-ref=\"mergeBtn\">Merge consecutive cells</button><button type=\"button\" role=\"menuitem\" data-batch=\"partition\">Partition dialog…</button><hr class=\"craft-action-sep\"><div class=\"craft-action-hdr\">Transfer</div><button type=\"button\" role=\"menuitem\" data-batch=\"copy\">Copy cell contents</button><button type=\"button\" role=\"menuitem\" data-batch=\"send\">Send to another dialog…</button></div>", "mb_backdrop": "<div id=\"craft-mobile-backdrop\" class=\"craft-mobile-backdrop\"></div>", "mb_jump_btn": "<button type=\"button\" aria-label=\"Jump to bottom\" id=\"craft-scroll-bottom\" name=\"craft-scroll-bottom\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14m-6-6 6 6 6-6\"></path></svg></button>", "mb_picker": "<div id=\"craft-edge-picker\" class=\"craft-type-picker\" popover=\"manual\" role=\"menu\" aria-label=\"Insert cell\"><div class=\"craft-type-picker-head craft-edge-picker-head\"></div><div class=\"craft-type-picker-opts craft-edge-picker-opts\"><button role=\"menuitem\" data-type=\"Code\" type=\"button\" secondary data-size=\"sm\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"17\" height=\"17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 6l-6 6 6 6m8-12 6 6-6 6M14 4l-4 16\"></path></svg><span>Code</span></button><button role=\"menuitem\" data-type=\"Note\" type=\"button\" secondary data-size=\"sm\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"17\" height=\"17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 3h10l4 4v14H5z M15 3v5h4M8 12h8m-8 4h8\"></path></svg><span>Note</span></button><button role=\"menuitem\" data-type=\"Prompt\" type=\"button\" secondary data-size=\"sm\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"17\" height=\"17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 4h18v12H9l-6 4z M7 10h.01m5 0h.01m5 0h.01\"></path></svg><span>Prompt</span></button><button role=\"menuitem\" data-type=\"Raw\" type=\"button\" secondary data-size=\"sm\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"17\" height=\"17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18v14H3z M7 9v6\"></path></svg><span>Raw</span></button></div></div>", "mb_bulge_above": "<button type=\"button\" data-edge=\"above\" tabindex=\"-1\" aria-label=\"Insert cell above\" class=\"craft-edge-bulge\"><svg aria-hidden=\"true\" viewbox=\"0 0 40 12\" width=\"40\" height=\"12\"><path class=\"craft-edge-glow\" d=\"M0 10.75 C10 10.75 13 2 20 2 C27 2 30 10.75 40 10.75\"></path><path class=\"craft-edge-base\" d=\"M0 10.75 C10 10.75 13 2 20 2 C27 2 30 10.75 40 10.75 L40 12 L0 12 Z\"></path><path class=\"craft-edge-tint\" d=\"M0 10.75 C10 10.75 13 2 20 2 C27 2 30 10.75 40 10.75 L40 12 L0 12 Z\"></path><path class=\"craft-edge-stroke\" d=\"M0 10.75 C10 10.75 13 2 20 2 C27 2 30 10.75 40 10.75\"></path></svg></button>", "mb_bulge_below": "<button type=\"button\" data-edge=\"below\" tabindex=\"-1\" aria-label=\"Insert cell below\" class=\"craft-edge-bulge\"><svg aria-hidden=\"true\" viewbox=\"0 0 40 12\" width=\"40\" height=\"12\"><path class=\"craft-edge-glow\" d=\"M0 1.25 C10 1.25 13 10 20 10 C27 10 30 1.25 40 1.25\"></path><path class=\"craft-edge-base\" d=\"M0 1.25 C10 1.25 13 10 20 10 C27 10 30 1.25 40 1.25 L40 0 L0 0 Z\"></path><path class=\"craft-edge-tint\" d=\"M0 1.25 C10 1.25 13 10 20 10 C27 10 30 1.25 40 1.25 L40 0 L0 0 Z\"></path><path class=\"craft-edge-stroke\" d=\"M0 1.25 C10 1.25 13 10 20 10 C27 10 30 1.25 40 1.25\"></path></svg></button>"});

/* %% ship/craft/12_mobile.ipynb #87343c83 */
(() => { /* iife:mobileBar */
/* #87343c83 */
window.craftMobileBar?.disable();
  const CORE = window.__craftCMCore;
  if (!CORE?.features?.isEnabled?.('mobile-bar')) return;
  const root = document.documentElement;
  const {SOLVEIT, primaryCell, allCells, selectedCells, clearSelection, cellId, getCellEl, normId, selectCell: coreSelectCell, mountTpl, qs, qsa, on, patch, rafOnce, onDomChange, sleep, notify} = CORE;
  const ac = new AbortController(), sig = {signal: ac.signal}, cap = {capture: true, signal: ac.signal}, pas = {passive: true, signal: ac.signal};
  const bar = mountTpl('mb_bar'), batchSheet = mountTpl('mb_batch_sheet'), backdrop = mountTpl('mb_backdrop'), jumpBtn = mountTpl('mb_jump_btn');
  const picker = mountTpl('mb_picker'), bulgeAbove = mountTpl('mb_bulge_above'), bulgeBelow = mountTpl('mb_bulge_below');

  const dialog = () => qs(SOLVEIT.sel.dialog);
  const navEl = () => qs('header.notebook-header');
  const isRunning = () => !!(qs(SOLVEIT.sel.running) || qs('article.message .status.running, article.message [data-streaming], article.message[data-running="true"]'));
  let selectMode = false, selDelTimer = 0;

  const disarmSelDel = () => {
    clearTimeout(selDelTimer); selDelTimer = 0;
    const b = qs('[data-act="sel-delete"]', bar);
    if (b) { delete b.dataset.armed; qs('span', b).textContent = 'Delete'; }
  };
  const closeBatchSheet = () => { if (batchSheet.matches(':popover-open')) batchSheet.hidePopover(); };
  const closeOverlays = (except = null) => {
    if (except !== 'nav') toggleNav(false);
    if (except !== 'files' && window.solveitFileTree?.isOpen?.()) window.solveitFileTree.close();
    if (except !== 'launcher') window.craftLauncher?.close?.();
    if (except !== 'actionMenu') window.craftActionMenus?.close?.();
    if (except !== 'batchSheet') closeBatchSheet();
    if (except !== 'picker') closePicker();
  };

  /* Which inline editor (if any) owns the keyboard right now (or has Options open). */
  const keepEditFocus = () => !!(window.craftActionMenus?.isOpen?.() || bar.contains(document.activeElement));
  const editing = () => {
    const keep = keepEditFocus();
    const c2 = window.craftC2?.active?.(), c2v = c2 && window.craftC2.view(c2);
    if (c2v && (c2v.hasFocus || keep)) return {kind: 'code', id: c2, view: c2v};
    const key = window.craftMd?.active?.(), v = key && window.craftMd.view(key);
    if (v && (v.hasFocus || keep)) {
      const [id, part] = key.split(':');
      return {kind: window.craftMd.kind(key), id, part, key, view: v};
    }
    return null;
  };
  const setBarHidden = hidden => {
    const hide = !!hidden && bar.dataset.mode === 'idle' &&
      !selectMode &&
      !root.classList.contains('craft-nav-open') &&
      !window.solveitFileTree?.isOpen?.() &&
      !window.craftActionMenus?.isOpen?.();
    bar.toggleAttribute('data-hidden', hide);
    jumpBtn.toggleAttribute('data-dock-hidden', hide);
  };
  const toggleCellSelection = cell => {
    if (!cell?.isConnected) return;
    if (!cell.classList.toggle('selected')) {
      cell.removeAttribute('aria-current');
      const rest = selectedCells();
      if (rest.length) rest[rest.length - 1].setAttribute('aria-current', 'true');
    } else {
      qsa('[aria-current="true"]').forEach(c => c.removeAttribute('aria-current'));
      cell.setAttribute('aria-current', 'true');
    }
    disarmSelDel();
    window.craftStruct?.syncBatchBar?.();
    syncMode();
  };
  const setSelectMode = (on, seedCell = null) => {
    selectMode = !!on;
    root.classList.toggle('craft-mobile-select', selectMode);
    if (selectMode) {
      closeOverlays('select');
      closeEditors();
      if (seedCell?.isConnected) {
        if (!seedCell.classList.contains('selected')) toggleCellSelection(seedCell);
        else { seedCell.setAttribute('aria-current', 'true'); window.craftStruct?.syncBatchBar?.(); }
      }
      setBarHidden(false);
    } else {
      closeBatchSheet();
      disarmSelDel();
    }
    syncMode();
  };
  const syncMode = () => {
    const ed = editing(), running = isRunning();
    if (ed && selectMode) { selectMode = false; root.classList.remove('craft-mobile-select'); closeBatchSheet(); }
    bar.dataset.mode = ed ? 'edit' : selectMode ? 'select' : 'idle';
    root.classList.toggle('craft-mobile-editing', !!ed);
    if (ed || selectMode) setBarHidden(false);
    scheduleBulges();
    const tabBtn = qs('[data-row="edit"] [data-act="tab"]', bar), undoBtn = qs('[data-row="edit"] [data-act="undo"]', bar);
    if (tabBtn && undoBtn && ed) { const isCode = ed.kind === 'code'; tabBtn.hidden = !isCode; undoBtn.hidden = isCode; }
    const run = qs('[data-row="edit"] [data-act="run"]', bar);
    const runnable = ed && (ed.kind === 'code' || (ed.kind === 'prompt' && ed.part !== 'out'));
    run.hidden = !runnable;
    if (runnable) {
      const label = ed.kind === 'prompt' ? 'Send' : 'Run';
      qs('span', run).textContent = label; run.setAttribute('aria-label', label);
    }
    qs('[data-row="edit"] [data-act="stop"]', bar)?.toggleAttribute('data-active', running);
    const idleStop = qs('[data-row="idle"] [data-act="stop"]', bar);
    if (idleStop) { idleStop.hidden = !running; idleStop.toggleAttribute('data-active', running); }
    const idleOpts = qs('[data-row="idle"] [data-act="options"]', bar);
    if (idleOpts) idleOpts.hidden = !primaryCell();
    const selCount = selectedCells().length;
    const cnt = qs('.craft-mbar-count', bar);
    if (cnt) cnt.textContent = `${selCount} selected`;
    qsa('.craft-mbar-sel-acts button', bar).forEach(b => { b.disabled = selCount === 0; });
    const mergeBtn = qs('[data-ref="mergeBtn"]', batchSheet);
    if (mergeBtn) mergeBtn.disabled = !window.craftStruct?.canMerge?.();
    syncJump();
  };
  let modeTimer = null;
  const scheduleMode = () => { clearTimeout(modeTimer); modeTimer = setTimeout(syncMode, 60); };

  async function closeEditors() {
    if (window.craftC2?.active?.()) await window.craftC2.exit();
    if (window.craftMd?.active?.()) await window.craftMd.exit();
  }
  let adding = false;
  async function addCell(type, where = 'below', targetCell = null) {
    const container = dialog();
    if (!container || adding || window.craftInsertPreview?.isBusy?.()) return;
    adding = true;
    try {
      const editingCell = document.activeElement?.closest?.(SOLVEIT.sel.cell);
      await closeEditors();
      document.activeElement?.blur?.();
      const cells = qsa(SOLVEIT.sel.cellWithId).filter(el => el.getClientRects().length);
      const target = (targetCell?.isConnected && targetCell) || (editingCell?.isConnected && editingCell) || primaryCell() || cells[cells.length - 1];
      if (!window.craftInsertPreview?.insert) return notify('Reload this dialog to enable inserting cells.', 'warning');
      await sleep(0);
      window.craftInsertPreview.insert(where === 'above' ? 'above' : 'below', {type, cell: target || null, force: true});
    } catch (err) {
      console.error('craftMobileBar: add cell failed', err);
      notify('Could not add the cell.', 'warning');
    } finally { adding = false; }
  }

/* #ffa3db5a */
/* ── Cell-edge bulges: attach to the editing cell or primary selected cell ── */
  let bulgeHost = null;
  const detachBulges = () => {
    bulgeAbove.remove(); bulgeBelow.remove();
    if (bulgeHost) delete bulgeHost.dataset.craftBulge;
    bulgeHost = null;
  };
  const activeEditingCell = cells => {
    const c2 = window.craftC2?.active?.();
    if (c2) {
      const el = getCellEl(c2);
      if (el && cells.includes(el)) return el;
    }
    const mdKey = window.craftMd?.active?.();
    if (mdKey) {
      const el = getCellEl(String(mdKey).split(':')[0]);
      if (el && cells.includes(el)) return el;
    }
    return cells.find(el => el.dataset.c2Editing === 'true' || el.dataset.mdEditing === 'true') || null;
  };
  const syncBulges = () => {
    if (!mounted || selectMode || root.classList.contains('craft-nav-open') || root.classList.contains('craft-mobile-editing')) { detachBulges(); return; }
    const container = dialog();
    if (!container) { detachBulges(); return; }
    const cells = qsa(SOLVEIT.sel.cellWithId).filter(el => !el.hidden && el.getClientRects().length);
    if (!cells.length) { detachBulges(); return; }
    const target = activeEditingCell(cells) || cells.find(el => el.matches(SOLVEIT.sel.primaryCell)) || null;
    if (target !== bulgeHost) {
      detachBulges();
      if (target) {
        target.dataset.craftBulge = ''; document.body.append(bulgeAbove, bulgeBelow);
        bulgeHost = target;
      }
    }
    if (target) {
      const isEd = target.matches('[data-c2-editing="true"], [data-md-editing="true"], .edited');
      const state = isEd ? 'edit' : target.classList.contains('selected') ? (target.getAttribute('aria-current') === 'true' ? 'selected-cur' : 'selected') : 'current';
      const cs = getComputedStyle(target), bg = cs.backgroundColor, v1 = cs.getPropertyValue('--v1').trim();
      for (const b of [bulgeAbove, bulgeBelow]) {
        b.dataset.state = state;
        b.style.setProperty('--craft-bulge-tint', bg);
        if (v1) b.style.setProperty('--v1', v1); else b.style.removeProperty('--v1');
      }
    }
  };
  const scheduleBulges = rafOnce(syncBulges);

  /* ── Bulge drag-to-insert + tap-to-pick interaction ── */
  let pickerState = null; // {edge, cell, pointerId, startX, startY, dragged, tapOpen}
  const fan = CORE.createFanPicker(picker, {headSel: '.craft-edge-picker-head', gap: 14, margin: 12});
  const closePicker = () => {
    bulgeAbove.removeAttribute('data-active');
    bulgeBelow.removeAttribute('data-active');
    fan.close();
    pickerState = null;
  };
  const selectCell = cell => { if (cell?.isConnected) coreSelectCell(cell, {scroll: false}); };
  const onBulgePointerDown = e => {
    const handle = e.currentTarget;
    const cell = bulgeHost;
    if (!cell) return;
    e.preventDefault(); e.stopPropagation();
    const edge = handle.dataset.edge;
    if (pickerState?.tapOpen && pickerState.edge === edge && pickerState.cell === cell) {
      closePicker();
      return;
    }
    closePicker();
    handle.dataset.active = 'true';
    handle.setPointerCapture?.(e.pointerId);
    pickerState = {edge, cell, pointerId: e.pointerId, startX: e.clientX, startY: e.clientY, dragged: false, tapOpen: false};
    fan.open(handle.getBoundingClientRect(), edge);
    if (window.craftC2?.active?.() || window.craftMd?.active?.()) {
      selectCell(cell);
      closeEditors().then(() => {
        if (cell.isConnected) selectCell(cell);
        scheduleMode();
      }).catch(err => console.error('craftMobileBar: commit on bulge failed', err));
    }
  };
  const onBulgePointerMove = e => {
    if (!pickerState || e.pointerId !== pickerState.pointerId || pickerState.tapOpen) return;
    const dist = Math.hypot(e.clientX - pickerState.startX, e.clientY - pickerState.startY);
    if (!pickerState.dragged && dist > 8) { pickerState.dragged = true; fan.setDragging(true); }
    if (pickerState.dragged) fan.setHot(fan.hit(e.clientX, e.clientY));
  };
  const onBulgePointerUp = e => {
    if (!pickerState || e.pointerId !== pickerState.pointerId || pickerState.tapOpen) return;
    const {edge, cell, dragged} = pickerState, hotType = fan.hotType;
    if (dragged) {
      closePicker();
      if (hotType) addCell(hotType, edge, cell);
    } else {
      pickerState.tapOpen = true;
      pickerState.pointerId = null;
    }
  };
  const onBulgePointerCancel = e => {
    if (pickerState && e.pointerId === pickerState.pointerId) closePicker();
  };
  const onBulgeClick = e => { e.preventDefault(); e.stopPropagation(); };
  const bulgeEvs = {pointerdown: onBulgePointerDown, pointermove: onBulgePointerMove, pointerup: onBulgePointerUp, pointercancel: onBulgePointerCancel, click: onBulgeClick};
  for (const b of [bulgeAbove, bulgeBelow]) on(b, bulgeEvs, sig);
  const onPickerClick = e => {
    const opt = e.target.closest('button[data-type]');
    if (!opt || !pickerState) return;
    e.preventDefault(); e.stopPropagation();
    const {edge, cell} = pickerState;
    closePicker();
    addCell(opt.dataset.type, edge, cell);
  };
  on(picker, 'click', onPickerClick, sig);
  /* A manual popover: light dismiss would close it on the pointerup of the tap that opened it. */
  on(document, 'pointerdown', e => { if (pickerState && !picker.contains(e.target) && !e.target.closest?.('.craft-edge-bulge')) closePicker(); }, cap);
  on(document, 'keydown', e => { if (e.key === 'Escape' && pickerState) closePicker(); }, cap);

/* #cc9a7fbd */
/* After Run/Send the output lands below the fold: keep the cell in view while it grows,
     until it has been still for ~10s or the user scrolls on their own. */
  let stopFollow = null;
  function followCell(id) {
    stopFollow?.();
    const el = getCellEl(id);
    if (!el) return;
    let quietTimer = null, offStop = null;
    const stop = () => {
      ro.disconnect(); clearTimeout(quietTimer); clearTimeout(cap);
      offStop?.();
      if (stopFollow === stop) stopFollow = null;
    };
    const bump = () => {
      if (!el.isConnected) return stop();
      el.scrollIntoView({block: 'nearest'});
      clearTimeout(quietTimer);
      quietTimer = setTimeout(stop, 10000);
    };
    const ro = new ResizeObserver(bump);
    ro.observe(el);
    bump();
    const cap = setTimeout(stop, 120000);
    offStop = on(window, 'touchstart wheel', stop, {capture: true, passive: true});
    stopFollow = stop;
  }

  /* Run the editor's own Tab binding (accepts completions, indents); plain indent if nothing handled it. */
  function pressTab({view, kind}) {
    const ev = new KeyboardEvent('keydown', {key: 'Tab', code: 'Tab', keyCode: 9, bubbles: true, cancelable: true});
    view.contentDOM.dispatchEvent(ev);
    if (!ev.defaultPrevented) view.dispatch(view.state.replaceSelection(kind === 'code' ? '    ' : '  '));
    view.focus();
  }

  const toggleNav = force => {
    const open = root.classList.toggle('craft-nav-open', force);
    qs('[data-act="nav"]', bar).setAttribute('aria-pressed', String(open));
    if (open) setBarHidden(false);
  };

  const stopExecution = async () => {
    stopFollow?.();
    const btn = qs(SOLVEIT.sel.running);
    if (btn) { btn.click(); return; }
    if (window.solveitHotkeys?.run?.('si-stop')) return;
    if (CORE.sv?.kid) await fetch(`${SOLVEIT.api.rustyKernels}/${CORE.sv.kid}/interrupt`, {method: 'POST', credentials: 'same-origin'}).catch(() => {});
  };

  const actions = {
    nav: () => { const opening = !root.classList.contains('craft-nav-open'); if (opening) closeOverlays('nav'); toggleNav(opening); },
    files: () => { closeOverlays('files'); setBarHidden(false); window.solveitFileTree?.toggle(false); },
    launcher: () => { closeOverlays('launcher'); setBarHidden(false); window.craftLauncher?.open?.(); },
    select: () => { setSelectMode(!selectMode, primaryCell()); },
    options: btn => {
      const ed = editing(), cell = (ed && getCellEl(ed.id)) || primaryCell();
      if (!cell) return notify('Select a cell first.');
      closeOverlays('actionMenu');
      window.craftActionMenus?.openFor?.(cell, btn);
    },
    tab: () => { const ed = editing(); if (ed) pressTab(ed); },
    undo: () => { const ed = editing(); if (ed) { document.execCommand('undo'); ed.view?.focus?.(); } },
    run: () => {
      const ed = editing();
      if (!ed) return;
      if (ed.kind === 'code') window.craftC2.run(ed.id, 'run');
      else if (ed.kind === 'prompt' && ed.part !== 'out') window.craftMd.run(ed.id, 'run');
      else return;
      followCell(ed.id);
    },
    stop: stopExecution,
    done: () => {
      const ed = editing();
      if (!ed) return;
      window.craftActionMenus?.close?.();
      if (ed.kind === 'code') window.craftC2.exit(ed.id); else window.craftMd.exit(ed.key);
    },
    range: () => {
      const cells = allCells({visible: true}), idxs = selectedCells().map(c => cells.indexOf(c)).filter(i => i >= 0);
      if (idxs.length < 2) return notify('Tap a second cell to select a range.');
      for (let i = Math.min(...idxs); i <= Math.max(...idxs); i++) cells[i].classList.add('selected');
      disarmSelDel(); window.craftStruct?.syncBatchBar?.(); syncMode();
    },
    'select-all': () => {
      const cells = allCells({visible: true});
      if (!cells.length) return;
      if (selectedCells().length >= cells.length) clearSelection();
      else { cells.forEach(c => c.classList.add('selected')); cells[cells.length - 1].setAttribute('aria-current', 'true'); }
      disarmSelDel(); window.craftStruct?.syncBatchBar?.(); syncMode();
    },
    'select-clear': () => { clearSelection(); disarmSelDel(); window.craftStruct?.syncBatchBar?.(); syncMode(); },
    'select-done': () => setSelectMode(false),
    'sel-run': () => window.craftStruct?.runBatchAction?.('run'),
    'sel-up': () => window.craftStruct?.runBatchAction?.('up'),
    'sel-down': () => window.craftStruct?.runBatchAction?.('down'),
    'sel-more': () => {
      const mergeBtn = qs('[data-ref="mergeBtn"]', batchSheet);
      if (mergeBtn) mergeBtn.disabled = !window.craftStruct?.canMerge?.();
      if (batchSheet.matches(':popover-open')) batchSheet.hidePopover();
      else batchSheet.showPopover();
    },
    'sel-delete': btn => {
      const n = selectedCells().length;
      if (!n) return;
      if (btn.dataset.armed !== '1') {
        btn.dataset.armed = '1'; qs('span', btn).textContent = `Confirm (${n})?`;
        clearTimeout(selDelTimer); selDelTimer = setTimeout(disarmSelDel, 3000);
        return;
      }
      disarmSelDel();
      return window.craftStruct?.runBatchAction?.('delete');
    },
  };
  const onBarMouseDown = e => { if (e.target.closest('button')) e.preventDefault(); };  // keep the editor (and soft keyboard) focused
  const onBarClick = e => {
    const b = e.target.closest('button[data-act]');
    if (!b || b.disabled) return;
    e.preventDefault(); e.stopPropagation();
    Promise.resolve(actions[b.dataset.act]?.(b)).catch(err => console.error('craftMobileBar', err)).finally(scheduleMode);
  };
  on(bar, {mousedown: onBarMouseDown, click: onBarClick}, sig);
  on(batchSheet, 'click', e => {
    if (e.target.closest('[data-batch-close]')) { closeBatchSheet(); return; }
    const b = e.target.closest('button[data-batch]');
    if (!b || b.disabled) return;
    e.preventDefault(); e.stopPropagation();
    closeBatchSheet();
    Promise.resolve(window.craftStruct?.runBatchAction?.(b.dataset.batch, {mtyp: b.dataset.mtyp || ''}))
      .catch(err => console.error('craftMobileBar batch', err)).finally(scheduleMode);
  }, sig);
  on(backdrop, 'click', () => {
    closeOverlays();
    root.classList.remove('craft-minimap-open', 'craft-ref-open');
  }, sig);

  /* ── Scroll-hiding floating dock & jump-to-bottom button ── */
  let scrollerEl = null, lastScrollY = 0;
  const scrollMetrics = () => {
    const sc = dialog();
    if (sc && sc.scrollHeight > sc.clientHeight + 4) {
      return {el: sc, top: sc.scrollTop, height: sc.scrollHeight, client: sc.clientHeight};
    }
    const doc = document.scrollingElement || document.documentElement;
    return {el: window, top: window.scrollY || doc.scrollTop, height: doc.scrollHeight, client: window.innerHeight};
  };
  const syncJump = () => {
    if (!mounted || bar.dataset.mode === 'edit' || !dialog()) { jumpBtn.classList.remove('visible'); return; }
    const m = scrollMetrics();
    const distFromBottom = m.height - m.top - m.client;
    jumpBtn.classList.toggle('visible', distFromBottom > 360);
  };
  const onScroll = () => {
    if (!mounted) return;
    if (pickerState?.tapOpen) closePicker();
    const m = scrollMetrics();
    const dy = m.top - lastScrollY;
    lastScrollY = m.top;
    const distFromBottom = m.height - m.top - m.client;
    if (m.top < 40 || distFromBottom < 40) setBarHidden(false);
    else if (dy > 14) setBarHidden(true);
    else if (dy < -10) setBarHidden(false);
    syncJump();
  };
  let offScroll = null;
  const bindScroller = () => {
    const next = dialog();
    if (next === scrollerEl) return;
    offScroll?.();
    scrollerEl = next;
    offScroll = on(scrollerEl, 'scroll', onScroll, {passive: true});
    lastScrollY = scrollMetrics().top;
    syncJump();
  };
  on(jumpBtn, 'click', e => {
    e.preventDefault(); e.stopPropagation();
    const m = scrollMetrics();
    (m.el === window ? window : m.el).scrollTo({top: m.height, behavior: 'smooth'});
  }, sig);

/* #730a733f */
/* ── Tap-to-select first on mobile ──
     Tapping an unselected cell (or a different cell while editing another) selects
     it first instead of immediately opening the inline editor and soft keyboard.
     A second tap into the already-selected cell opens the editor normally. */
  let guardedTapCell = null, guardClearTimer = null;
  const INTERACTIVE_SEL = 'button, a, input, textarea, select, summary, label, .craft-edge-bulge, .craft-action-trigger, .craft-omit-marker, .craft-part-restore, .cm-editor';
  const isEditingOther = cell => {
    const cid = cellId(cell);
    const c2 = window.craftC2?.active?.();
    if (c2 && normId(c2) !== cid) return true;
    const md = window.craftMd?.active?.();
    if (md && normId(String(md).split(':')[0]) !== cid) return true;
    return false;
  };
  const onWinMouseDown = e => {
    if (!mounted || e.button !== 0) return;
    const t = e.target;
    if (!(t instanceof Element) || t.closest(INTERACTIVE_SEL)) return;
    const cell = t.closest(SOLVEIT.sel.cellWithId);
    if (!cell) return;
    if (selectMode) {
      guardedTapCell = cell; clearTimeout(guardClearTimer);
      guardClearTimer = setTimeout(() => { guardedTapCell = null; }, 800);
      e.stopPropagation();
      toggleCellSelection(cell);
      return;
    }
    const editingOther = isEditingOther(cell);
    if (cell.matches(SOLVEIT.sel.primaryCell) && !editingOther) return;
    guardedTapCell = cell;
    clearTimeout(guardClearTimer);
    guardClearTimer = setTimeout(() => { guardedTapCell = null; }, 800);
    e.stopPropagation();
    selectCell(cell);
    if (editingOther) {
      closeEditors().then(() => {
        if (cell.isConnected) selectCell(cell);
        scheduleMode();
      }).catch(err => console.error('craftMobileBar: close on cell switch failed', err));
    }
  };
  const onWinTapFinish = e => {
    if (!guardedTapCell) return;
    const t = e.target;
    if (t instanceof Element && guardedTapCell.contains(t) && !t.closest(INTERACTIVE_SEL)) {
      e.stopPropagation();
      if (e.type === 'click') {
        e.preventDefault();
        guardedTapCell = null;
      }
    } else if (e.type === 'click') {
      guardedTapCell = null;
    }
  };

  /* Tapping outside the revealed top nav (and outside its dropdowns) hides it again;
     tapping outside a tap-opened edge picker dismisses it. */
  const onDocPointerDown = e => {
    const t = e.target;
    if (!root.classList.contains('craft-nav-open')) return;
    if (bar.contains(t) || navEl()?.contains(t) || t.closest?.('#craft-mobile-toggle, [role="menu"], [data-bits-menu-content], [role="dialog"]')) return;
    toggleNav(false);
  };
  on(document, 'pointerdown', onDocPointerDown, cap);

  /* Observe DOM updates for: temp editor auto-close, selected cell changes, running state, scroller changes. */
  const onDomMut = () => {
    if (!mounted) return;
    if (window.craftMobile?.active() && qs('#solveit-temp-editor[open], #solveit-temp-editor.open') && window.solveitFileTree?.isOpen?.()) window.solveitFileTree.close();
    bindScroller();
    scheduleBulges();
    scheduleMode();
  };

  /* Long-press (~450ms) on a cell in idle mode enters multi-select seeded with that cell. */
  let lpTimer = 0, lpStart = null;
  const cancelLp = () => { clearTimeout(lpTimer); lpTimer = 0; lpStart = null; };
  const onLpDown = e => {
    if (!mounted || selectMode || editing() || e.pointerType === 'mouse' && e.button !== 0) return;
    const t = e.target;
    if (!(t instanceof Element) || t.closest(INTERACTIVE_SEL)) return;
    const cell = t.closest(SOLVEIT.sel.cellWithId);
    if (!cell) return;
    cancelLp();
    lpStart = {x: e.clientX, y: e.clientY};
    lpTimer = setTimeout(() => { lpTimer = 0; setSelectMode(true, cell); }, 450);
  };
  const onLpMove = e => {
    if (!lpTimer || !lpStart) return;
    if (Math.hypot(e.clientX - lpStart.x, e.clientY - lpStart.y) > 10) cancelLp();
  };

  /* Soft keyboard: lift the bar above it when the browser only shrinks the visual viewport. */
  /* Only while something editable has focus (the keyboard can't be up otherwise), so a zoomed or oddly sized
     layout viewport never strands the bar mid-screen. With interactive-widget=resizes-content this stays 0. */
  const vv = window.visualViewport;
  const place = () => {
    if (!vv) return;
    const a = document.activeElement;
    const typing = a && a !== document.body && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName));
    if (!typing && window.craftActionMenus?.isOpen?.() && root.classList.contains('craft-mobile-editing')) return;
    const kb = typing ? Math.max(0, Math.round(innerHeight - vv.height - vv.offsetTop)) : 0;
    root.style.setProperty('--craft-kb', (kb > 80 ? kb : 0) + 'px');
  };
  on(vv, 'resize scroll', place, sig);
  on(window, 'resize', place, sig);
  on(window, 'scroll', onScroll, pas);
  on(document, 'focusin focusout', place, cap);
  on(document, 'focusin focusout', scheduleMode, cap);

  const offActionMenu = window.craftActionMenus?.registerProvider?.(ctx => {
    if (!mounted || ctx.isOutput || !ctx.cell) return [];
    return [{label: selectMode ? 'Exit multi-select' : 'Select multiple cells', onClick: () => setSelectMode(!selectMode, ctx.cell)}];
  });

  let mounted = false, offMount = null, offDom = null;
  const mount = active => {
    if (active && !mounted) {
      document.body.append(backdrop, bar, batchSheet, jumpBtn, picker);
      offMount = on(window, {mousedown: onWinMouseDown, mouseup: onWinTapFinish, click: onWinTapFinish, pointerdown: onLpDown, pointermove: onLpMove, pointerup: cancelLp, pointercancel: cancelLp}, true);
      offDom = onDomChange(onDomMut, {attrs: ['class', 'aria-current', 'data-c2-editing', 'data-md-editing', 'data-running', 'data-streaming', 'hidden'], delay: 0});
      mounted = true; bindScroller(); syncMode(); place(); syncBulges();
    } else if (!active && mounted) {
      guardedTapCell = null; clearTimeout(guardClearTimer); cancelLp(); disarmSelDel();
      offMount?.(); offMount = null;
      offDom?.(); offDom = null;
      closeBatchSheet(); closePicker(); detachBulges();
      bar.remove(); batchSheet.remove(); backdrop.remove(); jumpBtn.remove(); picker.remove();
      toggleNav(false);
      offScroll?.(); offScroll = null; scrollerEl = null;
      selectMode = false;
      root.classList.remove('craft-mobile-editing', 'craft-mobile-select');
      mounted = false;
    }
  };
  const start = () => mount(!!window.craftMobile?.active());
  const offChange = window.craftMobile?.onChange(mount);
  if (document.body) start(); else on(document, 'DOMContentLoaded', start, {once: true, signal: ac.signal});

  window.craftMobileBar = {
    __loaded: true,
    addCell,
    setSelectMode,
    disable() {
      offChange?.(); offActionMenu?.(); mount(false); clearTimeout(modeTimer); scheduleBulges.cancel();
      ac.abort();
      root.style.removeProperty('--craft-kb');
      delete window.craftMobileBar;
    },
  };
})();
