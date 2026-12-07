import type { APIRoute } from 'astro';
import { validateCv, LIMITS, MAX_CV_BYTES } from '../../lib/validate';
import { getTransport, mailFrom, hrTo, renderRows, oneLine } from '../../lib/mail';
import { respond, looksLikeBot, isRateLimited, str } from '../../lib/formRequest';
import { routes } from '../../i18n/routes';

export const prerender = false;

export const POST: APIRoute = async (ctx) => {
  let fd: FormData;
  try {
    fd = await ctx.request.formData();
  } catch {
    return respond(ctx, 400, { ok: false, error: 'bad_request' }, routes.careers.hu, 'cv-error');
  }
  const lang = fd.get('lang') === 'en' ? 'en' : 'hu';
  const page = routes.careers[lang];

  // Silently accept bot submissions without sending anything
  if (looksLikeBot(fd)) return respond(ctx, 200, { ok: true }, page, 'cv-ok');
  if (isRateLimited(ctx, 'cv')) return respond(ctx, 429, { ok: false, error: 'rate' }, page, 'cv-error');

  const file = fd.get('cv');
  const pdf = file instanceof File && file.size > 0 ? file : null;
  const data = {
    name: str(fd, 'name', LIMITS.name),
    email: str(fd, 'email', LIMITS.email),
    phone: str(fd, 'phone', LIMITS.phone),
    linkedin: str(fd, 'linkedin', LIMITS.linkedin),
    note: str(fd, 'note', LIMITS.note),
    consent: fd.get('consent') === 'on',
    file: pdf ? { name: pdf.name, type: pdf.type, size: pdf.size } : null,
  };

  const errors = validateCv(data);
  let buffer: Buffer | undefined;
  if (pdf && !errors.cv) {
    if (pdf.size > MAX_CV_BYTES) errors.cv = 'size';
    else {
      buffer = Buffer.from(await pdf.arrayBuffer());
      // Magic-byte check: a real PDF starts with "%PDF-"
      if (buffer.subarray(0, 5).toString('latin1') !== '%PDF-') errors.cv = 'pdf';
    }
  }
  if (Object.keys(errors).length) return respond(ctx, 422, { ok: false, errors }, page, 'cv-error');

  const safeName = oneLine(data.name);
  const fileName = oneLine(pdf!.name).replace(/[^\p{L}\p{N}._ -]/gu, '_') || 'cv.pdf';
  const { text, html } = renderRows('Új jelentkezés a weboldalról', [
    ['Név', data.name],
    ['E-mail', data.email],
    ['Telefonszám', data.phone],
    ['LinkedIn', data.linkedin],
    ['Megjegyzés', data.note],
    ['GDPR hozzájárulás', 'Igen'],
    ['Nyelv', lang.toUpperCase()],
    ['Önéletrajz', fileName],
  ]);

  try {
    await getTransport().sendMail({
      from: mailFrom(),
      to: hrTo(),
      replyTo: { name: safeName, address: oneLine(data.email) },
      subject: `Új jelentkezés: ${safeName}`,
      text,
      html,
      attachments: [{ filename: fileName.toLowerCase().endsWith('.pdf') ? fileName : `${fileName}.pdf`, content: buffer!, contentType: 'application/pdf' }],
    });
  } catch (err) {
    console.error('[api/cv] sendMail failed:', err);
    return respond(ctx, 502, { ok: false, error: 'send' }, page, 'cv-error');
  }
  return respond(ctx, 200, { ok: true }, page, 'cv-ok');
};
