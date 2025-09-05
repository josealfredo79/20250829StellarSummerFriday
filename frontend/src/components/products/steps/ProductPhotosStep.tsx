'use client';

import { useState, useRef } from 'react';
import { PhotoIcon, XMarkIcon, ArrowUpTrayIcon } from '@heroicons/react/24/outline';

interface ProductPhotosStepProps {
  data: {
    fotos: File[];
    nombre: string;
  };
  updateData: (section: string, field: string, value: any) => void;
}

export default function ProductPhotosStep({ data, updateData }: ProductPhotosStepProps) {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(Array.from(e.target.files));
    }
  };

  const handleFiles = async (files: File[]) => {
    setUploading(true);
    
    // Filtrar solo imágenes
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    
    // Simular procesamiento de imágenes
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const newFotos = [...data.fotos, ...imageFiles].slice(0, 5); // Máximo 5 fotos
    updateData('producto', 'fotos', newFotos);
    setUploading(false);
  };

  const removePhoto = (index: number) => {
    const newFotos = data.fotos.filter((_, i) => i !== index);
    updateData('producto', 'fotos', newFotos);
  };

  const openFileSelector = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-6">
      {/* Instrucciones */}
      <div className="text-center">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          📸 Muestra tu hermosa creación
        </h3>
        <p className="text-gray-600">
          Las fotos son lo más importante para atraer compradores
        </p>
      </div>

      {/* Área de subida principal */}
      <div
        className={`
          relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300
          ${dragActive 
            ? 'border-orange-500 bg-orange-50' 
            : 'border-orange-300 bg-orange-25 hover:border-orange-400'
          }
          ${uploading ? 'pointer-events-none' : 'cursor-pointer'}
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={openFileSelector}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleChange}
          className="hidden"
        />

        {uploading ? (
          <div className="space-y-4">
            <div className="w-16 h-16 mx-auto bg-orange-100 rounded-full flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <p className="text-orange-600 font-medium">
              📷 Procesando tus fotos...
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="w-16 h-16 mx-auto bg-orange-100 rounded-full flex items-center justify-center">
              <PhotoIcon className="w-8 h-8 text-orange-600" />
            </div>
            
            <div>
              <p className="text-lg font-medium text-gray-800 mb-2">
                Toca para subir fotos o arrastra aquí
              </p>
              <p className="text-sm text-gray-600">
                Hasta 5 fotos • JPG, PNG • Máximo 10MB cada una
              </p>
            </div>

            <button
              type="button"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105"
            >
              <ArrowUpTrayIcon className="w-5 h-5 mr-2" />
              Seleccionar Fotos
            </button>
          </div>
        )}
      </div>

      {/* Fotos subidas */}
      {data.fotos.length > 0 && (
        <div>
          <h4 className="text-lg font-semibold text-gray-800 mb-4">
            📸 Tus fotos ({data.fotos.length}/5)
          </h4>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {data.fotos.map((foto, index) => (
              <div key={index} className="relative group">
                <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden shadow-lg">
                  <img
                    src={URL.createObjectURL(foto)}
                    alt={`Producto ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Botón eliminar */}
                <button
                  onClick={() => removePhoto(index)}
                  className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center hover:bg-red-600"
                >
                  <XMarkIcon className="w-4 h-4" />
                </button>

                {/* Indicador de foto principal */}
                {index === 0 && (
                  <div className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                    Principal
                  </div>
                )}
              </div>
            ))}
            
            {/* Botón agregar más fotos */}
            {data.fotos.length < 5 && (
              <button
                onClick={openFileSelector}
                className="aspect-square border-2 border-dashed border-orange-300 rounded-xl flex flex-col items-center justify-center text-orange-600 hover:border-orange-500 hover:bg-orange-50 transition-colors"
              >
                <PhotoIcon className="w-8 h-8 mb-2" />
                <span className="text-sm font-medium">Agregar</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Nombre del producto */}
      <div>
        <label className="block text-lg font-semibold text-gray-800 mb-3">
          ✏️ Nombre de tu producto
        </label>
        <input
          type="text"
          value={data.nombre}
          onChange={(e) => updateData('producto', 'nombre', e.target.value)}
          placeholder="Ej: Huipil bordado a mano de Oaxaca"
          className="w-full px-4 py-4 text-lg border-2 border-orange-200 rounded-xl focus:border-orange-500 focus:ring-0 transition-colors bg-white/50"
          maxLength={80}
        />
        <div className="flex justify-between text-sm text-gray-500 mt-2">
          <span>💡 Sé específico para atraer más compradores</span>
          <span>{data.nombre.length}/80</span>
        </div>
      </div>

      {/* Consejos para buenas fotos */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <h4 className="text-sm font-semibold text-blue-800 mb-2">
          📷 Consejos para fotos que venden:
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-blue-700">
          <div>✅ Luz natural (cerca de ventana)</div>
          <div>✅ Fondo limpio y simple</div>
          <div>✅ Muestra detalles únicos</div>
          <div>✅ Diferentes ángulos</div>
          <div>✅ Producto como protagonista</div>
          <div>✅ Fotos nítidas y claras</div>
        </div>
      </div>

      {/* Validación */}
      {data.fotos.length === 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
          <p className="text-amber-800">
            📸 Necesitas al menos una foto para continuar
          </p>
        </div>
      )}

      {data.nombre.trim() === '' && data.fotos.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
          <p className="text-amber-800">
            ✏️ Por favor escribe el nombre de tu producto
          </p>
        </div>
      )}
    </div>
  );
}
