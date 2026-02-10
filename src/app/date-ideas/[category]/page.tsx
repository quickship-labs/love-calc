import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { dateCategories, getCategoryBySlug, getAllCategorySlugs } from '@/data/date-ideas';
import { generateSEO } from '@/lib/seo';
import AdSense from '@/components/AdSense';

interface PageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return getAllCategorySlugs().map((category) => ({ category }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: catSlug } = await params;
  const category = getCategoryBySlug(catSlug);
  if (!category) {
    return generateSEO({ title: 'Category Not Found', description: 'Date idea category not found.', path: `/date-ideas/${catSlug}` });
  }
  return generateSEO({
    title: `${category.title} Date Ideas - ${category.ideas.length} Creative Ideas`,
    description: `Browse ${category.ideas.length} ${category.title.toLowerCase()} date ideas. ${category.description}`,
    keywords: [`${category.title.toLowerCase()} date ideas`, 'date ideas', 'date night', `${category.title.toLowerCase()} dates`],
    path: `/date-ideas/${catSlug}`,
  });
}

export default async function DateCategoryPage({ params }: PageProps) {
  const { category: catSlug } = await params;
  const category = getCategoryBySlug(catSlug);
  if (!category) notFound();

  const otherCategories = dateCategories.filter((c) => c.slug !== catSlug);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/date-ideas" className="text-primary-600 hover:text-primary-800 text-sm font-medium transition-colors">
        &larr; All Date Ideas
      </Link>

      {/* Header */}
      <div className="mt-6 bg-gradient-to-br from-primary-900 via-rose-800 to-primary-800 rounded-2xl p-8 text-white text-center mb-8">
        <div className="text-6xl mb-4">{category.emoji}</div>
        <h1 className="text-4xl md:text-5xl font-bold mb-2">{category.title} Date Ideas</h1>
        <p className="text-pink-200">{category.description}</p>
        <p className="text-sm text-pink-300 mt-2">{category.ideas.length} ideas</p>
      </div>

      {/* Ideas List */}
      <div className="space-y-4 mb-8">
        {category.ideas.map((idea, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900 mb-2">{idea.title}</h2>
                <p className="text-gray-600">{idea.description}</p>
              </div>
              <span className="text-2xl">{category.emoji}</span>
            </div>
            <div className="flex gap-2 mt-4">
              <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                idea.budget === 'free' ? 'bg-green-100 text-green-700' :
                idea.budget === 'low' ? 'bg-blue-100 text-blue-700' :
                idea.budget === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                'bg-red-100 text-red-700'
              }`}>
                {idea.budget === 'free' ? 'Free' : idea.budget === 'low' ? 'Budget-Friendly' : idea.budget === 'medium' ? 'Moderate' : 'Splurge'}
              </span>
              <span className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-600 font-medium">
                {idea.season === 'any' ? 'Any Season' : idea.season.charAt(0).toUpperCase() + idea.season.slice(1)}
              </span>
            </div>
          </div>
        ))}
      </div>

      <AdSense />

      {/* Other Categories */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-primary-900 mb-6">More Date Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {otherCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/date-ideas/${cat.slug}`}
              className="flex items-center gap-4 p-4 bg-white rounded-xl border border-pink-100 hover:shadow-md transition-shadow group"
            >
              <span className="text-3xl">{cat.emoji}</span>
              <div>
                <h3 className="font-semibold text-gray-900 group-hover:text-primary-700 transition-colors">{cat.title}</h3>
                <p className="text-sm text-gray-500">{cat.ideas.length} ideas</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
