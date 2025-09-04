'use client';

import { useEffect } from 'react';
import { useWalletStore } from '@/store';

export const WalletInitializer = () => {
  const { validateConnection } = useWalletStore();

  useEffect(() => {
    // Validar la conexión al cargar la aplicación
    const initializeWallet = async () => {
      try {
        await validateConnection();
      } catch (error) {
        console.warn('Error durante la inicialización de wallet:', error);
      }
    };

    initializeWallet();
  }, [validateConnection]);

  return null; // Este componente no renderiza nada
};
