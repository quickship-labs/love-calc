import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { loveLanguageResults, getLoveLanguageById, getAllLoveLanguageIds } from '@/data/love-language-quiz';
import { generateSEO } from '@/lib/seo';
import AdSense from '@/components/AdSense';

interface PageProps {
  params: Promise<{ type: string }>;
}

export async function generateStaticParams() {
  return getAllLoveLanguageIds().map((type) => ({ type }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { type } = await params;
  const result = getLoveLanguageById(type);
  if (!result) {
    return generateSEO({ title: 'Result Not Found', description: 'Love language result not found.', path: `/love-language-quiz/results/${type}` });
  }
  return generateSEO({
    title: `Your Love Language: ${result.title}`,
    description: `Your primary love language is ${result.title}. ${result.description.slice(0, 120)}`,
    keywords: [result.title, 'love language', 'love language result', 'relationship communication'],
    path: `/love-language-quiz/results/${type}`,
  });
}

export default async function LoveLanguageResultPage({ params }: PageProps) {
  const { type } = await params;
  const result = getLoveLanguageById(type);
  if (!result) notFound();

  const otherResults = loveLanguageResults.filter((r) => r.id !== type);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Result Header */}
      <div className="bg-gradient-to-br from-primary-500 via-rose-400 to-pink-400 rounded-2xl p-8 text-white text-center mb-8">
        <div className="text-7xl mb-4">{result.emoji}</div>
        <p className="text-sm uppercase tracking-wide mb-2 text-white/80">Your Love Language</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-2">{result.title}</h1>
      </div>

      {/* Description */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-6">
        <h2 className="text-2xl font-bold text-primary-900 mb-4">What This Means</h2>
        <p className="text-gray-700 leading-relaxed text-lg">{result.description}</p>
      </div>

      {/* Traits */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-6">
        <h2 className="text-2xl font-bold text-primary-900 mb-4">Key Traits</h2>
        <div className="flex flex-wrap gap-2">
          {result.traits.map((trait) => (
            <span key={trait} className="px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium">
              {trait}
            </span>
          ))}
        </div>
      </div>

      <AdSense />

      {/* Tips */}
      <div className="bg-pink-50 rounded-xl border border-pink-200 p-8 mb-6">
        <h2 className="text-2xl font-bold text-primary-800 mb-4">Relationship Tips</h2>
        <ul className="space-y-3">
          {result.tips.map((tip, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="text-primary-500 mt-1">&#128161;</span>
              <span className="text-gray-700">{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Famous Example */}
      <div className="bg-gradient-to-r from-primary-50 to-rose-50 rounded-xl p-6 mb-8 border border-primary-100">
        <h3 className="font-semibold text-primary-800 mb-2">Fun Fact</h3>
        <p className="text-primary-700 text-sm">{result.famousExample}</p>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
        <Link
          href="/love-language-quiz"
          className="px-8 py-3 bg-gradient-to-r from-primary-500 to-rose-400 text-white rounded-xl font-semibold text-center hover:shadow-lg transition-shadow"
        >
          Retake Quiz
        </Link>
        <Link
          href="/relationship-quiz"
          className="px-8 py-3 bg-gray-100 text-gray-800 rounded-xl font-semibold text-center hover:bg-gray-200 transition-colors"
        >
          Try Relationship Quiz
        </Link>
      </div>

      <AdSense />

      {/* Other Love Languages */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold text-primary-900 mb-6 text-center">Other Love Languages</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {otherResults.map((r) => (
            <Link
              key={r.id}
              href={`/love-language-quiz/results/${r.id}`}
              className="bg-white rounded-xl border border-pink-100 p-4 hover:shadow-md transition-shadow group"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">{r.emoji}</span>
                <div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-primary-700 transition-colors">{r.title}</h3>
                  <p className="text-sm text-gray-500 line-clamp-1">{r.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
