'use strict';

const form = document.querySelector('form[data-form-id]');
const id = form.dataset.formId;
const fields = form.querySelector('fieldset');

if (/^[a-zA-Z0-9]{6,32}$/.test(id)) {
  fields.disabled = false;
  showStatus('ready');
  let nextAttempt = 0;
  const key = 'contact-cooldown-' + id;

  function pause(seconds) {
    nextAttempt = Date.now() + seconds * 1000;
    try { localStorage.setItem(key, String(nextAttempt)); } catch { /* In-memory fallback */ }
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (fields.disabled || !form.reportValidity() || form.elements._gotcha.value) return;

    const body = new FormData();
    for (const name of ['name', 'email', 'subject', 'message']) {
      const field = form.elements.namedItem(name);
      const value = field.value.trim();
      const controls = name === 'message' ? /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/ : /[\x00-\x1f\x7f\u2028\u2029]|%0[ad]/i;
      if (!value || value.length > field.maxLength || controls.test(value) || /[<>]/.test(value)) {
        showStatus('invalid');
        field.focus();
        return;
      }
      body.append(name, value);
    }
    body.append('_gotcha', '');
    try { nextAttempt = Math.max(nextAttempt, Number(localStorage.getItem(key)) || 0); } catch { /* Storage unavailable */ }
    if (Date.now() < nextAttempt) {
      showStatus('wait', Math.ceil((nextAttempt - Date.now()) / 1000));
      return;
    }

    pause(30);
    fields.disabled = true;
    showStatus('sending');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch('https://formspree.io/f/' + id, {
        method: 'POST', body, headers: { Accept: 'application/json' },
        signal: controller.signal, redirect: 'error', credentials: 'omit'
      });
      if (response.status === 429) {
        pause(60);
        showStatus('limit');
        return;
      }
      if (!response.ok) throw new Error();
      const result = await response.json();
      if (result?.ok !== true || result.errors?.length) throw new Error();
      form.reset();
      showStatus('sent');
    } catch {
      showStatus(controller.signal.aborted ? 'timeout' : 'error');
    } finally {
      clearTimeout(timer);
      fields.disabled = false;
    }
  });
}
