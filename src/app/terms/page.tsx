import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = generateSEO({
  title: 'Terms of Service',
  description: 'Terms of service for LoveCalc — understand the terms governing your use of our love and relationship tools.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-primary-900 mb-8">Terms of Service</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

      <div className="space-y-8 text-gray-700">
        <section>
          <h2 className="text-2xl font-bold text-primary-800 mb-3">Acceptance of Terms</h2>
          <p>By using {siteConfig.name}, you agree to these terms. If you do not agree, please do not use our services.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary-800 mb-3">Entertainment Purpose</h2>
          <p>All tools, quizzes, and calculators on {siteConfig.name} are provided for entertainment and informational purposes only. Zodiac compatibility scores, love language results, and relationship quizzes should not be used as the sole basis for relationship decisions.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary-800 mb-3">Use of Service</h2>
          <p>You may use our tools freely for personal, non-commercial purposes. You agree not to misuse our services, attempt to access them through automated means, or use them in any way that could harm the service or other users.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary-800 mb-3">Intellectual Property</h2>
          <p>All content, design, and functionality on {siteConfig.name} is owned by us and protected by copyright laws. You may not reproduce, distribute, or create derivative works without permission.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary-800 mb-3">Disclaimer</h2>
          <p>{siteConfig.name} is provided &ldquo;as is&rdquo; without warranties of any kind. We do not guarantee the accuracy of zodiac compatibility readings, quiz results, or any other content on our site.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary-800 mb-3">Changes</h2>
          <p>We may update these terms at any time. Continued use of {siteConfig.name} after changes constitutes acceptance of the new terms.</p>
        </section>
      </div>
    </div>
  );
}
