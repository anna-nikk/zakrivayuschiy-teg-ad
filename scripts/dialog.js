const saveButton = document.querySelector('.memory-button');
const memoryDialog = document.querySelector('#memory-dialog');
const closeDialogButton = document.querySelector('.dialog__close');

if (saveButton && memoryDialog && closeDialogButton) {
  saveButton.addEventListener('click', () => {
    if (typeof memoryDialog.showModal === 'function') {
      memoryDialog.showModal();
    }
  });

  closeDialogButton.addEventListener('click', () => {
    memoryDialog.close();
  });
}
