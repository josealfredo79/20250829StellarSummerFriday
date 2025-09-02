import React from 'react';

import { useState, useEffect } from 'react';

/**
 * Hook personalizado para prevenir errores de hidratación
 * Basado en las mejores prácticas oficiales de Next.js
 */
export function useIsomorphicLayoutEffect() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return isClient;
}

/**
 * Componente wrapper para renderizado condicional seguro
 * Previene mismatches entre servidor y cliente
 */
export function ClientOnly({ children, fallback = null }: {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  const isClient = useIsomorphicLayoutEffect();

  if (!isClient) {
    return fallback as React.ReactElement;
  }

  return children as React.ReactElement;
}

/**
 * Hook para detección segura del entorno del navegador
 * Compatible con SSR
 */
export function useBrowser() {
  const [isBrowser, setIsBrowser] = useState(false);

  useEffect(() => {
    setIsBrowser(typeof window !== 'undefined');
  }, []);

  return isBrowser;
}
