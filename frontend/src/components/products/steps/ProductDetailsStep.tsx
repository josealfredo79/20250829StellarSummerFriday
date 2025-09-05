'use client';

import { useState } from 'react';
import { CurrencyDollarIcon, ClockIcon, TagIcon } from '@heroicons/react/24/outline';

interface ProductDetailsStepProps {
  data: {
    precio: number;
    moneda: string;
    descripcion: string;
    tiempoElaboracion: string;
    materiales: string[];
    tecnica: string;
  };
  updateData: (section: string, field: string, value: any) => void;
}

const MONEDAS = [
  { code: 'MXN', symbol: '$', name: 'Peso Mexicano' },
  { code: 'USD', symbol: '$', name: 'Dólar Americano' },
  { code: 'GTQ', symbol: 'Q', name: 'Quetzal Guatemalteco' },
  { code: 'PEN', symbol: 'S/', name: 'Sol Peruano' },
  { code: 'BOB', symbol: 'Bs', name: 'Boliviano' },
  { code: 'COP', symbol: '$', name: 'Peso Colombiano' },
];

const TIEMPOS_ELABORACION = [
  '1-3 días',
  '1 semana',
  '2 semanas',
  '1 mes',
  '2 meses',
  '3+ meses'
];

const MATERIALES_COMUNES = [
  'Algodón', 'Lana', 'Seda', 'Lino',
  'Arcilla', 'Cerámica', 'Barro',
  'Madera de pino', 'Madera de roble', 'Cedro',
  'Plata', 'Oro', 'Cobre', 'Latón',
  'Piedra volcánica', 'Obsidiana', 'Jade',
  'Cuero natural', 'Piel de res',
  'Fibra de palma', 'Henequén', 'Ixtle',
  'Semillas', 'Conchas', 'Caracolas',
  'Pigmentos naturales', 'Tintes vegetales'
];

const TECNICAS_ARTESANALES = [
  'Bordado a mano',
  'Telar de cintura',
  'Telar de pedal',
  'Tejido en bastidor',
  'Alfarería tradicional',
  'Técnica de bruñido',
  'Tallado a mano',
  'Repujado en metal',
  'Filigrana',
  'Técnica de cera perdida',
  'Pintura tradicional',
  'Grabado',
  'Otra técnica'
];

export default function ProductDetailsStep({ data, updateData }: ProductDetailsStepProps) {
  const [customMaterial, setCustomMaterial] = useState('');
  const [customTecnica, setCustomTecnica] = useState('');

  const addMaterial = (material: string) => {
    if (material && !data.materiales.includes(material)) {
      updateData('producto', 'materiales', [...data.materiales, material]);
    }
  };

  const removeMaterial = (material: string) => {
    updateData('producto', 'materiales', data.materiales.filter(m => m !== material));
  };

  const addCustomMaterial = () => {
    if (customMaterial.trim()) {
      addMaterial(customMaterial.trim());
      setCustomMaterial('');
    }
  };

  const monedaSeleccionada = MONEDAS.find(m => m.code === data.moneda) || MONEDAS[0];

  return (
    <div className="space-y-6">
      {/* Precio */}
      <div>
        <label className="flex items-center text-lg font-semibold text-gray-800 mb-3">
          <CurrencyDollarIcon className="w-6 h-6 mr-2 text-orange-500" />
          Precio de tu producto
        </label>
        
        <div className="flex space-x-3">
          {/* Selector de moneda */}
          <select
            value={data.moneda}
            onChange={(e) => updateData('producto', 'moneda', e.target.value)}
            className="px-4 py-4 border-2 border-orange-200 rounded-xl focus:border-orange-500 focus:ring-0 transition-colors bg-white/50"
          >
            {MONEDAS.map((moneda) => (
              <option key={moneda.code} value={moneda.code}>
                {moneda.symbol} {moneda.code}
              </option>
            ))}
          </select>
          
          {/* Campo de precio */}
          <div className="flex-1 relative">
            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-lg font-semibold text-gray-600">
              {monedaSeleccionada.symbol}
            </span>
            <input
              type="number"
              value={data.precio || ''}
              onChange={(e) => updateData('producto', 'precio', parseFloat(e.target.value) || 0)}
              placeholder="0"
              min="0"
              step="0.01"
              className="w-full pl-12 pr-4 py-4 text-lg border-2 border-orange-200 rounded-xl focus:border-orange-500 focus:ring-0 transition-colors bg-white/50"
            />
          </div>
        </div>
        
        <p className="text-sm text-gray-600 mt-2">
          💡 Considera materiales, tiempo y tu experiencia al fijar el precio
        </p>
      </div>

      {/* Descripción */}
      <div>
        <label className="block text-lg font-semibold text-gray-800 mb-3">
          📝 Descripción de tu producto
        </label>
        <textarea
          value={data.descripcion}
          onChange={(e) => updateData('producto', 'descripcion', e.target.value)}
          placeholder="Describe tu producto: qué lo hace especial, cómo está hecho, qué historia cuenta..."
          rows={6}
          className="w-full px-4 py-4 text-lg border-2 border-orange-200 rounded-xl focus:border-orange-500 focus:ring-0 transition-colors bg-white/50 resize-none"
          maxLength={800}
        />
        <div className="flex justify-between text-sm text-gray-500 mt-2">
          <span>✨ Una buena descripción ayuda a vender mejor</span>
          <span>{data.descripcion.length}/800</span>
        </div>
      </div>

      {/* Tiempo de elaboración */}
      <div>
        <label className="flex items-center text-lg font-semibold text-gray-800 mb-3">
          <ClockIcon className="w-6 h-6 mr-2 text-orange-500" />
          Tiempo que toma crear este producto
        </label>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {TIEMPOS_ELABORACION.map((tiempo) => (
            <button
              key={tiempo}
              onClick={() => updateData('producto', 'tiempoElaboracion', tiempo)}
              className={`
                p-3 rounded-xl border-2 transition-all duration-200 text-center
                ${data.tiempoElaboracion === tiempo
                  ? 'border-orange-500 bg-orange-50 text-orange-800'
                  : 'border-orange-200 bg-white/50 hover:border-orange-300'
                }
              `}
            >
              {tiempo}
            </button>
          ))}
        </div>
        
        <p className="text-sm text-gray-600 mt-2">
          ⏱️ Esto ayuda a los compradores a planificar su compra
        </p>
      </div>

      {/* Materiales */}
      <div>
        <label className="flex items-center text-lg font-semibold text-gray-800 mb-3">
          <TagIcon className="w-6 h-6 mr-2 text-orange-500" />
          Materiales principales
        </label>
        
        {/* Materiales seleccionados */}
        {data.materiales.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {data.materiales.map((material) => (
                <span
                  key={material}
                  className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm"
                >
                  {material}
                  <button
                    onClick={() => removeMaterial(material)}
                    className="ml-2 text-green-600 hover:text-green-800"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}
        
        {/* Materiales comunes */}
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700 mb-2">Materiales comunes:</p>
          <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
            {MATERIALES_COMUNES.map((material) => (
              <button
                key={material}
                onClick={() => addMaterial(material)}
                disabled={data.materiales.includes(material)}
                className={`
                  px-3 py-1 text-sm rounded-full transition-colors
                  ${data.materiales.includes(material)
                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    : 'bg-orange-100 text-orange-700 hover:bg-orange-200'
                  }
                `}
              >
                {material}
              </button>
            ))}
          </div>
        </div>
        
        {/* Agregar material personalizado */}
        <div className="flex space-x-2">
          <input
            type="text"
            value={customMaterial}
            onChange={(e) => setCustomMaterial(e.target.value)}
            placeholder="Otro material..."
            className="flex-1 px-3 py-2 border-2 border-orange-200 rounded-lg focus:border-orange-500 focus:ring-0 transition-colors bg-white/50"
            onKeyPress={(e) => e.key === 'Enter' && addCustomMaterial()}
          />
          <button
            onClick={addCustomMaterial}
            className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            Agregar
          </button>
        </div>
      </div>

      {/* Técnica artesanal */}
      <div>
        <label className="block text-lg font-semibold text-gray-800 mb-3">
          🎨 Técnica artesanal utilizada
        </label>
        
        <div className="space-y-2">
          {TECNICAS_ARTESANALES.map((tecnica) => (
            <label key={tecnica} className="flex items-center">
              <input
                type="radio"
                name="tecnica"
                value={tecnica}
                checked={data.tecnica === tecnica}
                onChange={(e) => updateData('producto', 'tecnica', e.target.value)}
                className="sr-only"
              />
              <div className={`
                flex-1 p-3 rounded-xl border-2 cursor-pointer transition-all duration-200
                ${data.tecnica === tecnica
                  ? 'border-orange-500 bg-orange-50 text-orange-800'
                  : 'border-orange-200 bg-white/50 hover:border-orange-300'
                }
              `}>
                {tecnica}
              </div>
            </label>
          ))}
          
          {/* Técnica personalizada */}
          {data.tecnica === 'Otra técnica' && (
            <input
              type="text"
              value={customTecnica}
              onChange={(e) => setCustomTecnica(e.target.value)}
              placeholder="Describe tu técnica especial..."
              className="w-full px-4 py-3 border-2 border-orange-200 rounded-xl focus:border-orange-500 focus:ring-0 transition-colors bg-white/50"
            />
          )}
        </div>
      </div>

      {/* Validación */}
      <div className="space-y-3">
        {data.precio <= 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-center">
            <p className="text-amber-800 text-sm">
              💰 Por favor establece un precio para tu producto
            </p>
          </div>
        )}
        
        {data.descripcion.trim() === '' && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-center">
            <p className="text-amber-800 text-sm">
              📝 Una descripción ayuda mucho a vender tu producto
            </p>
          </div>
        )}
      </div>

      {/* Ejemplo de descripción */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <h4 className="text-sm font-semibold text-blue-800 mb-2">
          💡 Ejemplo de buena descripción:
        </h4>
        <p className="text-sm text-blue-700 italic">
          "Hermoso huipil bordado a mano con técnica tradicional zapoteca. 
          Cada flor está bordada con hilos de algodón en colores vibrantes que 
          representan la naturaleza de Oaxaca. El diseño ha sido transmitido 
          por generaciones en mi familia. Perfecto para ocasiones especiales 
          o uso diario. Tiempo de elaboración: 3 semanas."
        </p>
      </div>
    </div>
  );
}
