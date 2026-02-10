import Link from 'next/link';
import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { zodiacSignsData } from '@/data/zodiac-signs';
import AdSense from '@/components/AdSense';

export const metadata: Metadata = generateSEO({
  title: 'Soulmate Zodiac Matches - Find Your Ideal Partner Sign',
  description: 'Discover which zodiac signs are your ideal soulmate matches. Explore compatibility by element, traits, and planetary alignment for all 12 signs.',
  keywords: ['soulmate zodiac', 'zodiac soulmate', 'best zodiac match', 'zodiac love match', 'ideal partner sign'],
  path: '/soulmate-matches',
});

const elementColors: Record<string, { bg: string; text: string; border: string }> = {
  fire: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
  earth: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  air: { bg: 'bg-sky-50', text: 'text-sky-700', border: 'border-sky-200' },
  water: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
};

export default function SoulmateMatchesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-primary-900 mb-4">
          Soulmate Zodiac Matches
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Discover which zodiac signs are your ideal soulmate matches. Click on your sign to see
          your top matches, love style, and what you look for in a partner.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {zodiacSignsData.map((sign) => {
          const colors = elementColors[sign.element];
          const matchNames = sign.soulmateMatches.map(
            (slug) => zodiacSignsData.find((s) => s.slug === slug)?.name || slug
          );
          return (
            <Link
              key={sign.slug}
              href={`/soulmate-matches/${sign.slug}`}
              className={`${colors.bg} rounded-xl border ${colors.border} p-6 hover:shadow-lg transition-all group`}
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="text-5xl">{sign.symbol}</span>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 group-hover:text-primary-700 transition-colors">
                    {sign.name}
                  </h2>
                  <p className="text-sm text-gray-500">{sign.dateRange}</p>
                  <span className={`text-xs font-medium ${colors.text} uppercase tracking-wider`}>
                    {sign.element}
                  </span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                <strong>Best matches:</strong> {matchNames.join(', ')}
              </p>
              <p className="text-xs text-gray-500">{sign.traits.slice(0, 3).join(' \u2022 ')}</p>
            </Link>
          );
        })}
      </div>

      <AdSense />

      {/* Element Compatibility Guide */}
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-primary-900 mb-6">Element Compatibility Guide</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-red-50 rounded-xl p-6 border border-red-200">
            <h3 className="font-bold text-red-800 mb-2">Fire Signs (Aries, Leo, Sagittarius)</h3>
            <p className="text-sm text-gray-700">Best with Fire and Air signs. Passionate, energetic connections built on excitement and mutual admiration.</p>
          </div>
          <div className="bg-emerald-50 rounded-xl p-6 border border-emerald-200">
            <h3 className="font-bold text-emerald-800 mb-2">Earth Signs (Taurus, Virgo, Capricorn)</h3>
            <p className="text-sm text-gray-700">Best with Earth and Water signs. Stable, grounded relationships built on trust and shared values.</p>
          </div>
          <div className="bg-sky-50 rounded-xl p-6 border border-sky-200">
            <h3 className="font-bold text-sky-800 mb-2">Air Signs (Gemini, Libra, Aquarius)</h3>
            <p className="text-sm text-gray-700">Best with Air and Fire signs. Intellectually stimulating partnerships built on communication and ideas.</p>
          </div>
          <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
            <h3 className="font-bold text-blue-800 mb-2">Water Signs (Cancer, Scorpio, Pisces)</h3>
            <p className="text-sm text-gray-700">Best with Water and Earth signs. Deep, emotional bonds built on intuition and emotional understanding.</p>
          </div>
        </div>
      </div>

      <AdSense />
    </div>
  );
}
