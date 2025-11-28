import { ShoppingCart, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-orange-600 text-white p-2 rounded-lg">
                <ShoppingCart className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold">Indian Bazaar</span>
            </div>
            <p className="text-gray-400">
              Your trusted online shopping destination with quality products and excellent service.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <div className="space-y-2">
              <a href="/about" className="block text-gray-400 hover:text-white transition-colors">
                About Us
              </a>
              <a href="/contact" className="block text-gray-400 hover:text-white transition-colors">
                Contact
              </a>
              <a href="/faq" className="block text-gray-400 hover:text-white transition-colors">
                FAQ
              </a>
              <a href="/shipping" className="block text-gray-400 hover:text-white transition-colors">
                Shipping Info
              </a>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Categories</h3>
            <div className="space-y-2">
              <a href="/products?category=electronics" className="block text-gray-400 hover:text-white transition-colors">
                Electronics
              </a>
              <a href="/products?category=clothing" className="block text-gray-400 hover:text-white transition-colors">
                Clothing
              </a>
              <a href="/products?category=books" className="block text-gray-400 hover:text-white transition-colors">
                Books
              </a>
              <a href="/products?category=home" className="block text-gray-400 hover:text-white transition-colors">
                Home & Garden
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-orange-400" />
                <span className="text-gray-400">sathyamurthichitti@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-orange-400" />
                <span className="text-gray-400">+91 7032709601</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-orange-400" />
                <span className="text-gray-400">KL University</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Indian Bazaar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;