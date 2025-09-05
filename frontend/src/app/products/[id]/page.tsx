'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowLeftIcon,
  UserIcon,
  StarIcon,
  ShoppingCartIcon,
  HeartIcon,
  ShareIcon,
  ShieldCheckIcon,
  ClockIcon,
  MapPinIcon
} from '@heroicons/react/24/outline';
import { WalletButton } from '@/components';

// Mock data - en producción vendrá de la blockchain
const mockProduct = {
  id: '1',
  name: 'Huipil Bordado Tradicional Maya',
  description: 'Hermoso huipil con bordados tradicionales mayas hechos completamente a mano. Cada diseño cuenta una historia ancestral transmitida de generación en generación. Los colores vibrantes y los patrones geométricos representan elementos de la naturaleza y la cosmovisión maya.',
  price: 150,
  artisan: 'María González Pérez',
  artisanWallet: 'GXXXXXXX...',
  community: 'San Juan Chamula, Chiapas',
  category: 'textiles',
  materials: 'Algodón 100% natural, hilo de seda, tintes naturales',
  technique: 'Bordado a mano en telar de cintura tradicional',
  timeToMake: '3-4 semanas',
  images: [
    '/api/placeholder/600/600',
    '/api/placeholder/600/600',
    '/api/placeholder/600/600'
  ],
  rating: 4.8,
  reviews: 12,
  totalSales: 45,
  isOwn: false,
  createdAt: '2024-01-15',
  authenticity: {
    blockchainId: 'ABC123XYZ789',
    verified: true,
    certificate: 'Certificado de Autenticidad Maya #2024-001'
  },
  artisanInfo: {
    experience: 'Más de 20 años',
    specialties: ['Textiles', 'Bordados tradicionales'],
    bio: 'Artesana maya especializada en textiles tradicionales. Aprendí el arte del bordado de mi abuela y ahora enseño a las nuevas generaciones.',
    totalProducts: 8,
    joinedDate: '2023-05-10'
  }
};

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(mockProduct);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showFullDescription, setShowFullDescription] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando producto...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Link 
                href="/products"
                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors mr-6"
              >
                <ArrowLeftIcon className="w-5 h-5 mr-2" />
                Volver a Productos
              </Link>
              
              <div className="hidden md:block">
                <h1 className="text-lg font-semibold text-gray-900 truncate max-w-md">
                  {product.name}
                </h1>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors">
                <ShareIcon className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-600 hover:text-red-500 transition-colors">
                <HeartIcon className="w-5 h-5" />
              </button>
              <WalletButton />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Galería de imágenes */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-white shadow-lg">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            {product.images.length > 1 && (
              <div className="flex space-x-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index ? 'border-blue-500' : 'border-gray-200'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Información del producto */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {product.name}
              </h1>
              
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  <StarIcon className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="text-lg font-semibold text-gray-900 ml-1">
                    {product.rating}
                  </span>
                  <span className="text-gray-600 ml-1">
                    ({product.reviews} reseñas)
                  </span>
                </div>
                <div className="text-sm text-gray-600">
                  {product.totalSales} vendidos
                </div>
              </div>

              <div className="text-4xl font-bold text-green-600 mb-4">
                {product.price} XLM
              </div>

              {/* Certificación blockchain */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <div className="flex items-center">
                  <ShieldCheckIcon className="w-6 h-6 text-green-600 mr-3" />
                  <div>
                    <h3 className="font-semibold text-green-900">Autenticidad Verificada</h3>
                    <p className="text-sm text-green-700">
                      {product.authenticity.certificate}
                    </p>
                    <p className="text-xs text-green-600 mt-1">
                      ID Blockchain: {product.authenticity.blockchainId}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Descripción */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Descripción</h3>
              <div className="text-gray-700 leading-relaxed">
                {showFullDescription ? (
                  <p>{product.description}</p>
                ) : (
                  <p>{product.description.substring(0, 200)}...</p>
                )}
                <button
                  onClick={() => setShowFullDescription(!showFullDescription)}
                  className="text-blue-600 hover:text-blue-700 font-medium mt-2"
                >
                  {showFullDescription ? 'Ver menos' : 'Ver más'}
                </button>
              </div>
            </div>

            {/* Detalles técnicos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border">
                <h4 className="font-semibold text-gray-900 mb-2">Materiales</h4>
                <p className="text-sm text-gray-700">{product.materials}</p>
              </div>
              <div className="bg-white rounded-lg p-4 border">
                <h4 className="font-semibold text-gray-900 mb-2">Técnica</h4>
                <p className="text-sm text-gray-700">{product.technique}</p>
              </div>
              <div className="bg-white rounded-lg p-4 border">
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                  <ClockIcon className="w-4 h-4 mr-2" />
                  Tiempo de elaboración
                </h4>
                <p className="text-sm text-gray-700">{product.timeToMake}</p>
              </div>
              <div className="bg-white rounded-lg p-4 border">
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                  <MapPinIcon className="w-4 h-4 mr-2" />
                  Origen
                </h4>
                <p className="text-sm text-gray-700">{product.community}</p>
              </div>
            </div>

            {/* Cantidad y compra */}
            <div className="bg-white rounded-2xl p-6 border shadow-lg">
              <div className="flex items-center space-x-4 mb-4">
                <label htmlFor="quantity" className="font-semibold text-gray-900">
                  Cantidad:
                </label>
                <select
                  id="quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {[1, 2, 3, 4, 5].map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-3">
                <button className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 rounded-lg font-semibold text-lg hover:from-green-700 hover:to-blue-700 transition-all transform hover:scale-105 flex items-center justify-center">
                  <ShoppingCartIcon className="w-6 h-6 mr-2" />
                  Comprar Ahora - {product.price * quantity} XLM
                </button>
                
                <button className="w-full border-2 border-blue-600 text-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                  Agregar al Carrito
                </button>
              </div>

              <div className="mt-4 text-center">
                <p className="text-sm text-gray-600">
                  🚚 Envío gratis a todo México
                </p>
                <p className="text-sm text-gray-600">
                  🔒 Pago seguro con Stellar
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Información del artesano */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Conoce al Artesano</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <div className="flex items-start space-x-4 mb-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <UserIcon className="w-8 h-8 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900">{product.artisan}</h3>
                  <p className="text-gray-600 mb-2">{product.community}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>⭐ {product.rating} calificación</span>
                    <span>📦 {product.artisanInfo.totalProducts} productos</span>
                    <span>🗓️ Desde {new Date(product.artisanInfo.joinedDate).getFullYear()}</span>
                  </div>
                </div>
              </div>
              
              <p className="text-gray-700 leading-relaxed mb-4">
                {product.artisanInfo.bio}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {product.artisanInfo.specialties.map((specialty, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Experiencia</h4>
                <p className="text-gray-700">{product.artisanInfo.experience}</p>
              </div>
              
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Ver más productos
              </button>
              
              <button className="w-full border border-gray-300 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                Contactar artesano
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
