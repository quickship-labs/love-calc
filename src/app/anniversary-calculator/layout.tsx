import type { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';

export const metadata: Metadata = generateSEO({
  title: 'Anniversary Calculator - Relationship Milestones & Gift Ideas',
  description: 'Calculate how long you\'ve been together and discover anniversary milestones with traditional and modern gift suggestions for every year.',
  keywords: ['anniversary calculator', 'relationship calculator', 'how long together', 'anniversary gifts', 'anniversary milestones'],
  path: '/anniversary-calculator',
});

export default function AnniversaryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
