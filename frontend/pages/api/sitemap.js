import { fetchProjects, fetchBlogs } from '../../utils/api';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://rahulkumar.dev').replace(/\/$/, '');

function generateSitemap(urls) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls.map(({ loc, lastmod, changefreq, priority }) => `
  <url>
    <loc>${loc}</loc>
    ${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}
    <changefreq>${changefreq || 'monthly'}</changefreq>
    <priority>${priority || '0.7'}</priority>
  </url>`).join('')}
</urlset>`;
}

export default async function handler(req, res) {
  try {
    const [projectsData, blogsData] = await Promise.allSettled([
      fetchProjects({ limit: 100 }),
      fetchBlogs({ limit: 100, published: 'true' }),
    ]);

    const urls = [
      { loc: SITE_URL, changefreq: 'weekly', priority: '1.0' },
      { loc: `${SITE_URL}/blog`, changefreq: 'daily', priority: '0.8' },
    ];

    if (blogsData.status === 'fulfilled') {
      blogsData.value.data?.forEach(post => {
        urls.push({
          loc: `${SITE_URL}/blog/${post.slug}`,
          lastmod: post.updatedAt?.split('T')[0],
          changefreq: 'monthly',
          priority: '0.7',
        });
      });
    }

    const sitemap = generateSitemap(urls);
    res.setHeader('Content-Type', 'application/xml');
    res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate');
    res.status(200).send(sitemap);
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate sitemap' });
  }
}
