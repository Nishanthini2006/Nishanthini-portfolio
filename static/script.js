// Footer year
const yearEl = document.getElementById('current-year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Contact form
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const status = document.getElementById('formStatus');
  const btn = document.getElementById('sendBtn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    btn.disabled = true;
    btn.textContent = 'Sending...';
    status.className = 'form-status';

    try {
      const res = await fetch('https://formsubmit.co/ajax/nishanthinij5@gmail.com', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      });
      const data = await res.json();

      if (res.ok && String(data.success) === 'true') {
        status.textContent = '✅ Message sent successfully! I will get back to you soon.';
        status.className = 'form-status success';
        form.reset();
      } else {
        throw new Error('failed');
      }
    } catch (err) {
      status.textContent = '❌ Something went wrong. Please try again or email me directly.';
      status.className = 'form-status error';
    }

    btn.disabled = false;
    btn.textContent = 'Send Message ➜';
  });
});