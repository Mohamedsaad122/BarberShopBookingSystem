import { Link, NavLink } from 'react-router-dom';
import { Scissors, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/button';

import { useAuth } from '../context/AuthContext';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-[#D4AF37]/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <NavLink to="/" className="flex items-center space-x-2">
            <Scissors className="h-6 w-6 text-[#D4AF37]" />
            <span className="text-xl md:text-2xl font-bold text-white tracking-tight">
              ElMoo Style
            </span>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <nav className="flex items-center gap-6">
              <NavLink
                to="/"
                className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
              >
                Home
              </NavLink>

              <NavLink
                to="/#services"
                className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
              >
                Services
              </NavLink>

              <NavLink
                to="/#barbers"
                className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
              >
                Barbers
              </NavLink>

              {isAuthenticated ? (
                <>
                  <span className="text-gray-300">Hello, {user?.name}</span>
                  <button
                    onClick={logout}
                    className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200 rounded-md cursor-pointer"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <NavLink
                  to="/login"
                  className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
                >
                  Login
                </NavLink>
              )}

              <NavLink to="/booking">
                <Button className="bg-[#D4AF37] hover:bg-[#E5C14D] text-black rounded-md cursor-pointer">
                  Book Now
                </Button>
              </NavLink>
            </nav>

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
            <NavLink
              to="/"
              className="block text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              to="/#services"
              className="block text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </NavLink>
            <NavLink
              to="/#barbers"
              className="block text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Barbers
            </NavLink>
            {isAuthenticated ? (
              <>
                <span className="block text-gray-300 px-2">Hello, {user?.name}</span>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <NavLink
                to="/login"
                className="block text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
                onClick={() => setMobileMenuOpen(false)}
              >
                Login
              </NavLink>
            )}
            <NavLink to="/booking" onClick={() => setMobileMenuOpen(false)}>
              <Button className="w-full bg-[#D4AF37] hover:bg-[#E5C14D] text-black">
                Book Now
              </Button>
            </NavLink>
          </div>
        )}
      </div>
    </nav>
  );
}
