'use client';

import Link from 'next/link';
import Layout from '@/components/Layout';
import { MapPin, Star, Users, Bed, Bath } from 'lucide-react';

const PROPERTIES = [
  {
    id: "shoreditch-heights-2b",
    name: "Shoreditch Heights 2B",
    fullName: "2B N1 A - 29 Shoreditch Heights",
    area: "Shoreditch, East London",
    bedrooms: 2,
    bathrooms: 1,
    maxGuests: 4,
    pricePerNight: 180,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    rating: 9.2,
    reviewCount: 24
  },
  {
    id: "notting-hill-3b",
    name: "Notting Hill Gate 3B",
    fullName: "3B W1 C - 42 Notting Hill Gate",
    area: "Notting Hill, West London",
    bedrooms: 3,
    bathrooms: 2,
    maxGuests: 6,
    pricePerNight: 280,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    rating: 9.5,
    reviewCount: 18
  },
  {
    id: "canary-wharf-1b",
    name: "Canary Wharf Tower 1B",
    fullName: "1B S2 B - 15 Canary Wharf Tower",
    area: "Canary Wharf, East London",
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    pricePerNight: 220,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    rating: 8.8,
    reviewCount: 15
  }
];

export default function PropertiesPage() {
  return (
    <Layout title="Our Properties">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Our Premium Properties</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Discover luxury living spaces in London's most desirable neighborhoods. 
            Each property offers modern amenities and exceptional comfort.
          </p>
        </div>
      </div>

      {/* Properties Grid */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROPERTIES.map((property) => (
            <Link 
              key={property.id}
              href={`/property/${property.id}`}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
            >
              {/* Property Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={property.image}
                  alt={property.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1">
                  <span className="font-semibold text-gray-900">£{property.pricePerNight}/night</span>
                </div>
              </div>

              {/* Property Details */}
              <div className="p-6">
                <div className="mb-3">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {property.name}
                  </h3>
                  <div className="flex items-center text-gray-600 mt-1">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm">{property.area}</span>
                  </div>
                </div>

                {/* Property Stats */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Bed className="h-4 w-4 mr-1" />
                      <span>{property.bedrooms}</span>
                    </div>
                    <div className="flex items-center">
                      <Bath className="h-4 w-4 mr-1" />
                      <span>{property.bathrooms}</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      <span>{property.maxGuests}</span>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                    <span className="font-semibold text-gray-900">{property.rating}</span>
                    <span className="text-gray-600 text-sm ml-1">({property.reviewCount})</span>
                  </div>
                </div>

                {/* CTA */}
                <div className="pt-4 border-t">
                  <span className="text-blue-600 font-medium group-hover:text-blue-700">
                    View Details →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gray-50 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Book?</h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Contact our team to discuss your requirements and find the perfect property for your stay.
            </p>
            <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
              <a
                href="tel:+442071234567"
                className="inline-block bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Call +44 20 7123 4567
              </a>
              <a
                href="mailto:hello@flexliving.co.uk"
                className="inline-block border border-gray-300 text-gray-700 font-semibold px-6 py-3 rounded-lg hover:border-gray-400 transition-colors"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
