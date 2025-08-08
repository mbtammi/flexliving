import { NormalizedReview, PropertyMetrics, ReviewFilters, SortOptions } from '@/types/review';
import { format, parseISO, isWithinInterval } from 'date-fns';

export function formatReviewDate(date: Date | string): string {
  const dateObject = date instanceof Date ? date : new Date(date);
  return format(dateObject, 'MMM d, yyyy');
}

export function getAverageRating(reviews: NormalizedReview[]): number {
  const validRatings = reviews
    .map(r => r.overallRating)
    .filter((rating): rating is number => rating !== null);
  
  if (validRatings.length === 0) return 0;
  
  return Math.round((validRatings.reduce((sum, rating) => sum + rating, 0) / validRatings.length) * 10) / 10;
}

export function getCategoryAverage(reviews: NormalizedReview[], category: string): number {
  const categoryRatings = reviews
    .flatMap(r => r.categories)
    .filter(cat => cat.category === category)
    .map(cat => cat.rating);
  
  if (categoryRatings.length === 0) return 0;
  
  return Math.round((categoryRatings.reduce((sum, rating) => sum + rating, 0) / categoryRatings.length) * 10) / 10;
}

export function getPropertyMetrics(reviews: NormalizedReview[]): PropertyMetrics[] {
  const propertiesMap = new Map<string, NormalizedReview[]>();
  
  // Group reviews by property
  reviews.forEach(review => {
    const existing = propertiesMap.get(review.propertyName) || [];
    existing.push(review);
    propertiesMap.set(review.propertyName, existing);
  });
  
  // Calculate metrics for each property
  return Array.from(propertiesMap.entries()).map(([propertyName, propertyReviews]) => {
    const averageRating = getAverageRating(propertyReviews);
    const totalReviews = propertyReviews.length;
    
    // Recent reviews (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const recentReviews = propertyReviews.filter(r => {
      const reviewDate = r.submittedAt instanceof Date ? r.submittedAt : new Date(r.submittedAt);
      return reviewDate >= thirtyDaysAgo;
    }).length;
    
    // Category averages
    const categories = ['cleanliness', 'location', 'value', 'communication', 'accuracy'];
    const categoryAverages: Record<string, number> = {};
    categories.forEach(category => {
      categoryAverages[category] = getCategoryAverage(propertyReviews, category);
    });
    
    // Determine trend (simplified - compare last 30 days to previous 30 days)
    const sixtyDaysAgo = new Date();
    sixtyDaysAgo.setDate(sixtyDaysAgo.getDate() - 60);
    const previousPeriodReviews = propertyReviews.filter(r => {
      const reviewDate = r.submittedAt instanceof Date ? r.submittedAt : new Date(r.submittedAt);
      return reviewDate >= sixtyDaysAgo && reviewDate < thirtyDaysAgo;
    });
    const previousAverage = getAverageRating(previousPeriodReviews);
    const recentAverageReviews = propertyReviews.filter(r => {
      const reviewDate = r.submittedAt instanceof Date ? r.submittedAt : new Date(r.submittedAt);
      return reviewDate >= thirtyDaysAgo;
    });
    const recentAverage = getAverageRating(recentAverageReviews);
    
    let trend: 'up' | 'down' | 'stable' = 'stable';
    if (recentAverage > previousAverage + 0.2) trend = 'up';
    else if (recentAverage < previousAverage - 0.2) trend = 'down';
    
    return {
      propertyName,
      averageRating,
      totalReviews,
      recentReviews,
      categoryAverages,
      trend
    };
  }).sort((a, b) => b.averageRating - a.averageRating);
}

export function filterReviews(reviews: NormalizedReview[], filters: ReviewFilters): NormalizedReview[] {
  return reviews.filter(review => {
    if (filters.rating && (!review.overallRating || review.overallRating < filters.rating)) {
      return false;
    }
    
    if (filters.category && !review.categories.some(cat => cat.category === filters.category)) {
      return false;
    }
    
    if (filters.channel && review.channel !== filters.channel) {
      return false;
    }
    
    if (filters.status && review.status !== filters.status) {
      return false;
    }
    
    if (filters.isApproved !== undefined && review.isApproved !== filters.isApproved) {
      return false;
    }
    
    if (filters.dateFrom) {
      const reviewDate = review.submittedAt instanceof Date ? review.submittedAt : new Date(review.submittedAt);
      if (reviewDate < filters.dateFrom) {
        return false;
      }
    }
    
    if (filters.dateTo) {
      const reviewDate = review.submittedAt instanceof Date ? review.submittedAt : new Date(review.submittedAt);
      if (reviewDate > filters.dateTo) {
        return false;
      }
    }
    
    return true;
  });
}

export function sortReviews(reviews: NormalizedReview[], sortOptions: SortOptions): NormalizedReview[] {
  return [...reviews].sort((a, b) => {
    let aValue: any;
    let bValue: any;
    
    switch (sortOptions.field) {
      case 'submittedAt':
        // Handle both Date objects and string dates
        aValue = a.submittedAt instanceof Date ? a.submittedAt.getTime() : new Date(a.submittedAt).getTime();
        bValue = b.submittedAt instanceof Date ? b.submittedAt.getTime() : new Date(b.submittedAt).getTime();
        break;
      case 'overallRating':
        aValue = a.overallRating || 0;
        bValue = b.overallRating || 0;
        break;
      case 'guestName':
        aValue = a.guestName.toLowerCase();
        bValue = b.guestName.toLowerCase();
        break;
      case 'propertyName':
        aValue = a.propertyName.toLowerCase();
        bValue = b.propertyName.toLowerCase();
        break;
      default:
        return 0;
    }
    
    if (aValue < bValue) {
      return sortOptions.direction === 'asc' ? -1 : 1;
    }
    if (aValue > bValue) {
      return sortOptions.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });
}

export function getRatingColor(rating: number): string {
  if (rating >= 9) return 'text-green-600';
  if (rating >= 7) return 'text-yellow-600';
  return 'text-red-600';
}

export function getRatingBadgeColor(rating: number): string {
  if (rating >= 9) return 'bg-green-100 text-green-800';
  if (rating >= 7) return 'bg-yellow-100 text-yellow-800';
  return 'bg-red-100 text-red-800';
}
