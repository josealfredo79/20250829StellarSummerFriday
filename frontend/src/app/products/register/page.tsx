'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  ArrowLeftIcon, 
  UserIcon, 
  DocumentTextIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  PhotoIcon,
  XMarkIcon,
  CloudArrowUpIcon
} from '@heroicons/react/24/outline';
import { WalletButton } from '@/components';
import { useWalletStore } from '@/store/wallet';
import { createProduct } from '@/services/sorobanMarketplace';
import { signTransaction } from '@stellar/freighter-api';

export default function ProductRegisterPage() {
  const { publicKey } = useWalletStore();
  const [currentStep, setCurrentStep] = useState(1);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [transactionHash, setTransactionHash] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    artesanName: '',
    community: '',
    experience: '',
    speciality: '',
    productName: '',
    description: '',
    price: '',
    materials: '',
    technique: '',
    images: [] as File[]
  });

  const totalSteps = 5;

  const updateFormData = (field: string, value: string | File[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const fileArray = Array.from(files);
      const currentImages = formData.images;
      const newImages = [...currentImages, ...fileArray].slice(0, 5); // Máximo 5 imágenes
      updateFormData('images', newImages);
    }
  };

  const removeImage = (index: number) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    updateFormData('images', newImages);
  };

  const getImagePreview = (file: File) => {
    return URL.createObjectURL(file);
  };

  const nextStep = () => {
    // Validación especial para el paso 4 (fotos)
    if (currentStep === 4 && formData.images.length === 0) {
      alert('Por favor sube al menos una foto de tu artesanía antes de continuar');
      return;
    }
    
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    if (isSubmitting) return; // Prevenir múltiples clicks
    
    if (!publicKey) {
      alert('Por favor conecta tu wallet primero');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      console.log('🚀 Iniciando registro de producto en blockchain...');
      
      // 1) Asegurar categoría válida del enum ProductCategory del contrato
      //    Enum válido: Artesanias, ProductosOrganicos, Textiles, Joyeria, Ceramica, Madera, Cuero,
      //                  Alimentos, Cosmeticos, Hogar, Arte, Otros
      const VALID_PRODUCT_CATEGORIES = new Set([
        'Artesanias',
        'ProductosOrganicos',
        'Textiles',
        'Joyeria',
        'Ceramica',
        'Madera',
        'Cuero',
        'Alimentos',
        'Cosmeticos',
        'Hogar',
        'Arte',
        'Otros',
      ]);

      // Mapear desde técnica/descripción a una categoría enum válida
      const technique = (formData.technique || '').toLowerCase();
      const mappedCategory = (
        technique.includes('tej') || technique.includes('bord')
          ? 'Textiles'
          : technique.includes('cer')
          ? 'Ceramica'
          : technique.includes('mad') || technique.includes('tall')
          ? 'Madera'
          : technique.includes('orf') || technique.includes('joy')
          ? 'Joyeria'
          : technique.includes('pin') || technique.includes('esc') || technique.includes('arte')
          ? 'Arte'
          : 'Artesanias'
      );

      const category = VALID_PRODUCT_CATEGORIES.has(mappedCategory)
        ? mappedCategory
        : 'Artesanias';
      
  // 2) Crear producto en blockchain usando la API oficial de Soroban
  const result = await createProduct({
    name: formData.productName,
    description: formData.description,
    price: formData.price,
    publicKey: publicKey!,
  });
      
      console.log('✅ Producto creado exitosamente en blockchain:', result);
      
      // Guardar hash de transacción para mostrar al usuario
      if (result.success && result.message) {
        setTransactionHash(result.message);
      }
      
      setShowSuccessModal(true);
      
    } catch (error) {
      console.error('💥 Error registrando producto:', error);
      
      let errorMessage = 'Error al registrar el producto en la blockchain.';
      
      if (error instanceof Error) {
        if (error.message.includes('User declined access')) {
          errorMessage = 'Transacción cancelada por el usuario.';
        } else if (error.message.includes('insufficient balance')) {
          errorMessage = 'Saldo insuficiente para la transacción.';
        } else if (error.message.includes('simulation')) {
          errorMessage = 'Error en la simulación de la transacción. Verifica los datos.';
        } else {
          errorMessage = `Error: ${error.message}`;
        }
      }
      
      alert(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSuccessClose = () => {
    setShowSuccessModal(false);
    // Redirigir a la página de productos después de cerrar
    window.location.href = '/products';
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
              {[1, 2, 3, 4, 5].map((step) => (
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
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <PhotoIcon className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Fotos de tu artesania
                </h3>
                <p className="text-gray-600">
                  Sube fotos hermosas de tu producto para atraer compradores
                </p>
              </div>

              <div className="space-y-6 max-w-2xl mx-auto">
                {/* Galería de fotos subidas */}
                {formData.images.length > 0 && (
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">
                      Fotos subidas ({formData.images.length}/5)
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                      {formData.images.map((file, index) => (
                        <div key={index} className="relative group">
                          <img
                            src={getImagePreview(file)}
                            alt={`Foto ${index + 1}`}
                            className="w-full h-32 object-cover rounded-lg border-2 border-gray-200"
                          />
                          <button
                            onClick={() => removeImage(index)}
                            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <XMarkIcon className="w-4 h-4" />
                          </button>
                          <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                            {index === 0 ? 'Principal' : `Foto ${index + 1}`}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Área de subida de fotos */}
                <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-blue-400 transition-colors bg-gray-50 hover:bg-blue-50">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="photo-upload"
                    disabled={formData.images.length >= 5}
                  />
                  <label
                    htmlFor="photo-upload"
                    className={`cursor-pointer flex flex-col items-center ${formData.images.length >= 5 ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <CloudArrowUpIcon className="w-16 h-16 text-blue-400 mb-4" />
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">
                      {formData.images.length === 0 ? 'Sube tus primeras fotos' : 'Agregar más fotos'}
                    </h4>
                    <p className="text-gray-600 mb-4">
                      {formData.images.length >= 5 
                        ? 'Máximo 5 fotos alcanzado' 
                        : 'Arrastra y suelta o haz click para subir'
                      }
                    </p>
                    <div className="bg-white px-6 py-3 rounded-lg border border-gray-300 font-semibold text-blue-600">
                      {formData.images.length >= 5 ? 'Límite alcanzado' : 'Seleccionar fotos'}
                    </div>
                  </label>
                </div>

                {/* Consejos para mejores fotos */}
                <div className="bg-blue-50 rounded-xl p-6">
                  <h4 className="font-semibold text-blue-900 mb-4 flex items-center">
                    <span className="text-2xl mr-2">📸</span>
                    Consejos para fotos que vendan
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
                    <div className="space-y-2">
                      <p>• Usa luz natural del día</p>
                      <p>• Muestra detalles únicos</p>
                      <p>• Incluye diferentes ángulos</p>
                    </div>
                    <div className="space-y-2">
                      <p>• Fondo limpio y simple</p>
                      <p>• Enfoque claro y nítido</p>
                      <p>• La primera foto es la más importante</p>
                    </div>
                  </div>
                </div>

                {formData.images.length === 0 && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-center">
                    <p className="text-amber-800 font-medium">
                      ⚠️ Es importante subir al menos una foto para continuar
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {currentStep === 5 && (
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
                    <div><strong>Técnica:</strong> {formData.technique}</div>
                    <div><strong>Fotos subidas:</strong> {formData.images.length} imagen{formData.images.length !== 1 ? 'es' : ''}</div>
                  </div>
                  
                  {formData.images.length > 0 && (
                    <div className="mt-4">
                      <h5 className="font-medium text-gray-800 mb-2">Vista previa de fotos:</h5>
                      <div className="flex space-x-2 overflow-x-auto">
                        {formData.images.slice(0, 3).map((file, index) => (
                          <img
                            key={index}
                            src={getImagePreview(file)}
                            alt={`Preview ${index + 1}`}
                            className="w-16 h-16 object-cover rounded-lg border"
                          />
                        ))}
                        {formData.images.length > 3 && (
                          <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-xs text-gray-600">
                            +{formData.images.length - 3}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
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
                  disabled={currentStep === 4 && formData.images.length === 0}
                  className={`flex items-center px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 ${
                    currentStep === 4 && formData.images.length === 0
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-blue-600 to-green-600 text-white hover:from-blue-700 hover:to-green-700'
                  }`}
                >
                  Siguiente
                  <ArrowRightIcon className="w-5 h-5 ml-2" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className={`flex items-center px-8 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 ${
                    isSubmitting
                      ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                      : 'bg-gradient-to-r from-green-600 to-blue-600 text-white hover:from-green-700 hover:to-blue-700'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Registrando...
                    </>
                  ) : (
                    <>
                      <CheckCircleIcon className="w-5 h-5 mr-2" />
                      Registrar Producto
                    </>
                  )}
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

      {/* Modal de éxito */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 text-center shadow-2xl transform transition-all">
            <div className="mb-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircleIcon className="w-12 h-12 text-green-600" />
              </div>
              <div className="space-y-2 mb-4">
                <div className="text-4xl">🎉</div>
                <h2 className="text-2xl font-bold text-gray-900">
                  ¡Producto Registrado en Blockchain!
                </h2>
              </div>
              <p className="text-gray-600 mb-6">
                Tu artesanía ha sido registrada exitosamente en la blockchain de Stellar. 
                Ahora está protegida y certificada para siempre.
              </p>
            </div>
            
            {/* Información de la transacción */}
            {transactionHash && (
              <div className="bg-blue-50 rounded-xl p-4 mb-6">
                <h3 className="font-semibold text-blue-900 mb-2">📜 Certificado Blockchain</h3>
                <div className="text-xs text-blue-800 break-all bg-white rounded p-2 border">
                  <div className="font-mono">{transactionHash}</div>
                </div>
                <a 
                  href={`https://stellar.expert/explorer/testnet/tx/${transactionHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 text-sm underline mt-2 inline-block"
                >
                  Ver en Stellar Explorer ↗
                </a>
              </div>
            )}
            
            <div className="bg-green-50 rounded-xl p-4 mb-6">
              <h3 className="font-semibold text-green-900 mb-3">¡Felicidades! Ahora tienes:</h3>
              <div className="space-y-2 text-sm text-green-800">
                <div className="flex items-center">
                  <CheckCircleIcon className="w-4 h-4 mr-2 text-green-600" />
                  Certificado blockchain único e inmutable
                </div>
                <div className="flex items-center">
                  <CheckCircleIcon className="w-4 h-4 mr-2 text-green-600" />
                  Protección contra copias verificable
                </div>
                <div className="flex items-center">
                  <CheckCircleIcon className="w-4 h-4 mr-2 text-green-600" />
                  Acceso al marketplace global
                </div>
                <div className="flex items-center">
                  <CheckCircleIcon className="w-4 h-4 mr-2 text-green-600" />
                  Datos almacenados en Stellar Network
                </div>
              </div>
            </div>
            
            <button
              onClick={handleSuccessClose}
              className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-green-700 hover:to-blue-700 transition-all transform hover:scale-105"
            >
              Ver mis productos
            </button>
            
            <p className="text-xs text-gray-500 mt-4">
              ⭐ Tu arte tradicional ahora vive en la blockchain de Stellar para siempre
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
