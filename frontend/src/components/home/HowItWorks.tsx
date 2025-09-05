'use client';

import { CheckCircleIcon, UserPlusIcon, ShoppingBagIcon, CreditCardIcon } from '@heroicons/react/24/outline';

const steps = [
  {
    id: 1,
    title: 'Regístrate y Conecta tu Wallet',
    description: 'Crea tu cuenta y conecta tu wallet de Stellar para comenzar a comprar o vender productos artesanales',
    icon: UserPlusIcon,
    details: [
      'Registro rápido y seguro',
      'Conecta wallet compatible con Stellar',
      'Verificación de identidad opcional'
    ],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 2,
    title: 'Explora y Compra Productos',
    description: 'Navega por nuestra amplia selección de productos artesanales únicos y auténticos',
    icon: ShoppingBagIcon,
    details: [
      'Catálogo de productos verificados',
      'Filtros por categoría y precio',
      'Reseñas y calificaciones reales'
    ],
    color: 'from-purple-500 to-pink-500'
  },
  {
    id: 3,
    title: 'Transacciones Seguras',
    description: 'Realiza pagos seguros con contratos inteligentes que protegen tanto a compradores como vendedores',
    icon: CreditCardIcon,
    details: [
      'Pagos instantáneos en XLM',
      'Protección con smart contracts',
      'Sistema de garantías automático'
    ],
    color: 'from-green-500 to-emerald-500'
  }
];

function StepCard({ step, index }: { step: typeof steps[0], index: number }) {
  return (
    <div className="relative">
      {/* Connector Line */}
      {index < steps.length - 1 && (
        <div className="hidden lg:block absolute top-1/2 left-full w-full h-px bg-gradient-to-r from-white/30 to-transparent z-0 transform -translate-y-1/2" />
      )}
      
      <div className="relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 md:p-8 hover:bg-white/20 transition-all duration-300 group">
        {/* Step Number */}
        <div className={`absolute -top-4 -left-4 w-8 h-8 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
          {step.id}
        </div>
        
        {/* Icon */}
        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${step.color} p-4 mb-6 group-hover:scale-110 transition-transform duration-300`}>
          <step.icon className="w-full h-full text-white" />
        </div>
        
        {/* Content */}
        <h3 className="text-xl md:text-2xl font-bold text-white mb-4">
          {step.title}
        </h3>
        
        <p className="text-blue-100 mb-6 leading-relaxed">
          {step.description}
        </p>
        
        {/* Details List */}
        <ul className="space-y-3">
          {step.details.map((detail, detailIndex) => (
            <li key={detailIndex} className="flex items-center text-sm text-blue-100">
              <CheckCircleIcon className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
              {detail}
            </li>
          ))}
        </ul>
        
        {/* Hover Effect Border */}
        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${step.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none`} />
      </div>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <div className="text-white">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          ¿Cómo Funciona?
        </h2>
        <p className="text-lg text-blue-100 max-w-3xl mx-auto">
          Descubre lo fácil que es formar parte de nuestro marketplace de artesanías. 
          En solo 3 pasos estarás comprando o vendiendo productos únicos.
        </p>
      </div>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-4 relative">
        {steps.map((step, index) => (
          <StepCard key={step.id} step={step} index={index} />
        ))}
      </div>

      {/* Call to Action */}
      <div className="text-center mt-16">
        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            ¿Listo para Comenzar?
          </h3>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Únete a nuestra comunidad de artesanos y compradores. Experimenta el futuro 
            del comercio artesanal con tecnología blockchain.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg">
              Comenzar como Comprador
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 border border-white/30 hover:border-white/50">
              Vender mis Productos
            </button>
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
        <div className="flex flex-col items-center p-6">
          <div className="text-3xl mb-3">🚀</div>
          <h4 className="font-semibold mb-2">Inicio Rápido</h4>
          <p className="text-sm text-blue-100">Configura tu cuenta en menos de 5 minutos</p>
        </div>
        
        <div className="flex flex-col items-center p-6">
          <div className="text-3xl mb-3">💎</div>
          <h4 className="font-semibold mb-2">Calidad Garantizada</h4>
          <p className="text-sm text-blue-100">Productos artesanales verificados y auténticos</p>
        </div>
        
        <div className="flex flex-col items-center p-6">
          <div className="text-3xl mb-3">🔒</div>
          <h4 className="font-semibold mb-2">100% Seguro</h4>
          <p className="text-sm text-blue-100">Protección total con smart contracts</p>
        </div>
        
        <div className="flex flex-col items-center p-6">
          <div className="text-3xl mb-3">🌟</div>
          <h4 className="font-semibold mb-2">Soporte 24/7</h4>
          <p className="text-sm text-blue-100">Ayuda disponible cuando la necesites</p>
        </div>
      </div>
    </div>
  );
}
