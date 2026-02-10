'use client';

import { useState } from 'react';
import AdSense from '@/components/AdSense';

function generateCoupleNames(name1: string, name2: string): string[] {
  if (!name1 || !name2) return [];
  const n1 = name1.trim().toLowerCase();
  const n2 = name2.trim().toLowerCase();
  const results: Set<string> = new Set();

  // Strategy 1: First half of name1 + second half of name2
  for (let i = 1; i < n1.length; i++) {
    for (let j = 1; j < n2.length; j++) {
      const combo = n1.slice(0, i) + n2.slice(j);
      if (combo.length >= 3 && combo.length <= 12) {
        results.add(combo.charAt(0).toUpperCase() + combo.slice(1));
      }
    }
  }

  // Strategy 2: First half of name2 + second half of name1
  for (let i = 1; i < n2.length; i++) {
    for (let j = 1; j < n1.length; j++) {
      const combo = n2.slice(0, i) + n1.slice(j);
      if (combo.length >= 3 && combo.length <= 12) {
        results.add(combo.charAt(0).toUpperCase() + combo.slice(1));
      }
    }
  }

  // Score and sort by how balanced the names are
  const arr = Array.from(results);
  const scored = arr.map((name) => {
    const len = name.length;
    const avgLen = (n1.length + n2.length) / 2;
    const lengthScore = 1 - Math.abs(len - avgLen) / avgLen;
    const hasVowel = /[aeiou]/i.test(name.slice(1));
    return { name, score: lengthScore + (hasVowel ? 0.5 : 0) };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 12).map((s) => s.name);
}

export default function CoupleNamesPage() {
  const [name1, setName1] = useState('');
  const [name2, setName2] = useState('');
  const [results, setResults] = useState<string[]>([]);
  const [hasGenerated, setHasGenerated] = useState(false);

  const handleGenerate = () => {
    const names = generateCoupleNames(name1, name2);
    setResults(names);
    setHasGenerated(true);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-primary-900 mb-4">
          Couple Name Combiner
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Create a celebrity-style couple name by blending your names together. Enter both names
          and see what fun combinations we can create!
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label htmlFor="name1" className="block text-sm font-medium text-gray-700 mb-2">
              First Name
            </label>
            <input
              id="name1"
              type="text"
              value={name1}
              onChange={(e) => setName1(e.target.value)}
              placeholder="e.g. Brad"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-colors text-lg"
              maxLength={20}
            />
          </div>
          <div>
            <label htmlFor="name2" className="block text-sm font-medium text-gray-700 mb-2">
              Second Name
            </label>
            <input
              id="name2"
              type="text"
              value={name2}
              onChange={(e) => setName2(e.target.value)}
              placeholder="e.g. Angelina"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-colors text-lg"
              maxLength={20}
            />
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={handleGenerate}
            disabled={!name1.trim() || !name2.trim()}
            className={`px-10 py-4 rounded-xl font-bold text-lg transition-all duration-200 ${
              name1.trim() && name2.trim()
                ? 'bg-gradient-to-r from-primary-500 to-rose-400 text-white shadow-lg hover:shadow-xl hover:scale-105 cursor-pointer'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Generate Couple Names
          </button>
        </div>
      </div>

      <AdSense />

      {hasGenerated && (
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-primary-900 mb-6 text-center">
            Your Couple Names
          </h2>
          {results.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {results.map((name, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-xl text-center font-semibold text-lg transition-all ${
                    i === 0
                      ? 'bg-gradient-to-br from-primary-500 to-rose-400 text-white shadow-lg scale-105'
                      : 'bg-pink-50 text-primary-800 border border-pink-200'
                  }`}
                >
                  {name}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">
              Could not generate combinations. Try different names!
            </p>
          )}
          {results.length > 0 && (
            <p className="text-center text-sm text-gray-500 mt-6">
              The highlighted name is our top pick!
            </p>
          )}
        </div>
      )}

      <AdSense />
    </div>
  );
}
