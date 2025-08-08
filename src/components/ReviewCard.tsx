import { NormalizedReview } from '@/types/review';
import { formatReviewDate, getRatingBadgeColor } from '@/lib/reviews';
import { Star, User, MapPin, Calendar, CheckCircle, XCircle, Languages } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ReviewCardProps {
  review: NormalizedReview;
  showActions?: boolean;
  onApprove?: (reviewId: number) => void;
  onReject?: (reviewId: number) => void;
  onSelect?: (reviewId: number, selected: boolean) => void;
}

export default function ReviewCard({ 
  review, 
  showActions = false, 
  onApprove, 
  onReject, 
  onSelect 
}: ReviewCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="flex-shrink-0">
            <User className="h-10 w-10 text-gray-400" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900">{review.guestName}</h3>
            <div className="flex items-center text-sm text-gray-500 space-x-4">
              <span className="flex items-center">
                <MapPin className="h-4 w-4 mr-1" />
                {review.propertyName}
              </span>
              <span className="flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                {formatReviewDate(review.submittedAt)}
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {review.overallRating && (
            <span className={cn(
              "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
              getRatingBadgeColor(review.overallRating)
            )}>
              <Star className="h-3 w-3 mr-1" />
              {review.overallRating}/10
            </span>
          )}
          
          <span className={cn(
            "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
            review.status === 'published' ? 'bg-green-100 text-green-800' :
            review.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
            'bg-gray-100 text-gray-800'
          )}>
            {review.status}
          </span>
          
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {review.channel}
          </span>
        </div>
      </div>

      {/* Review Text */}
      <div className="mb-4">
        <p className="text-gray-700 leading-relaxed">{review.reviewText}</p>
        
        {/* Translation indicator */}
        {review.originalText && review.originalLanguage !== 'en' && (
          <div className="mt-3 p-3 bg-blue-50 border-l-4 border-blue-400 rounded-r">
            <div className="flex items-center mb-2">
              <Languages className="h-4 w-4 text-blue-600 mr-2" />
              <span className="text-sm font-medium text-blue-800">
                Translated from {
                  review.originalLanguage === 'es' ? 'Spanish' : 
                  review.originalLanguage === 'fr' ? 'French' : 
                  review.originalLanguage
                }
              </span>
            </div>
            <details className="text-sm text-blue-700">
              <summary className="cursor-pointer hover:text-blue-800 font-medium">
                View original text
              </summary>
              <p className="mt-2 text-blue-600 italic">&ldquo;{review.originalText}&rdquo;</p>
            </details>
          </div>
        )}
      </div>

      {/* Category Ratings */}
      {review.categories.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Category Ratings</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
            {review.categories.map((category, index) => (
              <div key={index} className="text-center">
                <div className="text-xs text-gray-500 capitalize mb-1">
                  {category.category.replace('_', ' ')}
                </div>
                <div className={cn(
                  "text-sm font-medium",
                  getRatingBadgeColor(category.rating).includes('green') ? 'text-green-600' :
                  getRatingBadgeColor(category.rating).includes('yellow') ? 'text-yellow-600' :
                  'text-red-600'
                )}>
                  {category.rating}/10
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      {showActions && (
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex items-center space-x-4">
            {!review.isApproved && (
              <button
                onClick={() => onApprove?.(review.id)}
                className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
              >
                <CheckCircle className="h-4 w-4 mr-1" />
                Approve
              </button>
            )}
            
            {review.isApproved && (
              <button
                onClick={() => onReject?.(review.id)}
                className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                <XCircle className="h-4 w-4 mr-1" />
                Reject
              </button>
            )}
          </div>
          
          <div className="flex items-center">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={review.isSelected}
                onChange={(e) => onSelect?.(review.id, e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <span className="ml-2 text-xs text-gray-700">Show on website</span>
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
