// The page works without JavaScript. This only powers the "Copy email" button.
const button = document.querySelector('#copy-email');
const address = document.querySelector('.mail a').textContent.trim();
const label = button.textContent;

button.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(address);
    button.textContent = 'Email copied';
  } catch {
    button.textContent = 'Select the address above to copy it';
  }
  setTimeout(() => {
    button.textContent = label;
  }, 3000);
});
