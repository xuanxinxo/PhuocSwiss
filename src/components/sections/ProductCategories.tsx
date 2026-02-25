import React from 'react';
import Button from '../common/Button';

interface Category {
  id: number;
  name: string;
  image: string;
  description?: string;
}

interface ProductCategoriesProps {
  className?: string;
}

export default function ProductCategories({ className = '' }: ProductCategoriesProps) {
  const categories: Category[] = [
    {
      id: 1,
      name: 'Rings',
      image: '/img/gen-h-z7494549702226_ba01539ffed5ebe67e8fa7479bb2451f.jpg',
      description: 'Elegant rings for every occasion'
    },
    {
      id: 2,
      name: 'Couple Rings',
      image: '/img/gen-h-z7494549716763_9738acad079dba58120bda29e845637a.jpg',
      description: 'Perfect symbol of love'
    },
    {
      id: 3,
      name: 'Earrings',
      image: '/img/gen-n-z7494549708483_eb18379d6233e644775ae894df3e836a.jpg',
      description: 'Beautiful earrings collection'
    }
  ];

  return (
    <section className={`py-16 px-4 sm:px-6 lg:px-8 bg-white ${className}`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Categories</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Explore our exquisite collection of fine jewelry
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <div key={category.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-4 group-hover:shadow-xl transition-shadow duration-300">
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="text-center">
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">{category.name}</h3>
                {category.description && (
                  <p className="text-gray-600 mb-4">{category.description}</p>
                )}
                <Button variant="outline" size="md" className="border-red-600 text-red-600 hover:bg-red-50">
                  Check More Product
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
