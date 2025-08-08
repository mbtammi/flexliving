import { NextRequest, NextResponse } from 'next/server';
import { NormalizedReview } from '@/types/review';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sources = searchParams.get('sources')?.split(',') || ['hostaway', 'google'];
    const useMock = searchParams.get('mock') === 'true';

    let allReviews: NormalizedReview[] = [];

    // Fetch from Hostaway
    if (sources.includes('hostaway')) {
      try {
        const hostawayUrl = new URL('/api/reviews/hostaway', request.url);
        hostawayUrl.searchParams.set('mock', useMock.toString());
        
        const hostawayResponse = await fetch(hostawayUrl.toString());
        const hostawayData = await hostawayResponse.json();
        
        if (hostawayData.success && hostawayData.data) {
          allReviews.push(...hostawayData.data);
        }
      } catch (error) {
        console.error('Error fetching Hostaway reviews:', error);
      }
    }

    // Fetch from Google
    if (sources.includes('google')) {
      try {
        const googleUrl = new URL('/api/reviews/google', request.url);
        googleUrl.searchParams.set('mock', useMock.toString());
        
        const googleResponse = await fetch(googleUrl.toString());
        const googleData = await googleResponse.json();
        
        if (googleData.success && googleData.data) {
          allReviews.push(...googleData.data);
        }
      } catch (error) {
        console.error('Error fetching Google reviews:', error);
      }
    }

    // Sort all reviews by date (newest first)
    allReviews.sort((a, b) => {
      const aTime = a.submittedAt instanceof Date ? a.submittedAt.getTime() : new Date(a.submittedAt).getTime();
      const bTime = b.submittedAt instanceof Date ? b.submittedAt.getTime() : new Date(b.submittedAt).getTime();
      return bTime - aTime;
    });

    // Apply filters if provided
    const ratingFilter = searchParams.get('rating');
    const categoryFilter = searchParams.get('category');
    const statusFilter = searchParams.get('status');
    const channelFilter = searchParams.get('channel');

    let filteredReviews = allReviews;

    if (ratingFilter) {
      const minRating = parseInt(ratingFilter);
      filteredReviews = filteredReviews.filter(review => 
        review.overallRating && review.overallRating >= minRating
      );
    }

    if (categoryFilter) {
      filteredReviews = filteredReviews.filter(review =>
        review.categories.some(cat => cat.category === categoryFilter)
      );
    }

    if (statusFilter) {
      filteredReviews = filteredReviews.filter(review => review.status === statusFilter);
    }

    if (channelFilter) {
      filteredReviews = filteredReviews.filter(review => review.channel === channelFilter);
    }

    // Group by channel for summary
    const channelSummary = filteredReviews.reduce((acc, review) => {
      acc[review.channel] = (acc[review.channel] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return NextResponse.json({
      success: true,
      data: filteredReviews,
      total: filteredReviews.length,
      sources: sources,
      channelSummary,
      source: useMock ? 'mock' : 'combined'
    });

  } catch (error) {
    console.error('Error in /api/reviews/combined:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch combined reviews',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
