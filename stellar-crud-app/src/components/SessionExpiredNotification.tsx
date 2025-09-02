'use client';

import { useEffect, useState } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { useWalletStore } from '@/store';

export const SessionExpiredNotification = () => {
  const { isConnected, connect, validateConnection } = useWalletStore();
  const [showExpiredWarning, setShowExpiredWarning] = useState(false);
  const [isReconnecting, setIsReconnecting] = useState(false);

  useEffect(() => {
    if (!isConnected) return;

    // Verificar la sesión cada 15 segundos
    const intervalId = setInterval(async () => {
      try {
        const isValid = await validateConnection();
        if (!isValid && isConnected) {
          setShowExpiredWarning(true);
        }
      } catch (error) {
        console.warn('Session validation error:', error);
        setShowExpiredWarning(true);
      }
    }, 15000);

    return () => clearInterval(intervalId);
  }, [isConnected, validateConnection]);

  const handleReconnect = async () => {
    setIsReconnecting(true);
    try {
      await connect();
      setShowExpiredWarning(false);
    } catch (error) {
      console.error('Reconnection failed:', error);
    } finally {
      setIsReconnecting(false);
    }
  };

  if (!showExpiredWarning || isConnected) {
    return null;
  }

  return (
    <div className="fixed top-4 right-4 z-50 max-w-md">
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 shadow-lg">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <h3 className="text-sm font-medium text-yellow-800">
              Sesión de wallet expirada
            </h3>
            <p className="text-sm text-yellow-700 mt-1">
              Tu sesión de Freighter ha expirado. Reconecta para continuar usando la aplicación.
            </p>
            <div className="mt-3 flex gap-2">
              <button
                onClick={handleReconnect}
                disabled={isReconnecting}
                className="flex items-center gap-2 px-3 py-1.5 bg-yellow-600 text-white text-sm rounded hover:bg-yellow-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isReconnecting ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <RefreshCw className="w-4 h-4" />
                )}
                {isReconnecting ? 'Reconectando...' : 'Reconectar'}
              </button>
              <button
                onClick={() => setShowExpiredWarning(false)}
                className="px-3 py-1.5 text-yellow-700 text-sm border border-yellow-300 rounded hover:bg-yellow-100"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
