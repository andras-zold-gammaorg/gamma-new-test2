import type { APIRoute } from 'astro';
import { validateQuote, LIMITS } from '../../lib/validate';
import { getTransport, mailFrom, quoteTo, renderRows, oneLine } from '../../lib/mail';
import { respond, looksLikeBot, isRateLimited, str } from '../../lib/formRequest';
import { routes } from '../../i18n/routes';
import { allQuoteOptionIds, getServices, businessLines } from '../../data/services';

export const prerender = false;

const labels = new Map<string, string>([
  ...getServices('hu').map((s) => [s.id, s.title] as [string, string]),
  ...businessLines.hu.map((b) => [b.id, b.label] as [string, string]),
]);

export const POST: APIRoute = async (ctx) => {
  let fd: FormData;
  try {
    fd = await ctx.request.formData();
  } catch {
    return respond(ctx, 400, { ok: false, error: 'bad_request' }, routes.quote.hu, 'quote-error');
  }
  const lang = fd.get('lang') === 'en' ? 'en' : 'hu';
  const page = routes.quote[lang];

  if (looksLikeBot(fd)) return respond(ctx, 200, { ok: true }, page, 'quote-ok');
  if (isRateLimited(ctx, 'quote')) return respond(ctx, 429, { ok: false, error: 'rate' }, page, 'quote-error');

  const data = {
    name: str(fd, 'name', LIMITS.name),
    email: str(fd, 'email', LIMITS.email),
    phone: str(fd, 'phone', LIMITS.phone),
    services: [...new Set(fd.getAll('services').map(String))].slice(0, 30),
    message: str(fd, 'message', LIMITS.message),
  };
  const errors = validateQuote(data, allQuoteOptionIds);
  if (Object.keys(errors).length) return respond(ctx, 422, { ok: false, errors }, page, 'quote-error');

  const safeName = oneLine(data.name);
  const { text, html } = renderRows('Új ajánlatkérés a weboldalról', [
    ['Név', data.name],
    ['E-mail', data.email],
    ['Telefonszám', data.phone],
    ['Érdeklődési terület', data.services.map((s) => `• ${labels.get(s) ?? s}`).join('\n')],
    ['Üzenet', data.message],
    ['Nyelv', lang.toUpperCase()],
  ]);

  try {
    await getTransport().sendMail({
      from: mailFrom(),
      to: quoteTo(),
      replyTo: { name: safeName, address: oneLine(data.email) },
      subject: `Ajánlatkérés: ${safeName}`,
      text,
      html,
    });
  } catch (err) {
    console.error('[api/quote] sendMail failed:', err);
    return respond(ctx, 502, { ok: false, error: 'send' }, page, 'quote-error');
  }
  return respond(ctx, 200, { ok: true }, page, 'quote-ok');
};
