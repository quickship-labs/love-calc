import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { zodiacSignsData, getZodiacSignBySlug, getAllZodiacSlugs } from '@/data/zodiac-signs';
import { generateSEO } from '@/lib/seo';
import AdSense from '@/components/AdSense';

interface PageProps {
  params: Promise<{ sign: string }>;
}

export async function generateStaticParams() {
  return getAllZodiacSlugs().map((sign) => ({ sign }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { sign: signSlug } = await params;
  const sign = getZodiacSignBySlug(signSlug);
  if (!sign) {
    return generateSEO({ title: 'Sign Not Found', description: 'Zodiac sign not found.', path: `/soulmate-matches/${signSlug}` });
  }
  return generateSEO({
    title: `${sign.name} Soulmate Matches - Best Zodiac Love Matches`,
    description: `Discover ${sign.name}'s ideal soulmate matches. Learn about ${sign.name}'s love style, best compatible signs, and what they look for in a partner.`,
    keywords: [`${sign.name} soulmate`, `${sign.name} best match`, `${sign.name} love compatibility`, `${sign.name} ideal partner`],
    path: `/soulmate-matches/${signSlug}`,
  });
}

export default async function SoulmateSignPage({ params }: PageProps) {
  const { sign: signSlug } = await params;
  const sign = getZodiacSignBySlug(signSlug);
  if (!sign) notFound();

  const soulmateData = sign.soulmateMatches.map((slug) => getZodiacSignBySlug(slug)).filter(Boolean);
  const worstData = sign.worstMatches.map((slug) => getZodiacSignBySlug(slug)).filter(Boolean);
  const otherSigns = zodiacSignsData.filter((s) => s.slug !== sign.slug);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/soulmate-matches" className="text-primary-600 hover:text-primary-800 text-sm font-medium transition-colors">
        &larr; All Zodiac Signs
      </Link>

      {/* Header */}
      <div className="mt-6 bg-gradient-to-br from-primary-900 via-rose-800 to-primary-800 rounded-2xl p-8 text-white text-center mb-8">
        <span className="text-7xl">{sign.symbol}</span>
        <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-2">{sign.name}</h1>
        <p className="text-pink-200">{sign.dateRange}</p>
        <p className="text-sm text-pink-300 uppercase tracking-wider mt-2">{sign.element} sign</p>
      </div>

      {/* Traits */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-6">
        <h2 className="text-2xl font-bold text-primary-900 mb-4">Key Traits</h2>
        <div className="flex flex-wrap gap-2">
          {sign.traits.map((trait) => (
            <span key={trait} className="px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium">
              {trait}
            </span>
          ))}
        </div>
      </div>

      {/* Love Style */}
      <div className="bg-pink-50 rounded-xl border border-pink-200 p-8 mb-6">
        <h2 className="text-2xl font-bold text-primary-900 mb-4">Love Style</h2>
        <p className="text-gray-700 leading-relaxed text-lg">{sign.loveStyle}</p>
        <p className="mt-4 text-primary-700 font-medium">
          <strong>Attracted to:</strong> {sign.attractedTo}
        </p>
      </div>

      <AdSense />

      {/* Soulmate Matches */}
      <div className="bg-green-50 rounded-xl border border-green-200 p-8 mb-6">
        <h2 className="text-2xl font-bold text-green-800 mb-6">Soulmate Matches</h2>
        <div className="space-y-4">
          {soulmateData.map((match) => match && (
            <div key={match.slug} className="bg-white rounded-lg p-4 border border-green-100">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl">{match.symbol}</span>
                <div>
                  <h3 className="font-bold text-gray-900">{match.name}</h3>
                  <p className="text-xs text-gray-500">{match.dateRange}</p>
                </div>
              </div>
              <p className="text-sm text-gray-600">{match.traits.join(', ')}</p>
              <Link
                href={`/compatibility/${[sign.slug, match.slug].sort().join('-')}`}
                className="text-sm text-primary-600 hover:text-primary-800 font-medium mt-2 inline-block"
              >
                See full compatibility report &rarr;
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Challenging Matches */}
      <div className="bg-amber-50 rounded-xl border border-amber-200 p-8 mb-6">
        <h2 className="text-2xl font-bold text-amber-800 mb-6">Challenging Matches</h2>
        <div className="space-y-4">
          {worstData.map((match) => match && (
            <div key={match.slug} className="bg-white rounded-lg p-4 border border-amber-100">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl">{match.symbol}</span>
                <div>
                  <h3 className="font-bold text-gray-900">{match.name}</h3>
                  <p className="text-xs text-gray-500">{match.dateRange}</p>
                </div>
              </div>
              <Link
                href={`/compatibility/${[sign.slug, match.slug].sort().join('-')}`}
                className="text-sm text-primary-600 hover:text-primary-800 font-medium mt-2 inline-block"
              >
                See full compatibility report &rarr;
              </Link>
            </div>
          ))}
        </div>
      </div>

      <AdSense />

      {/* Other Signs */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-primary-900 mb-6">Explore Other Signs</h2>
        <div className="flex flex-wrap gap-3">
          {otherSigns.map((s) => (
            <Link
              key={s.slug}
              href={`/soulmate-matches/${s.slug}`}
              className="bg-white border border-pink-200 text-primary-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-primary-50 transition-colors"
            >
              {s.symbol} {s.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
