'use strict';

const el = id => document.getElementById(id);
const storageKey = 'sg-absd-stamp.language';
const stateKey = 'sg-absd-stamp.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  price: 1500000,
  propertyType: 'residential',
  profile: 'sc',
  propertyCount: 1
});

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeConfig(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_STATE);
    return normalizeConfig(parsed);
  } catch {
    return normalizeConfig(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatSgd(amount) {
  return 'S$' + Math.round(amount).toLocaleString('en-US');
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'sg-absd-stamp', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  const more = el('moreApps');
  if (more && t.moreAppsAria) {
    more.setAttribute('aria-label', t.moreAppsAria);
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

function svgEl(tag, attrs = {}) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}

function renderBar(result) {
  const svg = el('dutyBarSvg');
  if (!svg) return;
  const W = 640;
  const H = 16;
  const total = result.totalDuty;
  const nodes = [];

  if (total <= 0) {
    nodes.push(svgEl('rect', { x: 0, y: 0, width: W, height: H, rx: 6, fill: '#e2e0d5' }));
  } else {
    const bsdW = Math.max(4, Math.round((result.bsd / total) * W));
    const absdW = Math.max(0, W - bsdW);
    nodes.push(svgEl('rect', {
      x: 0, y: 0, width: result.absd > 0 ? Math.max(4, bsdW - 2) : W, height: H,
      rx: 6, fill: '#2f5746'
    }));
    if (result.absd > 0 && absdW > 0) {
      nodes.push(svgEl('rect', {
        x: bsdW, y: 0, width: absdW, height: H,
        rx: 6, fill: '#b85d38'
      }));
    }
  }
  svg.replaceChildren(...nodes);
}

function tierLabel(tier, isNonRes, t) {
  if (tier.id === 't1') return t.tierFirst180;
  if (tier.id === 't2') return t.tierNext180;
  if (tier.id === 't3') return t.tierNext640;
  if (tier.id === 't4') return t.tierNext500;
  if (tier.id === 't5') return isNonRes ? t.tierOver1500 : t.tierNext1500;
  return t.tierOver3000;
}

function renderTiers(result, t) {
  const body = el('tierBody');
  if (!body) return;
  const isNonRes = result.config.propertyType === 'non-residential';
  const rows = [];
  for (const tier of result.bsdTiers) {
    const row = document.createElement('div');
    row.className = 'tier-row' + (tier.taxable <= 0 ? ' is-zero' : '');

    const c1 = document.createElement('span');
    c1.textContent = tierLabel(tier, isNonRes, t);

    const c2 = document.createElement('span');
    c2.className = 'num-col';
    c2.textContent = Math.round(tier.rate * 100) + '%';

    const c3 = document.createElement('span');
    c3.className = 'num-col';
    c3.textContent = formatSgd(tier.taxable);

    const c4 = document.createElement('span');
    c4.className = 'num-col';
    c4.textContent = formatSgd(Math.floor(tier.exactDuty));

    row.append(c1, c2, c3, c4);
    rows.push(row);
  }
  body.replaceChildren(...rows);
}

function profileLabel(profile, t) {
  if (profile === 'sc') return t.profileSc;
  if (profile === 'pr') return t.profilePr;
  if (profile === 'foreigner') return t.profileForeigner;
  return t.profileEntity;
}

function countLabel(count, t) {
  if (count === 1) return t.count1;
  if (count === 2) return t.count2;
  return t.count3;
}

function renderComparison(result, t) {
  const section = el('compareSection');
  const note = el('compareNonResNote');
  const grid = el('compareGrid');
  if (!section || !grid || !note) return;

  const isNonRes = result.config.propertyType === 'non-residential';
  section.hidden = isNonRes;
  note.hidden = !isNonRes;
  if (isNonRes) return;

  const cells = [];
  for (const item of result.comparison) {
    const cell = document.createElement('div');
    cell.className = 'cmp-cell' + (item.profile === result.config.profile ? ' is-active' : '');

    const name = document.createElement('span');
    name.textContent = profileLabel(item.profile, t);

    const val = document.createElement('strong');
    val.textContent = formatSgd(item.totalDuty);

    const sub = document.createElement('small');
    sub.textContent = 'ABSD ' + Math.round(item.absdRate * 100) + '%';

    cell.append(name, val, sub);
    cells.push(cell);
  }
  grid.replaceChildren(...cells);
}

function render() {
  const code = currentLang();
  const t = messages[code];
  const result = computeStampDuty(state);
  state = result.config;

  const isNonRes = state.propertyType === 'non-residential';
  const absdPct = Math.round(result.absdRate * 100);

  // Hero card
  const pill = el('statusPill');
  if (isNonRes) {
    pill.dataset.status = 'zero';
    pill.textContent = t.statusNonRes;
  } else if (absdPct === 0) {
    pill.dataset.status = 'zero';
    pill.textContent = t.statusZero;
  } else if (absdPct <= 20) {
    pill.dataset.status = 'mod';
    pill.textContent = t.statusMod.replace('{rate}', String(absdPct));
  } else {
    pill.dataset.status = 'high';
    pill.textContent = t.statusHigh.replace('{rate}', String(absdPct));
  }

  el('totalDutyValue').textContent = formatSgd(result.totalDuty);
  el('heroSub').textContent = t.heroSub.replace('{pct}', result.effectiveRatePct.toFixed(2));
  el('bsdLabel').textContent = isNonRes ? t.bsdNonResLabel : t.bsdLabel;
  el('heroBsd').textContent = formatSgd(result.bsd);
  el('absdLabel').textContent = t.absdLabel.replace('{rate}', String(absdPct));
  el('heroAbsd').textContent = formatSgd(result.absd);
  el('heroOutlay').textContent = formatSgd(result.totalOutlay);

  // Residential-only wrap
  el('resOnlyWrap').hidden = isNonRes;

  // Profile rate sub-labels reflect current propertyCount
  el('rateSc').textContent = Math.round(getAbsdRate('sc', state.propertyCount) * 100) + '%';
  el('ratePr').textContent = Math.round(getAbsdRate('pr', state.propertyCount) * 100) + '%';
  el('rateForeigner').textContent = Math.round(getAbsdRate('foreigner', state.propertyCount) * 100) + '%';
  el('rateEntity').textContent = Math.round(getAbsdRate('entity', state.propertyCount) * 100) + '%';

  const hintMap = {
    sc: t.countHintSc,
    pr: t.countHintPr,
    foreigner: t.countHintForeigner,
    entity: t.countHintEntity
  };
  el('countHint').textContent = hintMap[state.profile];

  // Segmented active states
  for (const btn of document.querySelectorAll('[data-prop-type]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.propType === state.propertyType));
  }
  for (const btn of document.querySelectorAll('[data-profile]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.profile === state.profile));
  }
  for (const btn of document.querySelectorAll('[data-count]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.count) === state.propertyCount));
  }
  for (const btn of document.querySelectorAll('[data-preset]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.preset) === state.price));
  }

  // Inputs sync
  const priceInput = el('price');
  if (document.activeElement !== priceInput) priceInput.value = String(state.price);
  syncAmountRange(el('priceRange'), priceInput, state.price);

  // R130/R196 non-blocking law review banner (checked against LAW_META.reviewDue)
  const banner = el('lawReviewBanner');
  if (banner) {
    const dueInfo = checkReviewDue(new Date());
    banner.hidden = !dueInfo.due;
  }

  renderBar(result);
  renderTiers(result, t);
  renderComparison(result, t);
}

// Event wiring
function updatePrice(next) {
  state = normalizeConfig({ ...state, price: next });
  saveState();
  render();
}

function setPriceError(visible) {
  const errEl = el('priceError');
  if (!errEl) return;
  errEl.hidden = !visible;
  errEl.textContent = visible ? messages[currentLang()].priceInvalidHint : '';
}

el('priceDown').onclick = () => {
  setPriceError(false);
  updatePrice(state.price - 50000);
};
el('priceUp').onclick = () => {
  setPriceError(false);
  updatePrice(state.price + 50000);
};
el('price').oninput = () => {
  const raw = el('price').value;
  if (!String(raw).trim()) {
    setPriceError(true);
    return;
  }
  const parsed = parsePriceInput(raw);
  if (parsed.ok) {
    setPriceError(false);
    updatePrice(parsed.value);
  } else {
    setPriceError(true);
  }
};
el('price').onblur = () => {
  const raw = el('price').value;
  const parsed = parsePriceInput(raw);
  if (!parsed.ok) {
    setPriceError(false);
    el('price').value = String(state.price);
    showToast(messages[currentLang()].priceRestored.replace('{price}', formatSgd(state.price)), { durationMs: 2600 });
  } else {
    setPriceError(false);
    el('price').value = String(state.price);
  }
};
el('priceRange').oninput = () => {
  setPriceError(false);
  updatePrice(Number(el('priceRange').value));
};

for (const btn of document.querySelectorAll('[data-preset]')) {
  btn.onclick = () => updatePrice(Number(btn.dataset.preset));
}

for (const btn of document.querySelectorAll('[data-prop-type]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, propertyType: btn.dataset.propType });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-profile]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, profile: btn.dataset.profile });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-count]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, propertyCount: Number(btn.dataset.count) });
    saveState();
    render();
  };
}

el('shareBtn').onclick = async () => {
  const code = currentLang();
  const t = messages[code];
  const res = computeStampDuty(state);
  const absdPct = Math.round(res.absdRate * 100);
  const isNonRes = state.propertyType === 'non-residential';
  const summary = t.summaryTemplate
    .replace('{type}', isNonRes ? t.propNonRes : t.propResidential)
    .replace('{price}', formatSgd(state.price))
    .replace('{profile}', isNonRes ? '—' : profileLabel(state.profile, t))
    .replace('{count}', isNonRes ? '—' : countLabel(state.propertyCount, t))
    .replace('{bsd}', formatSgd(res.bsd))
    .replace('{absdRate}', String(absdPct))
    .replace('{absd}', formatSgd(res.absd))
    .replace('{total}', formatSgd(res.totalDuty))
    .replace('{pct}', res.effectiveRatePct.toFixed(2));

  if (navigator.share) {
    try {
      await navigator.share({ title: t.shareTitle, text: summary });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  try {
    if (navigator.clipboard?.writeText || typeof document.execCommand === 'function') {
      await copyTextWithFallback(summary);
      showToast(t.shareCopied);
    } else {
      showToast(t.shareFailed);
    }
  } catch {
    showToast(t.shareFailed);
  }
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = normalizeConfig(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

// Global keyboard shortcut '?' to open Help when not typing in an input
document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

// Global error boundary fallback
window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();

;(() => {
  const b = typeof document !== 'undefined' && document.getElementById('helpShareApp');
  if (!b || b.dataset.boundShareApp) return;
  b.dataset.boundShareApp = '1';
  b.addEventListener('click', async () => {
    const u = (location.protocol === 'http:' || location.protocol === 'https:') ? (location.origin + location.pathname) : location.href;
    const title = document.title || '';
    try {
      if (navigator.share) { await navigator.share({ title, url: u }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try {
      await copyTextWithFallback(u);
      showToast(messages[currentLang()].shareAppCopied);
    } catch {
      showToast(messages[currentLang()].shareFailed);
    }
  });
})();

// Use the existing input domain. Anchor the native step grid at the accepted
// amount so a keyboard step and its reverse preserve any fractional offset.
function syncAmountRange(range, input, value) {
  const low = Number(input.min);
  const high = Number(input.max);
  const step = Number(range.step);
  const valid = Number.isFinite(value) && value >= low && value <= high;
  range.disabled = !valid;
  if (!valid) return;
  const below = Math.floor((value - low) / step + 1e-8);
  const above = Math.floor((high - value) / step + 1e-8);
  range.min = String(Number((value - below * step).toFixed(8)));
  range.max = String(Number((value + above * step).toFixed(8)));
  range.value = String(value);
}

async function copyTextWithFallback(text) {
  try {
    await navigator.clipboard.writeText(text);
    return;
  } catch (error) {
    const focus = document.activeElement;
    const field = document.createElement('textarea');
    field.value = text;
    field.readOnly = true;
    field.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
    try {
      (document.querySelector('dialog:modal') || document.body).append(field);
      field.select();
      if (!document.execCommand('copy')) throw error;
    } finally {
      field.remove();
      focus?.focus({ preventScroll: true });
    }
  }
}

/* taione-share-result-v1 */
;(function () {
  if (typeof document === 'undefined' || typeof window === 'undefined' || typeof document.getElementById !== 'function') return;
  function getFields() {
    var form = (document.querySelector && (document.querySelector('main form') || document.querySelector('form') || document.querySelector('main'))) || document.body;
    if (!form || typeof form.querySelectorAll !== 'function') return [];
    var out = [];
    var nodes = form.querySelectorAll('input, select');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el || !el.id || el.id === 'langSelect' || el.id === 'manualCopyArea' || el.id === 'manualCopyInput') continue;
      if (el.type === 'hidden' || el.type === 'file' || el.type === 'button' || el.type === 'submit' || el.type === 'reset') continue;
      out.push(el);
    }
    return out;
  }
  function encodeState() {
    var fields = getFields();
    var obj = {};
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (el.type === 'checkbox') obj[el.id] = el.checked ? 1 : 0;
      else if (el.type === 'radio') { if (el.checked) obj[el.id] = 1; }
      else if (el.value !== '') obj[el.id] = el.value;
    }
    try { return encodeURIComponent(JSON.stringify(obj)); } catch (_) { return ''; }
  }
  function applyHashState() {
    if (typeof location === 'undefined') return;
    var h = location.hash || '';
    if (h.indexOf('#s=') !== 0) return;
    var raw = h.slice(3);
    if (!raw || raw.length > 4096) return;
    var data;
    try { data = JSON.parse(decodeURIComponent(raw)); } catch (_) { return; }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return;
    var fields = getFields();
    var changed = false;
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (!Object.prototype.hasOwnProperty.call(data, el.id)) continue;
      var val = data[el.id];
      if (el.type === 'checkbox') {
        el.checked = Boolean(val);
        if (typeof el.dispatchEvent === 'function' && typeof Event === 'function') el.dispatchEvent(new Event('change', { bubbles: true }));
        changed = true;
      } else if (el.type === 'radio') {
        if (val) { el.checked = true; if (typeof el.dispatchEvent === 'function' && typeof Event === 'function') el.dispatchEvent(new Event('change', { bubbles: true })); changed = true; }
      } else if (typeof val === 'string' || typeof val === 'number') {
        el.value = String(val);
        if (typeof el.dispatchEvent === 'function' && typeof Event === 'function') el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
        changed = true;
      }
    }
    if (changed && typeof window.recalc === 'function') { try { window.recalc(); } catch (_) {} }
  }
  function buildSummary() {
    var lines = [document.title || 'TaiOne'];
    for (var i = 0; i < 4; i++) {
      var v = document.getElementById('kpi' + i + 'Val');
      if (!v) continue;
      var txt = (v.textContent || '').trim();
      if (!txt || txt === '—' || txt === '-') continue;
      var card = typeof v.closest === 'function' ? v.closest('.kpi, .kpi-card, .metric, div') : null;
      var lblEl = card && typeof card.querySelector === 'function' ? card.querySelector('.kpi-label, .label, dt, small, span') : null;
      var lbl = lblEl && lblEl !== v ? (lblEl.textContent || '').trim() : '';
      lines.push(lbl ? (lbl + ': ' + txt) : txt);
    }
    if (lines.length === 1 && typeof document.querySelectorAll === 'function') {
      var dts = document.querySelectorAll('main dt');
      for (var j = 0; j < Math.min(4, dts.length); j++) {
        var dd = dts[j].nextElementSibling;
        if (dd && dd.tagName === 'DD' && (dd.textContent || '').trim() && (dd.textContent || '').trim() !== '—') {
          lines.push((dts[j].textContent || '').trim() + ': ' + (dd.textContent || '').trim());
        }
      }
    }
    var isHttp = typeof location !== 'undefined' && /^https?:$/.test(location.protocol || '');
    var url = '';
    if (isHttp) {
      var enc = encodeState();
      url = location.origin + location.pathname + (location.search || '') + (enc ? '#s=' + enc : '');
      lines.push(url);
    }
    return { title: document.title || 'TaiOne', text: lines.join('\n'), url: url };
  }
  function getMsg(key, fallback) {
    var lang = (document.documentElement && document.documentElement.lang) || 'en';
    var M = (typeof messages === 'object' && messages) ? messages : (window.messages || null);
    if (M) {
      var d = M[lang] || M[lang.split('-')[0]] || M.en;
      if (d && d[key]) return d[key];
    }
    return fallback;
  }
  function initShareResult() {
    applyHashState();
    var btn = document.getElementById('shareResultBtn');
    if (!btn || typeof btn.addEventListener !== 'function') return;
    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn && typeof MutationObserver !== 'undefined') {
      try {
        btn.disabled = !!copyBtn.disabled;
        new MutationObserver(function () { btn.disabled = !!copyBtn.disabled; })
          .observe(copyBtn, { attributes: true, attributeFilter: ['disabled'] });
      } catch (_) {}
    }
    btn.addEventListener('click', function () {
      var payload = buildSummary();
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        var shareData = payload.url ? { title: payload.title, text: payload.text, url: payload.url } : { title: payload.title, text: payload.text };
        navigator.share(shareData).catch(function (err) {
          if (err && err.name === 'AbortError') return;
          fallbackCopy(payload.text, btn);
        });
        return;
      }
      fallbackCopy(payload.text, btn);
    });
  }
  function fallbackCopy(text, btn) {
    var orig = btn.textContent;
    var okMsg = getMsg('shareCopied', 'Copied');
    var showOk = function () {
      btn.textContent = okMsg;
      setTimeout(function () { btn.textContent = getMsg('shareResult', orig); }, 1800);
    };
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showOk).catch(function () { showManual(text); });
    } else {
      showManual(text);
    }
  }
  function showManual(text) {
    var box = document.getElementById('manualCopyBox');
    var area = document.getElementById('manualCopyArea') || document.getElementById('manualCopyInput');
    if (box && area) {
      area.value = text;
      box.hidden = false;
      if (typeof area.focus === 'function') area.focus();
      if (typeof area.select === 'function') area.select();
    }
  }
  try {
    if (document.readyState === 'loading' && typeof document.addEventListener === 'function') {
      document.addEventListener('DOMContentLoaded', initShareResult);
    } else {
      initShareResult();
    }
  } catch (_) {}
})();
