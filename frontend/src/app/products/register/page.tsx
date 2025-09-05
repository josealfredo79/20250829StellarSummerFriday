'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  ArrowLeftIcon, 
  UserIcon, 
  DocumentTextIcon,
  CheckCircleIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';
import { WalletButton } from '@/components';

export default function ProductRegisterPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    artesanName: '',
    community: '',
    experience: '',
    speciality: '',
    productName: '',
    description: '',
    price: '',
    materials: '',
    technique: ''
  });

  const totalSteps = 4;

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    alert('Producto registrado exitosamente en la blockchain!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Link 
                href="/"
                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors mr-6"
              >
                <ArrowLeftIcon className="w-5 h-5 mr-2" />
                Volver al Inicio
              </Link>
              
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center text-white font-bold">
                  R
                </div>
                <span className="ml-2 text-lg font-bold text-gray-900">Registro de Productos</span>
              </div>
            </div>
            
            <WalletButton />
          </div>
        </div>
      </header>

      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">
              Paso {currentStep} de {totalSteps}
            </h2>
            <div className="flex space-x-2">
              {[1, 2, 3, 4].map((step) => (
                <div
                  key={step}
                  className={`w-3 h-3 rounded-full ${
                    step <= currentStep ? 'bg-green-500' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
          
          <div className="mt-2 bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          
          {currentStep === 1 && (
            <div className="p-8">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <UserIcon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Cuentanos sobre ti
                </h3>
                <p className="text-gray-600">
                  Informacion basica sobre tu trabajo artesanal y tu comunidad
                </p>
              </div>

              <div className="space-y-6 max-w-2xl mx-auto">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Como te llamas?
                  </label>
                  <input
                    type="text"
                    value={formData.artesanName}
                    onChange={(e) => updateFormData('artesanName', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                    placeholder="Tu nombre completo"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    De que comunidad eres?
                  </label>
                  <input
                    type="text"
                    value={formData.community}
                    onChange={(e) => updateFormData('community', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                    placeholder="Nombre de tu comunidad o pueblo"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cuanto tiempo llevas haciendo artesanias?
                  </label>
                  <select
                    value={formData.experience}
                    onChange={(e) => updateFormData('experience', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                  >
                    <option value="">Selecciona una opcion</option>
                    <option value="menos-1">Menos de 1 año</option>
                    <option value="1-3">1 a 3 años</option>
                    <option value="3-5">3 a 5 años</option>
                    <option value="5-10">5 a 10 años</option>
                    <option value="mas-10">Mas de 10 años</option>
                    <option value="tradicion-familiar">Es tradicion familiar</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="p-8">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🎨</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Tu especialidad artesanal
                </h3>
                <p className="text-gray-600">
                  Que tipo de artesanias haces mejor?
                </p>
              </div>

              <div className="space-y-6 max-w-2xl mx-auto">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">
                    Selecciona tu especialidad principal:
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { id: 'textiles', label: 'Textiles', desc: 'Huipiles, ropa, tapetes' },
                      { id: 'ceramica', label: 'Ceramica', desc: 'Ollas, platos, figuras' },
                      { id: 'joyeria', label: 'Joyeria', desc: 'Collares, aretes, pulseras' },
                      { id: 'madera', label: 'Madera', desc: 'Mascaras, figuras, muebles' },
                      { id: 'cuero', label: 'Cuero', desc: 'Bolsos, cinturones, calzado' },
                      { id: 'fibras', label: 'Fibras', desc: 'Canastos, sombreros, bolsos' }
                    ].map((specialty) => (
                      <button
                        key={specialty.id}
                        onClick={() => updateFormData('speciality', specialty.id)}
                        className={`text-left p-4 border-2 rounded-lg transition-all ${
                          formData.speciality === specialty.id
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="text-lg font-semibold">{specialty.label}</div>
                        <div className="text-sm text-gray-600">{specialty.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="p-8">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DocumentTextIcon className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Detalles de tu producto
                </h3>
                <p className="text-gray-600">
                  Cuentanos sobre el producto que quieres vender
                </p>
              </div>

              <div className="space-y-6 max-w-2xl mx-auto">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Como se llama tu producto?
                  </label>
                  <input
                    type="text"
                    value={formData.productName}
                    onChange={(e) => updateFormData('productName', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                    placeholder="Ej: Huipil bordado tradicional"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Describe tu producto
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => updateFormData('description', e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                    placeholder="Cuentanos que hace especial tu producto, que materiales usas, cuanto tiempo tardas en hacerlo..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Precio (en XLM)
                    </label>
                    <input
                      type="number"
                      value={formData.price}
                      onChange={(e) => updateFormData('price', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                      placeholder="50"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Materiales principales
                    </label>
                    <input
                      type="text"
                      value={formData.materials}
                      onChange={(e) => updateFormData('materials', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                      placeholder="Ej: Algodon, hilo de seda"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Que tecnica usas?
                  </label>
                  <input
                    type="text"
                    value={formData.technique}
                    onChange={(e) => updateFormData('technique', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                    placeholder="Ej: Telar de cintura, bordado a mano"
                  />
                </div>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="p-8">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircleIcon className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Ya casi terminamos!
                </h3>
                <p className="text-gray-600">
                  Revisa tu informacion antes de registrar el producto en blockchain
                </p>
              </div>

              <div className="max-w-2xl mx-auto space-y-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Resumen de tu registro:</h4>
                  
                  <div className="space-y-3 text-sm">
                    <div><strong>Artesano:</strong> {formData.artesanName}</div>
                    <div><strong>Comunidad:</strong> {formData.community}</div>
                    <div><strong>Experiencia:</strong> {formData.experience}</div>
                    <div><strong>Especialidad:</strong> {formData.speciality}</div>
                    <div><strong>Producto:</strong> {formData.productName}</div>
                    <div><strong>Precio:</strong> {formData.price} XLM</div>
                    <div><strong>Materiales:</strong> {formData.materials}</div>
                    <div><strong>Tecnica:</strong> {formData.technique}</div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-6">
                  <h4 className="font-semibold text-blue-900 mb-4">Al registrar tu producto obtienes:</h4>
                  <ul className="space-y-2 text-sm text-blue-800">
                    <li>✅ Certificado de autenticidad en blockchain</li>
                    <li>✅ Proteccion contra falsificaciones</li>
                    <li>✅ Acceso a compradores globales</li>
                    <li>✅ Regalias automaticas por cada venta</li>
                    <li>✅ Preservacion de tu tecnica tradicional</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          <div className="border-t bg-gray-50 px-8 py-6">
            <div className="flex justify-between">
              <button
                onClick={prevStep}
                disabled={currentStep === 1}
                className={`flex items-center px-6 py-3 rounded-lg font-semibold transition-all ${
                  currentStep === 1
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                <ArrowLeftIcon className="w-5 h-5 mr-2" />
                Anterior
              </button>

              {currentStep < totalSteps ? (
                <button
                  onClick={nextStep}
                  className="flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-green-700 transition-all transform hover:scale-105"
                >
                  Siguiente
                  <ArrowRightIcon className="w-5 h-5 ml-2" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="flex items-center px-8 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg font-semibold hover:from-green-700 hover:to-blue-700 transition-all transform hover:scale-105"
                >
                  <CheckCircleIcon className="w-5 h-5 mr-2" />
                  Registrar Producto
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 text-center">
          <h4 className="font-semibold text-amber-900 mb-2">Necesitas ayuda?</h4>
          <p className="text-amber-800 text-sm mb-4">
            Si tienes dudas sobre algun paso, no dudes en contactarnos
          </p>
          <button className="bg-amber-200 text-amber-900 px-4 py-2 rounded-lg hover:bg-amber-300 transition-colors">
            Contactar Soporte
          </button>
        </div>
      </div>
    </div>
  );
} 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: 'white',
              border: '1px solid #e5e7eb',
            },
          }}
        />
      </HydrationSuppressionWrapper>
    </NoSSR>
  );
}
