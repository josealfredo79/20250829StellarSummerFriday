import React from 'react';
import { useRecordsStore } from '../store/records-blockchain';

const BlockchainModeToggle: React.FC = () => {
  const { isBlockchainMode, toggleBlockchainMode, isLoading } = useRecordsStore();

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${isBlockchainMode ? 'bg-blue-500' : 'bg-yellow-500'}`}></div>
            <span className="font-medium text-gray-900">
              {isBlockchainMode ? '🚀 Modo Blockchain' : '💾 Modo localStorage'}
            </span>
          </div>
          
          <div className="text-sm text-gray-600">
            {isBlockchainMode 
              ? 'Datos almacenados en Stellar Soroban' 
              : 'Datos almacenados localmente'
            }
          </div>
        </div>

        <button
          onClick={toggleBlockchainMode}
          disabled={isLoading}
          className={`
            relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ease-in-out
            ${isBlockchainMode ? 'bg-blue-600' : 'bg-gray-300'}
            ${isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
          `}
        >
          <span
            className={`
              inline-block h-4 w-4 transform rounded-full bg-white transition duration-200 ease-in-out
              ${isBlockchainMode ? 'translate-x-6' : 'translate-x-1'}
            `}
          />
        </button>
      </div>

      {/* Información adicional */}
      <div className="mt-3 text-xs text-gray-500 bg-gray-50 p-3 rounded">
        {isBlockchainMode ? (
          <div className="flex items-start space-x-2">
            <span>🔗</span>
            <div>
              <p><strong>Modo Blockchain Activo:</strong></p>
              <ul className="mt-1 space-y-1 list-disc list-inside ml-2">
                <li>Datos almacenados permanentemente en Stellar Soroban</li>
                <li>Requiere confirmación de transacciones en Freighter</li>
                <li>Fallback automático a localStorage si hay errores</li>
                <li>Cada operación genera un hash de transacción</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="flex items-start space-x-2">
            <span>💾</span>
            <div>
              <p><strong>Modo localStorage Activo:</strong></p>
              <ul className="mt-1 space-y-1 list-disc list-inside ml-2">
                <li>Datos almacenados localmente en el navegador</li>
                <li>Operaciones instantáneas sin transacciones</li>
                <li>Los datos persisten solo en este dispositivo</li>
                <li>Ideal para pruebas rápidas sin costos de red</li>
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Advertencias y status */}
      {isLoading && (
        <div className="mt-2 flex items-center space-x-2 text-blue-600">
          <div className="animate-spin w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full"></div>
          <span className="text-sm">Procesando operación...</span>
        </div>
      )}
    </div>
  );
};

export default BlockchainModeToggle;
