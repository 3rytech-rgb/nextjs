// src/components/layout/Footer.tsx
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">The Sun Malaysia</h3>
            <p className="text-gray-300 text-sm mb-4">
              Malaysia's leading English daily newspaper, delivering trusted news and in-depth stories since 1993.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Facebook</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Twitter</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Instagram</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/news" className="text-gray-300 hover:text-white transition-colors">News</Link></li>
              <li><Link href="/sports" className="text-gray-300 hover:text-white transition-colors">Sports</Link></li>
              <li><Link href="/business" className="text-gray-300 hover:text-white transition-colors">Business</Link></li>
              <li><Link href="/opinion" className="text-gray-300 hover:text-white transition-colors">Opinion</Link></li>
              <li><Link href="/lifestyle" className="text-gray-300 hover:text-white transition-colors">Lifestyle</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/classifieds" className="text-gray-300 hover:text-white transition-colors">Classifieds</Link></li>
              <li><Link href="/motoring" className="text-gray-300 hover:text-white transition-colors">Motoring</Link></li>
              <li><Link href="/education" className="text-gray-300 hover:text-white transition-colors">Education</Link></li>
              <li><Link href="/events" className="text-gray-300 hover:text-white transition-colors">Events</Link></li>
              <li><Link href="/advertise" className="text-gray-300 hover:text-white transition-colors">Advertise</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/privacy" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/disclaimer" className="text-gray-300 hover:text-white transition-colors">Disclaimer</Link></li>
              <li><Link href="/subscribe" className="text-gray-300 hover:text-white transition-colors">Subscribe</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 1993-2025 All Rights Reserved. The Sun Malaysia is proudly owned by Sun Media Corporation Sdn Bhd. (221220-K)</p>
        </div>
      </div>
    </footer>
  );
}