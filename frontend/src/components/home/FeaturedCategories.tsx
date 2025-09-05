'use client';

import Link from 'next/link';

const categories = [
  {
    id: 'ceramica',
    name: 'Cerámica',
    emoji: '🏺',
    count: '45+',
    color: 'from-orange-400 to-orange-600',
    bgColor: 'bg-orange-50',
    href: '/marketplace?category=ceramica'
  },
  {
    id: 'textiles',
    name: 'Textiles',
    emoji: '🧵',
    count: '78+',
    color: 'from-pink-400 to-pink-600',
    bgColor: 'bg-pink-50',
    href: '/marketplace?category=textiles'
  },
  {
    id: 'joyeria',
    name: 'Joyería',
    emoji: '💎',
    count: '32+',
    color: 'from-purple-400 to-purple-600',
    bgColor: 'bg-purple-50',
    href: '/marketplace?category=joyeria'
  },
  {
    id: 'arte',
    name: 'Arte',
    emoji: '🖼️',
    count: '67+',
    color: 'from-blue-400 to-blue-600',
    bgColor: 'bg-blue-50',
    href: '/marketplace?category=arte'
  },
  {
    id: 'cosmetica',
    name: 'Cosmética',
    emoji: '🧴',
    count: '23+',
    color: 'from-green-400 to-green-600',
    bgColor: 'bg-green-50',
    href: '/marketplace?category=cosmetica'
  },
  {
    id: 'alimentos',
    name: 'Alimentos',
    emoji: '🍯',
    count: '56+',
    color: 'from-yellow-400 to-yellow-600',
    bgColor: 'bg-yellow-50',
    href: '/marketplace?category=alimentos'
  },
  {
    id: 'hogar',
    name: 'Hogar',
    emoji: '🏠',
    count: '89+',
    color: 'from-indigo-400 to-indigo-600',
    bgColor: 'bg-indigo-50',
    href: '/marketplace?category=hogar'
  },
  {
    id: 'otros',
    name: 'Otros',
    emoji: '🔧',
    count: '34+',
    color: 'from-gray-400 to-gray-600',
    bgColor: 'bg-gray-50',
    href: '/marketplace?category=otros'
  }
];

export default function FeaturedCategories() {
  return (
    <div className="text-center">
      {/* Header */}
      <div className="mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Categorías Populares
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Explora nuestra amplia selección de productos artesanales organizados por categorías
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 md:gap-6">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={category.href}
            className="group block"
          >
            <div className={`
              relative overflow-hidden rounded-2xl ${category.bgColor} 
              border border-gray-200 p-4 md:p-6 h-full transition-all duration-300 
              transform hover:scale-105 hover:shadow-lg group-hover:border-gray-300
            `}>
              {/* Background gradient effect */}
              <div className={`
                absolute inset-0 bg-gradient-to-br ${category.color} 
                opacity-0 group-hover:opacity-10 transition-opacity duration-300
              `} />
              
              {/* Content */}
              <div className="relative z-10 text-center">
                {/* Emoji Icon */}
                <div className="text-4xl md:text-5xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {category.emoji}
                </div>
                
                {/* Category Name */}
                <h3 className="font-semibold text-gray-900 mb-2 text-sm md:text-base group-hover:text-gray-800 transition-colors">
                  {category.name}
                </h3>
                
                {/* Product Count */}
                <div className={`
                  inline-flex items-center px-2 py-1 bg-gradient-to-r ${category.color} 
                  text-white text-xs font-medium rounded-full
                  group-hover:shadow-sm transition-all duration-300
                `}>
                  {category.count} productos
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-12 h-12 bg-white opacity-10 rounded-full -mr-6 -mt-6 group-hover:scale-125 transition-transform duration-500" />
            </div>
          </Link>
        ))}
      </div>

      {/* View All Button */}
      <div className="mt-12">
        <Link
          href="/marketplace"
          className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          <span>Ver Todas las Categorías</span>
          <svg 
            className="w-5 h-5 ml-2" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
