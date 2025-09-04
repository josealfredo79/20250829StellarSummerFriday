"use client";

import { Toaster } from 'sonner';
import { WalletConnector, WalletInitializer, SessionValidator, SessionExpiredNotification } from '@/components';
import { NoSSR, HydrationSuppressionWrapper } from '@/components/NoSSR';
import ProducerForm from '@/components/ProducerForm';

export default function ArtisanPage() {
  return (
    <NoSSR fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando Artisan Marketplace...</p>
        </div>
      </div>
    }>
      <HydrationSuppressionWrapper className="min-h-screen bg-gray-50">
        <WalletInitializer />
        <SessionValidator />
        <SessionExpiredNotification />

        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <h1 className="text-2xl font-bold text-gray-900">Artisan Marketplace</h1>
            <p className="text-gray-600 text-sm">Registra productores y gestiona productos sobre Stellar Soroban (Testnet)</p>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          <WalletConnector />
          <ProducerForm />
        </main>

        <Toaster position="top-right" />
      </HydrationSuppressionWrapper>
    </NoSSR>
  );
}
