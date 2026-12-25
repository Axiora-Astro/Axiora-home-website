import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

/** Public pages only. Add a page here when you create one. */
const pages = ['', 'features', 'pricing', 'about', 'blog', 'coming-soon', 'legal'];

export const GET: APIRoute = async ({ site }) => {
  const posts = (await getCollection('blog')).map((p) => `blog/${p.slug}`);
  const urls = [...pages, ...posts].map((p) => `  <url><loc>${new URL(p, site)}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml' },
  });
};
