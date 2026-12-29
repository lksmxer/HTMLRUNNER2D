// Dialog light-dismiss and declarative invoker command fallbacks for older browsers.
(function () {
  document.addEventListener('DOMContentLoaded', () => {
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
})();
