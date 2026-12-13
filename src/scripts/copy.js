document.addEventListener('click', async (event) => {
  const button = event.target.closest('.code-copy');
  if (!button || button.getAttribute('aria-disabled') === 'true') return;
  const pre = button.closest('.code').querySelector('pre');
  button.setAttribute('aria-disabled', 'true');
  try {
    await navigator.clipboard.writeText(pre.textContent);
    button.textContent = 'Copied';
    button.classList.add('ok');
  } catch {
    button.textContent = 'Copy failed';
  }
  setTimeout(() => {
    button.removeAttribute('aria-disabled');
    button.textContent = 'Copy';
    button.classList.remove('ok');
  }, 1600);
});
