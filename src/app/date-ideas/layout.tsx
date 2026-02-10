import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Date Idea Generator',
    template: '%s | LoveCalc',
  },
};

export default function DateIdeasLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
