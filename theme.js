// SPDX-License-Identifier: LicenseRef-MITNC-1.1
// Rights-Reserved: TDM reserved under EU 2019/790 Art. 4(3), subject to LICENSE
// Material You theme manager (dark/light/system + 4 accent palettes), dynamic SVG favicon, and dialog fallbacks.
(function (root) {
  const THEME_KEY = 'szakmasztar_theme_v1';
  const ACCENT_KEY = 'szakmasztar_accent_v1';

  const PALETTES = {
    purple: {
      dark: { canvas: '#141218', ink: '#e6e0e9', pc: '#4f378b', pri: '#d0bcff', onPc: '#eaddff' },
      light: { canvas: '#fef7ff', ink: '#1d1b20', pc: '#eaddff', pri: '#6750a4', onPc: '#21005d' },
    },
    blue: {
      dark: { canvas: '#111318', ink: '#e2e2e9', pc: '#284777', pri: '#aac7ff', onPc: '#d6e3ff' },
      light: { canvas: '#f6f7fa', ink: '#181d24', pc: '#d6e3ff', pri: '#375687', onPc: '#001b3e' },
    },
    sage: {
      dark: { canvas: '#11140f', ink: '#e1e4da', pc: '#255025', pri: '#a3d398', onPc: '#bef0b2' },
      light: { canvas: '#f6f7f2', ink: '#1a2018', pc: '#c8e8c0', pri: '#346334', onPc: '#09260b' },
    },
    terracotta: {
      dark: { canvas: '#1a110f', ink: '#f1dfda', pc: '#723523', pri: '#ffb5a0', onPc: '#ffdbd1' },
      light: { canvas: '#fff8f6', ink: '#231917', pc: '#ffdbd1', pri: '#8f4c38', onPc: '#3a0b01' },
    },
  };

  const VALID_PREFS = new Set(['dark', 'light', 'system']);
  const VALID_ACCENTS = new Set(Object.keys(PALETTES));
  const mql = typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : null;

  function readStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Storage unavailable; apply in memory for this session.
    }
  }

  function getThemePreference() {
    const saved = readStorage(THEME_KEY);
    return VALID_PREFS.has(saved) ? saved : 'light';
  }

  function getAccent() {
    const saved = readStorage(ACCENT_KEY);
    return VALID_ACCENTS.has(saved) ? saved : 'sage';
  }

  function resolveMode(pref) {
    if (pref === 'light' || pref === 'dark') return pref;
    return mql && mql.matches ? 'dark' : 'light';
  }

  function buildFaviconDataUri(p) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="${p.pc}"/><rect x="8" y="8" width="48" height="48" rx="13" fill="none" stroke="${p.pri}" stroke-opacity="0.35" stroke-width="2"/><text x="32" y="42" text-anchor="middle" font-family="Plus Jakarta Sans,system-ui,sans-serif" font-size="28" font-weight="700" letter-spacing="-1" fill="${p.onPc}">SZ</text></svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
  }

  function syncControls(pref, mode, accent) {
    if (typeof document === 'undefined') return;
    for (const btn of document.querySelectorAll('[data-theme-toggle]')) {
      const nextLabel = mode === 'dark' ? 'Váltás világos módra' : 'Váltás sötét módra';
      btn.setAttribute('aria-label', nextLabel);
      btn.setAttribute('title', nextLabel);
    }
    for (const card of document.querySelectorAll('[data-theme-pref]')) {
      card.setAttribute('aria-pressed', card.getAttribute('data-theme-pref') === pref ? 'true' : 'false');
    }
    for (const pill of document.querySelectorAll('[data-accent-choice]')) {
      pill.setAttribute('aria-pressed', pill.getAttribute('data-accent-choice') === accent ? 'true' : 'false');
    }
    const sysSub = document.getElementById('systemModeSub');
    if (sysSub) {
      const osState = mql && mql.matches ? 'sötét' : 'világos';
      sysSub.textContent = `Eszközhöz igazodik (most ${osState})`;
    }
  }

  function applyTheme(pref = getThemePreference(), accent = getAccent()) {
    const safePref = VALID_PREFS.has(pref) ? pref : 'light';
    const safeAccent = VALID_ACCENTS.has(accent) ? accent : 'sage';
    const mode = resolveMode(safePref);
    const palette = PALETTES[safeAccent][mode];

    if (typeof document !== 'undefined') {
      const el = document.documentElement;
      el.classList.remove('dark', 'light');
      el.classList.add(mode);
      el.dataset.accent = safeAccent;
      el.style.backgroundColor = palette.canvas;
      el.style.color = palette.ink;

      const csMeta = document.querySelector('meta[name="color-scheme"]');
      if (csMeta) csMeta.setAttribute('content', safePref === 'system' ? 'light dark' : mode);

      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', palette.canvas);

      const favicon = document.getElementById('app-favicon-svg');
      if (favicon) favicon.setAttribute('href', buildFaviconDataUri(palette));
    }

    syncControls(safePref, mode, safeAccent);
    return { preference: safePref, mode, accent: safeAccent };
  }

  function setThemePreference(pref) {
    const safePref = VALID_PREFS.has(pref) ? pref : 'light';
    writeStorage(THEME_KEY, safePref);
    return applyTheme(safePref, getAccent());
  }

  function setAccent(accent) {
    const safeAccent = VALID_ACCENTS.has(accent) ? accent : 'sage';
    writeStorage(ACCENT_KEY, safeAccent);
    return applyTheme(getThemePreference(), safeAccent);
  }

  function toggleMode() {
    const mode = resolveMode(getThemePreference());
    return setThemePreference(mode === 'dark' ? 'light' : 'dark');
  }

  const ThemeManager = {
    THEME_KEY,
    ACCENT_KEY,
    PALETTES,
    getThemePreference,
    getAccent,
    resolveMode,
    applyTheme,
    setThemePreference,
    setAccent,
    toggleMode,
  };

  if (root) {
    root.ThemeManager = ThemeManager;
  }

  if (typeof document === 'undefined') return;

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(getThemePreference(), getAccent());

    for (const btn of document.querySelectorAll('[data-theme-toggle]')) {
      btn.addEventListener('click', () => {
        toggleMode();
      });
    }
    for (const card of document.querySelectorAll('[data-theme-pref]')) {
      card.addEventListener('click', () => {
        setThemePreference(card.getAttribute('data-theme-pref'));
      });
    }
    for (const pill of document.querySelectorAll('[data-accent-choice]')) {
      pill.addEventListener('click', () => {
        setAccent(pill.getAttribute('data-accent-choice'));
      });
    }

    if (mql && typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', () => {
        if (getThemePreference() === 'system') {
          applyTheme('system', getAccent());
        } else {
          const sysSub = document.getElementById('systemModeSub');
          if (sysSub) {
            const osState = mql.matches ? 'sötét' : 'világos';
            sysSub.textContent = `Eszközhöz igazodik (most ${osState})`;
          }
        }
      });
    }

    // Fallback light-dismiss for browsers without <dialog closedby="any"> (e.g. Safari)
    if (typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
        let pressedOutside = false;
        dialog.addEventListener('pointerdown', (e) => {
          pressedOutside = isOutside(e, dialog);
        });
        dialog.addEventListener('pointerup', (e) => {
          if (pressedOutside && isOutside(e, dialog)) dialog.close();
        });
      }
    }

    // Declarative modal opener fallback where Invoker Commands are unavailable
    if (typeof HTMLButtonElement !== 'undefined' && !('commandForElement' in HTMLButtonElement.prototype)) {
      for (const btn of document.querySelectorAll('button[command="show-modal"][commandfor]')) {
        btn.addEventListener('click', () => {
          const dlg = document.getElementById(btn.getAttribute('commandfor'));
          if (dlg && typeof dlg.showModal === 'function') dlg.showModal();
        });
      }
      for (const btn of document.querySelectorAll('button[command="close"][commandfor]')) {
        btn.addEventListener('click', () => {
          const dlg = document.getElementById(btn.getAttribute('commandfor'));
          if (dlg && typeof dlg.close === 'function') dlg.close();
        });
      }
    }
  });

  if (typeof window !== 'undefined') {
    window.addEventListener('storage', (e) => {
      if (e.key === THEME_KEY || e.key === ACCENT_KEY) {
        applyTheme(getThemePreference(), getAccent());
      }
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);
