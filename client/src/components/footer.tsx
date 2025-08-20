import { Link } from "wouter";
import { Sun, Facebook, Twitter, Youtube, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <Sun className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Krishi Mitra</h3>
                <p className="text-gray-400">कृषि मित्र</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Empowering farmers across India with technology-driven solutions for better farming decisions, market access, and financial security.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="link-facebook">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="link-twitter">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="link-youtube">
                <Youtube className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="link-whatsapp">
                <MessageCircle className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/mandi-prices" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-mandi">
                  Mandi Prices
                </Link>
              </li>
              <li>
                <Link href="/weather" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-weather">
                  Weather Forecast
                </Link>
              </li>
              <li>
                <Link href="/soil-testing" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-soil">
                  Soil Testing
                </Link>
              </li>
              <li>
                <Link href="/insurance" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-insurance">
                  Crop Insurance
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-schemes">
                  Government Schemes
                </a>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors" data-testid="footer-link-contact">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Support</h4>
            <ul className="space-y-3">
              <li className="text-gray-300">
                <span className="block font-medium">Helpline</span>
                <span className="text-sm" data-testid="text-helpline">1800-XXX-XXXX</span>
              </li>
              <li className="text-gray-300">
                <span className="block font-medium">Email</span>
                <span className="text-sm" data-testid="text-email">support@krishimitra.com</span>
              </li>
              <li className="text-gray-300">
                <span className="block font-medium">Office Hours</span>
                <span className="text-sm" data-testid="text-hours">24/7 Available</span>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm" data-testid="link-privacy">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm" data-testid="link-terms">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-12">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-gray-400 text-sm" data-testid="text-copyright">
              © 2024 Krishi Mitra. All rights reserved. Made with ❤️ for Indian farmers.
            </p>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <span className="text-gray-400 text-sm">Available in:</span>
              <div className="flex space-x-2">
                <span className="bg-gray-800 px-2 py-1 rounded text-xs" data-testid="text-lang-hindi">Hindi</span>
                <span className="bg-gray-800 px-2 py-1 rounded text-xs" data-testid="text-lang-english">English</span>
                <span className="bg-gray-800 px-2 py-1 rounded text-xs" data-testid="text-lang-assamese">Assamese</span>
                <span className="bg-gray-800 px-2 py-1 rounded text-xs" data-testid="text-lang-punjabi">Punjabi</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
