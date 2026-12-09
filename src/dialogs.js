export function initDialogs() {
  for (const trigger of document.querySelectorAll('[data-dialog]')) {
    const dialog = document.getElementById(trigger.dataset.dialog);

    trigger.addEventListener('click', () => dialog.showModal());
    dialog.querySelector('[data-modal-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => trigger.focus({ preventScroll: true }));
    let pressedOnBackdrop = false;
    dialog.addEventListener('pointerdown', (event) => {
      pressedOnBackdrop = event.target === dialog;
    });
    dialog.addEventListener('click', (event) => {
      if (pressedOnBackdrop && event.target === dialog) dialog.close();
      pressedOnBackdrop = false;
    });
  }
}
