'use client';

import { useState, useEffect } from 'react';
import { ExclamationTriangleIcon, CheckCircleIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { isConnected, getAddress, isAllowed, requestAccess } from '@stellar/freighter-api';
import { useWalletStore } from '@/store';

interface FreighterStatusProps {
  onFreighterDetected?: (detected: boolean) => void;
}

export default function FreighterStatus({ onFreighterDetected }: FreighterStatusProps) {
  const [isDetecting, setIsDetecting] = useState(true);
  const [freighterDetected, setFreighterDetected] = useState<boolean | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [detectionError, setDetectionError] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  
  // Usar el estado de conexión del store
  const { isConnected: walletConnected, publicKey: walletAddress, validateConnection } = useWalletStore();

  // Función de detección robusta usando SOLO la API oficial de Freighter
  const detectFreighterOfficial = async (): Promise<{ detected: boolean; connected: boolean; error?: string }> => {
    try {
      console.log('🔍 [OFICIAL] Iniciando detección de Freighter usando API oficial...');
      
      // La ÚNICA forma oficial de detectar Freighter según la documentación
      const connectionResult = await isConnected();
      console.log('📡 [OFICIAL] Resultado de isConnected():', connectionResult);
      
      // Si isConnected tiene error, Freighter NO está instalado
      if (connectionResult.error) {
        console.log('❌ [OFICIAL] Freighter NO instalado - Error:', connectionResult.error);
        return { 
          detected: false, 
          connected: false, 
          error: 'Freighter wallet no está instalado en tu navegador' 
        };
      }
      
      // Si llegamos aquí, Freighter SÍ está instalado
      console.log('✅ [OFICIAL] Freighter DETECTADO - isConnected:', connectionResult.isConnected);
      
      // Ahora verificar si está conectado/autorizado
      if (connectionResult.isConnected) {
        console.log('🔗 [OFICIAL] Verificando autorización y dirección...');
        
        try {
          // Verificar si la app está autorizada
          const allowedResult = await isAllowed();
          console.log('🔐 [OFICIAL] Estado de autorización:', allowedResult);
          
          if (allowedResult.isAllowed) {
            // La app está autorizada, intentar obtener la dirección
            const addressResult = await getAddress();
            console.log('📍 [OFICIAL] Resultado de dirección:', addressResult);
            
            if (addressResult.address && !addressResult.error) {
              console.log('🎉 [OFICIAL] FREIGHTER COMPLETAMENTE FUNCIONAL');
              return { detected: true, connected: true };
            } else {
              console.log('⚠️ [OFICIAL] Autorizado pero sin dirección disponible');
              return { 
                detected: true, 
                connected: false,
                error: 'Wallet autorizada pero no hay cuenta disponible (¿está desbloqueada?)'
              };
            }
          } else {
            console.log('🔒 [OFICIAL] Freighter instalado pero app no autorizada');
            return { 
              detected: true, 
              connected: false,
              error: 'Tu aplicación necesita autorización en Freighter'
            };
          }
        } catch (error) {
          console.warn('⚠️ [OFICIAL] Error verificando autorización:', error);
          return { 
            detected: true, 
            connected: false,
            error: 'Error al verificar el estado de la wallet'
          };
        }
      } else {
        console.log('🔌 [OFICIAL] Freighter instalado pero no conectado');
        return { 
          detected: true, 
          connected: false,
          error: 'Freighter está instalado pero no está conectado'
        };
      }
    } catch (error) {
      console.error('💥 [OFICIAL] Error crítico en detección:', error);
      
      // Si el error contiene "not supported" o "not found", Freighter no está instalado
      const errorMessage = error instanceof Error ? error.message.toLowerCase() : '';
      if (errorMessage.includes('not supported') || errorMessage.includes('not found')) {
        return { 
          detected: false, 
          connected: false, 
          error: 'Freighter wallet no está instalado' 
        };
      }
      
      return { 
        detected: false, 
        connected: false, 
        error: `Error de detección: ${error instanceof Error ? error.message : 'Error desconocido'}` 
      };
    }
  };

  // Función para conectar wallet
  const handleConnectWallet = async () => {
    setIsConnecting(true);
    setDetectionError(null);
    
    try {
      console.log('🔗 Intentando conectar con Freighter...');
      
      // Usar requestAccess para obtener autorización
      const accessResult = await requestAccess();
      console.log('🔑 Resultado de requestAccess:', accessResult);
      
      if (accessResult.error) {
        setDetectionError(`Error de conexión: ${accessResult.error}`);
        return;
      }
      
      if (accessResult.address) {
        console.log('✅ Wallet conectada exitosamente:', accessResult.address);
        
        // Actualizar el estado en el store
        await validateConnection();
        
        // Re-detectar para actualizar el estado
        const detectionResult = await detectFreighterOfficial();
        setFreighterDetected(detectionResult.detected);
        
        if (detectionResult.error) {
          setDetectionError(detectionResult.error);
        }
      }
    } catch (error) {
      console.error('Error conectando wallet:', error);
      setDetectionError(`Error al conectar: ${error instanceof Error ? error.message : 'Error desconocido'}`);
    } finally {
      setIsConnecting(false);
    }
  };

  // Efecto principal para detectar Freighter al cargar el componente
  useEffect(() => {
    const performInitialDetection = async () => {
      setIsDetecting(true);
      setDetectionError(null);
      
      // Pequeña espera para que la página se cargue completamente
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const result = await detectFreighterOfficial();
      
      console.log('🎯 [INICIAL] Resultado final de detección:', result);
      
      setFreighterDetected(result.detected);
      onFreighterDetected?.(result.detected);
      
      if (result.error) {
        setDetectionError(result.error);
      }
      
      // Si Freighter está detectado, sincronizar con el store
      if (result.detected) {
        try {
          await validateConnection();
        } catch (storeError) {
          console.warn('Error sincronizando con store:', storeError);
        }
      }
      
      setIsDetecting(false);
    };

    performInitialDetection();
  }, [onFreighterDetected, validateConnection]);

  // Función para reintento manual
  const handleRetryDetection = async () => {
    setIsDetecting(true);
    setDetectionError(null);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const result = await detectFreighterOfficial();
    
    console.log('🔄 [REINTENTO] Resultado de detección:', result);
    
    setFreighterDetected(result.detected);
    onFreighterDetected?.(result.detected);
    
    if (result.error) {
      setDetectionError(result.error);
    }
    
    if (result.detected) {
      try {
        await validateConnection();
      } catch (storeError) {
        console.warn('Error sincronizando con store:', storeError);
      }
    }
    
    setIsDetecting(false);
  };

  // Estados de carga
  if (isDetecting) {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-center">
          <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mr-3"></div>
          <span className="text-blue-700 font-medium">
            🔍 Verificando Freighter wallet con API oficial...
          </span>
        </div>
      </div>
    );
  }

  if (freighterDetected === null) return null;

  // ❌ Freighter NO está instalado
  if (!freighterDetected) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <XMarkIcon className="w-5 h-5 text-red-600 mr-3" />
            <span className="text-red-800 font-medium">
              ❌ Freighter wallet no detectada
            </span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleRetryDetection}
              disabled={isDetecting}
              className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors disabled:opacity-50"
            >
              {isDetecting ? 'Verificando...' : 'Reintentar'}
            </button>
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="text-red-600 hover:text-red-700 transition-colors"
            >
              {showDetails ? '−' : '+'}
            </button>
          </div>
        </div>
        
        {detectionError && (
          <div className="mt-2 p-3 bg-red-100 border border-red-200 rounded-lg">
            <p className="text-sm text-red-700">
              <strong>Detalle del error:</strong> {detectionError}
            </p>
          </div>
        )}
        
        {showDetails && (
          <div className="mt-3 pt-3 border-t border-red-200">
            <div className="text-sm text-red-700 space-y-3">
              <p><strong>⚠️ PROBLEMA: Freighter wallet no está instalada</strong></p>
              <p className="text-red-600">
                Para usar esta aplicación blockchain <strong>NECESITAS</strong> instalar Freighter wallet.
              </p>
              
              <div className="bg-white p-3 border border-red-200 rounded-lg">
                <p className="font-semibold mb-2">📋 PASOS OBLIGATORIOS:</p>
                <ol className="list-decimal list-inside space-y-1 ml-2">
                  <li>Visita <a href="https://freighter.app/" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline font-semibold">freighter.app</a></li>
                  <li>Instala la extensión en tu navegador</li>
                  <li>Configura tu wallet (crear nueva o importar)</li>
                  <li>¡Recarga esta página!</li>
                </ol>
              </div>
              
              <div className="flex gap-2 pt-2">
                <a
                  href="https://freighter.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  🦌 Instalar Freighter
                </a>
                <button
                  onClick={() => window.location.reload()}
                  className="px-4 py-2 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors"
                >
                  🔄 Verificar instalación
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ✅ Freighter está instalado Y conectado
  if (freighterDetected && walletConnected && walletAddress) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <CheckCircleIcon className="w-5 h-5 text-green-600 mr-3" />
            <span className="text-green-800 font-medium">
              ✅ Freighter conectado - ¡Listo para blockchain!
            </span>
          </div>
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="text-green-600 hover:text-green-700 transition-colors"
          >
            {showDetails ? '−' : '+'}
          </button>
        </div>
        
        {showDetails && (
          <div className="mt-3 pt-3 border-t border-green-200">
            <div className="text-sm text-green-700 space-y-2">
              <div className="bg-white p-3 border border-green-200 rounded-lg">
                <p className="font-semibold mb-1">🎉 ¡TODO PERFECTO!</p>
                <p>🔗 <strong>Wallet:</strong> {walletAddress.slice(0, 8)}...{walletAddress.slice(-6)}</p>
                <p>🌟 <strong>Estado:</strong> Conectado y autorizado</p>
                <p>⚡ <strong>Blockchain:</strong> Stellar Network activo</p>
              </div>
              <p className="text-green-600 text-xs">
                💰 Asegúrate de tener fondos XLM para las transacciones de registro.
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 🔗 Freighter está instalado pero NO conectado/autorizado
  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
      <div className="flex items-start justify-between">
        <div className="flex items-start">
          <ExclamationTriangleIcon className="w-5 h-5 text-yellow-600 mr-3 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <h3 className="text-yellow-800 font-medium mb-1">
              🔗 Freighter instalado - Necesita conexión
            </h3>
            <p className="text-yellow-700 text-sm mb-3">
              Freighter está instalado correctamente, pero necesitas conectar y autorizar tu wallet.
            </p>
          </div>
        </div>
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-yellow-600 hover:text-yellow-700 transition-colors"
        >
          {showDetails ? '−' : '+'}
        </button>
      </div>

      {detectionError && (
        <div className="mt-2 p-2 bg-yellow-100 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-700">
            <strong>Detalle:</strong> {detectionError}
          </p>
        </div>
      )}

      <div className="mt-3 flex gap-2">
        <button
          onClick={handleConnectWallet}
          disabled={isConnecting}
          className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 font-medium"
        >
          {isConnecting ? '🔄 Conectando...' : '🔗 Conectar Freighter'}
        </button>
        
        <button
          onClick={handleRetryDetection}
          disabled={isDetecting}
          className="px-3 py-2 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors disabled:opacity-50"
        >
          {isDetecting ? 'Verificando...' : '🔄 Verificar estado'}
        </button>
      </div>

      {showDetails && (
        <div className="mt-3 pt-3 border-t border-yellow-200">
          <div className="text-sm text-yellow-700 space-y-2">
            <div className="bg-white p-3 border border-yellow-200 rounded-lg">
              <p className="font-semibold mb-2">✅ Estado actual:</p>
              <div className="space-y-1">
                <div className="flex items-center">
                  <CheckCircleIcon className="w-4 h-4 mr-2 text-green-500" />
                  <span>Freighter wallet instalado</span>
                </div>
                <div className="flex items-center">
                  <ExclamationTriangleIcon className="w-4 h-4 mr-2 text-yellow-500" />
                  <span>Necesita conectar/autorizar</span>
                </div>
              </div>
            </div>
            
            <div className="bg-blue-50 p-3 border border-blue-200 rounded-lg">
              <p className="text-blue-800 font-semibold mb-1">💡 Cómo conectar:</p>
              <ol className="list-decimal list-inside space-y-1 text-blue-700">
                <li>Haz clic en "Conectar Freighter"</li>
                <li>Autoriza esta aplicación en el popup</li>
                <li>¡Listo para usar blockchain!</li>
              </ol>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
