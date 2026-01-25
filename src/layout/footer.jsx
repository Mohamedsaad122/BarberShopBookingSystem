import React from "react";
import { Scissors, MapPin, Phone, Mail, Facebook, Instagram, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-black border-t border-[#D4AF37]/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Scissors className="h-6 w-6 text-[#D4AF37]" />
              <span className="text-xl font-bold text-white">ElMoo Style</span>
            </div>
            <p className="text-gray-400 mb-4">
              Premium grooming experience for the modern gentleman.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/#services" className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/#barbers" className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                  Barbers
                </Link>
              </li>
              <li>
                <Link to="/booking" className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white mb-4">Services</h3>
            <ul className="space-y-2">
              <li className="text-gray-400">Classic Haircut</li>
              <li className="text-gray-400">Beard Trim & Shaping</li>
              <li className="text-gray-400">Hot Towel Shave</li>
              <li className="text-gray-400">Hair Coloring</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-gray-400">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0 text-[#D4AF37]" />
                <span>123 Main Street, Downtown, City 12345</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <Phone className="h-5 w-5 flex-shrink-0 text-[#D4AF37]" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <Mail className="h-5 w-5 flex-shrink-0 text-[#D4AF37]" />
                <span>info@elitecuts.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[#D4AF37]/20 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Elite Cuts. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
