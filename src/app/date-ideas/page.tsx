import Link from 'next/link';
import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { dateCategories } from '@/data/date-ideas';
import AdSense from '@/components/AdSense';

export const metadata: Metadata = generateSEO({
  title: 'Date Idea Generator - 60+ Creative Date Ideas',
  description: 'Browse 60+ curated date ideas across 6 categories: romantic, adventure, budget-friendly, at-home, foodie, and creative. Find your perfect date tonight.',
  keywords: ['date ideas', 'date night ideas', 'creative dates', 'romantic date ideas', 'cheap date ideas', 'fun date ideas'],
  path: '/date-ideas',
});

export default function DateIdeasPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-primary-900 mb-4">
          Date Idea Generator
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Find the perfect date from our curated collection of 60+ ideas. Browse by category
          to discover romantic, adventurous, budget-friendly, and creative date options.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {dateCategories.map((category) => (
          <Link
            key={category.slug}
            href={`/date-ideas/${category.slug}`}
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all p-6 border border-pink-100 group"
          >
            <div className="text-5xl mb-4">{category.emoji}</div>
            <h2 className="text-xl font-bold text-primary-900 mb-2 group-hover:text-primary-700 transition-colors">
              {category.title}
            </h2>
            <p className="text-gray-600 text-sm mb-3">{category.description}</p>
            <p className="text-primary-600 text-sm font-medium">
              {category.ideas.length} ideas &rarr;
            </p>
          </Link>
        ))}
      </div>

      <AdSense />

      {/* Quick Preview */}
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-primary-900 mb-6">Quick Date Ideas</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dateCategories.flatMap((cat) => cat.ideas.slice(0, 2).map((idea, i) => (
            <div key={`${cat.slug}-${i}`} className="p-4 rounded-lg bg-pink-50 border border-pink-100">
              <div className="flex items-start gap-3">
                <span className="text-2xl">{cat.emoji}</span>
                <div>
                  <h3 className="font-semibold text-gray-900">{idea.title}</h3>
                  <p className="text-sm text-gray-600">{idea.description}</p>
                  <div className="flex gap-2 mt-2">
                    <span className="text-xs bg-white px-2 py-1 rounded-full text-gray-500 border border-gray-200">
                      {idea.budget === 'free' ? 'Free' : idea.budget === 'low' ? '$' : idea.budget === 'medium' ? '$$' : '$$$'}
                    </span>
                    <span className="text-xs bg-white px-2 py-1 rounded-full text-gray-500 border border-gray-200">
                      {idea.season === 'any' ? 'Any Season' : idea.season}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )))}
        </div>
      </div>

      <AdSense />
    </div>
  );
}
