'use client';

import { UserIcon, HomeIcon } from '@heroicons/react/24/outline';

interface ArtesanoInfoStepProps {
  data: {
    nombre: string;
    comunidad: string;
    experiencia: number;
    historia?: string;
  };
  updateData: (section: string, field: string, value: any) => void;
}

export default function ArtesanoInfoStep({ data, updateData }: ArtesanoInfoStepProps) {
  return (
    <div className="space-y-6">
      {/* Nombre del Artesano */}
      <div>
        <label className="flex items-center text-lg font-semibold text-gray-800 mb-3">
          <UserIcon className="w-6 h-6 mr-2 text-orange-500" />
          Tu nombre
        </label>
        <input
          type="text"
          value={data.nombre}
          onChange={(e) => updateData('artesano', 'nombre', e.target.value)}
          placeholder="Como te gusta que te llamen"
          className="w-full px-4 py-4 text-lg border-2 border-orange-200 rounded-xl focus:border-orange-500 focus:ring-0 transition-colors bg-white/50"
          maxLength={50}
        />
        <p className="text-sm text-gray-600 mt-2">
          💡 Este nombre aparecerá junto a tus productos
        </p>
      </div>

      {/* Comunidad */}
      <div>
        <label className="flex items-center text-lg font-semibold text-gray-800 mb-3">
          <HomeIcon className="w-6 h-6 mr-2 text-orange-500" />
          Tu comunidad o región
        </label>
        <input
          type="text"
          value={data.comunidad}
          onChange={(e) => updateData('artesano', 'comunidad', e.target.value)}
          placeholder="¿De dónde eres?"
          className="w-full px-4 py-4 text-lg border-2 border-orange-200 rounded-xl focus:border-orange-500 focus:ring-0 transition-colors bg-white/50"
        />
        <div className="mt-3">
          <p className="text-sm text-gray-600 mb-2">Ejemplos comunes:</p>
          <div className="flex flex-wrap gap-2">
            {[
              'Oaxaca, México',
              'Guatemala',
              'Chiapas, México',
              'Cusco, Perú',
              'La Paz, Bolivia',
              'Otavalo, Ecuador'
            ].map((ejemplo) => (
              <button
                key={ejemplo}
                onClick={() => updateData('artesano', 'comunidad', ejemplo)}
                className="px-3 py-1 text-sm bg-orange-100 text-orange-700 rounded-full hover:bg-orange-200 transition-colors"
              >
                {ejemplo}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Años de Experiencia */}
      <div>
        <label className="flex items-center text-lg font-semibold text-gray-800 mb-3">
          ⭐ Años creando artesanías
        </label>
        <div className="relative">
          <input
            type="range"
            min="1"
            max="50"
            value={data.experiencia}
            onChange={(e) => updateData('artesano', 'experiencia', parseInt(e.target.value))}
            className="w-full h-3 bg-orange-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between mt-2 text-sm text-gray-600">
            <span>1 año</span>
            <span className="font-bold text-orange-600 text-lg">
              {data.experiencia} {data.experiencia === 1 ? 'año' : 'años'}
            </span>
            <span>50+ años</span>
          </div>
        </div>
        <p className="text-sm text-gray-600 mt-2">
          🎯 Esto ayuda a los compradores a valorar tu experiencia
        </p>
      </div>

      {/* Historia Personal (Opcional) */}
      <div>
        <label className="flex items-center text-lg font-semibold text-gray-800 mb-3">
          📖 Tu historia (opcional)
          <span className="text-sm font-normal text-gray-500 ml-2">- Puedes completar después</span>
        </label>
        <textarea
          value={data.historia || ''}
          onChange={(e) => updateData('artesano', 'historia', e.target.value)}
          placeholder="Cuéntanos brevemente sobre cómo aprendiste tu arte, tu familia, o qué hace especiales tus creaciones..."
          rows={4}
          className="w-full px-4 py-4 text-lg border-2 border-orange-200 rounded-xl focus:border-orange-500 focus:ring-0 transition-colors bg-white/50 resize-none"
          maxLength={500}
        />
        <div className="flex justify-between text-sm text-gray-500 mt-2">
          <span>💫 Tu historia ayuda a conectar con los compradores</span>
          <span>{(data.historia || '').length}/500</span>
        </div>
      </div>

      {/* Ejemplos de Historia */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <h4 className="text-sm font-semibold text-amber-800 mb-2">
          💡 Ejemplos de historias que conectan:
        </h4>
        <div className="space-y-2 text-sm text-amber-700">
          <p>• "Aprendí este arte de mi abuela, quien me enseñó las técnicas tradicionales de nuestra comunidad..."</p>
          <p>• "Trabajo con materiales naturales de mi región, cada pieza tiene el alma de nuestras montañas..."</p>
          <p>• "Cada diseño cuenta una historia ancestral que ha pasado de generación en generación..."</p>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 24px;
          width: 24px;
          border-radius: 50%;
          background: linear-gradient(45deg, #f97316, #dc2626);
          cursor: pointer;
          box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        }
        
        .slider::-moz-range-thumb {
          height: 24px;
          width: 24px;
          border-radius: 50%;
          background: linear-gradient(45deg, #f97316, #dc2626);
          cursor: pointer;
          border: none;
          box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
}
