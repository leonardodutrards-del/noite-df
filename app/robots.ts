import type { MetadataRoute } from 'next';
import { canonicalAppUrl } from '@/lib/app-url';
export default function robots(): MetadataRoute.Robots {
  const base = canonicalAppUrl();
  return { rules: { userAgent: '*', allow: '/', disallow: ['/admin/', '/parceiro/'] }, sitemap: `${base}/sitemap.xml` };
}
