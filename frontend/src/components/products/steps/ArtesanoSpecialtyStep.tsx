'use client';

interface ArtesanoSpecialtyStepProps {
  data: {
    tipoArtesania: string[];
  };
  updateData: (section: string, field: string, value: any) => void;
}

const TIPOS_ARTESANIA = [
  { id: 'textiles', name: 'Textiles', icon: '🧵', description: 'Huipiles, rebozos, tapetes' },
  { id: 'ceramica', name: 'Cerámica', icon: '🏺', description: 'Ollas, jarros, figuras' },
  { id: 'madera', name: 'Madera', icon: '🪵', description: 'Tallados, máscaras, juguetes' },
  { id: 'metal', name: 'Metal', icon: '⚒️', description: 'Joyería, herramientas' },
  { id: 'piedra', name: 'Piedra', icon: '🗿', description: 'Esculturas, molcajetes' },
  { id: 'cuero', name: 'Cuero', icon: '👜', description: 'Bolsas, cinturones, sandalias' },
  { id: 'vidrio', name: 'Vidrio', icon: '🔮', description: 'Vasos, figuras sopladas' },
  { id: 'papel', name: 'Papel', icon: '📜', description: 'Papel amate, piñatas' },
  { id: 'fibras', name: 'Fibras Naturales', icon: '🌾', description: 'Canastas, petates, sombreros' },
  { id: 'joyeria', name: 'Joyería', icon: '💍', description: 'Collares, aretes, pulseras' },
  { id: 'pintura', name: 'Pintura', icon: '🎨', description: 'Arte popular, murales' },
  { id: 'otros', name: 'Otros', icon: '✨', description: 'Otras especialidades' }
];

export default function ArtesanoSpecialtyStep({ data, updateData }: ArtesanoSpecialtyStepProps) {
  const toggleTipo = (tipoId: string) => {
    const currentTipos = data.tipoArtesania;
    const newTipos = currentTipos.includes(tipoId)
      ? currentTipos.filter(id => id !== tipoId)
      : [...currentTipos, tipoId];
    
    updateData('artesano', 'tipoArtesania', newTipos);
  };

  return (
    <div className="space-y-6">
      {/* Instrucciones */}
      <div className="text-center">
        <p className="text-lg text-gray-700 leading-relaxed">
          Selecciona el tipo de artesanías que creas
        </p>
        <p className="text-sm text-gray-600 mt-2">
          💡 Puedes elegir más de una especialidad
        </p>
      </div>

      {/* Grid de Tipos de Artesanía */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {TIPOS_ARTESANIA.map((tipo) => {
          const isSelected = data.tipoArtesania.includes(tipo.id);
          
          return (
            <button
              key={tipo.id}
              onClick={() => toggleTipo(tipo.id)}
              className={`
                relative p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 text-left
                ${isSelected
                  ? 'border-orange-500 bg-orange-50 shadow-lg'
                  : 'border-orange-200 bg-white/50 hover:border-orange-300 hover:bg-orange-25'
                }
              `}
            >
              {/* Selection indicator */}
              {isSelected && (
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
              )}
              
              {/* Icon */}
              <div className="text-3xl mb-3 text-center">
                {tipo.icon}
              </div>
              
              {/* Name */}
              <h3 className="font-semibold text-gray-900 text-center mb-2">
                {tipo.name}
              </h3>
              
              {/* Description */}
              <p className="text-xs text-gray-600 text-center leading-tight">
                {tipo.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selecciones actuales */}
      {data.tipoArtesania.length > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <h4 className="text-sm font-semibold text-green-800 mb-2">
            ✅ Tus especialidades seleccionadas:
          </h4>
          <div className="flex flex-wrap gap-2">
            {data.tipoArtesania.map((tipoId) => {
              const tipo = TIPOS_ARTESANIA.find(t => t.id === tipoId);
              return tipo ? (
                <span
                  key={tipoId}
                  className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm"
                >
                  <span className="mr-1">{tipo.icon}</span>
                  {tipo.name}
                </span>
              ) : null;
            })}
          </div>
        </div>
      )}

      {/* Mensaje de validación */}
      {data.tipoArtesania.length === 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
          <p className="text-amber-800">
            👆 Por favor selecciona al menos una especialidad para continuar
          </p>
        </div>
      )}

      {/* Información adicional */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <h4 className="text-sm font-semibold text-blue-800 mb-2">
          💡 ¿Por qué es importante?
        </h4>
        <div className="space-y-2 text-sm text-blue-700">
          <p>• Los compradores buscan productos por categoría</p>
          <p>• Te ayuda a conectar con el público adecuado</p>
          <p>• Facilita que encuentren exactamente lo que buscas crear</p>
          <p>• Puedes cambiar o agregar especialidades más tarde</p>
        </div>
      </div>

      {/* Especialidad personalizada */}
      {data.tipoArtesania.includes('otros') && (
        <div className="mt-4">
          <label className="block text-lg font-semibold text-gray-800 mb-3">
            ✨ Describe tu especialidad única
          </label>
          <input
            type="text"
            placeholder="Ej: Bordados con técnica ancestral maya"
            className="w-full px-4 py-3 text-lg border-2 border-orange-200 rounded-xl focus:border-orange-500 focus:ring-0 transition-colors bg-white/50"
          />
          <p className="text-sm text-gray-600 mt-2">
            🎯 Esto ayudará a destacar tu trabajo único
          </p>
        </div>
      )}
    </div>
  );
}
