/** Validation shared by the browser (src/scripts/forms.ts) and the API routes. */
export type ErrorCode = 'required' | 'email' | 'phone' | 'url' | 'pdf' | 'size' | 'services' | 'consent';

export const MAX_CV_BYTES = 10 * 1024 * 1024;
export const LIMITS = { name: 120, email: 160, phone: 40, linkedin: 300, note: 3000, message: 5000 };

const EMAIL_RE = /^[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>()]{2,}$/;
const PHONE_RE = /^\+?[0-9 ()/.-]{6,24}$/;
const LINKEDIN_RE = /^https?:\/\/([a-z]{2,3}\.)?linkedin\.com\/.+/i;

export const isEmail = (v: string) => EMAIL_RE.test(v) && v.length <= LIMITS.email;
export const isPhone = (v: string) => PHONE_RE.test(v) && v.replace(/\D/g, '').length >= 6;
export const isLinkedIn = (v: string) => {
  if (!LINKEDIN_RE.test(v) || v.length > LIMITS.linkedin) return false;
  try {
    new URL(v);
    return true;
  } catch {
    return false;
  }
};

export type CvInput = {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  note: string;
  consent: boolean;
  file?: { name: string; type: string; size: number } | null;
};

export function validateCv(d: CvInput) {
  const e: Record<string, ErrorCode> = {};
  if (!d.name.trim()) e.name = 'required';
  if (!d.email.trim()) e.email = 'required';
  else if (!isEmail(d.email.trim())) e.email = 'email';
  if (!d.phone.trim()) e.phone = 'required';
  else if (!isPhone(d.phone.trim())) e.phone = 'phone';
  if (!d.linkedin.trim()) e.linkedin = 'required';
  else if (!isLinkedIn(d.linkedin.trim())) e.linkedin = 'url';
  if (!d.note.trim()) e.note = 'required';
  if (!d.file || d.file.size === 0) e.cv = 'required';
  else if (!/\.pdf$/i.test(d.file.name) || (d.file.type && d.file.type !== 'application/pdf')) e.cv = 'pdf';
  else if (d.file.size > MAX_CV_BYTES) e.cv = 'size';
  if (!d.consent) e.consent = 'consent';
  return e;
}

export type QuoteInput = {
  name: string;
  email: string;
  phone: string;
  services: string[];
  message: string;
};

export function validateQuote(d: QuoteInput, allowed: string[]) {
  const e: Record<string, ErrorCode> = {};
  if (!d.name.trim()) e.name = 'required';
  if (!d.email.trim()) e.email = 'required';
  else if (!isEmail(d.email.trim())) e.email = 'email';
  if (!d.phone.trim()) e.phone = 'required';
  else if (!isPhone(d.phone.trim())) e.phone = 'phone';
  if (!d.services.length || d.services.some((s) => !allowed.includes(s))) e.services = 'services';
  if (!d.message.trim()) e.message = 'required';
  return e;
}
