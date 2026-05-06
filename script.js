const form = document.getElementById('login-form');
const statusEl = document.getElementById('status');

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  statusEl.classList.remove('error');
  statusEl.textContent = 'Signing you in...';

  window.setTimeout(() => {
    const email = new FormData(form).get('email');
    const isValid = typeof email === 'string' && email.includes('@');

    if (!isValid) {
      statusEl.classList.add('error');
      statusEl.textContent = 'Please enter a valid email address.';
      return;
    }

    statusEl.textContent = `Welcome back, ${email.split('@')[0]}!`;
  }, 850);
});
