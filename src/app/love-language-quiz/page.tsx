import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { loveLanguageQuestions } from '@/data/love-language-quiz';
import QuizPlayer from '@/components/QuizPlayer';

export const metadata: Metadata = generateSEO({
  title: 'Love Language Quiz - Discover How You Give & Receive Love',
  description: 'Take our free 15-question love language quiz to discover your primary love language. Learn how you give and receive love for stronger relationships.',
  keywords: ['love language quiz', 'love language test', '5 love languages', 'how do I love', 'love language free'],
  path: '/love-language-quiz',
});

export default function LoveLanguageQuizPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <div className="text-6xl mb-4">&#128172;</div>
        <h1 className="text-4xl md:text-5xl font-bold text-primary-900 mb-4">
          Love Language Quiz
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-2">
          Discover your primary love language with our 15-question quiz. Understanding how you
          give and receive love can transform your relationships.
        </p>
        <div className="flex items-center justify-center gap-4 text-sm text-gray-500">
          <span>3-5 minutes</span>
          <span>|</span>
          <span>15 questions</span>
        </div>
      </div>

      <QuizPlayer
        questions={loveLanguageQuestions}
        resultBasePath="/love-language-quiz/results"
      />
    </div>
  );
}
