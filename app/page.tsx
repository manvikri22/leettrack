'use client';

import dynamic from 'next/dynamic';
import ClientOnly from '@/components/ClientOnly';

// Loading component
function LoadingSpinner() {
  return (
    <main className="min-h-screen p-4 md:p-8 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
        <p className="text-amber-700">Loading...</p>
      </div>
    </main>
  );
}

// Dynamically import the main component with SSR completely disabled
const HomeContent = dynamic(() => import('@/components/HomeContent'), {
  ssr: false,
  loading: LoadingSpinner,
});

export default function Home() {
  return (
    <ClientOnly fallback={<LoadingSpinner />}>
      <HomeContent />
    </ClientOnly>
  );
}
