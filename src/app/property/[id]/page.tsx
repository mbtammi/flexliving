'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { NormalizedReview } from '@/types/review';
import ReviewCard from '@/components/ReviewCard';
import { 
  Star, 
  MapPin, 
  Users, 
  Wifi, 
  Car, 
  Coffee, 
  Tv, 
  Wind, 
  Shield, 
  Utensils,
  Bath,
  Bed,
  Calendar,
  Phone,
  Mail,
  ArrowLeft,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import Link from 'next/link';

// Mock property data - in real app this would come from an API
const PROPERTY_DATA = {
  "2B N1 A - 29 Shoreditch Heights": {
    id: "shoreditch-heights-2b",
    name: "2B N1 A - 29 Shoreditch Heights",
    shortName: "Shoreditch Heights 2B",
    description: "A stunning 2-bedroom apartment in the heart of trendy Shoreditch. This modern space combines contemporary design with historic London charm, offering the perfect base for exploring East London's vibrant culture, restaurants, and nightlife.",
    area: "Shoreditch, East London",
    bedrooms: 2,
    bathrooms: 1,
    maxGuests: 4,
    pricePerNight: 180,
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
    ],
    amenities: [
      { icon: Wifi, name: "High-Speed WiFi" },
      { icon: Utensils, name: "Fully Equipped Kitchen" },
      { icon: Tv, name: "Smart TV" },
      { icon: Wind, name: "Air Conditioning" },
      { icon: Bath, name: "Premium Bathroom" },
      { icon: Coffee, name: "Coffee Machine" }
    ],
    location: {
      nearby: [
        "5 min walk to Old Street Station",
        "3 min walk to Shoreditch High Street",
        "Walking distance to Brick Lane",
        "Close to trendy bars and restaurants"
      ]
    }
  },
  "3B W1 C - 42 Notting Hill Gate": {
    id: "notting-hill-3b",
    name: "3B W1 C - 42 Notting Hill Gate",
    shortName: "Notting Hill Gate 3B",
    description: "An elegant 3-bedroom residence in prestigious Notting Hill. This beautifully appointed apartment offers luxury living in one of London's most desirable neighborhoods, minutes from Hyde Park and the famous Portobello Road Market.",
    area: "Notting Hill, West London",
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 6,
    pricePerNight: 280,
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      "https://images.unsplash.com/photo-1556020685-ae41abfc9365?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
    ],
    amenities: [
      { icon: Wifi, name: "High-Speed WiFi" },
      { icon: Utensils, name: "Fully Equipped Kitchen" },
      { icon: Tv, name: "Smart TV" },
      { icon: Wind, name: "Air Conditioning" },
      { icon: Car, name: "Parking Available" },
      { icon: Shield, name: "24/7 Security" }
    ],
    location: {
      nearby: [
        "2 min walk to Notting Hill Gate Station",
        "5 min walk to Hyde Park",
        "Walking distance to Portobello Road",
        "Close to high-end shopping"
      ]
    }
  },
  "1B S2 B - 15 Canary Wharf Tower": {
    id: "canary-wharf-1b",
    name: "1B S2 B - 15 Canary Wharf Tower",
    shortName: "Canary Wharf Tower 1B",
    description: "A sophisticated 1-bedroom apartment in the iconic Canary Wharf financial district. This modern high-rise residence offers stunning city views and premium amenities, perfect for business travelers and urban professionals.",
    area: "Canary Wharf, East London",
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    pricePerNight: 220,
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      "https://images.unsplash.com/photo-1565182999561-18d7dc61c393?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
    ],
    amenities: [
      { icon: Wifi, name: "High-Speed WiFi" },
      { icon: Utensils, name: "Fully Equipped Kitchen" },
      { icon: Tv, name: "Smart TV" },
      { icon: Wind, name: "Air Conditioning" },
      { icon: Shield, name: "24/7 Concierge" },
      { icon: Car, name: "Parking Available" }
    ],
    location: {
      nearby: [
        "1 min walk to Canary Wharf Station",
        "Direct access to DLR and Tube",
        "Walking distance to Thames Path",
        "Close to restaurants and shopping"
      ]
    }
  }
};

export default function PropertyPage() {
  const params = useParams();
  const propertyId = params.id as string;
  
  const [reviews, setReviews] = useState<NormalizedReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Find property by ID or name
  const property = Object.values(PROPERTY_DATA).find(
    p => p.id === propertyId || p.name.toLowerCase().replace(/\s+/g, '-') === propertyId
  ) || Object.values(PROPERTY_DATA)[0]; // Fallback to first property

  useEffect(() => {
    fetchReviews();
  }, [property.name]);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/reviews/hostaway?mock=true');
      const data = await response.json();
      
      if (data.success) {
        // Filter reviews for this specific property and only show approved & selected
        const propertyReviews = data.data.filter((review: NormalizedReview) => 
          review.propertyName === property.name && review.isApproved && review.isSelected
        );
        setReviews(propertyReviews);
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

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const averageRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + (r.overallRating || 0), 0) / reviews.filter(r => r.overallRating).length
    : 0;

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/dashboard" className="flex items-center text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Dashboard
            </Link>
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-2xl font-bold text-gray-900">
                Flex Living
              </Link>
              <div className="hidden md:flex space-x-6">
                <Link href="/properties" className="text-gray-600 hover:text-gray-900">Properties</Link>
                <Link href="/reviews" className="text-gray-600 hover:text-gray-900">Reviews</Link>
                <Link href="/contact" className="text-gray-600 hover:text-gray-900">Contact</Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Property Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{property.shortName}</h1>
          <div className="flex items-center text-gray-600 mb-4">
            <MapPin className="h-5 w-5 mr-2" />
            <span>{property.area}</span>
            {reviews.length > 0 && (
              <>
                <span className="mx-4">•</span>
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-yellow-400 fill-current mr-1" />
                  <span className="font-medium">{averageRating.toFixed(1)}</span>
                  <span className="ml-1">({reviews.length} review{reviews.length !== 1 ? 's' : ''})</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Image Gallery */}
        <div className="relative mb-8 rounded-xl overflow-hidden bg-gray-100">
          <div className="aspect-[16/9] relative">
            <img
              src={property.images[currentImageIndex]}
              alt={`${property.name} - Image ${currentImageIndex + 1}`}
              className="w-full h-full object-cover"
            />
            
            {/* Navigation Arrows */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Image Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
              {property.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Property Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Property Info */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Property</h2>
              <p className="text-gray-600 leading-relaxed mb-6">{property.description}</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Bed className="h-8 w-8 mx-auto mb-2 text-gray-600" />
                  <div className="font-semibold text-gray-900">{property.bedrooms}</div>
                  <div className="text-sm text-gray-600">Bedroom{property.bedrooms !== 1 ? 's' : ''}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Bath className="h-8 w-8 mx-auto mb-2 text-gray-600" />
                  <div className="font-semibold text-gray-900">{property.bathrooms}</div>
                  <div className="text-sm text-gray-600">Bathroom{property.bathrooms !== 1 ? 's' : ''}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Users className="h-8 w-8 mx-auto mb-2 text-gray-600" />
                  <div className="font-semibold text-gray-900">{property.maxGuests}</div>
                  <div className="text-sm text-gray-600">Guest{property.maxGuests !== 1 ? 's' : ''}</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Calendar className="h-8 w-8 mx-auto mb-2 text-gray-600" />
                  <div className="font-semibold text-gray-900">Flexible</div>
                  <div className="text-sm text-gray-600">Check-in</div>
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Amenities</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {property.amenities.map((amenity, index) => {
                  const IconComponent = amenity.icon;
                  return (
                    <div key={index} className="flex items-center p-3 border rounded-lg">
                      <IconComponent className="h-6 w-6 text-blue-600 mr-3" />
                      <span className="text-gray-900">{amenity.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Location */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Location</h2>
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-3">What's Nearby</h3>
                <ul className="space-y-2">
                  {property.location.nearby.map((item, index) => (
                    <li key={index} className="flex items-center text-gray-600">
                      <MapPin className="h-4 w-4 mr-2 text-blue-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-white border rounded-xl p-6 shadow-lg">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-gray-900">£{property.pricePerNight}</div>
                  <div className="text-gray-600">per night</div>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Check-in</label>
                    <input
                      type="date"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Check-out</label>
                    <input
                      type="date"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Guests</label>
                    <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                      {Array.from({ length: property.maxGuests }, (_, i) => (
                        <option key={i + 1} value={i + 1}>
                          {i + 1} guest{i !== 0 ? 's' : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-colors mb-4">
                  Check Availability
                </button>

                <div className="border-t pt-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Contact Us</h3>
                  <div className="space-y-2">
                    <div className="flex items-center text-gray-600">
                      <Phone className="h-4 w-4 mr-2" />
                      <span>+44 20 7123 4567</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Mail className="h-4 w-4 mr-2" />
                      <span>hello@flexliving.co.uk</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="border-t pt-12">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Guest Reviews</h2>
            {reviews.length > 0 ? (
              <div className="flex items-center space-x-6 mb-6">
                <div className="flex items-center">
                  <Star className="h-6 w-6 text-yellow-400 fill-current mr-2" />
                  <span className="text-2xl font-bold text-gray-900">{averageRating.toFixed(1)}</span>
                  <span className="text-gray-600 ml-2">({reviews.length} review{reviews.length !== 1 ? 's' : ''})</span>
                </div>
              </div>
            ) : (
              <p className="text-gray-600">No reviews available for this property yet.</p>
            )}
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <div className="text-red-800">{error}</div>
            </div>
          ) : reviews.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {reviews.map((review) => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  showActions={false}
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold mb-4">Flex Living</h3>
              <p className="text-gray-400 mb-4">
                Premium flexible living spaces across London's most desirable neighborhoods.
                Experience luxury, comfort, and convenience in every stay.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Properties</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="#" className="hover:text-white">Shoreditch</Link></li>
                <li><Link href="#" className="hover:text-white">Notting Hill</Link></li>
                <li><Link href="#" className="hover:text-white">Canary Wharf</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>+44 20 7123 4567</li>
                <li>hello@flexliving.co.uk</li>
                <li>London, UK</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Flex Living. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
