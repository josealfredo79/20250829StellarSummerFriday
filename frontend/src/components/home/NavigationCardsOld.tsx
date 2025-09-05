'use client';

import Link from 'next/link';
import { 
  ShoppingBagIcon, 
  PaintBrushIcon, 
  ChartBarIcon, 
  InformationCircleIcon 
} from '@heroicons/react/24/outline';

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShoppingBagIcon, UserGroupIcon, CogIcon, InformationCircleIcon } from '@heroicons/react/24/outline';
import { useAuth } from '@/store/walletStore';
import WalletConnectionModal from '../WalletConnectionModal';

const navigationOptions = [
  {
    id: 'comprar',
    title: 'Comprar Productos',
    description: 'Explora y compra productos artesanales únicos de creadores verificados',
    icon: ShoppingBagIcon,
    gradient: 'from-blue-500 to-cyan-500',
    href: '/marketplace',
    requiresAuth: true,
    requiredRole: 'buyer' as const,
    features: ['Productos verificados', 'Pagos seguros', 'Garantía blockchain']
  },
  {
    id: 'vender',
    title: 'Portal del Artesano',
    description: 'Registra y vende tus productos artesanales con tecnología blockchain',
    icon: UserGroupIcon,
    gradient: 'from-purple-500 to-pink-500',
    href: '/artisan',
    requiresAuth: true,
    requiredRole: 'artisan' as const,
    features: ['Registro de productos', 'Gestión de inventario', 'Analytics avanzados']
  },
  {
    id: 'gestion',
    title: 'Gestión CRUD',
    description: 'Administra registros y datos en la blockchain de forma directa',
    icon: CogIcon,
    gradient: 'from-emerald-500 to-teal-500',
    href: '/admin',
    requiresAuth: true,
    requiredRole: null, // Cualquier usuario autenticado
    features: ['Operaciones CRUD', 'Blockchain directo', 'Herramientas admin']
  },
  {
    id: 'info',
    title: 'Información',
    description: 'Aprende sobre blockchain, smart contracts y nuestra tecnología',
    icon: InformationCircleIcon,
    gradient: 'from-orange-500 to-red-500',
    href: '/info',
    requiresAuth: false,
    requiredRole: null,
    features: ['Documentación', 'Tutoriales', 'FAQ y soporte']
  }
];

export default function NavigationCards() {
  const router = useRouter();
  const { isAuthenticated, isArtisan, isBuyer } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [selectedOption, setSelectedOption] = useState<typeof navigationOptions[0] | null>(null);

  const handleCardClick = (option: typeof navigationOptions[0]) => {
    // Si no requiere autenticación, navegar directamente
    if (!option.requiresAuth) {
      router.push(option.href);
      return;
    }

    // Si no está autenticado, mostrar modal
    if (!isAuthenticated) {
      setSelectedOption(option);
      setShowModal(true);
      return;
    }

    // Si requiere un rol específico, verificar
    if (option.requiredRole) {
      const hasRequiredRole = (
        (option.requiredRole === 'artisan' && isArtisan) ||
        (option.requiredRole === 'buyer' && isBuyer)
      );

      if (!hasRequiredRole) {
        // Mostrar modal para cambio de rol o crear nueva cuenta
        setSelectedOption(option);
        setShowModal(true);
        return;
      }
    }

    // Todo en orden, navegar
    router.push(option.href);
  };

  const handleModalSuccess = (role?: 'buyer' | 'artisan') => {
    setShowModal(false);
    
    if (selectedOption && role) {
      // Verificar si el rol coincide con lo requerido
      if (!selectedOption.requiredRole || selectedOption.requiredRole === role) {
        router.push(selectedOption.href);
      }
    }
    
    setSelectedOption(null);
  };

  const getCardStatus = (option: typeof navigationOptions[0]) => {
    if (!option.requiresAuth) return 'available';
    if (!isAuthenticated) return 'requires-auth';
    
    if (option.requiredRole) {
      const hasRole = (
        (option.requiredRole === 'artisan' && isArtisan) ||
        (option.requiredRole === 'buyer' && isBuyer)
      );
      return hasRole ? 'available' : 'wrong-role';
    }
    
    return 'available';
  };

  const getStatusIndicator = (status: string, requiredRole?: 'buyer' | 'artisan' | null) => {
    switch (status) {
      case 'requires-auth':
        return (
          <div className="absolute top-3 right-3 bg-yellow-500 text-white text-xs px-2 py-1 rounded-full">
            🔐 Requiere Wallet
          </div>
        );
      case 'wrong-role':
        return (
          <div className="absolute top-3 right-3 bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
            {requiredRole === 'artisan' ? '🎨 Solo Artesanos' : '🛒 Solo Compradores'}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="text-center text-white">
      {/* Header */}
      <div className="mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          ¿Qué Quieres Hacer?
        </h2>
        <p className="text-lg text-blue-100 max-w-3xl mx-auto">
          Elige tu camino en nuestro marketplace descentralizado. 
          Cada opción está diseñada para una experiencia única y segura.
        </p>
      </div>

      {/* Navigation Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {navigationOptions.map((option) => {
          const status = getCardStatus(option);
          const isAvailable = status === 'available';
          
          return (
            <div
              key={option.id}
              onClick={() => handleCardClick(option)}
              className={`group relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 transition-all duration-300 cursor-pointer
                ${isAvailable 
                  ? 'hover:bg-white/20 hover:scale-105' 
                  : 'hover:bg-white/15 opacity-90'
                }
              `}
            >
              {/* Status Indicator */}
              {getStatusIndicator(status, option.requiredRole)}
              
              {/* Icon */}
              <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${option.gradient} p-4 group-hover:scale-110 transition-transform duration-300`}>
                <option.icon className="w-full h-full text-white" />
              </div>
              
              {/* Content */}
              <h3 className="text-xl font-bold mb-3">{option.title}</h3>
              <p className="text-blue-100 mb-6 text-sm leading-relaxed">
                {option.description}
              </p>
              
              {/* Features */}
              <ul className="space-y-2 mb-6">
                {option.features.map((feature, index) => (
                  <li key={index} className="flex items-center justify-center text-xs text-blue-200">
                    <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2"></span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              {/* CTA Button */}
              <button className={`w-full bg-gradient-to-r ${option.gradient} hover:brightness-110 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform group-hover:scale-105`}>
                {status === 'requires-auth' ? 'Conectar y Acceder' : 
                 status === 'wrong-role' ? 'Cambiar Rol' : 
                 'Acceder'}
              </button>
              
              {/* Hover Effect */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${option.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none`} />
            </div>
          );
        })}
      </div>

      {/* Authentication Modal */}
      <WalletConnectionModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setSelectedOption(null);
        }}
        onSuccess={handleModalSuccess}
        requiredRole={selectedOption?.requiredRole || null}
      />
    </div>
  );
}export default function NavigationCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {navigationOptions.map((option) => (
        <Link
          key={option.id}
          href={option.href}
          className="group block"
        >
          <div className={`
            relative overflow-hidden rounded-2xl ${option.bgColor} 
            border border-gray-200 p-6 h-full transition-all duration-300 
            transform hover:scale-105 hover:shadow-xl group-hover:border-gray-300
          `}>
            {/* Background gradient effect */}
            <div className={`
              absolute inset-0 bg-gradient-to-br ${option.gradient} 
              opacity-0 group-hover:opacity-5 transition-opacity duration-300
            `} />
            
            {/* Icon */}
            <div className="relative z-10 mb-4">
              <div className={`
                w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center
                group-hover:shadow-md transition-all duration-300
              `}>
                <option.icon className={`w-6 h-6 ${option.iconColor}`} />
              </div>
            </div>

            {/* Content */}
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors">
                {option.title}
              </h3>
              
              <p className="text-gray-600 text-sm leading-relaxed mb-6 group-hover:text-gray-700 transition-colors">
                {option.description}
              </p>

              {/* CTA Button */}
              <div className={`
                inline-flex items-center px-4 py-2 bg-gradient-to-r ${option.gradient} 
                text-white text-sm font-medium rounded-lg shadow-sm
                group-hover:shadow-md transform group-hover:scale-105 transition-all duration-300
              `}>
                <span>{option.action}</span>
                <svg 
                  className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-white opacity-10 rounded-full -mr-10 -mt-10 group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-white opacity-5 rounded-full -ml-8 -mb-8 group-hover:scale-110 transition-transform duration-500" />
          </div>
        </Link>
      ))}
    </div>
  );
}
