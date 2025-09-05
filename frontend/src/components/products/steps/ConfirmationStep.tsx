'use client';

import { useState } from 'react';
import { CheckCircleIcon, ExclamationTriangleIcon, StarIcon } from '@heroicons/react/24/outline';

interface ProductRegistrationData {
  artesano: {
    nombre: string;
    comunidad: string;
    tipoArtesania: string[];
    experiencia: number;
    historia?: string;
  };
  producto: {
    fotos: File[];
    nombre: string;
    descripcion: string;
    precio: number;
    moneda: string;
    tiempoElaboracion: string;
    materiales: string[];
    tecnica: string;
  };
}

interface ConfirmationStepProps {
  data: ProductRegistrationData;
  onComplete: (data: ProductRegistrationData) => void;
}

const TIPOS_ARTESANIA_NAMES: { [key: string]: string } = {
  'textiles': 'Textiles',
  'ceramica': 'Cerámica',
  'madera': 'Madera',
  'metal': 'Metal',
  'piedra': 'Piedra',
  'cuero': 'Cuero',
  'vidrio': 'Vidrio',
  'papel': 'Papel',
  'fibras': 'Fibras Naturales',
  'joyeria': 'Joyería',
  'pintura': 'Pintura',
  'otros': 'Otros'
};

export default function ConfirmationStep({ data, onComplete }: ConfirmationStepProps) {
  const [publishing, setPublishing] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handlePublish = async () => {
    if (!agreedToTerms) return;
    
    setPublishing(true);
    
    // Simular proceso de publicación
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    onComplete(data);
  };

  const monedaSymbol = {
    'MXN': '$',
    'USD': '$',
    'GTQ': 'Q',
    'PEN': 'S/',
    'BOB': 'Bs',
    'COP': '$'
  }[data.producto.moneda] || '$';

  if (publishing) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 mx-auto mb-8">
          <div className="w-full h-full border-8 border-orange-200 border-t-orange-500 rounded-full animate-spin"></div>
        </div>
        
        <h3 className="text-2xl font-bold text-gray-900 mb-4">
          🚀 Publicando tu producto...
        </h3>
        
        <div className="space-y-3 text-gray-600">
          <p>✅ Procesando imágenes</p>
          <p>✅ Registrando en blockchain</p>
          <p>🔄 Publicando en marketplace</p>
        </div>
        
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-blue-700 text-sm">
            ⏱️ Esto puede tomar unos momentos. Por favor mantén esta ventana abierta.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
          <CheckCircleIcon className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          ¡Casi listo!
        </h3>
        <p className="text-gray-600">
          Revisa tu información antes de publicar
        </p>
      </div>

      {/* Preview del producto */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
        {/* Imagen principal */}
        {data.producto.fotos.length > 0 && (
          <div className="aspect-square bg-gray-100">
            <img
              src={URL.createObjectURL(data.producto.fotos[0])}
              alt={data.producto.nombre}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        {/* Información del producto */}
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h4 className="text-xl font-bold text-gray-900 flex-1">
              {data.producto.nombre}
            </h4>
            <div className="text-right">
              <div className="text-2xl font-bold text-orange-600">
                {monedaSymbol}{data.producto.precio.toLocaleString()}
              </div>
              <div className="text-sm text-gray-500">
                {data.producto.moneda}
              </div>
            </div>
          </div>
          
          {/* Artesano */}
          <div className="flex items-center mb-4 p-3 bg-gray-50 rounded-xl">
            <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
              {data.artesano.nombre.charAt(0).toUpperCase()}
            </div>
            <div className="ml-3">
              <div className="font-semibold text-gray-900">{data.artesano.nombre}</div>
              <div className="text-sm text-gray-600">{data.artesano.comunidad}</div>
              <div className="flex items-center mt-1">
                <StarIcon className="w-4 h-4 text-yellow-400 mr-1" />
                <span className="text-sm text-gray-600">
                  {data.artesano.experiencia} años de experiencia
                </span>
              </div>
            </div>
          </div>
          
          {/* Descripción */}
          <p className="text-gray-700 mb-4 leading-relaxed">
            {data.producto.descripcion}
          </p>
          
          {/* Detalles */}
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Tiempo de elaboración:</span>
              <span className="font-medium">{data.producto.tiempoElaboracion}</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Técnica:</span>
              <span className="font-medium">{data.producto.tecnica}</span>
            </div>
            
            <div>
              <span className="text-gray-600">Especialidades:</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {data.artesano.tipoArtesania.map((tipo) => (
                  <span key={tipo} className="px-2 py-1 bg-orange-100 text-orange-800 rounded-full text-xs">
                    {TIPOS_ARTESANIA_NAMES[tipo] || tipo}
                  </span>
                ))}
              </div>
            </div>
            
            {data.producto.materiales.length > 0 && (
              <div>
                <span className="text-gray-600">Materiales:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {data.producto.materiales.map((material) => (
                    <span key={material} className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                      {material}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Términos y condiciones */}
      <div className="bg-gray-50 rounded-xl p-6">
        <div className="flex items-start space-x-3">
          <input
            type="checkbox"
            id="terms"
            checked={agreedToTerms}
            onChange={(e) => setAgreedToTerms(e.target.checked)}
            className="w-5 h-5 text-orange-600 border-2 border-gray-300 rounded focus:ring-orange-500 focus:border-orange-500 mt-1"
          />
          <label htmlFor="terms" className="flex-1 text-sm text-gray-700 leading-relaxed">
            <span className="font-semibold">Acepto los términos y condiciones:</span>
            <ul className="mt-2 space-y-1 ml-4">
              <li>• Mi producto es auténtico y hecho por mí</li>
              <li>• Las fotos representan fielmente el producto</li>
              <li>• Respeto los derechos de propiedad intelectual</li>
              <li>• Acepto las políticas de comisiones del marketplace</li>
              <li>• Me comprometo a enviar el producto en el tiempo indicado</li>
            </ul>
          </label>
        </div>
      </div>

      {/* Información sobre el proceso */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <h4 className="text-sm font-semibold text-blue-800 mb-2 flex items-center">
          <ExclamationTriangleIcon className="w-5 h-5 mr-2" />
          ¿Qué pasa después de publicar?
        </h4>
        <div className="space-y-2 text-sm text-blue-700">
          <p>✅ Tu producto aparecerá inmediatamente en el marketplace</p>
          <p>🔍 Los compradores podrán encontrarlo y comprarlo</p>
          <p>💰 Recibirás notificaciones de nuevos pedidos</p>
          <p>📦 Tendrás que enviar el producto al comprador</p>
          <p>💵 Recibirás el pago automáticamente al confirmar el envío</p>
        </div>
      </div>

      {/* Botón de publicación */}
      <div className="text-center pt-4">
        <button
          onClick={handlePublish}
          disabled={!agreedToTerms}
          className={`
            px-12 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform
            ${agreedToTerms
              ? 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white hover:scale-105 shadow-lg'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }
          `}
        >
          {agreedToTerms ? '🚀 Publicar mi Producto' : 'Acepta los términos para continuar'}
        </button>
        
        {agreedToTerms && (
          <p className="text-sm text-gray-600 mt-3">
            ✨ ¡Tu hermoso trabajo estará disponible para el mundo entero!
          </p>
        )}
      </div>
    </div>
  );
}
