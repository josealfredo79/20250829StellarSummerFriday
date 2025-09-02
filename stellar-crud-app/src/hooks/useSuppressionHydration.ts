import { useEffect, useState } from 'react';

/**
 * Hook para suprimir errores de hidratación específicos
 * Maneja atributos añadidos por extensiones del navegador
 */
export function useSuppressionHydration() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    // Eliminar atributos problemáticos que añaden las extensiones
    const removeProblematicAttributes = () => {
      const elements = document.querySelectorAll('[bis_skin_checked]');
      elements.forEach(el => {
        el.removeAttribute('bis_skin_checked');
      });
    };

    // Ejecutar inmediatamente y en intervals para atrapar cambios dinámicos
    removeProblematicAttributes();
    const interval = setInterval(removeProblematicAttributes, 100);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return isMounted;
}

/**
 * Hook para renderizado completamente del lado del cliente
 * Evita por completo la hidratación en componentes problemáticos
 */
export function useClientOnly() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return isClient;
}
