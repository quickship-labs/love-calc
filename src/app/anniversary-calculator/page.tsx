'use client';

import { useState } from 'react';
import Link from 'next/link';
import AdSense from '@/components/AdSense';
import { anniversaryMilestones, getMilestoneByYear, getNextMilestone } from '@/data/anniversary-milestones';

function calculateAnniversary(dateStr: string) {
  const startDate = new Date(dateStr);
  const now = new Date();

  if (isNaN(startDate.getTime()) || startDate > now) return null;

  const diffMs = now.getTime() - startDate.getTime();
  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const years = now.getFullYear() - startDate.getFullYear();
  const months = (years * 12) + (now.getMonth() - startDate.getMonth());
  const weeks = Math.floor(totalDays / 7);

  // Next anniversary date
  const nextAnniversary = new Date(startDate);
  nextAnniversary.setFullYear(now.getFullYear());
  if (nextAnniversary <= now) {
    nextAnniversary.setFullYear(now.getFullYear() + 1);
  }
  const daysUntilNext = Math.ceil((nextAnniversary.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  const nextYear = nextAnniversary.getFullYear() - startDate.getFullYear();

  return {
    totalDays,
    years,
    months,
    weeks,
    daysUntilNext,
    nextYear,
    nextAnniversaryDate: nextAnniversary,
  };
}

export default function AnniversaryCalculatorPage() {
  const [date, setDate] = useState('');
  const [result, setResult] = useState<ReturnType<typeof calculateAnniversary>>(null);

  const handleCalculate = () => {
    setResult(calculateAnniversary(date));
  };

  const currentMilestone = result ? getMilestoneByYear(result.years) : null;
  const nextMilestone = result ? getNextMilestone(result.years) : null;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-primary-900 mb-4">
          Anniversary Calculator
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Enter your relationship start date to see how long you&apos;ve been together,
          upcoming milestones, and traditional gift ideas.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
        <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-2">
          When did your relationship begin?
        </label>
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            id="startDate"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-colors text-lg"
          />
          <button
            onClick={handleCalculate}
            disabled={!date}
            className={`px-8 py-3 rounded-xl font-bold text-lg transition-all duration-200 ${
              date
                ? 'bg-gradient-to-r from-primary-500 to-rose-400 text-white shadow-lg hover:shadow-xl hover:scale-105 cursor-pointer'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Calculate
          </button>
        </div>
      </div>

      <AdSense />

      {result && (
        <>
          {/* Time Together */}
          <div className="bg-gradient-to-br from-primary-900 via-rose-800 to-primary-800 rounded-2xl p-8 text-white text-center mb-8">
            <p className="text-pink-200 text-sm uppercase tracking-wider mb-2">You&apos;ve been together for</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
              <div>
                <p className="text-4xl md:text-5xl font-bold">{result.years}</p>
                <p className="text-pink-200 text-sm">Years</p>
              </div>
              <div>
                <p className="text-4xl md:text-5xl font-bold">{result.months}</p>
                <p className="text-pink-200 text-sm">Months</p>
              </div>
              <div>
                <p className="text-4xl md:text-5xl font-bold">{result.weeks.toLocaleString()}</p>
                <p className="text-pink-200 text-sm">Weeks</p>
              </div>
              <div>
                <p className="text-4xl md:text-5xl font-bold">{result.totalDays.toLocaleString()}</p>
                <p className="text-pink-200 text-sm">Days</p>
              </div>
            </div>
          </div>

          {/* Next Anniversary */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <h2 className="text-2xl font-bold text-primary-900 mb-4">Next Anniversary</h2>
            <div className="flex items-center gap-4">
              <div className="text-5xl">&#127881;</div>
              <div>
                <p className="text-lg font-semibold text-gray-900">
                  Year {result.nextYear} — {result.daysUntilNext} days away
                </p>
                <p className="text-gray-600">
                  {result.nextAnniversaryDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </div>
          </div>

          {/* Current Milestone */}
          {currentMilestone && (
            <div className="bg-pink-50 rounded-2xl border border-pink-200 p-8 mb-8">
              <h2 className="text-2xl font-bold text-primary-900 mb-4">Your Current Milestone</h2>
              <h3 className="text-xl font-semibold text-primary-800 mb-3">{currentMilestone.name}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                <div><strong>Traditional Gift:</strong> {currentMilestone.traditionalGift}</div>
                <div><strong>Modern Gift:</strong> {currentMilestone.modernGift}</div>
                <div><strong>Gemstone:</strong> {currentMilestone.gemstone}</div>
                <div><strong>Flower:</strong> {currentMilestone.flower}</div>
              </div>
              <p className="mt-4 text-primary-700 italic">{currentMilestone.funFact}</p>
            </div>
          )}

          {/* Next Milestone */}
          {nextMilestone && (
            <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
              <h2 className="text-2xl font-bold text-primary-900 mb-4">Coming Up: {nextMilestone.name}</h2>
              <p className="text-gray-600 mb-4">Your year {nextMilestone.year} anniversary</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                <div><strong>Traditional Gift:</strong> {nextMilestone.traditionalGift}</div>
                <div><strong>Modern Gift:</strong> {nextMilestone.modernGift}</div>
              </div>
              <p className="mt-4 text-primary-700 italic">{nextMilestone.funFact}</p>
            </div>
          )}

          <AdSense />

          {/* All Milestones */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-primary-900 mb-6">All Anniversary Milestones</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="py-3 px-2 text-sm font-semibold text-gray-600">Year</th>
                    <th className="py-3 px-2 text-sm font-semibold text-gray-600">Name</th>
                    <th className="py-3 px-2 text-sm font-semibold text-gray-600">Traditional</th>
                    <th className="py-3 px-2 text-sm font-semibold text-gray-600">Modern</th>
                  </tr>
                </thead>
                <tbody>
                  {anniversaryMilestones.map((m) => (
                    <tr
                      key={m.year}
                      className={`border-b border-gray-100 ${m.year === result.years ? 'bg-primary-50 font-semibold' : ''}`}
                    >
                      <td className="py-3 px-2">{m.year}</td>
                      <td className="py-3 px-2">{m.name}</td>
                      <td className="py-3 px-2">{m.traditionalGift}</td>
                      <td className="py-3 px-2">{m.modernGift}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Related Tools */}
          <div className="mt-12 text-center">
            <h2 className="text-2xl font-bold text-primary-900 mb-6">Explore More Tools</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/compatibility" className="px-6 py-3 bg-primary-100 text-primary-700 rounded-full font-medium hover:bg-primary-200 transition-colors">
                Zodiac Compatibility
              </Link>
              <Link href="/love-language-quiz" className="px-6 py-3 bg-primary-100 text-primary-700 rounded-full font-medium hover:bg-primary-200 transition-colors">
                Love Language Quiz
              </Link>
              <Link href="/date-ideas" className="px-6 py-3 bg-primary-100 text-primary-700 rounded-full font-medium hover:bg-primary-200 transition-colors">
                Date Ideas
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
