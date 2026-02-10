import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Love Language Quiz',
    template: '%s | LoveCalc',
  },
};

export default function LoveLanguageLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
