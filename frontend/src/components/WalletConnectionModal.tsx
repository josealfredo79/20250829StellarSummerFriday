'use client';

import { useState, useEffect } from 'react';
import { XMarkIcon, CheckCircleIcon, ExclamationTriangleIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import { useWalletStore } from '@/store';
import { useNotifications } from '@/hooks';
import { isConnected } from '@stellar/freighter-api';

interface WalletConnectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function WalletConnectionModal({ isOpen, onClose, onSuccess }: WalletConnectionModalProps) {
  const { isConnected: walletConnected, publicKey, connect, isConnecting, error } = useWalletStore();
  const { showSuccess, showError } = useNotifications();
  const [freighterDetected, setFreighterDetected] = useState<boolean | null>(null);
  const [step, setStep] = useState<'welcome' | 'connecting' | 'success' | 'install'>('welcome');

  // Detectar Freighter
  useEffect(() => {
    if (isOpen) {
      const detectFreighter = async () => {
        try {
          const connectionCheck = await isConnected();
          const detected = !connectionCheck.error;
          setFreighterDetected(detected);
          if (!detected) {
            setStep('install');
          }
        } catch {
          setFreighterDetected(false);
          setStep('install');
        }
      };
      
      detectFreighter();
    }
  }, [isOpen]);

  // Manejar conexión exitosa
  useEffect(() => {
    if (walletConnected && step === 'connecting') {
      setStep('success');
      setTimeout(() => {
        onSuccess?.();
        onClose();
        setStep('welcome');
      }, 2000);
    }
  }, [walletConnected, step, onSuccess, onClose]);

  const handleConnect = async () => {
    setStep('connecting');
    try {
      await connect();
      showSuccess('¡Wallet conectada exitosamente!');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error conectando wallet';
      showError(errorMessage);
      setStep('welcome');
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => setStep('welcome'), 300);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Overlay */}
      <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={handleClose} />
      
      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative w-full max-w-md transform overflow-hidden rounded-2xl bg-white shadow-2xl transition-all">
          
          {/* Step: Welcome */}
          {step === 'welcome' && (
            <>
              {/* Header */}
              <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-8 text-white text-center">
                <button
                  onClick={handleClose}
                  className="absolute top-4 right-4 text-white hover:text-gray-200 transition-colors"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>
                
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">✨</span>
                </div>
                
                <h2 className="text-2xl font-bold mb-2">Conecta tu Wallet</h2>
                <p className="text-blue-100">Accede a todas las funcionalidades del marketplace</p>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Benefits */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircleIcon className="w-5 h-5 text-green-600" />
                    </div>
                    <span className="text-gray-700">Conexión segura y gratuita</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <CheckCircleIcon className="w-5 h-5 text-blue-600" />
                    </div>
                    <span className="text-gray-700">Tu wallet permanece bajo tu control</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <CheckCircleIcon className="w-5 h-5 text-purple-600" />
                    </div>
                    <span className="text-gray-700">Acceso a productos artesanales únicos</span>
                  </div>
                </div>

                {/* Freighter Section */}
                {freighterDetected && (
                  <div className="border border-green-200 rounded-lg p-4 mb-6 bg-green-50">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">🦌</div>
                        <div>
                          <div className="font-semibold text-gray-900">Freighter Detectado</div>
                          <div className="text-sm text-gray-600">Wallet oficial de Stellar</div>
                        </div>
                      </div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    
                    <button
                      onClick={handleConnect}
                      disabled={isConnecting}
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                      {isConnecting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                          Conectando...
                        </>
                      ) : (
                        <>
                          Conectar Ahora
                          <ArrowRightIcon className="w-5 h-5 ml-2" />
                        </>
                      )}
                    </button>
                  </div>
                )}

                {/* Error State */}
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                    <div className="flex items-center">
                      <ExclamationTriangleIcon className="w-5 h-5 text-red-600 mr-2" />
                      <span className="text-red-700 text-sm">{error}</span>
                    </div>
                  </div>
                )}

                {/* Help Link */}
                <div className="text-center">
                  <button
                    onClick={() => setStep('install')}
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                  >
                    ¿No tienes wallet? Instalar Freighter →
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Step: Installing */}
          {step === 'install' && (
            <>
              <div className="relative bg-gradient-to-r from-orange-500 to-red-500 px-6 py-8 text-white text-center">
                <button
                  onClick={handleClose}
                  className="absolute top-4 right-4 text-white hover:text-gray-200 transition-colors"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>
                
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🦌</span>
                </div>
                
                <h2 className="text-2xl font-bold mb-2">Instalar Freighter</h2>
                <p className="text-orange-100">La wallet oficial de Stellar</p>
              </div>

              <div className="p-6">
                <div className="text-center mb-6">
                  <p className="text-gray-600 mb-4">
                    Freighter es la extensión oficial de Stellar que te permite gestionar tus activos de forma segura
                  </p>
                </div>

                {/* Steps */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-blue-600 text-sm font-bold">1</span>
                    </div>
                    <span className="text-gray-700">Instala la extensión Freighter</span>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-blue-600 text-sm font-bold">2</span>
                    </div>
                    <span className="text-gray-700">Crea o importa tu wallet</span>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-blue-600 text-sm font-bold">3</span>
                    </div>
                    <span className="text-gray-700">Regresa y conecta tu wallet</span>
                  </div>
                </div>

                {/* Install Button */}
                <a
                  href="https://freighter.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 text-center mb-4"
                >
                  🚀 Instalar Freighter
                </a>

                <button
                  onClick={() => setStep('welcome')}
                  className="w-full text-gray-500 py-2 hover:text-gray-700 transition-colors"
                >
                  ← Volver
                </button>
              </div>
            </>
          )}

          {/* Step: Connecting */}
          {step === 'connecting' && (
            <div className="p-8 text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">Conectando...</h3>
              <p className="text-gray-600 mb-4">Confirma la conexión en tu wallet Freighter</p>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-blue-700 text-sm">
                  Se abrirá una ventana de Freighter para autorizar la conexión
                </p>
              </div>
            </div>
          )}

          {/* Step: Success */}
          {step === 'success' && (
            <div className="p-8 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircleIcon className="w-10 h-10 text-green-600" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">¡Conectado!</h3>
              <p className="text-gray-600 mb-4">Tu wallet se ha conectado exitosamente</p>
              
              {publicKey && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-700 text-sm font-mono break-all">
                    {publicKey.slice(0, 12)}...{publicKey.slice(-12)}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
