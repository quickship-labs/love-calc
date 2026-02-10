import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';

export const metadata: Metadata = generateSEO({
  title: 'About LoveCalc',
  description: 'Learn about LoveCalc — free love and relationship tools including zodiac compatibility, love language quizzes, date ideas, and more.',
  keywords: ['about lovecalc', 'love tools', 'relationship tools'],
  path: '/about',
});

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-primary-900 mb-8">About LoveCalc</h1>

      <div className="prose prose-pink max-w-none">
        <p className="text-lg text-gray-700 mb-6">
          LoveCalc is your free destination for love and relationship tools. We believe that understanding
          yourself and your partner better leads to stronger, more fulfilling relationships.
        </p>

        <h2 className="text-2xl font-bold text-primary-800 mt-8 mb-4">Our Tools</h2>
        <ul className="space-y-3 text-gray-700">
          <li><strong>Zodiac Compatibility Calculator</strong> — Detailed compatibility reports for all 78 zodiac sign pairings with scores, strengths, and relationship tips.</li>
          <li><strong>Love Language Quiz</strong> — Discover your primary love language to better understand how you give and receive affection.</li>
          <li><strong>Relationship Style Quiz</strong> — Learn about your relationship attachment style and how it affects your connections.</li>
          <li><strong>Couple Name Combiner</strong> — Create fun celebrity-style mashup names for you and your partner.</li>
          <li><strong>Anniversary Calculator</strong> — Calculate relationship milestones with traditional and modern gift suggestions.</li>
          <li><strong>Date Idea Generator</strong> — Browse curated date ideas across categories like romantic, adventure, budget-friendly, and more.</li>
          <li><strong>Soulmate Zodiac Matches</strong> — Find out which zodiac signs are your ideal romantic matches.</li>
        </ul>

        <h2 className="text-2xl font-bold text-primary-800 mt-8 mb-4">For Entertainment</h2>
        <p className="text-gray-700 mb-6">
          Our tools are designed for entertainment and self-reflection purposes. While zodiac compatibility
          and personality quizzes can offer fun insights, every relationship is unique. Use our tools as
          conversation starters and a fun way to explore your connection with your partner.
        </p>

        <div className="mt-8">
          <Link
            href="/"
            className="inline-block bg-gradient-to-r from-primary-500 to-rose-400 text-white font-semibold px-6 py-3 rounded-lg hover:shadow-lg transition-shadow"
          >
            Explore Our Tools
          </Link>
        </div>
      </div>
    </div>
  );
}
