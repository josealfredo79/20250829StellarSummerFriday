import React from 'react';
import { useIsomorphicLayoutEffect } from '../hooks/useHydrationSafe';

interface HydrationBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  className?: string;
}

/**
 * Componente HydrationBoundary
 * Solución profesional para prevenir errores de hidratación
 * Basado en documentación oficial de Next.js
 */
export function HydrationBoundary({ 
  children, 
  fallback = null, 
  className 
}: HydrationBoundaryProps) {
  const isClient = useIsomorphicLayoutEffect();

  // Durante SSR y antes de la hidratación, mostrar fallback
  if (!isClient) {
    return (
      <div className={className} suppressHydrationWarning={true}>
        {fallback}
      </div>
    );
  }

  // Después de la hidratación, mostrar contenido real
  return (
    <div className={className}>
      {children}
    </div>
  );
}

/**
 * Componente para contenido exclusivo del cliente
 * Evita errores de hidratación al renderizar solo en cliente
 */
export function ClientOnlyContent({ 
  children, 
  fallback = <div>Cargando...</div>,
  className 
}: HydrationBoundaryProps) {
  const isClient = useIsomorphicLayoutEffect();

  return (
    <div className={className} suppressHydrationWarning={true}>
      {isClient ? children : fallback}
    </div>
  );
}
