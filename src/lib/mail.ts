import nodemailer, { type Transporter } from 'nodemailer';
import { esc } from './text';

const env = (k: string, fallback = '') => process.env[k] ?? import.meta.env[k] ?? fallback;

let transporter: Transporter | undefined;
export function getTransport() {
  if (!transporter) {
    const user = env('SMTP_USER');
    transporter = nodemailer.createTransport({
      host: env('SMTP_HOST', 'localhost'),
      port: Number(env('SMTP_PORT', '587')),
      secure: env('SMTP_SECURE') === 'true',
      auth: user ? { user, pass: env('SMTP_PASS') } : undefined,
    });
  }
  return transporter;
}

export const mailFrom = () => env('MAIL_FROM', 'Gammaorg weboldal <no-reply@gammaorg.hu>');
export const hrTo = () => env('HR_TO', 'hr@gammaorg.hu');
export const quoteTo = () => env('QUOTE_TO', 'info@gammaorg.hu');

/** Builds a simple, escaped HTML + text body from label/value rows. */
export function renderRows(title: string, rows: [string, string][]) {
  const text = `${title}\n\n` + rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#0b1a2c">
<h2 style="color:#eb4d21;margin:0 0 16px">${esc(title)}</h2>
<table cellpadding="8" style="border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="vertical-align:top;font-weight:bold;border-bottom:1px solid #e5e9f0;white-space:nowrap">${esc(k)}</td><td style="border-bottom:1px solid #e5e9f0;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join('')}</table></body></html>`;
  return { text, html };
}

// Very small in-memory rate limiter (per process) – enough to stop casual abuse.
const hits = new Map<string, number[]>();
export function rateLimited(key: string, max = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const list = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) hits.clear();
  return list.length > max;
}

/** Strip CR/LF so user input can never inject mail headers (used in subject / reply-to). */
export const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').trim();
