import Link from 'next/link';
import { BarChart3, Eye, Star, Users, Building, Building2 } from 'lucide-react';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        {/* Navigation */}
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <Building className="h-8 w-8 text-blue-600" />
                <span className="ml-2 text-xl font-bold text-gray-900">
                  Flex Living Reviews
                </span>
              </div>
              
              <div className="flex items-center space-x-4">
                <Link
                  href="/properties"
                  className="flex items-center px-4 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-gray-900"
                >
                  <Building2 className="h-4 w-4 mr-2" />
                  Properties
                </Link>
                <Link
                  href="/dashboard"
                  className="flex items-center px-4 py-2 rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                >
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Dashboard
                </Link>
                <Link
                  href="/reviews"
                  className="flex items-center px-4 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-gray-900"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Public Reviews
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Reviews Dashboard
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
              Manage and showcase guest reviews from Hostaway and other platforms. 
              Make data-driven decisions to improve property performance.
            </p>
            
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/dashboard"
                className="rounded-md bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Open Dashboard
              </Link>
              <Link
                href="/reviews"
                className="text-base font-semibold leading-6 text-gray-900 hover:text-gray-700"
              >
                View Public Reviews <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Features */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-lg bg-blue-600">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">
                Analytics Dashboard
              </h3>
              <p className="mt-2 text-gray-600">
                Track property performance, average ratings, and review trends across all your listings.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-lg bg-green-600">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">
                Review Management
              </h3>
              <p className="mt-2 text-gray-600">
                Approve, filter, and select which reviews to display publicly on your website.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-lg bg-yellow-600">
                <Star className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-4 text-lg font-medium text-gray-900">
                Public Display
              </h3>
              <p className="mt-2 text-gray-600">
                Beautiful public-facing review pages that integrate seamlessly with your property website.
              </p>
            </div>
          </div>

          {/* API Info */}
          <div className="mt-20 bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Hostaway Integration
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  API Integration
                </h3>
                <p className="text-gray-600 mb-4">
                  Seamlessly integrates with Hostaway Reviews API to fetch and normalize guest reviews.
                </p>
                <div className="bg-gray-50 rounded-md p-4">
                  <p className="text-sm text-gray-700">
                    <strong>Endpoint:</strong> <code>/api/reviews/hostaway</code>
                  </p>
                  <p className="text-sm text-gray-700 mt-1">
                    <strong>Account ID:</strong> 61148
                  </p>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Data Normalization
                </h3>
                <p className="text-gray-600 mb-4">
                  Automatically processes and normalizes review data for consistent display and analysis.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Overall rating calculation</li>
                  <li>• Category-based scoring</li>
                  <li>• Guest and property information</li>
                  <li>• Approval and selection tracking</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
