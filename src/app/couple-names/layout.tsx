import type { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';

export const metadata: Metadata = generateSEO({
  title: 'Couple Name Combiner - Create Your Celebrity Couple Name',
  description: 'Blend your names together to create fun celebrity-style couple names. Enter both names and get creative mashup combinations instantly.',
  keywords: ['couple name combiner', 'couple name generator', 'ship name generator', 'celebrity couple name', 'name mashup'],
  path: '/couple-names',
});

export default function CoupleNamesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
