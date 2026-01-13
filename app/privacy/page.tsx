import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy - LeetCode Habit Tracker',
  description: 'Privacy policy for LeetCode Habit Tracker',
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <Link href="/" className="text-blue-600 hover:underline mb-4 inline-block">
          ← Back to App
        </Link>
        
        <h1 className="text-4xl font-bold text-amber-900 mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-600 mb-8">Last updated: January 13, 2026</p>

        <div className="prose prose-amber max-w-none">
          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">Introduction</h2>
          <p className="mb-4">
            Welcome to LeetCode Habit Tracker ("we", "our", or "us"). We respect your privacy and are committed to protecting your personal data. This privacy policy explains how we handle your information.
          </p>

          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">Data We Collect</h2>
          <h3 className="text-xl font-semibold text-amber-800 mt-6 mb-3">Information You Provide</h3>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li><strong>LeetCode Username:</strong> We request your public LeetCode username to fetch your submission data</li>
            <li><strong>Settings:</strong> Your daily goal and preferences</li>
          </ul>

          <h3 className="text-xl font-semibold text-amber-800 mt-6 mb-3">Automatically Collected Data</h3>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li><strong>LeetCode Submissions:</strong> We fetch your public submission history from LeetCode's public API</li>
            <li><strong>Calculated Data:</strong> Streaks, achievements, habit scores calculated from your submissions</li>
          </ul>

          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">How We Store Your Data</h2>
          <p className="mb-4">
            <strong>All your data is stored locally in your browser</strong> using localStorage. We do not have a backend database or server that stores your personal information.
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Your data never leaves your device</li>
            <li>We cannot access your data</li>
            <li>Clearing your browser data will delete your progress</li>
            <li>Data does not sync across devices</li>
          </ul>

          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">Third-Party Services</h2>
          <h3 className="text-xl font-semibold text-amber-800 mt-6 mb-3">LeetCode API</h3>
          <p className="mb-4">
            We fetch your public submission data from LeetCode's GraphQL API. This data is already publicly accessible on LeetCode's website. We use our own API route to proxy requests to avoid CORS issues.
          </p>

          <h3 className="text-xl font-semibold text-amber-800 mt-6 mb-3">Analytics (Optional)</h3>
          <p className="mb-4">
            We may use privacy-focused analytics tools to understand how users interact with our app. These tools do not collect personal information and respect Do Not Track settings.
          </p>

          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">Your Rights</h2>
          <p className="mb-4">Since all data is stored locally in your browser, you have complete control:</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li><strong>Access:</strong> Your data is always accessible in your browser's developer tools</li>
            <li><strong>Export:</strong> You can export your data (feature may be added)</li>
            <li><strong>Delete:</strong> Clear your browser's localStorage to delete all data</li>
            <li><strong>Portability:</strong> Your data is in JSON format and can be exported</li>
          </ul>

          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">Cookies</h2>
          <p className="mb-4">
            We do not use traditional tracking cookies. We only use localStorage for essential app functionality (storing your progress and settings).
          </p>

          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">Children's Privacy</h2>
          <p className="mb-4">
            Our service is not directed to children under 13. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.
          </p>

          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">Changes to This Policy</h2>
          <p className="mb-4">
            We may update this privacy policy from time to time. We will notify you of any changes by updating the "Last updated" date at the top of this policy.
          </p>

          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">Contact Us</h2>
          <p className="mb-4">
            If you have questions about this privacy policy, please:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Open an issue on our <a href="https://github.com/yourusername/leettrack" className="text-blue-600 hover:underline">GitHub repository</a></li>
            <li>Contact us at: privacy@leettrack.com (if applicable)</li>
          </ul>

          <h2 className="text-2xl font-bold text-amber-900 mt-8 mb-4">Disclaimer</h2>
          <p className="mb-4">
            This application is not affiliated with, endorsed by, or sponsored by LeetCode. LeetCode is a registered trademark of LeetCode LLC.
          </p>
        </div>
      </div>
    </main>
  );
}

