/* %% nbs/craft/17_cell_history.ipynb #b2c07f30 */
window.__craftTpl = Object.assign(window.__craftTpl || {}, {"hist_modal": "<dialog aria-label=\"Cell Version History\" id=\"craft-history-modal\" class=\"craft-ui craft-overlay\"><div stack card class=\"craft-card craft-hist-card\"><div class=\"craft-modal-head\"><strong>Cell History (Session)</strong><span class=\"craft-ctx-prev-total\" data-ref=\"cellLabel\"></span><button aria-label=\"Close\" data-ref=\"close\" type=\"button\" quiet><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"15\" height=\"15\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 6 6 18\"></path><path d=\"m6 6 12 12\"></path></svg></button></div><div class=\"craft-hist-list\" data-ref=\"list\"></div><div class=\"craft-modal-foot\"><button data-ref=\"done\" type=\"button\" data-size=\"xs\">Close</button></div></div></dialog>", "hist_diff_bar": "<div class=\"craft-ui craft-diff-bar\"><span class=\"craft-diff-tag\" data-ref=\"tag\"></span><button data-ref=\"accept\" type=\"button\" data-size=\"xs\">Accept</button><button data-ref=\"revert\" type=\"button\" danger data-size=\"xs\">Revert</button><details class=\"craft-diff-details\" data-ref=\"details\"><summary class=\"craft-diff-sum\" button secondary data-size=\"xs\">Toggle diff</summary><div class=\"craft-diff-box\" data-ref=\"diffBox\"></div></details></div>"});

/* %% nbs/craft/17_cell_history.ipynb #4625dbf6 */
(() => { /* iife:craftHistory */
/* #4625dbf6 */
window.craftHistory?.disable?.();
const CORE = window.__craftCMCore;
if (!CORE || !CORE.qs(CORE.SOLVEIT.sel.dialog) || !CORE.features.isEnabled('cell-history')) return;
const {SOLVEIT, el, qs, qsa, on, store, mountTpl, mountModal, htmxPost, onCells, notify, notifyErr, kid, normId, getCellEl, allCells, primaryCell, cellMtype, getCellInputText, onCellHtmx, isSvelteit, getSource, saveInputContents} = CORE;
const ac = new AbortController(), sig = {signal: ac.signal};
/* A cell's raw source: Svelteit's from the core's source cache, Classic's from the editor form (null when only rendered text is available). */
const rawText = c => isSvelteit ? getSource(normId(c.id)) : getCellInputText(c, {rawOnly: true});

const HIST_KEY = () => `craft-cell-hist:${kid() || location.pathname}`;
const MAX_PER_CELL = 25;

const historyMap = new Map(Object.entries(store.json(HIST_KEY(), {}, sessionStorage) || {}));
const persistHistory = () => {
  for (const limit of [MAX_PER_CELL, 12, 6, 3, 1]) {
    const obj = {};
    for (const [k, v] of historyMap) obj[k] = v.slice(-limit);
    try {
      sessionStorage.setItem(HIST_KEY(), JSON.stringify(obj));
      return;
    } catch {}
  }
};

function recordSnapshot(id, text, source = 'save') {
  const k = normId(id);
  if (!k || typeof text !== 'string') return;
  const list = historyMap.get(k) || [];
  if (list.length && list.at(-1).text === text) return;
  list.push({ts: Date.now(), source, text});
  if (list.length > MAX_PER_CELL) list.splice(0, list.length - MAX_PER_CELL);
  historyMap.set(k, list);
  persistHistory();
}

function snapshotAll(source = 'baseline') {
  for (const c of allCells()) {
    const txt = rawText(c);
    if (typeof txt === 'string') recordSnapshot(c.id, txt, source);
  }
}

/* Pure line-level diff for inline AI Edit Review */
function renderLineDiff(oldText, newText) {
  const a = String(oldText || '').split('\n');
  const b = String(newText || '').split('\n');
  const ops = [];
  if (a.length * b.length <= 160000) {
    const m = a.length, n = b.length;
    const dp = Array.from({length: m + 1}, () => new Uint32Array(n + 1));
    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    let i = 0, j = 0;
    while (i < m && j < n) {
      if (a[i] === b[j]) { ops.push(['eq', a[i++]]); j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) ops.push(['del', a[i++]]);
      else ops.push(['add', b[j++]]);
    }
    while (i < m) ops.push(['del', a[i++]]);
    while (j < n) ops.push(['add', b[j++]]);
  } else {
    let p = 0;
    while (p < a.length && p < b.length && a[p] === b[p]) ops.push(['eq', a[p++]]);
    let ea = a.length - 1, eb = b.length - 1;
    const tail = [];
    while (ea >= p && eb >= p && a[ea] === b[eb]) { tail.push(['eq', a[ea--]]); eb--; }
    for (let i = p; i <= ea; i++) ops.push(['del', a[i]]);
    for (let j = p; j <= eb; j++) ops.push(['add', b[j]]);
    ops.push(...tail.reverse());
  }
  const prefix = {eq: '  ', del: '- ', add: '+ '};
  return el('pre', {cls: 'craft-diff-pre'}, ...ops.map(([k, line]) => el('div', {cls: `craft-diff-${k}`}, prefix[k] + line)));
}

async function restoreText(id, text) {
  const k = normId(id);
  try {
    if (isSvelteit) { if (!await saveInputContents({id: k, content: text, tag: 'craftHistory'})) throw new Error('save failed'); }
    else await htmxPost(SOLVEIT.api.setContents, {id_: '_' + k, ids: k, contents: JSON.stringify({[k]: text})});
    recordSnapshot(k, text, 'restore');
    const c = getCellEl(k);
    if (c) c.removeAttribute('data-diff');
    notify('Cell content restored.', 'success');
    return true;
  } catch (err) {
    notifyErr('Could not restore cell snapshot.', 'craftHistory');
    return false;
  }
}

/* #d292a245 */
/* Classic: hook /set_contents_ and /add_runq_ to capture snapshots */
onCellHtmx([SOLVEIT.api.setContents, SOLVEIT.api.addRunq], ({path, contents}) => {
  if (path.startsWith(SOLVEIT.api.setContents)) {
    if (contents && typeof contents === 'object') {
      for (const [id, txt] of Object.entries(contents)) recordSnapshot(id, String(txt ?? ''), 'save');
    }
  } else {
    snapshotAll('pre-run');
  }
}, sig);
/* Svelteit has no htmx requests to hook, so it snapshots each cell whenever its saved source changes. */
const offEdits = isSvelteit ? onCells(cells => { for (const c of cells) recordSnapshot(c.id, rawText(c), 'edit'); }) : null;

/* Inline AI Edit Review bars for data-diff="changed" | "deleted" */
const diffBaselines = new Map();

function syncDiffBars(cells = allCells()) {
  for (const c of cells) {
    const id = normId(c.id);
    const diff = c.getAttribute('data-diff');
    const isReview = diff === 'changed' || diff === 'deleted';
    const existing = c.querySelector(':scope > .craft-diff-bar');
    if (!isReview) {
      existing?.remove();
      diffBaselines.delete(id);
      continue;
    }
    if (existing) continue;
    const snaps = historyMap.get(id) || [];
    if (!diffBaselines.has(id)) {
      const preAi = [...snaps].reverse().find(s => s.source !== 'current' && s.source !== 'accept-ai') || snaps.at(-1);
      if (preAi) diffBaselines.set(id, preAi.text);
    }
    const hasBaseline = diffBaselines.has(id);
    const prevText = hasBaseline ? diffBaselines.get(id) : '';
    const bar = mountTpl('hist_diff_bar', {refs: true});
    bar.tag.textContent = diff === 'deleted' ? 'AI deleted cell' : 'AI modified cell';
    if (!hasBaseline) bar.revert.remove();
    else on(bar.revert, 'click', async () => { if (await restoreText(id, prevText)) diffBaselines.delete(id); }, sig);
    on(bar.accept, 'click', () => {
      const curRaw = rawText(c);
      if (typeof curRaw === 'string') recordSnapshot(id, curRaw, 'accept-ai');
      diffBaselines.delete(id);
      c.removeAttribute('data-diff');
      bar.root.remove();
    }, sig);
    on(bar.details, 'toggle', () => {
      if (!bar.details.open) return;
      const curRaw = rawText(c);
      bar.diffBox.replaceChildren(
        typeof curRaw === 'string'
          ? renderLineDiff(prevText, curRaw)
          : el('div', {cls: 'craft-empty-state'}, 'Open this cell to diff raw source.')
      );
    }, sig);
    c.prepend(bar.root);
  }
}

/* #36a1b637 */
/* Cell History Modal, Menu, Hotkey & Lifecycle */
let modal = null;

function openHistory(cell) {
  const target = cell || primaryCell();
  if (!target) return notifyErr('Select a cell first to view its history.', 'craftHistory');
  const id = normId(target.id);
  recordSnapshot(id, rawText(target), 'current');
  const snaps = [...(historyMap.get(id) || [])].reverse();
  if (!modal) {
    modal = mountModal('hist_modal', {signal: ac.signal});
    on(modal.done, 'click', modal.close, sig);
  }
  modal.cellLabel.textContent = `#${id.slice(0, 8)} · ${snaps.length} ${snaps.length === 1 ? 'snapshot' : 'snapshots'}`;
  modal.list.replaceChildren(...(snaps.length ? snaps.map((s, i) => {
    const tStr = new Date(s.ts).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit', second: '2-digit'});
    const entry = el('div', {cls: 'craft-hist-entry'},
      el('div', {cls: 'craft-hist-meta'},
        el('span', {cls: 'craft-hist-time'}, tStr),
        el('span', {badge: true, secondary: true}, s.source),
        i ? el('button', {
          type: 'button', secondary: true, 'data-size': 'xs',
          onClick: async () => { if (await restoreText(id, s.text)) modal.close(); },
        }, 'Restore') : el('span', {badge: true, success: true}, 'latest'),
      ),
      el('pre', {cls: 'craft-hist-snip'}, s.text.slice(0, 400) || '(empty)'),
    );
    if (i) {
      /* The diff renders on first open, so a long history costs nothing until it's read. */
      const box = el('div', {cls: 'craft-diff-box'});
      const cmp = el('details', {cls: 'craft-hist-cmp'}, el('summary', {}, 'Compare with latest'), box);
      on(cmp, 'toggle', () => { if (cmp.open && !box.firstChild) box.append(renderLineDiff(s.text, snaps[0].text)); }, sig);
      entry.append(cmp);
    }
    return entry;
  }) : [el('div', {cls: 'craft-empty-state'}, 'No snapshots recorded yet in this session.')]));
  modal.open();
}

const offMenu = window.craftActionMenus?.registerProvider?.(ctx => {
  if (ctx.isOutput || !ctx.cell) return [];
  return [{label: 'Cell history…', onClick: () => openHistory(ctx.cell)}];
});

window.__hotkeyRegister?.({id: 'craft-cell-history', label: 'Cell version history (session)', group: 'CRAFT · History', combo: '', handler: () => { openHistory(); return true; }});

const offDom = onCells(syncDiffBars, {attrs: ['data-diff'], initial: true});
/* Svelteit's source cache loads asynchronously; snapshotting earlier would record rendered text. */
Promise.resolve(isSvelteit && CORE.sv.ensure()).then(() => snapshotAll('initial'));

window.craftHistory = {
  __loaded: true,
  open: openHistory,
  snapshots: id => [...(historyMap.get(normId(id)) || [])],
  recordSnapshot,
  restoreText,
  disable() {
    ac.abort(); offDom?.(); offEdits?.(); offMenu?.();
    modal?.destroy();
    qsa('.craft-diff-bar').forEach(b => b.remove());
    delete window.craftHistory;
  },
};
})();
