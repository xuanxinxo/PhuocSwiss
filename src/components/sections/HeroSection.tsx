'use client';
import React from 'react';
import Button from '../common/Button';

interface HeroSectionProps {
  className?: string;
}

export default function HeroSection({ className = '' }: HeroSectionProps) {
  return (
    <section className={`relative h-screen flex items-center justify-center overflow-hidden ${className}`}>
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/img/ava.jpg?v=1" 
          alt="Hero Background" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Button variant="primary" size="lg" className="bg-[#980404] hover:bg-[#7a0303] text-white px-12 py-4 text-lg">
            Buy Now
          </Button>
          <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-gray-900 px-12 py-4 text-lg">
            Explore
          </Button>
        </div>
      </div>
    </section>
  );
}
