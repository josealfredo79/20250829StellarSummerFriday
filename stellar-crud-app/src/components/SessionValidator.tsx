'use client';

import { useEffect } from 'react';
import { useWalletStore } from '@/store';

export const SessionValidator = () => {
  const { isConnected, validateConnection } = useWalletStore();

  useEffect(() => {
    if (!isConnected) return;

    // Validar la sesión cada 30 segundos
    const intervalId = setInterval(async () => {
      try {
        await validateConnection();
      } catch (error) {
        console.warn('Session validation failed:', error);
      }
    }, 30000); // 30 segundos

    return () => clearInterval(intervalId);
  }, [isConnected, validateConnection]);

  return null; // Este componente no renderiza nada
};
