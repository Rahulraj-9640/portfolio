const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://rahulkumar.dev').replace(/\/$/, '');

export default function handler(req, res) {
  res.setHeader('Content-Type', 'text/plain');
  res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate');
  res.status(200).send(
    `User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/

Sitemap: ${SITE_URL}/sitemap.xml
`
  );
}
