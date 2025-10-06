import { Link } from 'react-router-dom';
import { Home, Phone, Mail, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Home className="h-8 w-8 text-orange-500" />
              <div>
                <h3 className="text-xl font-bold">Elite Roofing Solutions Australia</h3>
                <p className="text-orange-500 text-sm">Professional Roofing Services</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              With over 15 years of experience in residential and commercial roofing across Australia, 
              we provide reliable, high-quality roofing solutions. Fully licensed, insured, 
              and committed to excellence. ABN: 12 345 678 901
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-orange-500 transition-colors duration-200"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-orange-500 transition-colors duration-200"
                aria-label="Follow us on Twitter"
              >
                <Twitter className="h-6 w-6" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-orange-500 transition-colors duration-200"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/" 
                  className="text-gray-300 hover:text-orange-500 transition-colors duration-200"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link 
                  to="/services" 
                  className="text-gray-300 hover:text-orange-500 transition-colors duration-200"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact" 
                  className="text-gray-300 hover:text-orange-500 transition-colors duration-200"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <a 
                  href="/privacy" 
                  className="text-gray-300 hover:text-orange-500 transition-colors duration-200"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-orange-500" />
                <a 
                  href="tel:+61298765432" 
                  className="text-gray-300 hover:text-orange-500 transition-colors duration-200"
                >
                  (02) 9876 5432
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-orange-500" />
                <a 
                  href="mailto:info@eliteroofingsolutions.com.au" 
                  className="text-gray-300 hover:text-orange-500 transition-colors duration-200"
                >
                  info@eliteroofingsolutions.com.au
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-orange-500 mt-1" />
                <span className="text-gray-300">
                  123 George Street<br />
                  Sydney, NSW 2000
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            &copy; 2024 Elite Roofing Solutions Australia. All rights reserved. Licensed and Insured. ABN: 12 345 678 901
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;