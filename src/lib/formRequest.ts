import type { APIContext } from 'astro';
import { rateLimited } from './mail';

/** Common handling for the two form endpoints: JSON for fetch(), redirects for no-JS posts. */
export function wantsJson(request: Request) {
  return (request.headers.get('accept') || '').includes('application/json');
}

export function respond(
  ctx: APIContext,
  status: number,
  body: Record<string, unknown>,
  page: string,
  anchor: string,
) {
  if (wantsJson(ctx.request)) {
    return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
  }
  return ctx.redirect(`${page}#${anchor}`, 303);
}

/** Bot checks: honeypot must be empty and the form must have been open for > 2 s. */
export function looksLikeBot(fd: FormData) {
  if (String(fd.get('website') ?? '').trim()) return true;
  const ts = Number(fd.get('ts'));
  if (ts && Date.now() - ts < 2000) return true;
  return false;
}

export function clientKey(ctx: APIContext) {
  let ip = '';
  try {
    ip = ctx.clientAddress;
  } catch {
    ip = ctx.request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  }
  return ip;
}

export function isRateLimited(ctx: APIContext, scope: string) {
  return rateLimited(`${scope}:${clientKey(ctx)}`);
}

export const str = (fd: FormData, k: string, max: number) => String(fd.get(k) ?? '').trim().slice(0, max);
