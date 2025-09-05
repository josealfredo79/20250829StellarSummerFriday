'use client';

import Link from 'next/link';
import { 
  ShoppingBagIcon, 
  PaintBrushIcon, 
  ChartBarIcon, 
  InformationCircleIcon 
} from '@heroicons/react/24/outline';

const navigationOptions = [
  {
    id: 'comprar',
    title: '🛍️ COMPRAR',
    description: 'Explora el marketplace y descubre productos únicos creados por artesanos verificados',
    action: 'Explorar',
    href: '/marketplace',
    icon: ShoppingBagIcon,
    gradient: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600'
  },
  {
    id: 'vender',
    title: '👨‍🎨 VENDER',
    description: 'Regístrate como artesano y vende tus creaciones con certificación blockchain',
    action: 'Registrar',
    href: '/products/register',
    icon: PaintBrushIcon,
    gradient: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-600'
  },
  {
    id: 'gestion',
    title: '📋 GESTIÓN',
    description: 'Panel de control para artesanos registrados. Gestiona productos, órdenes y ganancias',
    action: 'Mi Panel',
    href: '/artisan',
    icon: ChartBarIcon,
    gradient: 'from-green-500 to-green-600',
    bgColor: 'bg-green-50',
    iconColor: 'text-green-600'
  },
  {
    id: 'info',
    title: 'ℹ️ INFO',
    description: 'Cómo funciona la plataforma, tecnología blockchain y guías para usuarios',
    action: 'Aprender',
    href: '/about',
    icon: InformationCircleIcon,
    gradient: 'from-amber-500 to-amber-600',
    bgColor: 'bg-amber-50',
    iconColor: 'text-amber-600'
  }
];

export default function NavigationCards() {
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
