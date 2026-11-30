import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.andrewharveygroundworks.co.uk';
  const now = new Date();

  return [
    { url: base, lastModified: now, priority: 1.0 },
    { url: `${base}/about`, lastModified: now, priority: 0.8 },
    { url: `${base}/services`, lastModified: now, priority: 0.9 },
    { url: `${base}/groundworks`, lastModified: now, priority: 0.9 },
    { url: `${base}/civil-engineering`, lastModified: now, priority: 0.9 },
    { url: `${base}/landscaping`, lastModified: now, priority: 0.9 },
    { url: `${base}/plant-hire`, lastModified: now, priority: 0.9 },
    { url: `${base}/projects`, lastModified: now, priority: 0.7 },
    { url: `${base}/contact`, lastModified: now, priority: 0.8 },
  ];
}

