'use client';

import Link from 'next/link';
import { ArrowLeftIcon, ShoppingBagIcon, StarIcon, TagIcon } from '@heroicons/react/24/outline';
import { WalletButton } from '@/components';

// Datos de ejemplo de productos
const products = [
  {
    id: 1,
    name: 'Collar de Plata Tradicional',
    price: 45.00,
    currency: 'XLM',
    artisan: 'María Ixchel',
    community: 'Comunidad Maya Yucatán',
    image: '/api/placeholder/300/300',
    rating: 4.9,
    reviews: 23,
    category: 'Joyería',
    description: 'Collar artesanal de plata con diseños tradicionales mayas, hecho a mano por artesanas de la comunidad.',
    certified: true
  },
  {
    id: 2,
    name: 'Huipil Bordado a Mano',
    price: 120.00,
    currency: 'XLM',
    artisan: 'Rosa Tzutujil',
    community: 'San Juan Atitán',
    image: '/api/placeholder/300/300',
    rating: 5.0,
    reviews: 15,
    category: 'Textiles',
    description: 'Huipil tradicional con bordados florales, tejido en telar de cintura con técnicas ancestrales.',
    certified: true
  },
  {
    id: 3,
    name: 'Bolso de Palma Trenzada',
    price: 28.00,
    currency: 'XLM',
    artisan: 'Carmen Wayuu',
    community: 'La Guajira',
    image: '/api/placeholder/300/300',
    rating: 4.7,
    reviews: 31,
    category: 'Accesorios',
    description: 'Bolso tejido con fibras naturales de palma, diseños geométricos tradicionales wayuu.',
    certified: true
  },
  {
    id: 4,
    name: 'Cerámica Talavera',
    price: 65.00,
    currency: 'XLM',
    artisan: 'José Hernández',
    community: 'Puebla',
    image: '/api/placeholder/300/300',
    rating: 4.8,
    reviews: 19,
    category: 'Cerámica',
    description: 'Plato decorativo de cerámica Talavera con motivos florales pintados a mano.',
    certified: true
  },
  {
    id: 5,
    name: 'Máscara Ritual Zapoteca',
    price: 85.00,
    currency: 'XLM',
    artisan: 'Alberto Ruiz',
    community: 'Oaxaca',
    image: '/api/placeholder/300/300',
    rating: 4.9,
    reviews: 12,
    category: 'Arte',
    description: 'Máscara ceremonial tallada en madera de copal con pigmentos naturales.',
    certified: true
  },
  {
    id: 6,
    name: 'Reboso de Seda Natural',
    price: 95.00,
    currency: 'XLM',
    artisan: 'Esperanza López',
    community: 'Tenancingo',
    image: '/api/placeholder/300/300',
    rating: 5.0,
    reviews: 8,
    category: 'Textiles',
    description: 'Rebozo tejido en seda natural con técnicas tradicionales de ikat.',
    certified: true
  }
];

const categories = [
  'Todos', 'Textiles', 'Joyería', 'Cerámica', 'Accesorios', 'Arte'
];

export default function MarketplacePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo y navegación */}
            <div className="flex items-center">
              <Link 
                href="/"
                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors mr-6"
              >
                <ArrowLeftIcon className="w-5 h-5 mr-2" />
                Volver al Inicio
              </Link>
              
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold">
                  A
                </div>
                <span className="ml-2 text-lg font-bold text-gray-900">Marketplace</span>
              </div>
            </div>
            
            {/* Wallet Button */}
            <WalletButton />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <ShoppingBagIcon className="w-12 h-12 mr-4" />
            <h1 className="text-4xl md:text-5xl font-bold">
              Marketplace Artesanal
            </h1>
          </div>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Descubre productos únicos creados por artesanos de comunidades indígenas. 
            Cada compra apoya directamente a las familias artesanas.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    category === 'Todos' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            
            {/* Results count */}
            <div className="text-gray-600 text-sm">
              {products.length} productos encontrados
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                {/* Product Image */}
                <div className="relative h-64 bg-gradient-to-br from-gray-100 to-gray-200">
                  {/* Placeholder for image */}
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                    <div className="text-center">
                      <div className="text-6xl mb-2">🎨</div>
                      <div className="text-sm">Imagen del producto</div>
                    </div>
                  </div>
                  
                  {/* Certified Badge */}
                  {product.certified && (
                    <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center">
                      <div className="w-2 h-2 bg-green-300 rounded-full mr-2"></div>
                      Certificado
                    </div>
                  )}
                  
                  {/* Category Tag */}
                  <div className="absolute top-4 right-4 bg-white/90 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                    {product.category}
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  {/* Title and Price */}
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-bold text-gray-900 line-clamp-2">
                      {product.name}
                    </h3>
                    <div className="text-right ml-3">
                      <div className="text-xl font-bold text-blue-600">
                        {product.price} {product.currency}
                      </div>
                    </div>
                  </div>

                  {/* Artisan Info */}
                  <div className="mb-3">
                    <div className="text-sm font-medium text-gray-900">{product.artisan}</div>
                    <div className="text-xs text-gray-600">{product.community}</div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <StarIcon
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating) 
                              ? 'text-yellow-400 fill-current' 
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-gray-600">
                      {product.rating} ({product.reviews} reseñas)
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 text-sm">
                      Comprar Ahora
                    </button>
                    <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                      <TagIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-4">
            <div className="flex items-center justify-center mb-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold mr-2">
                A
              </div>
              <span className="text-lg font-bold">Artisan Marketplace</span>
            </div>
            <p className="text-gray-400">
              Conectando artesanos con el mundo a través de blockchain
            </p>
          </div>
          <div className="text-gray-500 text-sm">
            © 2024 Artisan Marketplace. Desarrollado con ❤️ en Stellar.
          </div>
        </div>
      </footer>
    </div>
  );
}
