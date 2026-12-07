import { projects } from '$lib/data/projects';
import { site } from '$lib/data/site';

export const prerender = true;

export function GET() {
	const pages = ['', '/about', '/services', '/projects', '/contact', ...projects.map((p) => `/projects/${p.slug}`)];
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${site.url}${p}</loc></url>`).join('\n')}
</urlset>`;

	return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
