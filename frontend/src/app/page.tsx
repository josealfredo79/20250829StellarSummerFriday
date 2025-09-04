'use client';

import { Toaster } from 'sonner';
import { WalletConnector, RecordList, WalletInitializer, SessionValidator, SessionExpiredNotification } from '@/components';
import BlockchainModeToggle from '@/components/BlockchainModeToggle';
import { NoSSR, HydrationSuppressionWrapper } from '@/components/NoSSR';
import { useSuppressionHydration } from '@/hooks/useSuppressionHydration';
import Link from 'next/link';

export default function Home() {
    // const [isMounted, setIsMounted] = useState(false);

  return (
    <NoSSR fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando aplicación...</p>
        </div>
      </div>
    }>
      <HydrationSuppressionWrapper className="min-h-screen bg-gray-50">
        {/* Inicializador de Wallet */}
        <WalletInitializer />
        
        {/* Validador de Sesión */}
        <SessionValidator />
        
        {/* Notificación de Sesión Expirada */}
        <SessionExpiredNotification />
        
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Stellar CRUD Blockchain</h1>
                <p className="text-gray-600 text-sm">🚀 Gestiona registros en la blockchain Stellar Soroban - Real Blockchain Integration</p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                Soroban Testnet
              </div>
            </div>
          </div>
        </div>
      </header>

    {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Wallet Connection */}
          <WalletConnector />
          
          {/* Blockchain Mode Toggle */}
          <BlockchainModeToggle />
          
          {/* Records Management (CRUD) */}
          <RecordList />

          {/* Enlace a la dApp Artisan Marketplace */}
          <div className="mt-8">
            <Link href="/artisan" className="text-blue-600 hover:underline">
              Ir al Artisan Marketplace →
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500 text-sm">
            <p>Aplicación CRUD en Stellar Soroban • Ajusta el contrato en la página del Marketplace (/artisan)</p>
          </div>
        </div>
      </footer>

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
