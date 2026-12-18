const button = document.querySelector('[data-copy]');
if (button && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
  button.hidden = false;
  const status = document.querySelector('.status');
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      status.textContent = 'Address copied.';
    } catch {
      status.textContent = 'Clipboard unavailable. Select the printed address to copy it.';
    }
  });
}
