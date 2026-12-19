// The page works without JavaScript. This only powers the "Copy email" button.
const button = document.querySelector('#copy-email');
const address = document.querySelector('.mail a').textContent.trim();
const label = button.textContent;
const status = document.querySelector('#copy-status');

button.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(address);
    button.textContent = 'Email copied';
    status.textContent = 'Email address copied to the clipboard';
  } catch {
    button.textContent = 'Select the address above to copy it';
    status.textContent = button.textContent;
  }
  setTimeout(() => {
    button.textContent = label;
    status.textContent = '';
  }, 3000);
});
