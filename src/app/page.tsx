import Link from 'next/link';
import AdSense from '@/components/AdSense';

const features = [
  {
    title: 'Zodiac Compatibility',
    description: 'Discover how your zodiac sign matches with your partner. Get detailed compatibility scores for all 78 sign pairings.',
    href: '/compatibility',
    icon: '\u2764\uFE0F',
  },
  {
    title: 'Love Language Quiz',
    description: 'Find out your primary love language with our 15-question quiz. Understand how you give and receive love.',
    href: '/love-language-quiz',
    icon: '\uD83D\uDCAC',
  },
  {
    title: 'Soulmate Matches',
    description: 'See which zodiac signs are your ideal soulmate matches based on element compatibility and planetary alignment.',
    href: '/soulmate-matches',
    icon: '\uD83D\uDD2E',
  },
  {
    title: 'Date Idea Generator',
    description: 'Find the perfect date from 60+ curated ideas across 6 categories — romantic, adventure, budget-friendly, and more.',
    href: '/date-ideas',
    icon: '\uD83C\uDF39',
  },
  {
    title: 'Relationship Quiz',
    description: 'Discover your relationship style and learn how to connect better with your partner.',
    href: '/relationship-quiz',
    icon: '\uD83D\uDC91',
  },
  {
    title: 'Couple Name Combiner',
    description: 'Create fun celebrity-style couple names by blending your names together.',
    href: '/couple-names',
    icon: '\uD83D\uDC95',
  },
  {
    title: 'Anniversary Calculator',
    description: 'Calculate your anniversary milestones with traditional and modern gift suggestions for every year.',
    href: '/anniversary-calculator',
    icon: '\uD83C\uDF89',
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-900 via-rose-800 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Discover Your Love Compatibility
          </h1>
          <p className="text-lg md:text-xl text-pink-200 max-w-3xl mx-auto mb-10">
            Free relationship tools to explore zodiac compatibility, discover your love language,
            find date ideas, and celebrate your love milestones.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/compatibility"
              className="inline-block bg-white text-primary-900 font-semibold px-8 py-3 rounded-lg hover:bg-pink-100 transition-colors"
            >
              Check Compatibility
            </Link>
            <Link
              href="/love-language-quiz"
              className="inline-block border-2 border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white/10 transition-colors"
            >
              Take the Love Language Quiz
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Love &amp; Relationship Tools
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Link
              key={feature.href}
              href={feature.href}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6 border border-pink-100 group"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-primary-900 mb-2 group-hover:text-primary-700 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <AdSense />

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-pink-50 to-rose-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-primary-900 mb-4">
            78 Zodiac Compatibility Reports
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Every zodiac sign pairing analyzed in detail. Get personalized compatibility scores,
            relationship strengths, challenges, and expert tips for your specific match.
          </p>
          <Link
            href="/compatibility"
            className="inline-block bg-gradient-to-r from-primary-500 to-rose-400 text-white font-semibold px-8 py-3 rounded-lg hover:shadow-lg transition-shadow"
          >
            Explore All Pairings
          </Link>
        </div>
      </section>

      <AdSense />
    </>
  );
}
