import {getCollection} from 'astro:content';
import {SITE_URL} from '../site-config.mjs';

// Every public page, at the trailing-slash URL GitHub Pages serves.
export async function GET() {
  const [episodes, fulls, parts] = await Promise.all([
    getCollection('episodes'),
    getCollection('fulls'),
    getCollection('parts')
  ]);
  const paths = ['/', '/interviews/', '/about/', '/subscribe/', '/en/', '/en/interviews/', '/en/about/'];
  for (const episode of episodes) paths.push(`/interviews/${episode.id}/`, `/en/interviews/${episode.id}/`);
  for (const entry of fulls) paths.push(`/interviews/${entry.id}/full/`);
  for (const entry of parts) paths.push(`/interviews/${entry.data.episode.id}/${entry.data.part}/`);
  const urls = paths.map(path => `  <url><loc>${new URL(path, SITE_URL).href}</loc></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, {headers: {'Content-Type': 'application/xml; charset=utf-8'}});
}
