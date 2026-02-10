import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Zodiac Love Compatibility Calculator',
    template: '%s | LoveCalc',
  },
};

export default function CompatibilityLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
