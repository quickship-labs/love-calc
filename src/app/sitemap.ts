import { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/config';
import { getAllPairingSlugs } from '@/data/zodiac-compatibility';
import { getAllLoveLanguageIds } from '@/data/love-language-quiz';
import { getAllRelationshipResultIds } from '@/data/relationship-quiz';
import { getAllCategorySlugs } from '@/data/date-ideas';
import { getAllZodiacSlugs } from '@/data/zodiac-signs';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/compatibility`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/love-language-quiz`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/relationship-quiz`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/soulmate-matches`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/date-ideas`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/couple-names`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/anniversary-calculator`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
    { url: `${baseUrl}/privacy`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.2 },
    { url: `${baseUrl}/terms`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.2 },
  ];

  const compatibilityPages: MetadataRoute.Sitemap = getAllPairingSlugs().map((slug) => ({
    url: `${baseUrl}/compatibility/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const soulmatePages: MetadataRoute.Sitemap = getAllZodiacSlugs().map((sign) => ({
    url: `${baseUrl}/soulmate-matches/${sign}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const loveLanguagePages: MetadataRoute.Sitemap = getAllLoveLanguageIds().map((type) => ({
    url: `${baseUrl}/love-language-quiz/results/${type}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const relationshipPages: MetadataRoute.Sitemap = getAllRelationshipResultIds().map((type) => ({
    url: `${baseUrl}/relationship-quiz/results/${type}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const dateIdeaPages: MetadataRoute.Sitemap = getAllCategorySlugs().map((slug) => ({
    url: `${baseUrl}/date-ideas/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [
    ...staticPages,
    ...compatibilityPages,
    ...soulmatePages,
    ...loveLanguagePages,
    ...relationshipPages,
    ...dateIdeaPages,
  ];
}
