import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, Map } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-gradient-to-r from-orange-600 to-red-600 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <span className="text-orange-600 font-bold text-xl">भ</span>
            </div>
            <span className="text-white font-bold text-xl hidden sm:block">
              Bharath Dance Forms
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-white hover:text-orange-200 transition-colors ${
                isActive('/') ? 'border-b-2 border-white pb-1' : ''
              }`}
            >
              Home
            </Link>
            <Link
              to="/explore"
              className={`text-white hover:text-orange-200 transition-colors flex items-center space-x-1 ${
                isActive('/explore') ? 'border-b-2 border-white pb-1' : ''
              }`}
            >
              <Map size={16} />
              <span>Explore</span>
            </Link>
            <Link
              to="/search"
              className={`text-white hover:text-orange-200 transition-colors flex items-center space-x-1 ${
                isActive('/search') ? 'border-b-2 border-white pb-1' : ''
              }`}
            >
              <Search size={16} />
              <span>Search</span>
            </Link>
            <Link
              to="/about"
              className={`text-white hover:text-orange-200 transition-colors ${
                isActive('/about') ? 'border-b-2 border-white pb-1' : ''
              }`}
            >
              About
            </Link>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-orange-200"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-orange-700">
              <Link
                to="/"
                className="block text-white hover:text-orange-200 px-3 py-2 rounded-md"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/explore"
                className="block text-white hover:text-orange-200 px-3 py-2 rounded-md"
                onClick={() => setIsOpen(false)}
              >
                Explore Map
              </Link>
              <Link
                to="/search"
                className="block text-white hover:text-orange-200 px-3 py-2 rounded-md"
                onClick={() => setIsOpen(false)}
              >
                Search
              </Link>
              <Link
                to="/about"
                className="block text-white hover:text-orange-200 px-3 py-2 rounded-md"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;