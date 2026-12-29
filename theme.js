// Theme toggle (2-state system/opposite override) + shared dialog & GIF freeze helpers
(function () {
  const STORAGE_KEY = 'color-scheme';
  const meta = document.querySelector('meta[name="color-scheme"]');
  const mql = window.matchMedia('(prefers-color-scheme: dark)');

  function getStored() {
    try {
      const val = localStorage.getItem(STORAGE_KEY);
      return val === 'light' || val === 'dark' ? val : null;
    } catch {
      return null;
    }
  }

  function applyScheme(value) {
    if (!meta) return;
    meta.content = value === 'light' || value === 'dark' ? value : 'light dark';
  }

  function getRenderedScheme() {
    const stored = getStored();
    if (stored) return stored;
    return mql.matches ? 'dark' : 'light';
  }

  function toggleScheme() {
    const target = getRenderedScheme() === 'dark' ? 'light' : 'dark';
    const system = mql.matches ? 'dark' : 'light';
    try {
      if (target === system) {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, target);
      }
    } catch {
      // Storage blocked; apply in memory for this view.
    }
    applyScheme(target === system ? null : target);
  }

  document.addEventListener('DOMContentLoaded', () => {
    for (const btn of document.querySelectorAll('[data-theme-toggle]')) {
      btn.addEventListener('click', toggleScheme);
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

  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) applyScheme(getStored());
  });
})();
