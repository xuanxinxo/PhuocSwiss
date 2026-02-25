'use client';
import React from 'react';
import Button from '../common/Button';

interface BusinessInfoProps {
  className?: string;
}

export default function BusinessInfo({ className = '' }: BusinessInfoProps) {
  return (
    <section className={`py-16 px-4 sm:px-6 lg:px-8 bg-white ${className}`}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Get the best diamonds for your business
            </h2>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Our expert team of gemologists and jewelry designers work tirelessly to source the finest diamonds 
              and create stunning pieces that exceed expectations. With decades of experience in the industry, 
              we understand what makes a diamond truly exceptional.
            </p>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Whether you're looking for investment-grade diamonds or custom jewelry designs, 
              our commitment to quality and craftsmanship ensures that every piece meets the highest standards.
            </p>
            
            <Button variant="primary" size="md" className="bg-[#980404] hover:bg-[#7a0303] px-8 py-3">
              More Product
            </Button>
          </div>
          
          {/* Images */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img 
                src="/img/gen-n-z7494549708483_eb18379d6233e644775ae894df3e836a.jpg" 
                alt="Earrings Collection" 
                className="w-full h-64 object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              />
              <img 
                src="/img/gen-h-z7494549721706_27ff0519ebdebd5affb12dadc2328df3.jpg" 
                alt="Diamond Ring" 
                className="w-full h-48 object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              />
            </div>
            <div className="space-y-4 mt-8">
              <img 
                src="/img/gen-h-z7494549758626_7448216d39ef32fa73a4d1f1fefc9103.jpg" 
                alt="Hand with Ring" 
                className="w-full h-48 object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              />
              <img 
                src="/img/gen-h-z7494549883981_688890d969f18ca7a1f882988bbbde69.jpg" 
                alt="Luxury Jewelry" 
                className="w-full h-64 object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
