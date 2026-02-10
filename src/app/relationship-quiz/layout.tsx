import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Relationship Style Quiz',
    template: '%s | LoveCalc',
  },
};

export default function RelationshipQuizLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
