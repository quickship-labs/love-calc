import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { zodiacPairings, getPairingBySlug, getAllPairingSlugs } from '@/data/zodiac-compatibility';
import { zodiacSignsData, getZodiacSignBySlug } from '@/data/zodiac-signs';
import { generateSEO } from '@/lib/seo';
import AdSense from '@/components/AdSense';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPairingSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pairing = getPairingBySlug(slug);
  if (!pairing) {
    return generateSEO({ title: 'Compatibility Not Found', description: 'Pairing not found.', path: `/compatibility/${slug}` });
  }
  const sign1 = getZodiacSignBySlug(pairing.sign1);
  const sign2 = getZodiacSignBySlug(pairing.sign2);
  return generateSEO({
    title: `${sign1?.name} & ${sign2?.name} Compatibility - ${pairing.score}% Match`,
    description: `${sign1?.name} and ${sign2?.name} love compatibility: ${pairing.score}% match. ${pairing.summary}`,
    keywords: [`${sign1?.name} ${sign2?.name} compatibility`, `${sign1?.slug} ${sign2?.slug}`, 'zodiac compatibility', 'love match', 'astrology'],
    path: `/compatibility/${slug}`,
  });
}

export default async function CompatibilityDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const pairing = getPairingBySlug(slug);
  if (!pairing) notFound();

  const sign1 = getZodiacSignBySlug(pairing.sign1);
  const sign2 = getZodiacSignBySlug(pairing.sign2);
  if (!sign1 || !sign2) notFound();

  const relatedPairings = zodiacPairings
    .filter((p) => p.slug !== slug && (p.sign1 === pairing.sign1 || p.sign2 === pairing.sign1 || p.sign1 === pairing.sign2 || p.sign2 === pairing.sign2))
    .slice(0, 6);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/compatibility" className="text-primary-600 hover:text-primary-800 text-sm font-medium transition-colors">
        &larr; All Compatibility Reports
      </Link>

      {/* Header */}
      <div className="mt-6 bg-gradient-to-br from-primary-900 via-rose-800 to-primary-800 rounded-2xl p-8 text-white text-center mb-8">
        <div className="flex items-center justify-center gap-4 mb-4">
          <span className="text-5xl">{sign1.symbol}</span>
          <span className="text-3xl text-pink-300">&hearts;</span>
          <span className="text-5xl">{sign2.symbol}</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          {sign1.name} &amp; {sign2.name}
        </h1>
        <p className="text-pink-200 mb-4">{sign1.dateRange} &bull; {sign2.dateRange}</p>
        <div className="inline-block bg-white/20 rounded-full px-6 py-2">
          <span className="text-2xl font-bold">{pairing.score}%</span>
          <span className="text-pink-200 ml-2">{pairing.overallRating}</span>
        </div>
      </div>

      {/* Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-6">
        <h2 className="text-2xl font-bold text-primary-900 mb-4">Overview</h2>
        <p className="text-gray-700 leading-relaxed text-lg">{pairing.summary}</p>
      </div>

      {/* Score Breakdown */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-6">
        <h2 className="text-2xl font-bold text-primary-900 mb-6">Compatibility Breakdown</h2>
        <div className="space-y-4">
          {[
            { label: 'Love & Romance', score: pairing.loveScore },
            { label: 'Communication', score: pairing.communicationScore },
            { label: 'Trust & Loyalty', score: pairing.trustScore },
          ].map((item) => (
            <div key={item.label}>
              <div className="flex justify-between mb-1">
                <span className="text-gray-700 font-medium">{item.label}</span>
                <span className="text-primary-600 font-semibold">{item.score}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-full rounded-full ${
                    item.score >= 80 ? 'bg-green-500' :
                    item.score >= 65 ? 'bg-blue-500' :
                    item.score >= 50 ? 'bg-yellow-500' :
                    'bg-red-500'
                  }`}
                  style={{ width: `${item.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <AdSense />

      {/* Strengths */}
      <div className="bg-green-50 rounded-xl border border-green-200 p-8 mb-6">
        <h2 className="text-2xl font-bold text-green-800 mb-4">Relationship Strengths</h2>
        <ul className="space-y-3">
          {pairing.strengths.map((s, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="text-green-500 mt-1">&#10003;</span>
              <span className="text-gray-700">{s}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Challenges */}
      <div className="bg-amber-50 rounded-xl border border-amber-200 p-8 mb-6">
        <h2 className="text-2xl font-bold text-amber-800 mb-4">Potential Challenges</h2>
        <ul className="space-y-3">
          {pairing.challenges.map((c, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="text-amber-500 mt-1">&#9888;</span>
              <span className="text-gray-700">{c}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tips */}
      <div className="bg-primary-50 rounded-xl border border-primary-200 p-8 mb-6">
        <h2 className="text-2xl font-bold text-primary-800 mb-4">Relationship Tips</h2>
        <ul className="space-y-3">
          {pairing.tips.map((t, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="text-primary-500 mt-1">&#128161;</span>
              <span className="text-gray-700">{t}</span>
            </li>
          ))}
        </ul>
      </div>

      <AdSense />

      {/* Related Pairings */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-primary-900 mb-6">Related Compatibility Reports</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {relatedPairings.map((p) => {
            const s1 = zodiacSignsData.find((s) => s.slug === p.sign1);
            const s2 = zodiacSignsData.find((s) => s.slug === p.sign2);
            return (
              <Link
                key={p.slug}
                href={`/compatibility/${p.slug}`}
                className="flex items-center justify-between p-4 rounded-lg bg-white border border-pink-100 hover:bg-pink-50 transition-colors"
              >
                <span>{s1?.symbol} {s1?.name} &amp; {s2?.symbol} {s2?.name}</span>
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
    </div>
  );
}
