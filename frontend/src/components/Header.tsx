'use client';

import Link from 'next/link';
import WalletConnector from './WalletConnector';

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="font-bold text-xl text-gray-900">
              Artisan Marketplace
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link 
              href="/products" 
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Productos
            </Link>
            <Link 
              href="/marketplace" 
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Marketplace
            </Link>
            <Link 
              href="/products/register" 
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Registrar
            </Link>
            <Link 
              href="/artisan" 
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              CRUD
            </Link>
          </nav>

          {/* Wallet Connector */}
          <WalletConnector size="sm" />
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden pb-4">
          <nav className="flex flex-wrap gap-4">
            <Link 
              href="/products" 
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Productos
            </Link>
            <Link 
              href="/marketplace" 
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Marketplace
            </Link>
            <Link 
              href="/products/register" 
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Registrar
            </Link>
            <Link 
              href="/artisan" 
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              CRUD
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
