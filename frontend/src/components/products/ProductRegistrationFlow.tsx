'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useWalletStore } from '@/store';
import { useNotifications } from '@/hooks';
import ProductRegistrationWelcome from './ProductRegistrationWelcome';
import ProductRegistrationWizard from './ProductRegistrationWizard';
import WalletConnectionModal from '../WalletConnectionModal';

interface ProductRegistrationData {
  artesano: {
    nombre: string;
    comunidad: string;
    tipoArtesania: string[];
    experiencia: number;
    historia?: string;
  };
  producto: {
    fotos: File[];
    nombre: string;
    descripcion: string;
    precio: number;
    moneda: string;
    tiempoElaboracion: string;
    materiales: string[];
    tecnica: string;
  };
}

interface ProductRegistrationFlowProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

export default function ProductRegistrationFlow({ onSuccess, onCancel }: ProductRegistrationFlowProps) {
  const [currentView, setCurrentView] = useState<'welcome' | 'wallet-check' | 'wizard' | 'success'>('welcome');
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [registrationData, setRegistrationData] = useState<ProductRegistrationData | null>(null);
  
  const { isConnected: walletConnected } = useWalletStore();
  const { showSuccess, showError } = useNotifications();
  const router = useRouter();

  const handleStart = () => {
    if (!walletConnected) {
      setShowWalletModal(true);
    } else {
      setCurrentView('wizard');
    }
  };

  const handleWalletConnected = () => {
    setShowWalletModal(false);
    setCurrentView('wizard');
    showSuccess('¡Wallet conectada! Ahora puedes registrar tu producto');
  };

  const handleRegistrationComplete = async (data: ProductRegistrationData) => {
    try {
      setRegistrationData(data);
      
      // Aquí se integraría con el smart contract
      // Por ahora simulamos el proceso
      showSuccess('¡Producto registrado exitosamente en la blockchain!');
      
      setCurrentView('success');
      
      // Opcional: redirigir después de un tiempo
      setTimeout(() => {
        onSuccess?.();
        router.push('/marketplace');
      }, 3000);
      
    } catch (error) {
      console.error('Error registrando producto:', error);
      showError('Error al registrar el producto. Por favor intenta de nuevo.');
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      router.back();
    }
  };

  if (currentView === 'welcome') {
    return (
      <div>
        <ProductRegistrationWelcome onStart={handleStart} />
        
        {/* Wallet Connection Modal */}
        <WalletConnectionModal 
          isOpen={showWalletModal}
          onClose={() => setShowWalletModal(false)}
          onSuccess={handleWalletConnected}
        />
      </div>
    );
  }

  if (currentView === 'wizard') {
    return (
      <ProductRegistrationWizard
        onComplete={handleRegistrationComplete}
        onCancel={handleCancel}
      />
    );
  }

  if (currentView === 'success') {
    return (
      <SuccessView 
        data={registrationData!}
        onContinue={() => {
          onSuccess?.();
          router.push('/marketplace');
        }}
      />
    );
  }

  return null;
}

// Componente de éxito
function SuccessView({ data, onContinue }: { data: ProductRegistrationData; onContinue: () => void }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center">
        {/* Animación de éxito */}
        <div className="mb-8">
          <div className="w-24 h-24 mx-auto bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-2xl animate-pulse">
            <span className="text-4xl text-white">✅</span>
          </div>
        </div>

        {/* Mensaje principal */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          ¡Felicidades!
        </h1>
        
        <p className="text-lg text-gray-700 mb-2">
          Tu producto <strong>"{data.producto.nombre}"</strong> ha sido registrado exitosamente
        </p>
        
        <p className="text-gray-600 mb-8">
          Ya está disponible en el marketplace global
        </p>

        {/* Estadísticas del registro */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-white/80 rounded-xl p-4 shadow-lg">
            <div className="text-2xl font-bold text-green-600">
              {data.producto.fotos.length}
            </div>
            <div className="text-sm text-gray-600">Fotos subidas</div>
          </div>
          
          <div className="bg-white/80 rounded-xl p-4 shadow-lg">
            <div className="text-2xl font-bold text-green-600">
              {data.producto.materiales.length}
            </div>
            <div className="text-sm text-gray-600">Materiales</div>
          </div>
        </div>

        {/* Próximos pasos */}
        <div className="bg-white/90 rounded-xl p-6 mb-8 text-left">
          <h3 className="font-semibold text-gray-900 mb-4">📋 Próximos pasos:</h3>
          <div className="space-y-3 text-sm text-gray-700">
            <div className="flex items-center">
              <span className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600 mr-3 text-xs">✓</span>
              Producto registrado en blockchain
            </div>
            <div className="flex items-center">
              <span className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mr-3 text-xs">2</span>
              Espera pedidos de compradores
            </div>
            <div className="flex items-center">
              <span className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mr-3 text-xs">3</span>
              Prepara y envía tu producto
            </div>
            <div className="flex items-center">
              <span className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mr-3 text-xs">4</span>
              Recibe tu pago automáticamente
            </div>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="space-y-4">
          <button
            onClick={onContinue}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold py-4 px-8 rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105"
          >
            🛍️ Ver en Marketplace
          </button>
          
          <button
            onClick={() => window.location.reload()}
            className="w-full bg-white text-gray-700 font-semibold py-3 px-8 rounded-xl border-2 border-gray-300 hover:border-green-500 hover:text-green-600 transition-all duration-300"
          >
            ➕ Registrar Otro Producto
          </button>
        </div>

        {/* Mensaje cultural */}
        <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-xl">
          <p className="text-sm text-amber-800">
            🌟 <strong>Tu arte trasciende fronteras.</strong> Gracias por compartir 
            la belleza de tu cultura con el mundo. Cada compra apoya directamente 
            a tu comunidad y preserva tradiciones ancestrales.
          </p>
        </div>
      </div>
    </div>
  );
}
