import Link from 'next/link';

export const metadata = {
  title: 'Terms of Service - LeetCode Habit Tracker',
  description: 'Terms of service for LeetCode Habit Tracker',
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <Link href="/" className="text-blue-600 hover:underline mb-4 inline-block">
          ← Back to App
        </Link>
        
        <h1 className="text-4xl font-bold text-amber-900 mb-2">Terms of Service</h1>
        <p className="text-sm text-gray-600 mb-8">Last updated: January 13, 2026</p>

        <div className="prose prose-amber max-w-none">
          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">Acceptance of Terms</h2>
          <p className="mb-4">
            By accessing and using LeetCode Habit Tracker ("the Service"), you accept and agree to be bound by the terms and provision of this agreement.
          </p>

          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">Description of Service</h2>
          <p className="mb-4">
            LeetCode Habit Tracker is a free web application that helps you track your LeetCode progress, maintain coding streaks, and build consistent coding habits through:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Visualizing your LeetCode submission history</li>
            <li>Tracking daily streaks and achievements</li>
            <li>Calculating habit strength scores</li>
            <li>Managing a "cookie bank" system for missed days</li>
          </ul>

          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">User Responsibilities</h2>
          <h3 className="text-xl font-semibold text-amber-800 mt-6 mb-3">Account Usage</h3>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>You must provide a valid LeetCode username</li>
            <li>You are responsible for maintaining the accuracy of your settings</li>
            <li>You must not attempt to access other users' data</li>
            <li>You must not abuse or overload our API endpoints</li>
          </ul>

          <h3 className="text-xl font-semibold text-amber-800 mt-6 mb-3">Prohibited Uses</h3>
          <p className="mb-4">You agree not to:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Use the Service for any illegal purpose</li>
            <li>Attempt to reverse engineer or hack the Service</li>
            <li>Scrape or automatically collect data from the Service</li>
            <li>Impersonate another user or provide false information</li>
            <li>Interfere with the proper working of the Service</li>
          </ul>

          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">Data and Privacy</h2>
          <p className="mb-4">
            All your data is stored locally in your browser using localStorage. We do not have access to your data. Please refer to our <Link href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</Link> for more information.
          </p>

          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">Third-Party Services</h2>
          <p className="mb-4">
            Our Service uses LeetCode's public GraphQL API to fetch your submission data. We are not affiliated with LeetCode and cannot guarantee the availability or accuracy of LeetCode's API.
          </p>

          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">Disclaimer of Warranties</h2>
          <p className="mb-4">
            The Service is provided "AS IS" and "AS AVAILABLE" without any warranties of any kind, either express or implied, including but not limited to:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>The Service will be uninterrupted or error-free</li>
            <li>Data will not be lost or corrupted</li>
            <li>The Service will meet your specific requirements</li>
            <li>Achievements or streaks will be calculated accurately</li>
          </ul>

          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">Limitation of Liability</h2>
          <p className="mb-4">
            In no event shall we be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Loss of data or progress</li>
            <li>Loss of profits or opportunities</li>
            <li>Cost of substitute services</li>
            <li>Interruption of service</li>
          </ul>

          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">Intellectual Property</h2>
          <p className="mb-4">
            The Service and its original content, features, and functionality are owned by LeetCode Habit Tracker and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.
          </p>
          <p className="mb-4">
            This project is open source under the MIT License (or applicable license). You may use, modify, and distribute the code according to the license terms.
          </p>

          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">Changes to Terms</h2>
          <p className="mb-4">
            We reserve the right to modify these terms at any time. We will notify users of any material changes by updating the "Last updated" date. Your continued use of the Service after such modifications constitutes acceptance of the updated terms.
          </p>

          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">Termination</h2>
          <p className="mb-4">
            We reserve the right to terminate or suspend access to the Service immediately, without prior notice, for any reason, including:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Breach of these Terms of Service</li>
            <li>Abusive or harmful behavior</li>
            <li>Technical or security reasons</li>
          </ul>
          <p className="mb-4">
            You may stop using the Service at any time. All data stored locally in your browser will remain until you manually clear it.
          </p>

          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">Governing Law</h2>
          <p className="mb-4">
            These Terms shall be governed by and construed in accordance with the laws, without regard to its conflict of law provisions.
          </p>

          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">Contact Information</h2>
          <p className="mb-4">
            For questions about these Terms of Service, please:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Open an issue on our <a href="https://github.com/yourusername/leettrack" className="text-blue-600 hover:underline">GitHub repository</a></li>
            <li>Contact us at: legal@leettrack.com (if applicable)</li>
          </ul>

          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">Disclaimer</h2>
          <p className="mb-4">
            <strong>This application is not affiliated with, endorsed by, or sponsored by LeetCode.</strong> LeetCode is a registered trademark of LeetCode LLC. All product names, logos, and brands are property of their respective owners.
          </p>
        </div>
      </div>
    </main>
  );
}

