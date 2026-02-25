'use client';
import React, { useState } from 'react';
import Button from '../common/Button';

interface Product {
  id: number;
  name: string;
  image: string;
  originalPrice: number;
  salePrice: number;
  category: string;
  badge?: string;
}

interface RubyJewelleryProps {
  className?: string;
}

export default function RubyJewellery({ className = '' }: RubyJewelleryProps) {
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [currentIndex, setCurrentIndex] = useState(0);

  const products: Product[] = [
    {
      id: 1,
      name: 'Ruby Diamond Ring',
      image: '/img/gen-h-z7494549889955_13ee6860521812dd7a36c5c1e0592632.jpg',
      originalPrice: 48000000,
      salePrice: 38000000,
      category: 'Rings',
      badge: 'Sale'
    },
    {
      id: 2,
      name: 'Emerald Diamond Ring',
      image: '/img/gen-h-z7494549899466_54bd379a34f0e3e7ef2927d711471a34.jpg',
      originalPrice: 52000000,
      salePrice: 42000000,
      category: 'Rings',
      badge: 'Sale'
    },
    {
      id: 3,
      name: 'Sapphire Diamond Ring',
      image: '/img/gen-h-z7494549902353_00ffd8219daa849151c1d373420faa72.jpg',
      originalPrice: 45000000,
      salePrice: 35000000,
      category: 'Rings',
      badge: 'Sale'
    },
    {
      id: 4,
      name: 'Ruby Engagement Ring',
      image: '/img/gen-h-z7494549907330_56564a570653287f724ece468979f450.jpg',
      originalPrice: 55000000,
      salePrice: 45000000,
      category: 'Rings',
      badge: 'Sale'
    },
    {
      id: 5,
      name: 'Luxury Ruby Ring',
      image: '/img/gen-h-z7494549916616_9416f4a9e1f57ba800197cd442427c5a.jpg',
      originalPrice: 60000000,
      salePrice: 48000000,
      category: 'Rings',
      badge: 'Sale'
    }
  ];

  const visibleProducts = 4;
  const maxIndex = Math.max(0, products.length - visibleProducts);

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const toggleFavorite = (productId: number) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  return (
    <section className={`py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 ${className}`}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Discover The Ruby Jewellery</h2>
          <p className="text-gray-600 max-w-4xl mx-auto text-xl leading-relaxed mb-8">
            Explore our stunning collection of ruby jewelry, featuring exquisite designs that showcase the deep, 
            passionate red of these precious gemstones combined with brilliant diamonds
          </p>
          <Button variant="primary" size="md" className="bg-[#980404] hover:bg-[#7a0303] px-8 py-3">
            More Product
          </Button>
        </div>
        
        {/* Products Carousel */}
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

          {/* Products Grid */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out gap-6"
              style={{ transform: `translateX(-${currentIndex * 25}%)` }}
            >
              {products.map((product) => (
                <div 
                  key={product.id} 
                  className="flex-shrink-0 w-1/4 px-2"
                >
                  <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
                    {/* Sale Badge */}
                    {product.badge && (
                      <div className="absolute top-3 left-3 z-10 bg-[#980404] text-white px-3 py-1 rounded-md text-sm font-semibold">
                        {product.badge}
                      </div>
                    )}
                    
                    {/* Product Image */}
                    <div className="relative overflow-hidden">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      
                      {/* Favorite Button */}
                      <button
                        onClick={() => toggleFavorite(product.id)}
                        className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-200"
                      >
                        <svg 
                          className={`w-5 h-5 ${favorites.has(product.id) ? 'text-red-600 fill-current' : 'text-gray-400'}`}
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </button>
                    </div>
                    
                    {/* Product Info */}
                    <div className="p-4">
                      <p className="text-sm text-gray-500 mb-2">{product.category}</p>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">{product.name}</h3>
                      
                      {/* Price */}
                      <div className="flex items-center space-x-2 mb-4">
                        <span className="text-xl font-bold text-[#980404]">{formatPrice(product.salePrice)}</span>
                        <span className="text-sm text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                      </div>
                      
                      {/* Add to Cart Button */}
                      <Button 
                        variant="primary" 
                        size="sm" 
                        className="w-full bg-[#980404] hover:bg-[#7a0303]"
                      >
                        Add To Cart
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
