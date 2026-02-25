import React from 'react';

interface HeaderProps {
  className?: string;
}

export default function Header({ className = '' }: HeaderProps) {
  return (
    <header className={`bg-white shadow-sm border-b border-gray-100 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-[#980404]">PhuocSwiss</h1>
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex space-x-8">
            <a href="#" className="text-gray-700 hover:text-[#980404] transition-colors font-medium">Home</a>
            <a href="#" className="text-gray-700 hover:text-[#980404] transition-colors font-medium">About Us</a>
            <a href="#" className="text-gray-700 hover:text-[#980404] transition-colors font-medium">Collection</a>
            <a href="#" className="text-gray-700 hover:text-[#980404] transition-colors font-medium">Customization</a>
            <a href="#" className="text-gray-700 hover:text-[#980404] transition-colors font-medium">Materials</a>
            <a href="#" className="text-gray-700 hover:text-[#980404] transition-colors font-medium">Contact Us</a>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            {/* Search Icon */}
            <button className="text-gray-600 hover:text-[#980404] transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            
            {/* Cart Button */}
            <button className="bg-[#980404] text-white px-4 py-2 rounded-lg hover:bg-[#7a0303] transition-colors flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span>My Cart</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
