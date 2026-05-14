(function () {
  'use strict';

  const I18N = {
    ja: {
      subtitle: 'SQL を貼り付けると見やすく整形します',
      dialect: '方言',
      indent: 'インデント',
      keywordCase: 'キーワード',
      logicalOperator: '論理演算子',
      before: '前で改行',
      after: '後で改行',
      autoFormat: '自動整形',
      format: '整形する',
      sample: 'サンプル',
      clear: 'クリア',
      inputLabel: '入力 SQL',
      outputLabel: '整形結果',
      copy: 'コピー',
      copied: 'コピーしました',
      placeholderIn: 'ここに SQL を貼り付け',
      placeholderOut: '整形結果がここに表示されます',
      poweredBy: '整形エンジン:',
      charCount: (n) => `${n.toLocaleString()} 文字`,
      empty: '入力が空です',
    },
    en: {
      subtitle: 'Paste SQL and get a clean, readable version',
      dialect: 'Dialect',
      indent: 'Indent',
      keywordCase: 'Keywords',
      logicalOperator: 'Logical ops',
      before: 'before newline',
      after: 'after newline',
      autoFormat: 'Auto-format',
      format: 'Format',
      sample: 'Sample',
      clear: 'Clear',
      inputLabel: 'Input SQL',
      outputLabel: 'Formatted',
      copy: 'Copy',
      copied: 'Copied',
      placeholderIn: 'Paste your SQL here',
      placeholderOut: 'Formatted SQL will appear here',
      poweredBy: 'Engine:',
      charCount: (n) => `${n.toLocaleString()} chars`,
      empty: 'Input is empty',
    },
  };

  const SAMPLE_SQL = `select u.id, u.name, count(o.id) as order_count, sum(o.total) as total_spent from users u left join orders o on o.user_id = u.id where u.created_at >= '2024-01-01' and u.status in ('active','trial') group by u.id, u.name having count(o.id) > 0 order by total_spent desc limit 100;`;

  const $ = (sel) => document.querySelector(sel);
  const els = {
    input: $('#input'),
    output: $('#output'),
    dialect: $('#dialect'),
    indent: $('#indent'),
    keywordCase: $('#keyword-case'),
    logicalNewline: $('#logical-newline'),
    autoFormat: $('#auto-format'),
    formatBtn: $('#format-btn'),
    sampleBtn: $('#sample-btn'),
    clearBtn: $('#clear-btn'),
    copyBtn: $('#copy-btn'),
    error: $('#error'),
    inputInfo: $('#input-info'),
  };

  let lang = (navigator.language || 'ja').toLowerCase().startsWith('ja') ? 'ja' : 'en';

  function applyI18n() {
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) el.placeholder = dict[key];
    });
    document.querySelectorAll('.lang-switch button').forEach((b) => {
      b.classList.toggle('active', b.dataset.lang === lang);
    });
    updateInputInfo();
  }

  function updateInputInfo() {
    const dict = I18N[lang];
    const n = els.input.value.length;
    els.inputInfo.textContent = n === 0 ? '' : dict.charCount(n);
  }

  function showError(message) {
    els.error.textContent = message;
    els.error.hidden = false;
  }

  function clearError() {
    els.error.textContent = '';
    els.error.hidden = true;
  }

  function getOptions() {
    const indent = els.indent.value;
    const useTabs = indent === 'tab';
    return {
      language: els.dialect.value,
      tabWidth: useTabs ? 1 : parseInt(indent, 10),
      useTabs,
      keywordCase: els.keywordCase.value,
      logicalOperatorNewline: els.logicalNewline.value,
    };
  }

  function runFormat() {
    const src = els.input.value;
    if (!src.trim()) {
      els.output.value = '';
      clearError();
      return;
    }
    try {
      const out = window.sqlFormatter.format(src, getOptions());
      els.output.value = out;
      clearError();
    } catch (e) {
      els.output.value = '';
      showError(e && e.message ? e.message : String(e));
    }
  }

  let debounceTimer = null;
  function scheduleFormat() {
    updateInputInfo();
    if (!els.autoFormat.checked) return;
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(runFormat, 150);
  }

  async function copyOutput() {
    const text = els.output.value;
    if (!text) return;
    const original = els.copyBtn.textContent;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        els.output.select();
        document.execCommand('copy');
        els.output.setSelectionRange(0, 0);
      }
      els.copyBtn.textContent = I18N[lang].copied;
      setTimeout(() => { els.copyBtn.textContent = original; }, 1200);
    } catch (e) {
      showError(e && e.message ? e.message : String(e));
    }
  }

  els.input.addEventListener('input', scheduleFormat);
  els.dialect.addEventListener('change', runFormat);
  els.indent.addEventListener('change', runFormat);
  els.keywordCase.addEventListener('change', runFormat);
  els.logicalNewline.addEventListener('change', runFormat);
  els.autoFormat.addEventListener('change', () => { if (els.autoFormat.checked) runFormat(); });
  els.formatBtn.addEventListener('click', runFormat);
  els.copyBtn.addEventListener('click', copyOutput);
  els.clearBtn.addEventListener('click', () => {
    els.input.value = '';
    els.output.value = '';
    clearError();
    updateInputInfo();
    els.input.focus();
  });
  els.sampleBtn.addEventListener('click', () => {
    els.input.value = SAMPLE_SQL;
    updateInputInfo();
    runFormat();
  });

  document.querySelectorAll('.lang-switch button').forEach((btn) => {
    btn.addEventListener('click', () => {
      lang = btn.dataset.lang;
      applyI18n();
    });
  });

  document.addEventListener('keydown', (e) => {
    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.shiftKey && (e.key === 'F' || e.key === 'f')) {
      e.preventDefault();
      runFormat();
    }
  });

  if (!window.sqlFormatter || typeof window.sqlFormatter.format !== 'function') {
    showError('sql-formatter library failed to load. Check vendor/sql-formatter.min.js');
    return;
  }

  applyI18n();
})();
