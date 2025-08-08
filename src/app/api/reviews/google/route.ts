import { NextRequest, NextResponse } from 'next/server';
import { NormalizedReview } from '@/types/review';

// Google Places API Configuration
// You'll need to:
// 1. Create a Google Cloud Project
// 2. Enable Places API
// 3. Create an API key
// 4. Add it to your environment variables
const GOOGLE_PLACES_API_KEY = process.env.GOOGLE_PLACES_API_KEY || 'your-api-key-here';

// Mock Google Places API response for demonstration
const MOCK_GOOGLE_PLACES_RESPONSE = {
  result: {
    name: "2B N1 A - 29 Shoreditch Heights",
    place_id: "ChIJdd4hrwug2EcRmSrV3Vo6llI",
    reviews: [
      {
        author_name: "Emma Johnson",
        author_url: "https://www.google.com/maps/contrib/123456789",
        language: "en",
        original_language: "en", 
        profile_photo_url: "https://lh3.googleusercontent.com/a-/AOh14GhXXXXXX",
        rating: 5,
        relative_time_description: "2 months ago",
        text: "Absolutely fantastic apartment in the heart of Shoreditch! The location couldn't be better - walking distance to everything. The space was incredibly clean and modern. Host was super responsive. Would definitely stay again!",
        time: 1722470400,
        translated: false
      },
      {
        author_name: "David Wilson",
        author_url: "https://www.google.com/maps/contrib/987654321",
        language: "en",
        original_language: "en",
        profile_photo_url: "https://lh3.googleusercontent.com/a-/AOh14GhYYYYYY",
        rating: 4,
        relative_time_description: "3 months ago", 
        text: "Great location and clean apartment. The WiFi was excellent for working remotely. Only minor issue was the shower pressure could be better. Overall a good experience.",
        time: 1719792000,
        translated: false
      },
      {
        author_name: "Sarah Miller",
        author_url: "https://www.google.com/maps/contrib/456789123",
        language: "en",
        original_language: "en",
        profile_photo_url: "https://lh3.googleusercontent.com/a-/AOh14GhZZZZZZ",
        rating: 5,
        relative_time_description: "4 months ago",
        text: "Perfect spot for exploring London! The apartment exceeded our expectations. Everything was exactly as described. Highly recommend this place.",
        time: 1717200000,
        translated: false
      }
    ]
  }
};

// Property Place IDs - In a real app, you'd store these in a database
const PROPERTY_PLACE_IDS: Record<string, string> = {
  "2B N1 A - 29 Shoreditch Heights": "ChIJdd4hrwug2EcRmSrV3Vo6llI",
  "1B S2 B - 15 Canary Wharf Tower": "ChIJVVVVVVVVVVVVVVVVVVVVVVV",
  "3B W1 C - 42 Notting Hill Gate": "ChIJWWWWWWWWWWWWWWWWWWWWWWW"
};

function normalizeGoogleReview(googleReview: any, propertyName: string): NormalizedReview {
  return {
    id: parseInt(`${googleReview.time}`), // Use timestamp as unique ID
    type: 'guest-to-host' as const,
    status: 'published' as const,
    overallRating: googleReview.rating,
    reviewText: googleReview.text,
    categories: [
      // Google doesn't provide category breakdowns, so we estimate based on content
      { category: "location", rating: googleReview.rating },
      { category: "cleanliness", rating: googleReview.rating },
      { category: "value", rating: googleReview.rating }
    ],
    submittedAt: new Date(googleReview.time * 1000), // Convert Unix timestamp
    guestName: googleReview.author_name,
    propertyName: propertyName,
    channel: 'google' as const,
    isApproved: true, // Google reviews are pre-approved
    isSelected: false // Default to not selected for public display
  };
}

async function fetchGooglePlaceReviews(placeId: string): Promise<any> {
  try {
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=name,reviews&key=${GOOGLE_PLACES_API_KEY}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.status === 'OK') {
      return data;
    } else {
      console.warn(`Google Places API error: ${data.status}`);
      return null;
    }
  } catch (error) {
    console.error('Error fetching from Google Places API:', error);
    return null;
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const propertyName = searchParams.get('property');
    const useMock = searchParams.get('mock') === 'true';

    let allReviews: NormalizedReview[] = [];

    if (useMock) {
      // Use mock data for demonstration
      const mockReviews = MOCK_GOOGLE_PLACES_RESPONSE.result.reviews.map(review => 
        normalizeGoogleReview(review, "2B N1 A - 29 Shoreditch Heights")
      );
      allReviews = mockReviews;
    } else {
      // Real Google Places API implementation
      if (!GOOGLE_PLACES_API_KEY || GOOGLE_PLACES_API_KEY === 'your-api-key-here') {
        return NextResponse.json({
          success: false,
          error: 'Google Places API key not configured',
          message: 'Please set GOOGLE_PLACES_API_KEY environment variable'
        }, { status: 400 });
      }

      if (propertyName) {
        // Fetch reviews for specific property
        const placeId = PROPERTY_PLACE_IDS[propertyName];
        if (placeId) {
          const data = await fetchGooglePlaceReviews(placeId);
          if (data?.result?.reviews) {
            const reviews = data.result.reviews.map((review: any) => 
              normalizeGoogleReview(review, propertyName)
            );
            allReviews = reviews;
          }
        }
      } else {
        // Fetch reviews for all properties
        for (const [propName, placeId] of Object.entries(PROPERTY_PLACE_IDS)) {
          const data = await fetchGooglePlaceReviews(placeId);
          if (data?.result?.reviews) {
            const reviews = data.result.reviews.map((review: any) => 
              normalizeGoogleReview(review, propName)
            );
            allReviews.push(...reviews);
          }
        }
      }
    }

    // Sort by date (newest first)
    allReviews.sort((a, b) => {
      const aTime = a.submittedAt instanceof Date ? a.submittedAt.getTime() : new Date(a.submittedAt).getTime();
      const bTime = b.submittedAt instanceof Date ? b.submittedAt.getTime() : new Date(b.submittedAt).getTime();
      return bTime - aTime;
    });

    return NextResponse.json({
      success: true,
      data: allReviews,
      total: allReviews.length,
      source: useMock ? 'mock' : 'google',
      limitations: {
        maxReviewsPerProperty: 5,
        note: "Google Places API limits reviews to 5 most recent per location"
      },
      setup_required: useMock ? null : {
        steps: [
          "1. Create Google Cloud Project",
          "2. Enable Places API", 
          "3. Create API key",
          "4. Set GOOGLE_PLACES_API_KEY environment variable",
          "5. Add property Place IDs to database"
        ]
      }
    });

  } catch (error) {
    console.error('Error in /api/reviews/google:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch Google reviews',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
