'use client';

import Link from 'next/link';
import { 
  ArrowLeftIcon, 
  InformationCircleIcon, 
  ShieldCheckIcon,
  CurrencyDollarIcon,
  GlobeAltIcon,
  UserGroupIcon,
  CheckCircleIcon,
  StarIcon
} from '@heroicons/react/24/outline';
import { WalletButton } from '@/components';

export default function AboutPage() {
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
                <span className="ml-2 text-lg font-bold text-gray-900">Información</span>
              </div>
            </div>
            
            {/* Wallet Button */}
            <WalletButton />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <InformationCircleIcon className="w-16 h-16 mr-4" />
            <h1 className="text-4xl md:text-6xl font-bold">
              Sobre Artisan Marketplace
            </h1>
          </div>
          <p className="text-xl text-blue-100 max-w-4xl mx-auto">
            La primera plataforma blockchain que conecta artesanos indígenas con compradores globales, 
            preservando tradiciones culturales y garantizando comercio justo.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nuestra Misión
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Empoderar a las comunidades artesanas indígenas a través de la tecnología blockchain, 
              preservando sus tradiciones culturales y asegurando un comercio justo y transparente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <UserGroupIcon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Preservación Cultural</h3>
              <p className="text-gray-600">
                Mantenemos vivas las tradiciones artesanales ancestrales, 
                documentando técnicas y conocimientos en blockchain.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CurrencyDollarIcon className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Comercio Justo</h3>
              <p className="text-gray-600">
                Los artesanos reciben regalías directas por cada venta, 
                eliminando intermediarios y maximizando sus beneficios.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <GlobeAltIcon className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Alcance Global</h3>
              <p className="text-gray-600">
                Conectamos artesanos locales con compradores de todo el mundo 
                a través de la red Stellar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Cómo Funciona la Tecnología
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Utilizamos contratos inteligentes en Stellar para garantizar transparencia, 
              autenticidad y pagos seguros.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Steps */}
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                  <span className="text-blue-600 font-bold text-xl">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Registro de Artesano</h3>
                  <p className="text-gray-600">
                    Los artesanos se registran en la plataforma con verificación de identidad 
                    y autenticación de su comunidad de origen.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                  <span className="text-purple-600 font-bold text-xl">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Certificación Blockchain</h3>
                  <p className="text-gray-600">
                    Cada producto recibe un certificado único en blockchain que garantiza 
                    su autenticidad y procedencia cultural.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                  <span className="text-green-600 font-bold text-xl">3</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Transacciones Seguras</h3>
                  <p className="text-gray-600">
                    Los contratos inteligentes automatizan los pagos, garantizando que 
                    los artesanos reciban su parte justa inmediatamente.
                  </p>
                </div>
              </div>
            </div>

            {/* Right side - Benefits */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Beneficios de Blockchain</h3>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <ShieldCheckIcon className="w-6 h-6 text-green-600 mr-3" />
                  <span className="text-gray-700">Autenticidad verificable</span>
                </div>
                
                <div className="flex items-center">
                  <CheckCircleIcon className="w-6 h-6 text-blue-600 mr-3" />
                  <span className="text-gray-700">Transacciones transparentes</span>
                </div>
                
                <div className="flex items-center">
                  <CurrencyDollarIcon className="w-6 h-6 text-purple-600 mr-3" />
                  <span className="text-gray-700">Pagos instantáneos y seguros</span>
                </div>
                
                <div className="flex items-center">
                  <GlobeAltIcon className="w-6 h-6 text-amber-600 mr-3" />
                  <span className="text-gray-700">Acceso a mercados globales</span>
                </div>
                
                <div className="flex items-center">
                  <UserGroupIcon className="w-6 h-6 text-red-600 mr-3" />
                  <span className="text-gray-700">Preservación cultural digital</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nuestro Impacto
            </h2>
            <p className="text-lg text-gray-600">
              Números que reflejan nuestro compromiso con las comunidades artesanas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="text-3xl font-bold text-blue-600 mb-2">234</div>
              <div className="text-gray-600">Productos Certificados</div>
            </div>
            
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="text-3xl font-bold text-green-600 mb-2">67</div>
              <div className="text-gray-600">Artesanos Verificados</div>
            </div>
            
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="text-3xl font-bold text-purple-600 mb-2">15</div>
              <div className="text-gray-600">Comunidades Indígenas</div>
            </div>
            
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="text-3xl font-bold text-amber-600 mb-2">189</div>
              <div className="text-gray-600">Certificados Emitidos</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            ¿Listo para Formar Parte?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Únete a nuestra comunidad y ayuda a preservar las tradiciones artesanales 
            mientras apoyas el comercio justo.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/marketplace"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Explorar Productos
            </Link>
            
            <Link 
              href="/products/register"
              className="inline-flex items-center px-8 py-4 bg-white/10 text-white font-semibold rounded-xl border border-white/30 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
            >
              Convertirse en Artesano
            </Link>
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
              Preservando tradiciones, construyendo futuro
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
