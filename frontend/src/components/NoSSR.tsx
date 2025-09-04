import React from 'react';
import { useClientOnly } from '../hooks/useSuppressionHydration';

interface NoSSRProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

/**
 * Componente que evita completamente el SSR
 * Solución radical para errores de hidratación persistentes
 */
export function NoSSR({ children, fallback = null }: NoSSRProps) {
  const isClient = useClientOnly();

  if (!isClient) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}

/**
 * Wrapper que suprime todos los warnings de hidratación
 * Para elementos que inevitablemente tendrán diferencias
 */
export function HydrationSuppressionWrapper({ 
  children, 
  className,
  ...props 
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div 
      className={className}
      suppressHydrationWarning={true}
      {...props}
    >
      {children}
    </div>
  );
}
