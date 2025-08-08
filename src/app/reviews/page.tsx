'use client';

import { useState, useEffect } from 'react';
import Layout from '@/components/Layout';
import ReviewCard from '@/components/ReviewCard';
import { NormalizedReview } from '@/types/review';
import { Star, MapPin, Users } from 'lucide-react';

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<NormalizedReview[]>([]);
  const [selectedProperty, setSelectedProperty] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/reviews/hostaway?mock=true');
      const data = await response.json();
      
      if (data.success) {
        // Only show approved and selected reviews for public display
        const publicReviews = data.data.filter((review: NormalizedReview) => 
          review.isApproved && review.isSelected
        );
        setReviews(publicReviews);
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

  // Get unique properties
  const properties = Array.from(new Set(reviews.map(r => r.propertyName)));
  
  // Filter reviews by selected property
  const filteredReviews = selectedProperty 
    ? reviews.filter(r => r.propertyName === selectedProperty)
    : reviews;

  // Calculate average rating
  const averageRating = filteredReviews.length > 0
    ? filteredReviews.reduce((sum, r) => sum + (r.overallRating || 0), 0) / filteredReviews.filter(r => r.overallRating).length
    : 0;

  if (loading) {
    return (
      <Layout title="Guest Reviews">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout title="Guest Reviews">
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <div className="text-red-800">{error}</div>
        </div>
      </Layout>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section - Mimicking Flex Living Style */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Guest Reviews
            </h1>
            <p className="mt-4 text-xl text-gray-600">
              Discover what our guests say about their stays
            </p>
            
            {/* Stats */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="flex items-center justify-center">
                  <Star className="h-8 w-8 text-yellow-400 fill-current" />
                  <span className="ml-2 text-3xl font-bold text-gray-900">
                    {averageRating.toFixed(1)}
                  </span>
                </div>
                <p className="mt-2 text-sm text-gray-600">Average Rating</p>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center">
                  <Users className="h-8 w-8 text-blue-600" />
                  <span className="ml-2 text-3xl font-bold text-gray-900">
                    {filteredReviews.length}
                  </span>
                </div>
                <p className="mt-2 text-sm text-gray-600">Guest Reviews</p>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center">
                  <MapPin className="h-8 w-8 text-green-600" />
                  <span className="ml-2 text-3xl font-bold text-gray-900">
                    {properties.length}
                  </span>
                </div>
                <p className="mt-2 text-sm text-gray-600">Properties</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Property Filter */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-4">
            <label className="text-sm font-medium text-gray-700">Filter by property:</label>
            <select
              value={selectedProperty}
              onChange={(e) => setSelectedProperty(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm min-w-0 flex-1 max-w-xs"
            >
              <option value="">All Properties</option>
              {properties.map((property) => (
                <option key={property} value={property}>
                  {property}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {filteredReviews.length === 0 ? (
          <div className="text-center py-12">
            <Users className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No reviews available</h3>
            <p className="mt-1 text-sm text-gray-500">
              {selectedProperty 
                ? 'No approved reviews for this property yet.'
                : 'No approved reviews available at the moment.'
              }
            </p>
          </div>
        ) : (
          <>
            {/* Reviews Header */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900">
                {selectedProperty ? `Reviews for ${selectedProperty}` : 'All Reviews'}
              </h2>
              <p className="mt-2 text-gray-600">
                Showing {filteredReviews.length} verified guest review{filteredReviews.length !== 1 ? 's' : ''}
              </p>
            </div>

            {/* Reviews Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredReviews.map((review) => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  showActions={false}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-lg font-medium">Flex Living</h3>
            <p className="mt-2 text-gray-400">
              Premium flexible living spaces across London
            </p>
            <div className="mt-6 flex justify-center space-x-6">
              <a href="#" className="text-gray-400 hover:text-white">
                About
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                Properties
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
