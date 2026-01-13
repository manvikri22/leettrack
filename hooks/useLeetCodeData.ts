'use client';

import { useState, useEffect } from 'react';

interface Submission {
  timestamp: string;
  statusDisplay: string;
}

export function useLeetCodeData(username?: string) {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!username || username.trim() === '') {
      setSubmissions([]);
      setError(null);
      return;
    }

    const fetchSubmissions = async () => {
      setLoading(true);
      setError(null);

      try {
        // Use Next.js API route to avoid CORS issues
        const response = await fetch('/api/leetcode', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username: username.trim(),
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (data.errors) {
          throw new Error(data.errors[0]?.message || 'Failed to fetch data');
        }

        if (data.data?.recentAcSubmissions) {
          setSubmissions(data.data.recentAcSubmissions);
        } else {
          setSubmissions([]);
          setError('No submissions found. Make sure your username is correct!');
        }
      } catch (err: any) {
        console.error('Error fetching LeetCode data:', err);
        setError(err.message || 'Failed to fetch LeetCode data. Please check your username and try again.');
        setSubmissions([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSubmissions();
    
    // Refresh every 5 minutes
    const interval = setInterval(fetchSubmissions, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, [username]);

  return { submissions, loading, error };
}

