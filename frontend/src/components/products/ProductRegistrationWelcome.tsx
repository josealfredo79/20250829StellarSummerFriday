'use client';

import { useState } from 'react';
import { ArrowRightIcon, HeartIcon, StarIcon, GlobeAltIcon } from '@heroicons/react/24/outline';

interface ProductRegistrationWelcomeProps {
  onStart: () => void;
  className?: string;
}

export default function ProductRegistrationWelcome({ onStart, className = '' }: ProductRegistrationWelcomeProps) {
  return (
    <div className={`min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 ${className}`}>
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-amber-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/3 w-28 h-28 bg-red-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6">
        <div className="w-full max-w-md mx-auto text-center">
          
          {/* Welcome Icon */}
          <div className="mb-8">
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center shadow-2xl">
              <span className="text-4xl text-white">🎨</span>
            </div>
          </div>

          {/* Main Message */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
              ¡Bienvenido,
              <br />
              <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                Artesano!
              </span>
            </h1>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              Comparte tus creaciones únicas con el mundo entero
            </p>
          </div>

          {/* Benefits */}
          <div className="space-y-4 mb-8">
            <div className="flex items-center justify-start space-x-3 p-3 bg-white/70 backdrop-blur-sm rounded-xl border border-orange-200">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <StarIcon className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-gray-800 font-medium">Proceso simple y seguro</span>
            </div>
            
            <div className="flex items-center justify-start space-x-3 p-3 bg-white/70 backdrop-blur-sm rounded-xl border border-orange-200">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <HeartIcon className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-gray-800 font-medium">Tus tradiciones valoradas</span>
            </div>
            
            <div className="flex items-center justify-start space-x-3 p-3 bg-white/70 backdrop-blur-sm rounded-xl border border-orange-200">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <GlobeAltIcon className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-gray-800 font-medium">Alcance global garantizado</span>
            </div>
          </div>

          {/* Process Preview */}
          <div className="mb-8 p-4 bg-white/80 backdrop-blur-sm rounded-xl border border-orange-200">
            <h3 className="text-sm font-semibold text-gray-600 mb-3 uppercase tracking-wide">
              Solo 5 pasos fáciles
            </h3>
            <div className="flex justify-center space-x-2">
              {[1, 2, 3, 4, 5].map((step) => (
                <div
                  key={step}
                  className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-400 to-red-500 text-white text-sm font-bold flex items-center justify-center shadow-lg"
                >
                  {step}
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-600 mt-2">
              ⏱️ Aproximadamente 8 minutos
            </p>
          </div>

          {/* CTA Button */}
          <button
            onClick={onStart}
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl group"
          >
            <span className="flex items-center justify-center">
              🚀 Comenzar Registro
              <ArrowRightIcon className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>

          {/* Help Link */}
          <div className="mt-6">
            <button className="text-orange-600 hover:text-orange-700 text-sm font-medium transition-colors">
              🤔 ¿Necesitas ayuda? Toca aquí
            </button>
          </div>

          {/* Cultural Note */}
          <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-xl">
            <p className="text-sm text-amber-800 leading-relaxed">
              💫 <strong>Tu arte cuenta una historia.</strong> Ayúdanos a compartir la belleza 
              y tradición de tu trabajo con personas de todo el mundo que valorarán 
              su autenticidad y significado cultural.
            </p>
          </div>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
