'use client';
import React, { useState } from 'react';
import Button from '../common/Button';

interface Category {
  id: number;
  name: string;
  image: string;
}

interface ProductCategoriesCarouselProps {
  className?: string;
}

export default function ProductCategoriesCarousel({ className = '' }: ProductCategoriesCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const categories: Category[] = [
    {
      id: 1,
      name: 'Rings',
      image: '/img/gen-h-z7494549702226_ba01539ffed5ebe67e8fa7479bb2451f.jpg',
    },
    {
      id: 2,
      name: 'Couple Rings',
      image: '/img/gen-h-z7494549716763_9738acad079dba58120bda29e845637a.jpg',
    },
    {
      id: 3,
      name: 'Earrings',
      image: '/img/gen-n-z7494549708483_eb18379d6233e644775ae894df3e836a.jpg',
    },
  ];

  const visibleCategories = 3; // Show 3 categories at once
  const maxIndex = Math.max(0, categories.length - visibleCategories);

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  return (
    <section className={`py-16 px-4 sm:px-6 lg:px-8 bg-white ${className}`}>
      <div className="max-w-7xl mx-auto">
        <div className="relative">
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            disabled={currentIndex === 0}
            className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-shadow ${currentIndex === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'}`}
          >
            <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            disabled={currentIndex === maxIndex}
            className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-shadow ${currentIndex === maxIndex ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'}`}
          >
            <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Categories Carousel */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * (100 / visibleCategories)}%)` }}
            >
              {categories.map((category) => (
                <div 
                  key={category.id} 
                  className="w-full flex-shrink-0 px-4"
                  style={{ width: `${100 / visibleCategories}%` }}
                >
                  <div className="group cursor-pointer">
                    <div className="relative overflow-hidden rounded-lg mb-6 group-hover:shadow-xl transition-shadow duration-300">
                      <img 
                        src={category.image} 
                        alt={category.name} 
                        className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    
                    <div className="text-center">
                      <h3 className="text-2xl font-semibold text-gray-900 mb-4">{category.name}</h3>
                      <Button variant="outline" size="md" className="border-[#980404] text-[#980404] hover:bg-[#980404] hover:bg-opacity-10 px-8 py-3">
                        Check More Product
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
