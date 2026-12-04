/* %% ship/craft/01_theme_and_tokens.ipynb #7479fb11 */
window.__craftTpl = Object.assign(window.__craftTpl || {}, {"theme_modal": "<dialog aria-label=\"Theme Settings\" id=\"craft-theme-modal\" class=\"craft-ui craft-overlay\"><div stack card class=\"craft-card craft-theme-card\"><div class=\"craft-modal-head\"><strong>Theme Settings</strong>Drives both CRAFT surfaces and Svelteit answerui tokens live<button aria-label=\"Close\" data-ref=\"close\" type=\"button\" quiet class=\"craft-modal-x\">×</button></div><div class=\"craft-theme-main\"><div class=\"craft-theme-sec\"><div class=\"craft-theme-sec-lbl\">Presets</div><div class=\"craft-theme-presets\" data-ref=\"presets\"></div></div><div class=\"craft-theme-sec\"><div class=\"craft-theme-sec-lbl\">Colors &amp; Pop</div><div class=\"craft-theme-row\"><span>Color mode</span><div class=\"craft-theme-segs\" data-ref=\"modes\"><button data-val=\"dark\" type=\"button\" secondary data-size=\"xs\" class=\"craft-theme-seg\">Dark</button><button data-val=\"light\" type=\"button\" secondary data-size=\"xs\" class=\"craft-theme-seg\">Light</button><button data-val=\"system\" type=\"button\" secondary data-size=\"xs\" class=\"craft-theme-seg\">System</button></div></div><label class=\"craft-theme-row\"><span>Accent hue <span class=\"craft-theme-val\" data-ref=\"hueVal\"></span></span><input type=\"range\" min=\"0\" max=\"360\" step=\"1\" data-ref=\"hue\" class=\"craft-theme-range is-hue\"></label><label class=\"craft-theme-row\"><span>Vibrancy <span class=\"craft-theme-val\" data-ref=\"vibVal\"></span></span><input type=\"range\" min=\"0.6\" max=\"1.45\" step=\"0.05\" data-ref=\"vibrancy\" class=\"craft-theme-range\"></label><label class=\"craft-theme-row\"><span>Prompt / Reply tint <span class=\"craft-theme-val\" data-ref=\"tintVal\"></span></span><input type=\"range\" min=\"0\" max=\"75\" step=\"1\" data-ref=\"tintStrength\" class=\"craft-theme-range\"></label><label class=\"craft-theme-row\"><span>Prompt hue <span class=\"craft-theme-val\" data-ref=\"pHueVal\"></span></span><input type=\"range\" min=\"0\" max=\"360\" step=\"1\" data-ref=\"promptHue\" class=\"craft-theme-range is-hue\"></label><label class=\"craft-theme-row\"><span>Reply hue <span class=\"craft-theme-val\" data-ref=\"rHueVal\"></span></span><input type=\"range\" min=\"0\" max=\"360\" step=\"1\" data-ref=\"replyHue\" class=\"craft-theme-range is-hue\"></label></div><div class=\"craft-theme-sec\"><div class=\"craft-theme-sec-lbl\">AnswerUI Geometry</div><div class=\"craft-theme-row\"><span>Corner radius</span><div class=\"craft-theme-segs\" data-ref=\"radii\"><button data-val=\"0.15\" type=\"button\" secondary data-size=\"xs\" class=\"craft-theme-seg\">Sharp</button><button data-val=\"0.5\" type=\"button\" secondary data-size=\"xs\" class=\"craft-theme-seg\">Balanced</button><button data-val=\"0.85\" type=\"button\" secondary data-size=\"xs\" class=\"craft-theme-seg\">Rounded</button></div></div><div class=\"craft-theme-row\"><span>Surface relief</span><div class=\"craft-theme-segs\" data-ref=\"reliefs\"><button data-val=\"0\" type=\"button\" secondary data-size=\"xs\" class=\"craft-theme-seg\">Flat</button><button data-val=\"0.55\" type=\"button\" secondary data-size=\"xs\" class=\"craft-theme-seg\">Subtle</button><button data-val=\"1\" type=\"button\" secondary data-size=\"xs\" class=\"craft-theme-seg\">Raised</button></div></div><div class=\"craft-theme-row\"><span>Spacing density</span><div class=\"craft-theme-segs\" data-ref=\"spaces\"><button data-val=\"0.8\" type=\"button\" secondary data-size=\"xs\" class=\"craft-theme-seg\">Compact</button><button data-val=\"0.95\" type=\"button\" secondary data-size=\"xs\" class=\"craft-theme-seg\">Comfortable</button><button data-val=\"1.15\" type=\"button\" secondary data-size=\"xs\" class=\"craft-theme-seg\">Airy</button></div></div></div><div class=\"craft-theme-sec\"><div class=\"craft-theme-sec-lbl\">Live Preview (answerui + CRAFT)</div><div class=\"craft-theme-preview\" data-ref=\"preview\"><div class=\"craft-theme-prev-bar\"><button type=\"button\">Primary</button><button type=\"button\" secondary>Secondary</button><span badge=\"\" warning>Pinned</span><span badge=\"\" info>Export</span></div><div class=\"craft-theme-prev-prompt\">Prompt: Make the UI colors pop with cohesive answerui tokens.</div><div class=\"craft-theme-prev-reply\">Reply: Surfaces, borders, and vivid accents stay synchronized across every control. <code>oklch(0.75 0.18 var(--hue))</code></div></div></div></div><div class=\"craft-modal-foot\"><button data-ref=\"openFonts\" type=\"button\" secondary data-size=\"xs\">Font Settings…</button><button data-ref=\"copyCss\" type=\"button\" secondary data-size=\"xs\">Copy CSS</button><button data-ref=\"reset\" type=\"button\" secondary data-size=\"xs\">Reset</button><button data-ref=\"save\" type=\"button\" data-size=\"xs\">Save &amp; Close</button></div></div></dialog>"});

/* %% ship/craft/01_theme_and_tokens.ipynb #8180ad04 */
(() => { /* iife:craftTheme */
/* #8180ad04 */
const CORE = window.__craftCMCore, ENG = window.__craftThemeEngine;
if (!CORE || !ENG || !CORE.features.isEnabled('theme-settings')) return;
const {on, mountModal, notify} = CORE;
const ac = new AbortController(), sig = {signal: ac.signal};
let current = ENG.load(), modal = null, revertOnClose = true;

function syncSeg(el, val) {
  for (const b of el.querySelectorAll('[data-val]')) {
    const active = String(b.dataset.val) === String(val);
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-pressed', String(active));
  }
}

function renderModal() {
  if (!modal) return;
  for (const card of modal.presets.querySelectorAll('[data-preset]')) {
    const active = card.dataset.preset === current.preset;
    card.classList.toggle('is-active', active);
    card.setAttribute('aria-pressed', String(active));
  }
  syncSeg(modal.modes, current.mode);
  syncSeg(modal.radii, current.radius);
  syncSeg(modal.reliefs, current.relief);
  syncSeg(modal.spaces, current.space);
  modal.hue.value = String(current.hue); modal.hueVal.textContent = `${current.hue}°`;
  modal.vibrancy.value = String(current.vibrancy); modal.vibVal.textContent = `${current.vibrancy.toFixed(2)}×`;
  modal.tintStrength.value = String(current.tintStrength); modal.tintVal.textContent = `${current.tintStrength}%`;
  modal.promptHue.value = String(current.promptHue); modal.pHueVal.textContent = `${current.promptHue}°`;
  modal.replyHue.value = String(current.replyHue); modal.rHueVal.textContent = `${current.replyHue}°`;
  ENG.apply(current);
}

function openModal() {
  if (!modal) {
    modal = mountModal('theme_modal', {
      refs: true, signal: ac.signal,
      onClose: () => { if (revertOnClose) { current = ENG.load(); ENG.apply(current); } revertOnClose = true; },
    });
    modal.presets.innerHTML = ENG.PRESETS.map(p =>
      `<button type="button" class="craft-theme-preset" data-preset="${p.id}">` +
      `<span class="craft-theme-swatches" style="background:${p.s.bg};border-color:${p.s.border}">` +
      `<i style="background:${p.s.surface}"></i><i style="background:oklch(${p.mode==='light'?0.54:0.75} ${Math.min(0.28,0.16*p.vibrancy)} ${p.hue})"></i><i style="background:${p.s.fg}"></i>` +
      `</span><span class="craft-theme-pname">${p.name}</span></button>`
    ).join('');
    on(modal.presets, 'click', e => {
      const btn = e.target.closest('[data-preset]'); if (!btn) return;
      current = ENG.fromPreset(ENG.byId(btn.dataset.preset));
      renderModal();
    }, sig);
    const bindSeg = (el, key, parse = x => x) => on(el, 'click', e => {
      const b = e.target.closest('[data-val]'); if (!b) return;
      current[key] = parse(b.dataset.val);
      renderModal();
    }, sig);
    bindSeg(modal.modes, 'mode');
    bindSeg(modal.radii, 'radius', parseFloat);
    bindSeg(modal.reliefs, 'relief', parseFloat);
    bindSeg(modal.spaces, 'space', parseFloat);
    const bindRange = (el, key, fmt, valEl, parse = parseFloat) => on(el, 'input', () => {
      current[key] = parse(el.value);
      valEl.textContent = fmt(current[key]);
      ENG.apply(current);
    }, sig);
    bindRange(modal.hue, 'hue', v => `${v}°`, modal.hueVal, v => parseInt(v, 10));
    bindRange(modal.vibrancy, 'vibrancy', v => `${v.toFixed(2)}×`, modal.vibVal);
    bindRange(modal.tintStrength, 'tintStrength', v => `${v}%`, modal.tintVal, v => parseInt(v, 10));
    bindRange(modal.promptHue, 'promptHue', v => `${v}°`, modal.pHueVal, v => parseInt(v, 10));
    bindRange(modal.replyHue, 'replyHue', v => `${v}°`, modal.rHueVal, v => parseInt(v, 10));
    on(modal.openFonts, 'click', () => { modal.close(); window.craftFonts?.open?.(); }, sig);
    on(modal.save, 'click', () => {
      ENG.save(current); revertOnClose = false; modal.close();
      notify(`Theme saved (${ENG.byId(current.preset).name}).`, 'success');
    }, sig);
    on(modal.reset, 'click', () => { current = ENG.defaults(); renderModal(); notify('Preview reset — click Save & Close to keep.'); }, sig);
    on(modal.copyCss, 'click', async () => {
      try { await navigator.clipboard.writeText(ENG.buildCss(current)); notify('Copied theme CSS snippet.', 'success'); }
      catch { CORE.notifyErr?.('Clipboard access denied.', 'craftTheme'); }
    }, sig);
  }
  current = ENG.load();
  revertOnClose = true;
  renderModal();
  modal.open();
}

const prevDisable = window.craftTheme?.disable;
window.craftTheme = {
  ...window.craftTheme,
  __loaded: true,
  open: openModal,
  disable() { ac.abort(); modal?.destroy?.(); prevDisable?.(); },
};
})();
