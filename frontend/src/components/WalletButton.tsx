'use client';

import { useState, useEffect } from 'react';
import { WalletIcon, ChevronDownIcon, CheckCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { useWalletStore } from '@/store';
import { useNotifications } from '@/hooks';
import { isConnected } from '@stellar/freighter-api';

interface WalletButtonProps {
  onWalletConnect?: () => void;
  className?: string;
}

export default function WalletButton({ onWalletConnect, className = '' }: WalletButtonProps) {
  const { isConnected: walletConnected, publicKey, connect, disconnect, isConnecting, error } = useWalletStore();
  const { showSuccess, showError } = useNotifications();
  const [showDropdown, setShowDropdown] = useState(false);
  const [freighterDetected, setFreighterDetected] = useState<boolean | null>(null);

  // Detectar Freighter al cargar
  useEffect(() => {
    const detectFreighter = async () => {
      try {
        const connectionCheck = await isConnected();
        setFreighterDetected(!connectionCheck.error);
      } catch {
        setFreighterDetected(false);
      }
    };
    
    detectFreighter();
  }, []);

  const handleConnect = async () => {
    try {
      await connect();
      showSuccess('¡Wallet conectada exitosamente!');
      onWalletConnect?.();
      setShowDropdown(false);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error conectando wallet';
      showError(errorMessage);
    }
  };

  const handleDisconnect = () => {
    disconnect();
    showSuccess('Wallet desconectada');
    setShowDropdown(false);
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  };

  // Estado: Wallet no conectada
  if (!walletConnected) {
    return (
      <div className="relative">
        <button
          onClick={() => freighterDetected ? handleConnect() : setShowDropdown(!showDropdown)}
          disabled={isConnecting || freighterDetected === null}
          className={`
            inline-flex items-center px-4 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105
            ${freighterDetected === false 
              ? 'bg-orange-500 hover:bg-orange-600 text-white' 
              : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white'
            }
            ${isConnecting ? 'opacity-75 cursor-not-allowed' : ''}
            ${className}
          `}
        >
          {isConnecting ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              Conectando...
            </>
          ) : freighterDetected === null ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              Detectando...
            </>
          ) : freighterDetected === false ? (
            <>
              <ExclamationTriangleIcon className="w-5 h-5 mr-2" />
              Instalar Wallet
            </>
          ) : (
            <>
              <WalletIcon className="w-5 h-5 mr-2" />
              Conectar Wallet
            </>
          )}
        </button>

        {/* Dropdown para instalación */}
        {showDropdown && freighterDetected === false && (
          <div className="absolute top-full right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 p-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ExclamationTriangleIcon className="w-8 h-8 text-orange-600" />
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Wallet Requerida
              </h3>
              
              <p className="text-gray-600 mb-6 text-sm">
                Necesitas instalar Freighter para conectarte a la blockchain de Stellar
              </p>
              
              <div className="space-y-3">
                <a
                  href="https://freighter.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-colors"
                >
                  🦌 Instalar Freighter
                </a>
                
                <button
                  onClick={() => setShowDropdown(false)}
                  className="block w-full text-gray-500 py-2 hover:text-gray-700 transition-colors"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Estado: Wallet conectada
  return (
    <div className="relative">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className={`
          inline-flex items-center px-4 py-2 rounded-lg font-semibold transition-all duration-300
          bg-green-500 hover:bg-green-600 text-white
          ${className}
        `}
      >
        <div className="w-2 h-2 bg-green-300 rounded-full mr-3 animate-pulse"></div>
        <span className="hidden sm:inline font-mono text-sm mr-2">
          {formatAddress(publicKey || '')}
        </span>
        <span className="sm:hidden">💰</span>
        <ChevronDownIcon className="w-4 h-4 ml-1" />
      </button>

      {/* Dropdown wallet conectada */}
      {showDropdown && (
        <div className="absolute top-full right-0 mt-2 w-72 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-4 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <CheckCircleIcon className="w-6 h-6 mr-3" />
                <div>
                  <div className="font-semibold">Wallet Conectada</div>
                  <div className="text-green-100 text-sm">Stellar Testnet</div>
                </div>
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="p-4 border-b border-gray-100">
            <div className="text-sm text-gray-600 mb-1">Dirección Pública</div>
            <div className="font-mono text-sm bg-gray-50 p-2 rounded border break-all">
              {publicKey}
            </div>
          </div>

          {/* Actions */}
          <div className="p-4 space-y-2">
            <button
              onClick={() => {
                navigator.clipboard.writeText(publicKey || '');
                showSuccess('Dirección copiada al portapapeles');
                setShowDropdown(false);
              }}
              className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 rounded transition-colors"
            >
              📋 Copiar Dirección
            </button>
            
            <button
              onClick={() => {
                window.open(`https://stellar.expert/explorer/testnet/account/${publicKey}`, '_blank');
                setShowDropdown(false);
              }}
              className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 rounded transition-colors"
            >
              🔍 Ver en Explorer
            </button>
            
            <hr className="my-2" />
            
            <button
              onClick={handleDisconnect}
              className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded transition-colors"
            >
              🚪 Desconectar Wallet
            </button>
          </div>
        </div>
      )}

      {/* Overlay para cerrar dropdown */}
      {showDropdown && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowDropdown(false)}
        />
      )}
    </div>
  );
}
