import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t py-10 text-gray-700">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Branding */}
        <div>
          <h2 className="text-xl font-bold text-blue-600 mb-2">Flex Living Reviews</h2>
          <p className="text-sm text-gray-500">Property reviews, analytics, and management for modern property managers.</p>
        </div>
        {/* Quick Links */}
        <div>
          <h3 className="text-base font-semibold text-gray-900 mb-2">Quick Links</h3>
          <ul className="space-y-1">
            <li><Link href="/dashboard" className="hover:text-blue-600">Dashboard</Link></li>
            <li><Link href="/properties" className="hover:text-blue-600">Properties</Link></li>
            <li><Link href="/reviews" className="hover:text-blue-600">Public Reviews</Link></li>
            <li><a href="https://mteif.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">Portfolio</a></li>
          </ul>
        </div>
        {/* Contact */}
        <div>
          <h3 className="text-base font-semibold text-gray-900 mb-2">Contact</h3>
          <ul className="space-y-1">
            <li>
              <a href="mailto:mirotammi44@gmail.com" className="hover:text-blue-600">
                <span className="mr-1">📧</span> mirotammi44@gmail.com
              </a>
            </li>
            <li>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
                <span className="mr-1">💻</span> GitHub
              </a>
            </li>
            <li>
              <a href="https://www.mteif.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">
                <span className="mr-1">🌐</span> Homepage
              </a>
            </li>
          </ul>
        </div>
        {/* Legal */}
        <div>
          <h3 className="text-base font-semibold text-gray-900 mb-2">Legal</h3>
          <ul className="space-y-1">
            <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-blue-600">Terms of Service</a></li>
            <li><a href="#" className="hover:text-blue-600">Cookie Policy</a></li>
          </ul>
          <p className="text-xs text-gray-400 mt-4">© 2025 Flex Living Reviews. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
