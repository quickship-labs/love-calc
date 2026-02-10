import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Soulmate Zodiac Matches',
    template: '%s | LoveCalc',
  },
};

export default function SoulmateLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
