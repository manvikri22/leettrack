import { NextRequest, NextResponse } from 'next/server';

// Configure runtime for Next.js 15
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Add GET handler for better error messages
export async function GET() {
  return NextResponse.json(
    { error: 'This endpoint only accepts POST requests. Please send a POST request with a username in the body.' },
    { status: 405 }
  );
}

export async function POST(request: NextRequest) {
  try {
    let body;
    try {
      body = await request.json();
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid request body. Expected JSON with a username field.' },
        { status: 400 }
      );
    }

    const { username } = body || {};

    if (!username || typeof username !== 'string' || username.trim() === '') {
      return NextResponse.json(
        { error: 'Username is required and must be a non-empty string' },
        { status: 400 }
      );
    }

    // Create AbortController for timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout

    try {
      // LeetCode GraphQL API endpoint with enhanced headers
      const response = await fetch('https://leetcode.com/graphql/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': '*/*',
          'Accept-Language': 'en-US,en;q=0.9',
          'Referer': `https://leetcode.com/${username.trim()}/`,
          'Origin': 'https://leetcode.com',
        },
        body: JSON.stringify({
          query: `
            query userProfileCalendar($username: String!, $year: Int) {
              matchedUser(username: $username) {
                username
                submitStatsGlobal {
                  acSubmissionNum {
                    difficulty
                    count
                  }
                }
                userCalendar(year: $year) {
                  activeYears
                  streak
                  totalActiveDays
                  submissionCalendar
                }
              }
            }
          `,
          variables: {
            username: username.trim(),
            year: new Date().getFullYear(),
          },
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('LeetCode API error response:', {
          status: response.status,
          statusText: response.statusText,
          body: errorText,
        });
        
        return NextResponse.json(
          { 
            error: `LeetCode API returned an error (${response.status}: ${response.statusText}). The API might be temporarily unavailable or the username might not exist.`,
            details: response.status === 404 ? 'Username not found or profile is private' : 'API request failed'
          },
          { status: response.status >= 500 ? 502 : 400 }
        );
      }

      const data = await response.json();

      if (data.errors && Array.isArray(data.errors) && data.errors.length > 0) {
        const errorMessage = data.errors[0]?.message || 'Failed to fetch data from LeetCode';
        console.error('LeetCode GraphQL errors:', data.errors);
        
        return NextResponse.json(
          { 
            error: errorMessage,
            details: 'The LeetCode API returned an error. This might mean the username is incorrect, the profile is private, or the API is temporarily unavailable.'
          },
          { status: 400 }
        );
      }

      // Validate response structure
      if (!data || typeof data !== 'object' || !data.data) {
        return NextResponse.json(
          { error: 'Invalid response format from LeetCode API' },
          { status: 502 }
        );
      }

      // Check if user exists
      if (!data.data.matchedUser) {
        return NextResponse.json(
          { 
            error: 'User not found on LeetCode',
            details: 'Please check if the username is correct and the profile is public.'
          },
          { status: 404 }
        );
      }

      // Transform the calendar data into submission format
      const submissionCalendar = data.data.matchedUser.userCalendar.submissionCalendar;
      const submissions: any[] = [];
      
      if (submissionCalendar) {
        // submissionCalendar is a JSON string of timestamp: count pairs
        const calendar = JSON.parse(submissionCalendar);
        Object.entries(calendar).forEach(([timestamp, count]) => {
          if (count && Number(count) > 0) {
            // Add multiple entries for each day based on count
            for (let i = 0; i < Number(count); i++) {
              submissions.push({
                timestamp: timestamp,
                statusDisplay: 'Accepted',
                title: `Question ${i + 1}`,
              });
            }
          }
        });
      }

      return NextResponse.json({
        data: {
          recentAcSubmissions: submissions,
          matchedUser: data.data.matchedUser,
        }
      });
    } catch (fetchError: any) {
      clearTimeout(timeoutId);
      
      if (fetchError.name === 'AbortError') {
        return NextResponse.json(
          { error: 'Request timeout. The LeetCode API took too long to respond. Please try again later.' },
          { status: 504 }
        );
      }
      
      throw fetchError; // Re-throw to be caught by outer catch
    }
  } catch (error: any) {
    console.error('Error fetching LeetCode data:', {
      message: error.message,
      name: error.name,
      stack: error.stack,
    });
    
    // Provide more specific error messages
    let errorMessage = 'Failed to fetch LeetCode data';
    let statusCode = 500;
    
    if (error.message) {
      errorMessage = error.message;
    } else if (error.name === 'TypeError' && error.message.includes('fetch')) {
      errorMessage = 'Network error. Please check your internet connection.';
      statusCode = 503;
    }
    
    return NextResponse.json(
      { 
        error: errorMessage,
        details: 'An unexpected error occurred while fetching data from LeetCode. Please try again later.'
      },
      { status: statusCode }
    );
  }
}

