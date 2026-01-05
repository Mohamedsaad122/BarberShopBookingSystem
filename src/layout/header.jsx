import { Link } from 'react-router-dom';
import { Scissors, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/button';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-[#D4AF37]/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Scissors className="h-6 w-6 text-[#D4AF37]" />
            <span className="text-xl md:text-2xl font-bold text-white tracking-tight">
              ElMoo Style
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
            >
              Home
            </Link>
            {/* <Link
              to="/#services"
              className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
            >
              Services
            </Link> */}
            <a href="#services" className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200">
              services
            </a>
            <Link
              to="/#barbers"
              className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
            >
              Barbers
            </Link>
            <Link
              to="/login"
              className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
            >
              Login
            </Link>
            <Link to="/booking">
              <Button className="bg-[#D4AF37] hover:bg-[#E5C14D] text-black">
                Book Now
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-[#D4AF37]/20">
            <Link
              to="/"
              className="block text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/#services"
              className="block text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </Link>
            <Link
              to="/#barbers"
              className="block text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Barbers
            </Link>
            <Link
              to="/login"
              className="block text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Login
            </Link>
            <Link to="/booking" onClick={() => setMobileMenuOpen(false)}>
              <Button className="w-full bg-[#D4AF37] hover:bg-[#E5C14D] text-black">
                Book Now
              </Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
