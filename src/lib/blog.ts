import { getCollection, type CollectionEntry } from 'astro:content';
import { postUrl, type Lang } from '../i18n/routes';

export type Post = CollectionEntry<'blog'>;
export const PAGE_SIZE = 9;

export async function getPosts(lang: Lang) {
  const all = await getCollection('blog', (p) => p.data.lang === lang && (import.meta.env.DEV || !p.data.draft));
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.data.translationKey.localeCompare(b.data.translationKey));
}

export const getCaseStudies = async (lang: Lang) => (await getPosts(lang)).filter((p) => p.data.category === 'case-study');

/** URL of the same article in the other language (falls back to the blog index). */
export async function translationUrl(post: Post, target: Lang) {
  const all = await getCollection('blog', (p) => p.data.lang === target && p.data.translationKey === post.data.translationKey);
  return all[0] ? postUrl(target, all[0].data.slug) : target === 'hu' ? '/blog/' : '/en/blog/';
}

/** Posts show only their year; the full date is still used for sorting and structured data. */
export const postYear = (d: Date) => String(d.getUTCFullYear());
