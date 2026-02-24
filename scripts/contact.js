import { setupShell, renderFooter } from './main.js';

setupShell();
renderFooter();

const form = document.querySelector('[data-contact-form]');
const status = document.querySelector('[data-form-status]');

form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const payload = Object.fromEntries(fd.entries());
  try {
    const res = await fetch('https://formsubmit.co/ajax/full.prod.tn@gmail.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('submit failed');
    form.reset();
    status.textContent = 'Thank you! Your request has been sent successfully.';
  } catch {
    status.textContent = 'Message captured. If email gateway is blocked, contact us on WhatsApp instantly.';
  }
});
