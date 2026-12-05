/* %% ship/craft/19_bug_capture.ipynb #b19a0003 */
window.__craftTpl = Object.assign(window.__craftTpl || {}, {"bug_help_btn": "<button type=\"button\" aria-label=\"Report a bug\" id=\"craft-bug-help-btn\" class=\"craft-bug-help-btn\" title=\"Report a bug (solveitcrafts support)\" name=\"craft-bug-help-btn\"><svg aria-hidden=\"true\" viewbox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z\"></path></svg></button>", "bug_modal": "<dialog aria-label=\"Report a bug\" id=\"craft-bug-overlay\" class=\"craft-ui craft-overlay\"><div stack card class=\"craft-card craft-bug-card\"><div class=\"craft-modal-head\"><strong>Report a Bug</strong><button aria-label=\"Close\" data-ref=\"close\" type=\"button\" quiet class=\"craft-modal-x\">×</button></div><form data-ref=\"form\"><label>Title<input name=\"title\" placeholder=\"Short summary of the issue\" required data-ref=\"title\" type=\"text\"></label><label>Description<textarea name=\"description\" rows=\"4\" placeholder=\"What happened? What did you expect?\" required data-ref=\"description\" class=\"craft-bug-ta\"></textarea></label><label>Reporter notes (optional)<textarea name=\"reporter_notes\" rows=\"2\" placeholder=\"Steps to reproduce or extra context\" data-ref=\"notes\" class=\"craft-bug-ta\"></textarea></label><div class=\"craft-bug-att\"><div class=\"craft-bug-att-hdr\"><span class=\"craft-bug-att-lbl\">Images (optional)</span><button type=\"button\" data-ref=\"att_pick\" class=\"craft-bug-att-pick\">Choose images</button><input type=\"file\" accept=\"image/png,image/jpeg,image/webp,image/gif\" multiple hidden data-ref=\"att_input\"></div><div class=\"craft-bug-drop\" data-ref=\"att_drop\">Paste screenshots (Ctrl/Cmd+V) or drop images here</div><div class=\"craft-bug-previews\" data-ref=\"att_list\"></div></div><div class=\"craft-bug-opts\"><label class=\"craft-bug-chk\"><input type=\"checkbox\" checked data-ref=\"inc_dom\"> Include sanitized DOM snapshot</label><label class=\"craft-bug-chk\"><input type=\"checkbox\" checked data-ref=\"inc_shot\"> Include best-effort screenshot</label></div><div class=\"craft-bug-meta\" data-ref=\"meta\"></div><div id=\"craft-bug-status\" class=\"craft-bug-status\" data-ref=\"status\"></div><div class=\"craft-bug-actions\"><button data-ref=\"clear\" type=\"button\" quiet data-size=\"sm\" class=\"craft-bug-clear\">Clear</button><button data-ref=\"cancel\" type=\"button\" secondary data-size=\"sm\">Cancel</button><button type=\"submit\" data-ref=\"submit\" data-size=\"sm\">Send Report</button></div></form></div></dialog>", "bug_menu_toggle": "<li class=\"craft-bug-menu-toggle\"><label class=\"craft-bug-menu-lbl\"><input type=\"checkbox\" data-ref=\"chk\"> Show bug-report help icon</label></li>"});

/* %% ship/craft/19_bug_capture.ipynb #b19a0007 */
(() => { /* iife:craftBugCapture */
/* #b19a0007 */
window.craftBugCapture?.disable?.();

const CORE = window.__craftCMCore;
if (!CORE || !CORE.features.isEnabled('bug-capture')) return;
const {el, on, store, mountTpl, mountModal, notify, kid, dlgKey, allCells, onDomChange, fetchJson} = CORE;
const ac = new AbortController(), sig = {signal: ac.signal};

const ENABLED_KEY = 'craft-bug-capture:enabled';
const DEFAULT_ENDPOINT = 'https://solveit-goose-ops.pla.sh/api/tickets';
const MAX_ERRORS = 50;

const recentErrors = [];
const pushErr = (msg) => {
  const text = String(msg || '').slice(0, 600);
  if (!text) return;
  recentErrors.push(`[${new Date().toISOString()}] ${text}`);
  if (recentErrors.length > MAX_ERRORS) recentErrors.shift();
};

const isEnabled = () => store.get(ENABLED_KEY) === '1';
store.del('craft-bug-capture:endpoint');
store.del('craft-bug-capture:token');

let origConsoleError = null;
let wrappedConsoleError = null;
let errAc = null;

function uninstallErrorCapture() {
  errAc?.abort();
  errAc = null;
  if (wrappedConsoleError && console.error === wrappedConsoleError && origConsoleError) {
    console.error = origConsoleError;
  }
  wrappedConsoleError = null;
  origConsoleError = null;
}

const getAllErrors = () => window.craftDiag?.getErrors ? window.craftDiag.getErrors() : recentErrors.slice();

function syncErrorCapture() {
  if (!isEnabled() || window.craftDiag?.getErrors) { uninstallErrorCapture(); return; }
  if (wrappedConsoleError) return;
  origConsoleError = console.error;
  const boundOrig = origConsoleError.bind(console);
  wrappedConsoleError = (...args) => {
    try {
      pushErr(args.map(a => (a instanceof Error ? (a.stack || a.message) : typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '));
    } catch (_) {}
    return boundOrig(...args);
  };
  console.error = wrappedConsoleError;
  errAc = new AbortController();
  const esig = {signal: errAc.signal};
  on(window, 'error', (e) => pushErr(e?.error?.stack || e?.message || 'Window error'), esig);
  on(window, 'unhandledrejection', (e) => pushErr(e?.reason?.stack || e?.reason?.message || String(e?.reason || 'Unhandled rejection')), esig);
}

const helpBtn = mountTpl('bug_help_btn');
document.body.appendChild(helpBtn);
const syncVisibility = () => { helpBtn.hidden = !isEnabled(); };
syncVisibility();
syncErrorCapture();

/* #d2bc51be */
const MIME_TO_EXT = {'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif'};

function dataUrlBytes(url) {
  const idx = String(url || '').indexOf(',');
  if (idx < 0) return 0;
  const b64 = url.slice(idx + 1);
  const pad = b64.endsWith('==') ? 2 : b64.endsWith('=') ? 1 : 0;
  return Math.max(0, Math.floor((b64.length * 3) / 4) - pad);
}

function formatBytes(n) {
  return n >= 1024 * 1024 ? `${(n / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;
}

function normalizeAttachmentName(name, contentType, idx = 0) {
  const ext = MIME_TO_EXT[contentType] || 'png';
  const cleaned = String(name || '').trim().replace(/[^A-Za-z0-9._-]+/g, '_').replace(/\.(?:png|jpe?g|webp|gif)$/i, '');
  const base = cleaned.replace(/^[._-]+|[._-]+$/g, '') || `image-${idx + 1}`;
  return `${base.slice(0, 60)}.${ext}`;
}
const SECRET_TEXT_RE = /\b(?:Bearer\s+[A-Za-z0-9._~+/=-]{12,}|(?:sk|pk|rk)_(?:live|test)?_[A-Za-z0-9]{16,}|gh[pousr]_[A-Za-z0-9]{20,}|AIza[0-9A-Za-z_-]{30,}|eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})\b/g;
const SENSITIVE_ATTR_RE = /token|secret|pass|auth|cookie|session|csrf|jwt|api[_-]?key|bearer/i;
const URL_ATTR_RE = /^(?:href|src|action|formaction|xlink:href|srcset|ping|background)$/;

function redactSecretText(text) {
  const s = String(text ?? '');
  SECRET_TEXT_RE.lastIndex = 0;
  return s.replace(SECRET_TEXT_RE, '[REDACTED]');
}

function isDangerousUrl(val) {
  return /^(?:javascript|vbscript):/i.test(String(val || '').replace(/[\u0000-\u0020]+/g, ''));
}

/* #0060e99c */
/* Client-Side DOM Sanitization & Best-Effort Screenshot */

function serializeCleanDom(maxChars = 500000) {
  const clone = document.documentElement.cloneNode(true);
  clone.querySelectorAll('#craft-bug-overlay, #craft-bug-help-btn, script, noscript, iframe[srcdoc], meta[name*="csrf" i], meta[name*="token" i]').forEach(n => n.remove());
  for (const elNode of clone.querySelectorAll('*')) {
    const tag = elNode.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
      const type = (elNode.getAttribute('type') || '').toLowerCase();
      const ident = `${elNode.getAttribute('name') || ''} ${elNode.getAttribute('id') || ''}`;
      const redact = type === 'password' || type === 'hidden' || type === 'email' || SENSITIVE_ATTR_RE.test(ident);
      if ('value' in elNode) elNode.value = '';
      if (elNode.hasAttribute('value')) elNode.setAttribute('value', redact ? '[REDACTED]' : '');
      if (tag === 'TEXTAREA') elNode.textContent = redact ? '[REDACTED]' : '';
    }
    for (const attr of [...elNode.attributes]) {
      const an = attr.name.toLowerCase();
      const av = attr.value || '';
      if (an.startsWith('on')) { elNode.removeAttribute(attr.name); continue; }
      if (URL_ATTR_RE.test(an) && isDangerousUrl(av)) { elNode.removeAttribute(attr.name); continue; }
      SECRET_TEXT_RE.lastIndex = 0;
      if (SENSITIVE_ATTR_RE.test(an) || SECRET_TEXT_RE.test(av)) {
        elNode.setAttribute(attr.name, '[REDACTED]');
      }
    }
  }
  const walker = document.createTreeWalker(clone, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.nodeValue) {
      const cleaned = redactSecretText(node.nodeValue);
      if (cleaned !== node.nodeValue) node.nodeValue = cleaned;
    }
  }
  const html = '<!doctype html>\n' + clone.outerHTML;
  return html.length > maxChars ? html.slice(0, maxChars) + '\n<!-- truncated -->' : html;
}

async function captureBestEffortScreenshot() {
  try {
    if (typeof window.html2canvas === 'function') {
      const canvas = await window.html2canvas(document.body, {logging: false, useCORS: true, scale: 1});
      return canvas.toDataURL('image/png');
    }
    const w = Math.min(window.innerWidth || 1280, 1440);
    const h = Math.min(window.innerHeight || 800, 900);
    const bodyClone = document.body.cloneNode(true);
    bodyClone.querySelectorAll('script, iframe, link[rel="stylesheet"], img[src^="http"]').forEach(n => n.remove());
    const xhtml = new XMLSerializer().serializeToString(bodyClone);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><foreignObject width="100%" height="100%">${xhtml}</foreignObject></svg>`;
    const img = new Image();
    const url = URL.createObjectURL(new Blob([svg], {type: 'image/svg+xml;charset=utf-8'}));
    try {
      await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = url; });
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0);
      return canvas.toDataURL('image/png');
    } finally {
      URL.revokeObjectURL(url);
    }
  } catch (_) {
    return null;
  }
}

const MAX_ATTACHMENTS = 6;
const MAX_ATTACHMENT_DIM = 1920;
const MAX_ATTACHMENT_BYTES = 2 * 1024 * 1024;
const MAX_TOTAL_ATTACHMENT_BYTES = 6 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif']);

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(reader.error || new Error('Failed to read image'));
    reader.readAsDataURL(file);
  });
}

async function compressImageFile(file, idx = 0) {
  const rawType = (file?.type || '').toLowerCase();
  if (!ALLOWED_IMAGE_TYPES.has(rawType)) throw new Error('Only PNG, JPEG, WebP, and GIF images are supported.');
  if (rawType === 'image/gif') {
    const data_url = await readFileAsDataUrl(file);
    const size_bytes = dataUrlBytes(data_url);
    if (size_bytes > MAX_ATTACHMENT_BYTES) throw new Error(`GIF exceeds ${formatBytes(MAX_ATTACHMENT_BYTES)} limit.`);
    return {name: normalizeAttachmentName(file.name, rawType, idx), content_type: rawType, data_url, size_bytes};
  }
  const objUrl = URL.createObjectURL(file);
  try {
    const img = new Image();
    await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(new Error('Invalid image file.')); img.src = objUrl; });
    const iw = img.naturalWidth || img.width || 1;
    const ih = img.naturalHeight || img.height || 1;
    const scale = Math.min(1, MAX_ATTACHMENT_DIM / Math.max(iw, ih));
    let data_url = null;
    if (scale === 1 && file.size <= 512 * 1024) {
      data_url = await readFileAsDataUrl(file);
    } else {
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(iw * scale));
      canvas.height = Math.max(1, Math.round(ih * scale));
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      const encode = (q) => {
        const w = canvas.toDataURL('image/webp', q);
        return w.startsWith('data:image/webp;') ? w : canvas.toDataURL('image/jpeg', q);
      };
      data_url = encode(0.85);
      if (dataUrlBytes(data_url) > MAX_ATTACHMENT_BYTES) data_url = encode(0.7);
      if (dataUrlBytes(data_url) > MAX_ATTACHMENT_BYTES) data_url = encode(0.5);
      if (scale === 1 && file.size > 0 && file.size < dataUrlBytes(data_url)) data_url = await readFileAsDataUrl(file);
    }
    const size_bytes = dataUrlBytes(data_url);
    if (size_bytes > MAX_ATTACHMENT_BYTES) throw new Error(`Image exceeds ${formatBytes(MAX_ATTACHMENT_BYTES)} after compression.`);
    const semi = data_url.indexOf(';');
    const content_type = semi > 5 ? data_url.slice(5, semi).toLowerCase() : rawType;
    return {name: normalizeAttachmentName(file.name, content_type, idx), content_type, data_url, size_bytes};
  } finally {
    URL.revokeObjectURL(objUrl);
  }
}

/* #428fc2b7 */
/* Bug Report Modal & Submission */
let modal = null;
let attachments = [];
function closeModal() { modal?.close(); }

function renderAttachments() {
  if (!modal?.att_list) return;
  modal.att_list.replaceChildren(...attachments.map((att, idx) => {
    const label = `${att.name} · ${formatBytes(att.size_bytes)}`;
    return el('div', {cls: 'craft-bug-thumb'},
      el('img', {src: att.data_url, alt: att.name}),
      el('div', {cls: 'craft-bug-thumb-meta', title: label}, label),
      el('button', {type: 'button', cls: 'craft-bug-thumb-rm', 'aria-label': `Remove ${att.name}`, onClick: () => { attachments.splice(idx, 1); renderAttachments(); }}, '×'),
    );
  }));
}

function clearAttachments() {
  attachments = [];
  renderAttachments();
}

function resetForm({keepStatus = false} = {}) {
  modal?.form?.reset();
  clearAttachments();
  if (!keepStatus && modal?.status) {
    modal.status.className = 'craft-bug-status';
    modal.status.textContent = '';
  }
}

async function addImageFiles(fileList) {
  const files = [...(fileList || [])].filter(Boolean);
  if (!files.length) return;
  const warnings = [];
  for (const file of files) {
    if (attachments.length >= MAX_ATTACHMENTS) {
      warnings.push(`Up to ${MAX_ATTACHMENTS} images per ticket.`);
      break;
    }
    try {
      const att = await compressImageFile(file, attachments.length);
      const total = attachments.reduce((sum, a) => sum + a.size_bytes, 0);
      if (total + att.size_bytes > MAX_TOTAL_ATTACHMENT_BYTES) {
        warnings.push(`Total image size exceeds ${formatBytes(MAX_TOTAL_ATTACHMENT_BYTES)}.`);
        break;
      }
      attachments.push(att);
    } catch (err) {
      warnings.push(err?.message || 'Could not attach image.');
    }
  }
  renderAttachments();
  if (warnings.length && modal?.status) {
    modal.status.className = 'craft-bug-status err';
    modal.status.textContent = warnings[0];
  }
}

function ensureModal() {
  if (modal) return modal;
  modal = mountModal('bug_modal', {signal: ac.signal});
  on(modal.cancel, 'click', closeModal, sig);
  on(modal.clear, 'click', () => resetForm(), sig);
  on(modal.att_pick, 'click', () => modal.att_input.click(), sig);
  on(modal.att_drop, 'click', () => modal.att_input.click(), sig);
  on(modal.att_input, 'change', () => {
    if (modal.att_input.files?.length) addImageFiles(modal.att_input.files);
    modal.att_input.value = '';
  }, sig);
  on(modal.att_drop, 'dragover', (e) => {
    e.preventDefault();
    modal.att_drop.classList.add('dragover');
  }, sig);
  on(modal.att_drop, 'dragleave', () => modal.att_drop.classList.remove('dragover'), sig);
  on(modal.att_drop, 'drop', (e) => {
    e.preventDefault();
    modal.att_drop.classList.remove('dragover');
    if (e.dataTransfer?.files?.length) addImageFiles(e.dataTransfer.files);
  }, sig);
  on(document, 'paste', (e) => {
    if (!modal?.isOpen?.()) return;
    const items = [...(e.clipboardData?.items || [])];
    const imgs = items.filter(it => it.kind === 'file' && /^image\//.test(it.type)).map(it => it.getAsFile()).filter(Boolean);
    if (!imgs.length) return;
    e.preventDefault();
    addImageFiles(imgs);
  }, sig);
  on(modal.form, 'submit', async (e) => {
    e.preventDefault();
    const endpoint = (window.CRAFT_SUPPORT_ENDPOINT || DEFAULT_ENDPOINT).trim();
    modal.submit.disabled = true;
    modal.status.className = 'craft-bug-status';
    modal.status.textContent = 'Capturing context and uploading ticket...';
    try {
      const data = await fetchJson(endpoint, {
        signal: ac.signal,
        body: {
          title: modal.title.value.trim(),
          description: modal.description.value.trim(),
          reporter_notes: modal.notes.value.trim(),
          url: location.href,
          viewport: {width: window.innerWidth, height: window.innerHeight},
          user_agent: navigator.userAgent,
          dialog_id: (typeof kid === 'function' && kid()) || (typeof dlgKey === 'function' && dlgKey()) || null,
          console_errors: getAllErrors(),
          dom_html: modal.inc_dom.checked ? serializeCleanDom() : '',
          screenshot_data_url: modal.inc_shot.checked ? await captureBestEffortScreenshot() : null,
          attachments: attachments.map(({name, content_type, data_url}) => ({name, content_type, data_url})),
        },
      });
      modal.status.className = 'craft-bug-status ok';
      modal.status.textContent = `Saved ticket ${data.ticket_id || data.id}`;
      const link = data.url || data.folder_url;
      if (link && !isDangerousUrl(link)) {
        modal.status.append(' · ', Object.assign(document.createElement('a'), {
          href: link, target: '_blank', rel: 'noopener noreferrer', textContent: 'Open ticket',
        }));
      }
      resetForm({keepStatus: true});
    } catch (err) {
      modal.status.className = 'craft-bug-status err';
      modal.status.textContent = `Failed to submit: ${err?.message || err}`;
    } finally {
      modal.submit.disabled = false;
    }
  }, sig);
  return modal;
}

function openModal() {
  const m = ensureModal();
  const fe = document.querySelector('main.notebook') ? 'svelteit' : 'classic';
  const ctxTag = `${fe} · ${allCells?.().length ?? 0} cells · `;
  const dlgName = (typeof dlgKey === 'function' && dlgKey()) || location.pathname;
  m.meta.textContent = `${dlgName} · ${ctxTag}${window.innerWidth}×${window.innerHeight} · ${getAllErrors().length} recent console error(s)`;
  if (typeof window.html2canvas !== 'function') {
    captureBestEffortScreenshot().then(shot => {
      if (!shot && m.inc_shot) {
        m.inc_shot.checked = false;
        m.inc_shot.title = 'Auto-screenshot blocked by browser cross-origin canvas policy; paste or drop an image above instead.';
      }
    });
  }
  m.status.className = 'craft-bug-status';
  m.status.textContent = '';
  m.open();
  if (!document.documentElement.classList.contains('craft-mobile')) m.title.focus();
}

on(helpBtn, 'click', openModal, sig);

/* #d590a7a5 */
/* Menu Toggle, Hotkeys & Lifecycle */
function setEnabled(val) {
  store.set(ENABLED_KEY, val ? '1' : '0');
  syncVisibility();
  syncErrorCapture();
  syncMenuToggle();
  notify(isEnabled() ? 'Bug-report help icon enabled.' : 'Bug-report help icon hidden.', 'primary');
  return isEnabled();
}

function syncMenuToggle() {
  document.querySelectorAll('.craft-bug-menu-toggle input[type="checkbox"]').forEach(chk => {
    chk.checked = isEnabled();
  });
}

function injectMenuToggle() {
  const lists = document.querySelectorAll('header.notebook-header :is(menu, ul, [role="menu"]), [popover] :is(menu, ul, [role="menu"])');
  for (const ul of lists) {
    if (ul.closest('#solveit-file-tree-panel, .craft-action-menu, .craft-ui') || ul.querySelector('.craft-bug-menu-toggle')) continue;
    const item = mountTpl('bug_menu_toggle', {refs: true});
    item.chk.checked = isEnabled();
    on(item.chk, 'change', () => setEnabled(item.chk.checked), sig);
    ul.appendChild(item.root);
  }
}
injectMenuToggle();
const stopMenuObs = onDomChange?.(injectMenuToggle);

window.__hotkeyRegister?.({
  id: 'craft-bug-toggle-icon',
  label: 'Toggle bug-report help icon',
  group: 'CRAFT · Support',
  combo: '',
  handler: () => { setEnabled(!isEnabled()); return true; },
});
window.__hotkeyRegister?.({
  id: 'craft-bug-open-form',
  label: 'Report a bug (open support form)',
  group: 'CRAFT · Support',
  combo: '',
  handler: () => { openModal(); return true; },
});

window.craftBugCapture = {
  __loaded: true,
  isEnabled,
  setEnabled,
  open: openModal,
  close: closeModal,
  getRecentErrors: () => getAllErrors(),
  redactSecretText, isDangerousUrl, dataUrlBytes, normalizeAttachmentName,
  disable: () => {
    ac.abort();
    stopMenuObs?.();
    uninstallErrorCapture();
    modal?.destroy();
    modal = null;
    helpBtn.remove();
    document.querySelectorAll('.craft-bug-menu-toggle').forEach(el => el.remove());
    delete window.craftBugCapture;
  },
};
})();
