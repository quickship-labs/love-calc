import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = generateSEO({
  title: 'Privacy Policy',
  description: 'Privacy policy for LoveCalc — learn how we handle your data and protect your privacy.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-primary-900 mb-8">Privacy Policy</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

      <div className="space-y-8 text-gray-700">
        <section>
          <h2 className="text-2xl font-bold text-primary-800 mb-3">Overview</h2>
          <p>{siteConfig.name} is committed to protecting your privacy. This policy explains how we collect, use, and safeguard information when you visit our website.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary-800 mb-3">Information We Collect</h2>
          <p className="mb-2">We do not collect personal information directly. However, our site uses third-party services that may collect anonymous usage data:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Google AdSense for displaying advertisements</li>
            <li>Google Analytics for understanding site traffic and usage patterns</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary-800 mb-3">Quiz &amp; Calculator Data</h2>
          <p>All quiz responses and calculator inputs are processed entirely in your browser. We do not store, transmit, or have access to your quiz answers or any personal data you enter into our tools.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary-800 mb-3">Cookies</h2>
          <p>Third-party services like Google AdSense and Google Analytics may use cookies to provide relevant ads and track anonymous usage. You can manage cookie preferences through your browser settings.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary-800 mb-3">Third-Party Services</h2>
          <p>We use Google AdSense to display advertisements. Google may use cookies and similar technologies to serve ads based on your browsing history. For more information, visit Google&apos;s privacy policy.</p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-primary-800 mb-3">Contact</h2>
          <p>If you have questions about this privacy policy, please reach out through our website.</p>
        </section>
      </div>
    </div>
  );
}
