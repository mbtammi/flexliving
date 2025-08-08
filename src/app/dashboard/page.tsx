'use client';

import { useState, useEffect } from 'react';
import Layout from '@/components/Layout';
import ReviewCard from '@/components/ReviewCard';
import { NormalizedReview, ReviewFilters, SortOptions, PropertyMetrics } from '@/types/review';
import { getPropertyMetrics, filterReviews, sortReviews } from '@/lib/reviews';
import { 
  Filter, 
  SortAsc, 
  TrendingUp, 
  TrendingDown, 
  Minus,
  BarChart3,
  Users,
  Star,
  Calendar
} from 'lucide-react';

export default function Dashboard() {
  const [reviews, setReviews] = useState<NormalizedReview[]>([]);
  const [filteredReviews, setFilteredReviews] = useState<NormalizedReview[]>([]);
  const [propertyMetrics, setPropertyMetrics] = useState<PropertyMetrics[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filter and sort state
  const [filters, setFilters] = useState<ReviewFilters>({});
  const [sortOptions, setSortOptions] = useState<SortOptions>({
    field: 'submittedAt',
    direction: 'desc'
  });
  const [showFilters, setShowFilters] = useState(false);

  // Fetch reviews on component mount
  useEffect(() => {
    fetchReviews();
  }, []);

  // Update filtered reviews when reviews, filters, or sort options change
  useEffect(() => {
    let filtered = filterReviews(reviews, filters);
    filtered = sortReviews(filtered, sortOptions);
    setFilteredReviews(filtered);
    
    // Update property metrics
    setPropertyMetrics(getPropertyMetrics(filtered));
  }, [reviews, filters, sortOptions]);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/reviews/hostaway?mock=true');
      const data = await response.json();
      
      if (data.success) {
        setReviews(data.data);
      } else {
        setError(data.error || 'Failed to fetch reviews');
      }
    } catch (err) {
      setError('Failed to fetch reviews');
      console.error('Error fetching reviews:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (reviewId: number) => {
    setReviews(prev => prev.map(review => 
      review.id === reviewId 
        ? { ...review, isApproved: true, status: 'published' as const }
        : review
    ));
  };

  const handleReject = async (reviewId: number) => {
    setReviews(prev => prev.map(review => 
      review.id === reviewId 
        ? { ...review, isApproved: false, status: 'pending' as const }
        : review
    ));
  };

  const handleSelect = async (reviewId: number, selected: boolean) => {
    setReviews(prev => prev.map(review => 
      review.id === reviewId 
        ? { ...review, isSelected: selected }
        : review
    ));
  };

  const updateFilter = (key: keyof ReviewFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({});
  };

  if (loading) {
    return (
      <Layout title="Reviews Dashboard">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout title="Reviews Dashboard">
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <div className="text-red-800">{error}</div>
          <button 
            onClick={fetchReviews}
            className="mt-2 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Reviews Dashboard">
      {/* Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <BarChart3 className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Reviews</p>
              <p className="text-2xl font-semibold text-gray-900">{reviews.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Star className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Average Rating</p>
              <p className="text-2xl font-semibold text-gray-900">
                {reviews.length > 0 
                  ? (reviews.reduce((sum, r) => sum + (r.overallRating || 0), 0) / reviews.filter(r => r.overallRating).length).toFixed(1)
                  : '0'
                }
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Users className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Approved</p>
              <p className="text-2xl font-semibold text-gray-900">
                {reviews.filter(r => r.isApproved).length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Calendar className="h-8 w-8 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">This Month</p>
              <p className="text-2xl font-semibold text-gray-900">
                {reviews.filter(r => {
                  const now = new Date();
                  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
                  return r.submittedAt >= monthStart;
                }).length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Property Performance */}
      <div className="bg-white rounded-lg shadow mb-8">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Property Performance</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
            {propertyMetrics.map((property, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900 text-sm">{property.propertyName}</h3>
                  <div className="flex items-center">
                    {property.trend === 'up' && <TrendingUp className="h-4 w-4 text-green-500" />}
                    {property.trend === 'down' && <TrendingDown className="h-4 w-4 text-red-500" />}
                    {property.trend === 'stable' && <Minus className="h-4 w-4 text-gray-500" />}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Average Rating:</span>
                    <span className="font-medium">{property.averageRating.toFixed(1)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total Reviews:</span>
                    <span className="font-medium">{property.totalReviews}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Recent Reviews:</span>
                    <span className="font-medium">{property.recentReviews}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters and Sort */}
      <div className="bg-white rounded-lg shadow mb-6">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-gray-900">Reviews</h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </button>
              <select
                value={`${sortOptions.field}-${sortOptions.direction}`}
                onChange={(e) => {
                  const [field, direction] = e.target.value.split('-') as [keyof NormalizedReview, 'asc' | 'desc'];
                  setSortOptions({ field: field as any, direction });
                }}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm"
              >
                <option value="submittedAt-desc">Newest First</option>
                <option value="submittedAt-asc">Oldest First</option>
                <option value="overallRating-desc">Highest Rating</option>
                <option value="overallRating-asc">Lowest Rating</option>
                <option value="guestName-asc">Guest Name A-Z</option>
                <option value="propertyName-asc">Property Name A-Z</option>
              </select>
            </div>
          </div>
        </div>

        {showFilters && (
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Min Rating
                </label>
                <select
                  value={filters.rating || ''}
                  onChange={(e) => updateFilter('rating', e.target.value ? parseInt(e.target.value) : undefined)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                >
                  <option value="">All Ratings</option>
                  <option value="9">9+ Stars</option>
                  <option value="8">8+ Stars</option>
                  <option value="7">7+ Stars</option>
                  <option value="6">6+ Stars</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  value={filters.status || ''}
                  onChange={(e) => updateFilter('status', e.target.value || undefined)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                >
                  <option value="">All Status</option>
                  <option value="published">Published</option>
                  <option value="pending">Pending</option>
                  <option value="draft">Draft</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Approval
                </label>
                <select
                  value={filters.isApproved === undefined ? '' : filters.isApproved.toString()}
                  onChange={(e) => updateFilter('isApproved', e.target.value ? e.target.value === 'true' : undefined)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                >
                  <option value="">All</option>
                  <option value="true">Approved</option>
                  <option value="false">Not Approved</option>
                </select>
              </div>

              <div className="md:col-span-2 lg:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  value={filters.category || ''}
                  onChange={(e) => updateFilter('category', e.target.value || undefined)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                >
                  <option value="">All Categories</option>
                  <option value="cleanliness">Cleanliness</option>
                  <option value="location">Location</option>
                  <option value="value">Value</option>
                  <option value="communication">Communication</option>
                  <option value="accuracy">Accuracy</option>
                </select>
              </div>

              <div className="lg:col-span-1">
                <div className="pt-6">
                  <button
                    onClick={clearFilters}
                    className="w-full text-sm text-blue-600 hover:text-blue-700"
                  >
                    Clear Filters
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No reviews match your current filters.</p>
          </div>
        ) : (
          filteredReviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              showActions={true}
              onApprove={handleApprove}
              onReject={handleReject}
              onSelect={handleSelect}
            />
          ))
        )}
      </div>
    </Layout>
  );
}
