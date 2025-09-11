'use client';

import { useState, useEffect } from 'react';
import { useWalletStore } from '@/store/wallet';
import { SorobanContractService } from '@/services/sorobanContract';
import Link from 'next/link';
import { 
  PlusIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  UserIcon,
  StarIcon
} from '@heroicons/react/24/outline';
import { WalletButton } from '@/components';



const categories = [
  { id: 'all', name: 'Todos', icon: '🎨' },
  { id: 'textiles', name: 'Textiles', icon: '🧵' },
  { id: 'ceramica', name: 'Cerámica', icon: '🏺' },
  { id: 'joyeria', name: 'Joyería', icon: '💎' },
  { id: 'madera', name: 'Madera', icon: '🪵' },
  { id: 'cuero', name: 'Cuero', icon: '👜' },
  { id: 'fibras', name: 'Fibras', icon: '🧺' }
];

export default function ProductsPage() {
  const { publicKey } = useWalletStore();
  const [products, setProducts] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const loadFromChain = async () => {
    if (!publicKey) return;
    setLoading(true);
    const service = new SorobanContractService();
    try {
      const records = await service.readRecords(publicKey);
      console.log('🔎 [DAPP] Productos recibidos de blockchain:', records);
      const mapped = records.map((r) => ({
        id: r.id ?? r.created_at ?? String(Math.random()),
        name: r.name,
        description: r.description,
        price: r.value,
        artisan: r.owner,
        artisanWallet: r.owner,
        community: '',
        category: '',
        materials: '',
        technique: '',
        images: ['/api/placeholder/300/300'],
        rating: 5,
        reviews: 0,
        isOwn: r.owner === publicKey
      }));
      setProducts(mapped);
    } catch (e) {
      console.error('❌ [DAPP] Error leyendo productos de blockchain:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!publicKey) return;
    loadFromChain();
    const interval = setInterval(() => {
      loadFromChain();
    }, 15000); // actualizar cada 15s
    return () => clearInterval(interval);
  }, [publicKey]);

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.artisan.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.community.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleDeleteProduct = (productId: string) => {
    setProducts(products.filter(p => p.id !== productId));
    setDeleteConfirm(null);
  };

  const isOwner = (product: any) => {
    return publicKey && product.artisanWallet === publicKey;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                  P
                </div>
                <div className="ml-3">
                  <h1 className="text-2xl font-bold text-gray-900">Productos Artesanales</h1>
                  <p className="text-sm text-gray-600">Descubre arte tradicional auténtico</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link
                href="/products/register"
                className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg font-semibold hover:from-green-700 hover:to-blue-700 transition-all transform hover:scale-105"
              >
                <PlusIcon className="w-5 h-5 mr-2" />
                Registrar Producto
              </Link>
              <WalletButton />
            </div>
          </div>
        </div>
      </header>

      {/* Filtros y búsqueda */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            {/* Búsqueda */}
            <div className="relative flex-1 max-w-md">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar productos, artesanos o comunidades..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Filtros de categoría */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden flex items-center px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <FunnelIcon className="w-5 h-5 mr-2" />
                Filtros
              </button>
              
              <div className={`${showFilters ? 'flex' : 'hidden lg:flex'} flex-wrap gap-2`}>
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center px-4 py-2 rounded-full font-medium transition-all ${
                      selectedCategory === category.id
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <span className="mr-2">{category.icon}</span>
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid de productos */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">🔍</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No se encontraron productos</h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || selectedCategory !== 'all' 
                ? 'Intenta cambiar los filtros de búsqueda'
                : 'Aún no hay productos registrados'
              }
            </p>
            <Link
              href="/products/register"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg font-semibold hover:from-green-700 hover:to-blue-700 transition-all"
            >
              <PlusIcon className="w-5 h-5 mr-2" />
              Registrar Primer Producto
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Imagen del producto */}
                <div className="relative">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  
                  {/* Badge de "Mi Producto" */}
                  {isOwner(product) && (
                    <div className="absolute top-3 left-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                      Mi Producto
                    </div>
                  )}

                  {/* Acciones rápidas */}
                  <div className="absolute top-3 right-3 flex space-x-1">
                    {isOwner(product) ? (
                      <>
                        <Link
                          href={`/products/${product.id}/edit`}
                          className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
                        >
                          <PencilIcon className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => setDeleteConfirm(product.id)}
                          className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                        >
                          <TrashIcon className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <Link
                        href={`/products/${product.id}`}
                        className="w-8 h-8 bg-gray-500 text-white rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
                      >
                        <EyeIcon className="w-4 h-4" />
                      </Link>
                    )}
                  </div>
                </div>

                {/* Información del producto */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                      {product.name}
                    </h3>
                    <div className="text-lg font-bold text-green-600 ml-2">
                      {product.price} XLM
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Info del artesano */}
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                      <UserIcon className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {product.artisan}
                      </p>
                      <p className="text-xs text-gray-600 truncate">
                        {product.community}
                      </p>
                    </div>
                  </div>

                  {/* Rating y reviews */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <StarIcon className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium text-gray-700 ml-1">
                        {product.rating}
                      </span>
                      <span className="text-sm text-gray-500 ml-1">
                        ({product.reviews})
                      </span>
                    </div>
                    <div className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                      {categories.find(c => c.id === product.category)?.name}
                    </div>
                  </div>

                  {/* Botón de acción */}
                  {isOwner(product) ? (
                    <div className="flex space-x-2">
                      <Link
                        href={`/products/${product.id}/edit`}
                        className="flex-1 bg-blue-600 text-white text-center py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                      >
                        Editar
                      </Link>
                      <Link
                        href={`/products/${product.id}`}
                        className="flex-1 bg-gray-100 text-gray-700 text-center py-2 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                      >
                        Ver
                      </Link>
                    </div>
                  ) : (
                    <Link
                      href={`/products/${product.id}`}
                      className="block w-full bg-gradient-to-r from-green-600 to-blue-600 text-white text-center py-2 rounded-lg font-semibold hover:from-green-700 hover:to-blue-700 transition-all"
                    >
                      Ver Detalles
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal de confirmación de eliminación */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrashIcon className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                ¿Eliminar producto?
              </h3>
              <p className="text-gray-600">
                Esta acción no se puede deshacer. El producto será eliminado permanentemente de la blockchain.
              </p>
            </div>
            
            <div className="flex space-x-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={() => handleDeleteProduct(deleteConfirm)}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
