'use client';

import { Toaster } from 'sonner';
import { WalletConnector, RecordList, WalletInitializer, SessionValidator, SessionExpiredNotification } from '@/components';
import BlockchainModeToggle from '@/components/BlockchainModeToggle';
import { NoSSR, HydrationSuppressionWrapper } from '@/components/NoSSR';
import { useSuppressionHydration } from '@/hooks/useSuppressionHydration';
import Link from 'next/link';
import { useState } from 'react';

// Importar componentes de la nueva homepage
import HeroSection from '@/components/home/HeroSection';
import NavigationCards from '@/components/home/NavigationCards';
import FeaturedCategories from '@/components/home/FeaturedCategories';
import StatsSection from '@/components/home/StatsSection';
import HowItWorks from '@/components/home/HowItWorks';
import WalletButton from '@/components/WalletButton';
import WalletConnectionModal from '@/components/WalletConnectionModal';

export default function Home() {
  const [showWalletModal, setShowWalletModal] = useState(false);

  return (
    <NoSSR fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando aplicación...</p>
        </div>
      </div>
    }>
      <HydrationSuppressionWrapper>
        {/* Nueva Homepage del Marketplace */}
        <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
          {/* Navigation Header */}
          <header className="border-b border-white/10 bg-white/5 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center py-4">
                {/* Logo */}
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                    A
                  </div>
                  <span className="ml-3 text-xl font-bold text-white">Artisan Marketplace</span>
                </div>
                
                {/* Navigation */}
                <nav className="hidden md:flex space-x-8">
                  <a href="#" className="text-white hover:text-blue-300 transition-colors">Inicio</a>
                  <Link href="/products" className="text-white hover:text-blue-300 transition-colors">Productos</Link>
                  <Link href="/marketplace" className="text-white hover:text-blue-300 transition-colors">Marketplace</Link>
                  <Link href="/products/register" className="text-white hover:text-blue-300 transition-colors">Artesanos</Link>
                  <Link href="/about" className="text-white hover:text-blue-300 transition-colors">Cómo Funciona</Link>
                  <Link href="/artisan" className="text-blue-300 hover:text-white transition-colors">CRUD Blockchain</Link>
                </nav>
                
                {/* CTA Button */}
                <WalletButton 
                  onWalletConnect={() => setShowWalletModal(true)}
                  className="hidden sm:flex"
                />
                
                {/* Mobile menu button - solo visible en móvil */}
                <button 
                  onClick={() => setShowWalletModal(true)}
                  className="sm:hidden bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300"
                >
                  💰
                </button>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main>
            {/* Hero Section */}
            <section className="py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <HeroSection />
              </div>
            </section>

            {/* Navigation Cards */}
            <section className="py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <NavigationCards />
              </div>
            </section>

            {/* Featured Categories */}
            <section className="py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FeaturedCategories />
              </div>
            </section>

            {/* Stats Section */}
            <section className="py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <StatsSection />
              </div>
            </section>

            {/* How It Works */}
            <section className="py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <HowItWorks />
              </div>
            </section>
          </main>

          {/* Footer */}
          <footer className="border-t border-white/10 bg-white/5 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Company Info */}
                <div className="col-span-1 md:col-span-2">
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold">
                      A
                    </div>
                    <span className="ml-2 text-lg font-bold text-white">Artisan Marketplace</span>
                  </div>
                  <p className="text-blue-100 mb-4 max-w-md">
                    Conectando artesanos con el mundo a través de la tecnología blockchain de Stellar. 
                    Comercio seguro, transparente y global.
                  </p>
                  <div className="flex space-x-4">
                    <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors cursor-pointer">
                      📧
                    </div>
                    <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors cursor-pointer">
                      🐦
                    </div>
                    <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors cursor-pointer">
                      📱
                    </div>
                  </div>
                </div>
                
                {/* Quick Links */}
                <div>
                  <h3 className="text-white font-semibold mb-4">Enlaces Rápidos</h3>
                  <ul className="space-y-2">
                    <li><a href="#" className="text-blue-100 hover:text-white transition-colors">Sobre Nosotros</a></li>
                    <li><a href="#" className="text-blue-100 hover:text-white transition-colors">Términos de Uso</a></li>
                    <li><a href="#" className="text-blue-100 hover:text-white transition-colors">Política de Privacidad</a></li>
                    <li><a href="#" className="text-blue-100 hover:text-white transition-colors">FAQ</a></li>
                  </ul>
                </div>
                
                {/* Support */}
                <div>
                  <h3 className="text-white font-semibold mb-4">Soporte</h3>
                  <ul className="space-y-2">
                    <li><a href="#" className="text-blue-100 hover:text-white transition-colors">Centro de Ayuda</a></li>
                    <li><a href="#" className="text-blue-100 hover:text-white transition-colors">Contacto</a></li>
                    <li><a href="#" className="text-blue-100 hover:text-white transition-colors">Documentación API</a></li>
                    <li><a href="#" className="text-blue-100 hover:text-white transition-colors">Status</a></li>
                  </ul>
                </div>
              </div>
              
              <div className="border-t border-white/10 mt-8 pt-8 text-center text-blue-100">
                <p>&copy; 2024 Artisan Marketplace. Desarrollado con ❤️ en Stellar.</p>
              </div>
            </div>
          </footer>
        </div>

        {/* Inicializador de Wallet para compatibilidad */}
        <WalletInitializer />
        <SessionValidator />
        <SessionExpiredNotification />

        {/* Wallet Connection Modal */}
        <WalletConnectionModal 
          isOpen={showWalletModal}
          onClose={() => setShowWalletModal(false)}
          onSuccess={() => {
            // Aquí puedes redirigir o actualizar el estado
            console.log('Wallet conectada exitosamente');
          }}
        />

        {/* Toast Notifications */}
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: 'white',
              border: '1px solid #e5e7eb',
            },
          }}
        />
      </HydrationSuppressionWrapper>
    </NoSSR>
  );
}
