// Hostaway API response types
export interface HostawayReviewCategory {
  category: string;
  rating: number;
}

export interface HostawayReview {
  id: number;
  type: string;
  status: string;
  rating: number | null;
  publicReview: string;
  reviewCategory: HostawayReviewCategory[];
  submittedAt: string;
  guestName: string;
  listingName: string;
}

export interface HostawayApiResponse {
  status: string;
  result: HostawayReview[];
}

// Normalized review types for our application
export interface ReviewCategory {
  category: string;
  rating: number;
}

export interface NormalizedReview {
  id: number;
  type: 'host-to-guest' | 'guest-to-host';
  status: 'published' | 'pending' | 'draft';
  overallRating: number | null;
  reviewText: string;
  originalText?: string; // Original text before translation
  originalLanguage?: string; // Language code (e.g., 'es', 'fr', 'en')
  categories: ReviewCategory[];
  submittedAt: Date | string;
  guestName: string;
  propertyName: string;
  channel: 'hostaway' | 'google' | 'airbnb';
  isApproved: boolean;
  isSelected: boolean;
}

// Filter and sort options
export interface ReviewFilters {
  rating?: number;
  category?: string;
  channel?: string;
  dateFrom?: Date;
  dateTo?: Date;
  status?: string;
  isApproved?: boolean;
}

export interface SortOptions {
  field: 'submittedAt' | 'overallRating' | 'guestName' | 'propertyName';
  direction: 'asc' | 'desc';
}

// Property performance metrics
export interface PropertyMetrics {
  propertyName: string;
  averageRating: number;
  totalReviews: number;
  recentReviews: number;
  categoryAverages: Record<string, number>;
  trend: 'up' | 'down' | 'stable';
}
