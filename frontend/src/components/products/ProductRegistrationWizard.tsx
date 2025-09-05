'use client';

import { useState, useEffect } from 'react';
import { ArrowLeftIcon, ArrowRightIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import ArtesanoInfoStep from './steps/ArtesanoInfoStep';
import ArtesanoSpecialtyStep from './steps/ArtesanoSpecialtyStep';
import ProductPhotosStep from './steps/ProductPhotosStep';
import ProductDetailsStep from './steps/ProductDetailsStep';
import ConfirmationStep from './steps/ConfirmationStep';

interface ProductRegistrationData {
  // Información del Artesano
  artesano: {
    nombre: string;
    comunidad: string;
    tipoArtesania: string[];
    experiencia: number;
    historia?: string;
  };
  // Información del Producto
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

const INITIAL_DATA: ProductRegistrationData = {
  artesano: {
    nombre: '',
    comunidad: '',
    tipoArtesania: [],
    experiencia: 1,
    historia: ''
  },
  producto: {
    fotos: [],
    nombre: '',
    descripcion: '',
    precio: 0,
    moneda: 'MXN',
    tiempoElaboracion: '',
    materiales: [],
    tecnica: ''
  }
};

interface ProductRegistrationWizardProps {
  onComplete: (data: ProductRegistrationData) => void;
  onCancel: () => void;
}

export default function ProductRegistrationWizard({ onComplete, onCancel }: ProductRegistrationWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [data, setData] = useState<ProductRegistrationData>(INITIAL_DATA);
  const [isAutoSaving, setIsAutoSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  const totalSteps = 5;

  // Auto-guardado cada 10 segundos
  useEffect(() => {
    const saveTimer = setInterval(() => {
      setIsAutoSaving(true);
      // Simular guardado
      setTimeout(() => {
        setIsAutoSaving(false);
        setLastSaved(new Date());
      }, 1000);
    }, 10000);

    return () => clearInterval(saveTimer);
  }, [data]);

  const updateData = (section: keyof ProductRegistrationData, field: string, value: any) => {
    setData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return data.artesano.nombre.trim() !== '' && data.artesano.comunidad.trim() !== '';
      case 2:
        return data.artesano.tipoArtesania.length > 0;
      case 3:
        return data.producto.fotos.length > 0 && data.producto.nombre.trim() !== '';
      case 4:
        return data.producto.precio > 0 && data.producto.descripcion.trim() !== '';
      case 5:
        return true;
      default:
        return false;
    }
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 1:
        return '👤 Cuéntanos sobre ti';
      case 2:
        return '🎨 Tu especialidad artesanal';
      case 3:
        return '📸 Muestra tu creación';
      case 4:
        return '💰 Detalles del producto';
      case 5:
        return '✅ Confirmación final';
      default:
        return '';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      {/* Header con progreso */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-orange-200 sticky top-0 z-40">
        <div className="max-w-2xl mx-auto px-4 py-4">
          {/* Navigation */}
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className="flex items-center text-orange-600 hover:text-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeftIcon className="w-5 h-5 mr-2" />
              Atrás
            </button>

            <div className="text-center">
              <div className="text-sm text-gray-600 font-medium">
                Paso {currentStep} de {totalSteps}
              </div>
            </div>

            <button
              onClick={onCancel}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              Cancelar
            </button>
          </div>

          {/* Progress Bar */}
          <div className="relative">
            <div className="overflow-hidden h-2 text-xs flex rounded-full bg-orange-200">
              <div
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-500"
              />
            </div>
            
            {/* Step Indicators */}
            <div className="flex justify-between mt-2">
              {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => (
                <div
                  key={step}
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                    step <= currentStep
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {step <= currentStep ? (
                    step < currentStep ? <CheckCircleIcon className="w-4 h-4" /> : step
                  ) : (
                    step
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Auto-save indicator */}
          {(isAutoSaving || lastSaved) && (
            <div className="mt-2 text-center">
              {isAutoSaving ? (
                <span className="text-xs text-orange-600">
                  💾 Guardando...
                </span>
              ) : (
                <span className="text-xs text-green-600">
                  ✅ Guardado hace {Math.floor((Date.now() - lastSaved!.getTime()) / 1000)} segundos
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-orange-200 p-8">
          
          {/* Step Title */}
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              {getStepTitle()}
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto rounded-full"></div>
          </div>

          {/* Step Content */}
          <div className="min-h-[400px]">
            {currentStep === 1 && (
              <ArtesanoInfoStep data={data.artesano} updateData={updateData} />
            )}
            {currentStep === 2 && (
              <ArtesanoSpecialtyStep data={data.artesano} updateData={updateData} />
            )}
            {currentStep === 3 && (
              <ProductPhotosStep data={data.producto} updateData={updateData} />
            )}
            {currentStep === 4 && (
              <ProductDetailsStep data={data.producto} updateData={updateData} />
            )}
            {currentStep === 5 && (
              <ConfirmationStep data={data} onComplete={onComplete} />
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-orange-200">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className="px-6 py-3 text-orange-600 border border-orange-300 rounded-xl hover:bg-orange-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              ⬅ Anterior
            </button>

            {currentStep < totalSteps ? (
              <button
                onClick={nextStep}
                disabled={!canProceed()}
                className="px-8 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl hover:from-orange-600 hover:to-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 flex items-center"
              >
                Continuar
                <ArrowRightIcon className="w-5 h-5 ml-2" />
              </button>
            ) : (
              <button
                onClick={() => onComplete(data)}
                className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 flex items-center"
              >
                🚀 Publicar Producto
              </button>
            )}
}

// Los componentes de pasos ya están importados arriba
const ArtesanoInfoStep = ({ data, updateData }: any) => <div>Información Artesano</div>;
const ArtesanoSpecialtyStep = ({ data, updateData }: any) => <div>Especialidad</div>;
const ProductPhotosStep = ({ data, updateData }: any) => <div>Fotos Producto</div>;
const ProductDetailsStep = ({ data, updateData }: any) => <div>Detalles Producto</div>;
const ConfirmationStep = ({ data, onComplete }: any) => <div>Confirmación</div>;
