/**
 * Progressive enhancement for <form data-ajax-form>.
 * Without JS the form posts normally and the server redirects back to #<id>-sent / #<id>-error.
 */
import { validateCv, validateQuote, type ErrorCode } from '../lib/validate';

type Messages = Record<ErrorCode | 'fix' | 'generic' | 'rate', string>;

function fieldOf(form: HTMLFormElement, name: string) {
  return form.querySelector<HTMLElement>(`[data-field="${name}"]`);
}

function setErrors(form: HTMLFormElement, errors: Record<string, ErrorCode>, msg: Messages) {
  form.querySelectorAll<HTMLElement>('[data-field]').forEach((f) => {
    const name = f.dataset.field!;
    const code = errors[name];
    const out = f.querySelector<HTMLElement>('.field-error');
    const control = f.querySelector<HTMLElement>('input:not([type=hidden]), textarea, [data-ms-trigger]');
    f.toggleAttribute('data-invalid', Boolean(code));
    if (out) out.textContent = code ? msg[code] : '';
    if (control) {
      code ? control.setAttribute('aria-invalid', 'true') : control.removeAttribute('aria-invalid');
    }
  });
}

function collect(form: HTMLFormElement) {
  const fd = new FormData(form);
  const s = (k: string) => String(fd.get(k) ?? '');
  const file = fd.get('cv');
  return {
    fd,
    cv: {
      name: s('name'),
      email: s('email'),
      phone: s('phone'),
      linkedin: s('linkedin'),
      note: s('note'),
      consent: fd.get('consent') === 'on',
      file: file instanceof File && file.size > 0 ? { name: file.name, type: file.type, size: file.size } : null,
    },
    quote: {
      name: s('name'),
      email: s('email'),
      phone: s('phone'),
      services: fd.getAll('services').map(String),
      message: s('message'),
    },
  };
}

export function initForms() {
  document.querySelectorAll<HTMLFormElement>('form[data-ajax-form]:not([data-bound])').forEach((form) => {
    form.setAttribute('data-bound', '');
    const kind = form.dataset.ajaxForm as 'cv' | 'quote';
    const msg = JSON.parse(form.dataset.messages || '{}') as Messages;
    const allowed = JSON.parse(form.dataset.allowed || '[]') as string[];
    const status = form.querySelector<HTMLElement>('[data-status]');
    const submit = form.querySelector<HTMLButtonElement>('[type=submit]');
    const success = document.getElementById(form.dataset.success || '');
    let touched = false;
    form.noValidate = true; // native validation only as the no-JS fallback

    const validate = () => {
      const { cv, quote } = collect(form);
      return kind === 'cv' ? validateCv(cv) : validateQuote(quote, allowed);
    };

    // Re-validate live once the user has tried to submit
    form.addEventListener('input', () => touched && setErrors(form, validate(), msg));
    form.addEventListener('change', () => touched && setErrors(form, validate(), msg));

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      touched = true;
      const errors = validate();
      setErrors(form, errors, msg);
      if (Object.keys(errors).length) {
        if (status) {
          status.dataset.kind = 'error';
          status.textContent = msg.fix;
        }
        const first = form.querySelector<HTMLElement>('[data-invalid] input:not([type=hidden]), [data-invalid] textarea, [data-invalid] [data-ms-trigger], [data-invalid] [data-drop]');
        first?.focus();
        return;
      }

      const { fd } = collect(form);
      const label = submit?.innerHTML;
      if (submit) {
        submit.disabled = true;
        submit.textContent = submit.dataset.sending || '…';
      }
      if (status) status.textContent = '';
      try {
        const res = await fetch(form.action, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
        const data = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: Record<string, ErrorCode>; error?: string };
        if (res.ok && data.ok) {
          form.hidden = true;
          if (success) {
            success.hidden = false;
            success.focus();
          }
          return;
        }
        if (data.errors) setErrors(form, data.errors, msg);
        if (status) {
          status.dataset.kind = 'error';
          status.textContent = data.error === 'rate' ? msg.rate : data.errors ? msg.fix : msg.generic;
        }
      } catch {
        if (status) {
          status.dataset.kind = 'error';
          status.textContent = msg.generic;
        }
      } finally {
        if (submit && label) {
          submit.disabled = false;
          submit.innerHTML = label;
        }
      }
    });
  });
}
