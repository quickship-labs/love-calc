import Link from 'next/link';
import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { zodiacSignsData } from '@/data/zodiac-signs';
import { zodiacPairings } from '@/data/zodiac-compatibility';
import AdSense from '@/components/AdSense';

export const metadata: Metadata = generateSEO({
  title: 'Zodiac Love Compatibility Calculator - All 78 Sign Pairings',
  description: 'Check your zodiac love compatibility with detailed reports for all 78 sign pairings. Get compatibility scores, strengths, challenges, and relationship tips.',
  keywords: ['zodiac compatibility', 'love compatibility', 'astrology compatibility', 'zodiac sign compatibility', 'star sign compatibility'],
  path: '/compatibility',
});

export default function CompatibilityPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-primary-900 mb-4">
          Zodiac Love Compatibility
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Explore detailed compatibility reports for all 78 zodiac sign pairings. Select your sign
          below to see your matches, or browse all pairings.
        </p>
      </div>

      {/* Sign Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
        {zodiacSignsData.map((sign) => {
          const signPairings = zodiacPairings.filter(
            (p) => p.sign1 === sign.slug || p.sign2 === sign.slug
          );
          return (
            <div key={sign.slug} className="bg-white rounded-xl shadow-md p-6 border border-pink-100">
              <div className="text-center mb-3">
                <span className="text-4xl">{sign.symbol}</span>
                <h2 className="text-lg font-bold text-primary-900 mt-2">{sign.name}</h2>
                <p className="text-xs text-gray-500">{sign.dateRange}</p>
              </div>
              <div className="space-y-1">
                {signPairings.slice(0, 4).map((p) => {
                  const otherSign = p.sign1 === sign.slug ? p.sign2 : p.sign1;
                  const other = zodiacSignsData.find((s) => s.slug === otherSign);
                  return (
                    <Link
                      key={p.slug}
                      href={`/compatibility/${p.slug}`}
                      className="block text-sm text-primary-600 hover:text-primary-800 transition-colors"
                    >
                      {sign.name} &amp; {other?.name} — {p.score}%
                    </Link>
                  );
                })}
                {signPairings.length > 4 && (
                  <p className="text-xs text-gray-400 mt-1">+{signPairings.length - 4} more</p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <AdSense />

      {/* All Pairings Table */}
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-primary-900 mb-6">All 78 Compatibility Reports</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {zodiacPairings.map((p) => {
            const sign1 = zodiacSignsData.find((s) => s.slug === p.sign1);
            const sign2 = zodiacSignsData.find((s) => s.slug === p.sign2);
            return (
              <Link
                key={p.slug}
                href={`/compatibility/${p.slug}`}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-pink-50 border border-gray-100 transition-colors group"
              >
                <span className="text-gray-800 group-hover:text-primary-700 transition-colors">
                  {sign1?.symbol} {sign1?.name} &amp; {sign2?.symbol} {sign2?.name}
                </span>
                <span className={`text-sm font-semibold px-2 py-1 rounded-full ${
                  p.score >= 80 ? 'bg-green-100 text-green-700' :
                  p.score >= 65 ? 'bg-blue-100 text-blue-700' :
                  p.score >= 50 ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {p.score}%
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      <AdSense />
    </div>
  );
}
