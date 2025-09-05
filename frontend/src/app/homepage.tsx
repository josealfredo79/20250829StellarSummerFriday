import dynamic from 'next/dynamic';
import HeroSection from '@/components/home/HeroSection';
import NavigationCards from '@/components/home/NavigationCards';
import FeaturedCategories from '@/components/home/FeaturedCategories';
import StatsSection from '@/components/home/StatsSection';
import HowItWorks from '@/components/home/HowItWorks';

const WalletConnection = dynamic(() => import('@/components/WalletConnector'), {
  ssr: false,
});

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header con Wallet Connection */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SA</span>
              </div>
              <span className="text-xl font-bold text-gray-900">
                Stellar Artisan
              </span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#marketplace" className="text-gray-600 hover:text-blue-600 transition-colors">
                Marketplace
              </a>
              <a href="#artisans" className="text-gray-600 hover:text-blue-600 transition-colors">
                Artesanos
              </a>
              <a href="#about" className="text-gray-600 hover:text-blue-600 transition-colors">
                Acerca de
              </a>
            </nav>

            {/* Wallet Connection */}
            <div className="flex items-center space-x-4">
              <select className="text-sm border-none bg-transparent text-gray-600">
                <option>🇪🇸 ES</option>
                <option>🇺🇸 EN</option>
              </select>
              <WalletConnection />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <HeroSection />

        {/* Navigation Cards */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <NavigationCards />
          </div>
        </section>

        {/* Featured Categories */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FeaturedCategories />
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <StatsSection />
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <HowItWorks />
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">SA</span>
                  </div>
                  <span className="text-xl font-bold">Stellar Artisan</span>
                </div>
                <p className="text-gray-400 text-sm">
                  Conectando artesanos con compradores a través de blockchain
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-4">Marketplace</h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li><a href="#" className="hover:text-white transition-colors">Explorar productos</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Categorías</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Artesanos</a></li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold mb-4">Para Artesanos</h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li><a href="#" className="hover:text-white transition-colors">Registrarse</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Panel de control</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Guías</a></li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold mb-4">Tecnología</h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li><a href="#" className="hover:text-white transition-colors">Stellar Blockchain</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Smart Contracts</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Documentación</a></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
              <p>&copy; 2025 Stellar Artisan Marketplace. Desarrollado con ❤️ para la comunidad artesanal.</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
