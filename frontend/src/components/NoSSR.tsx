import React, { memo } from 'react';
import { useClientOnly } from '../hooks/useSuppressionHydration';

interface NoSSRProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  className?: string;
}

/**
 * Componente optimizado que evita completamente el SSR
 * Solución para errores de hidratación persistentes
 * Memoizado para evitar re-renders innecesarios
 */
export const NoSSR = memo(function NoSSR({ 
  children, 
  fallback = null,
  className 
}: NoSSRProps) {
  const isClient = useClientOnly();

  if (!isClient) {
    return <div className={className}>{fallback}</div>;
  }

  return <div className={className}>{children}</div>;
});

/**
 * Wrapper optimizado que suprime todos los warnings de hidratación
 * Para elementos que inevitablemente tendrán diferencias
 * Memoizado para mejor performance
 */
export const HydrationSuppressionWrapper = memo(function HydrationSuppressionWrapper({ 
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
});
