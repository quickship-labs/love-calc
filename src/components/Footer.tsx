import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-primary-950 text-pink-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1">
            <h3 className="text-white text-lg font-bold mb-3">LoveCalc</h3>
            <p className="text-sm text-pink-300">
              Free love and relationship tools. Discover your compatibility, love language, and more.
            </p>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-3 uppercase tracking-wider">Compatibility</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/compatibility" className="hover:text-white transition-colors">Zodiac Compatibility</Link></li>
              <li><Link href="/soulmate-matches" className="hover:text-white transition-colors">Soulmate Matches</Link></li>
              <li><Link href="/couple-names" className="hover:text-white transition-colors">Couple Name Combiner</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-3 uppercase tracking-wider">Quizzes & Tools</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/love-language-quiz" className="hover:text-white transition-colors">Love Language Quiz</Link></li>
              <li><Link href="/relationship-quiz" className="hover:text-white transition-colors">Relationship Quiz</Link></li>
              <li><Link href="/anniversary-calculator" className="hover:text-white transition-colors">Anniversary Calculator</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-3 uppercase tracking-wider">Date Ideas</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/date-ideas/romantic" className="hover:text-white transition-colors">Romantic</Link></li>
              <li><Link href="/date-ideas/adventure" className="hover:text-white transition-colors">Adventure</Link></li>
              <li><Link href="/date-ideas/budget-friendly" className="hover:text-white transition-colors">Budget-Friendly</Link></li>
              <li><Link href="/date-ideas/at-home" className="hover:text-white transition-colors">At Home</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-primary-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-pink-400">
          <p>&copy; {new Date().getFullYear()} LoveCalc. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-white transition-colors">About</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
