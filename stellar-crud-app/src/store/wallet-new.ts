import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { isConnected, requestAccess, getAddress } from '@stellar/freighter-api';

interface WalletState {
  isConnected: boolean;
  publicKey: string | null;
  isConnecting: boolean;
  error: string | null;
  connect: () => Promise<void>;
  disconnect: () => void;
  validateConnection: () => Promise<boolean>;
  clearError: () => void;
}

export const useWalletStore = create<WalletState>()(
  persist(
    (set, get) => ({
      isConnected: false,
      publicKey: null,
      isConnecting: false,
      error: null,

      validateConnection: async () => {
        try {
          // Verificar si Freighter está instalado y conectado
          const connectionStatus = await isConnected();
          if (connectionStatus.error || !connectionStatus.isConnected) {
            set({ isConnected: false, publicKey: null, error: null });
            return false;
          }

          // Verificar si podemos obtener la dirección (esto valida la sesión activa)
          const addressResult = await getAddress();
          if (addressResult.error || !addressResult.address) {
            set({ isConnected: false, publicKey: null, error: null });
            return false;
          }

          // Todo está bien, actualizar estado si es necesario
          const currentState = get();
          if (!currentState.isConnected || currentState.publicKey !== addressResult.address) {
            set({ 
              isConnected: true, 
              publicKey: addressResult.address, 
              error: null 
            });
          }

          return true;
        } catch (error) {
          console.error('Error validating connection:', error);
          set({ isConnected: false, publicKey: null, error: null });
          return false;
        }
      },

      connect: async () => {
        set({ isConnecting: true, error: null });
        
        try {
          // Primero verificar si Freighter está instalado
          const connectionStatus = await isConnected();
          if (connectionStatus.error) {
            throw new Error('Freighter wallet no está instalado. Por favor instala la extensión desde https://freighter.app/');
          }

          if (!connectionStatus.isConnected) {
            throw new Error('Freighter wallet no está conectado');
          }

          // Intentar obtener acceso
          const accessResult = await requestAccess();
          if (accessResult.error) {
            throw new Error(accessResult.error.message || 'Error al conectar con Freighter');
          }

          if (!accessResult.address) {
            throw new Error('No se pudo obtener la dirección de la wallet');
          }

          // Validar la conexión una vez más para asegurar que todo está bien
          const addressResult = await getAddress();
          if (addressResult.error || !addressResult.address) {
            throw new Error('Error al validar la conexión con Freighter');
          }

          set({ 
            isConnected: true, 
            publicKey: addressResult.address, 
            isConnecting: false, 
            error: null 
          });

        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Error desconocido al conectar wallet';
          set({ 
            isConnected: false, 
            publicKey: null, 
            isConnecting: false, 
            error: errorMessage 
          });
          throw error;
        }
      },

      disconnect: () => {
        set({ 
          isConnected: false, 
          publicKey: null, 
          isConnecting: false, 
          error: null 
        });
      },

      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: 'wallet-storage',
      partialize: (state) => ({ 
        isConnected: state.isConnected, 
        publicKey: state.publicKey 
      }),
    }
  )
);

// Hook para validar la conexión al iniciar la app
export const useWalletInitialization = () => {
  const { validateConnection } = useWalletStore();
  
  React.useEffect(() => {
    validateConnection();
  }, [validateConnection]);
};
