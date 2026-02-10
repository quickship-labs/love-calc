import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { relationshipQuestions } from '@/data/relationship-quiz';
import QuizPlayer from '@/components/QuizPlayer';

export const metadata: Metadata = generateSEO({
  title: 'Relationship Style Quiz - Discover Your Attachment Type',
  description: 'Take our free relationship style quiz to discover your attachment type. Learn how your relationship style affects your connections and get personalized tips.',
  keywords: ['relationship quiz', 'attachment style quiz', 'relationship type test', 'love style quiz', 'relationship personality'],
  path: '/relationship-quiz',
});

export default function RelationshipQuizPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <div className="text-6xl mb-4">&#128145;</div>
        <h1 className="text-4xl md:text-5xl font-bold text-primary-900 mb-4">
          Relationship Style Quiz
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-2">
          Discover your relationship attachment style and learn how it affects your connections.
          Understanding your style can help you build stronger, healthier relationships.
        </p>
        <div className="flex items-center justify-center gap-4 text-sm text-gray-500">
          <span>2-3 minutes</span>
          <span>|</span>
          <span>10 questions</span>
        </div>
      </div>

      <QuizPlayer
        questions={relationshipQuestions}
        resultBasePath="/relationship-quiz/results"
      />
    </div>
  );
}
