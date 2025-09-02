import { useEffect } from 'react';

/**
 * Hook para eliminar atributos problemáticos de extensiones del navegador
 * que causan errores de hidratación
 */
export function useCleanupBrowserAttributes() {
  useEffect(() => {
    // Función para limpiar atributos problemáticos
    const cleanupAttributes = () => {
      // Lista de atributos que suelen añadir las extensiones
      const problematicAttributes = [
        'bis_skin_checked',
        'data-new-gr-c-s-check-loaded',
        'data-gr-ext-installed',
        'cz-shortcut-listen',
        'data-extension-installed'
      ];

      // Limpiar body y html
      [document.body, document.documentElement].forEach(element => {
        if (element) {
          problematicAttributes.forEach(attr => {
            if (element.hasAttribute(attr)) {
              element.removeAttribute(attr);
            }
          });
        }
      });

      // Limpiar todos los elementos con estos atributos
      problematicAttributes.forEach(attr => {
        const elements = document.querySelectorAll(`[${attr}]`);
        elements.forEach(el => {
          el.removeAttribute(attr);
        });
      });
    };

    // Ejecutar inmediatamente
    cleanupAttributes();

    // Ejecutar cuando el DOM cambie
    const observer = new MutationObserver(cleanupAttributes);
    observer.observe(document.body, {
      attributes: true,
      childList: true,
      subtree: true,
      attributeFilter: ['bis_skin_checked', 'data-new-gr-c-s-check-loaded']
    });

    // Cleanup periódico
    const interval = setInterval(cleanupAttributes, 50);

    return () => {
      observer.disconnect();
      clearInterval(interval);
    };
  }, []);
}

/**
 * Añadir configuración global para React
 */
if (typeof window !== 'undefined') {
  // Suprimir warnings específicos de hidratación para atributos de extensiones
  const originalError = console.error;
  console.error = (...args) => {
    const message = args[0];
    if (
      typeof message === 'string' && 
      (message.includes('bis_skin_checked') || 
       message.includes('A tree hydrated but some attributes') ||
       message.includes('server rendered HTML didn\'t match'))
    ) {
      return; // Suprimir estos errores específicos
    }
    originalError.apply(console, args);
  };
}
