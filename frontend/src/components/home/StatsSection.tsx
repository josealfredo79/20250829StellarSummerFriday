'use client';

import { useEffect, useState } from 'react';

const stats = [
  {
    id: 'products',
    label: 'Productos Activos',
    value: 234,
    icon: '📊',
    suffix: '+'
  },
  {
    id: 'artisans',
    label: 'Artesanos Verificados',
    value: 67,
    icon: '👥',
    suffix: '+'
  },
  {
    id: 'certificates',
    label: 'Certificados Emitidos',
    value: 189,
    icon: '✅',
    suffix: '+'
  },
  {
    id: 'contracts',
    label: 'Contratos Inteligentes',
    value: 1,
    icon: '🔗',
    suffix: ''
  },
  {
    id: 'volume',
    label: 'Volumen Transacciones',
    value: 15.7,
    icon: '💰',
    suffix: 'K XLM'
  },
  {
    id: 'rating',
    label: 'Calificación Promedio',
    value: 4.9,
    icon: '⭐',
    suffix: '/5'
  }
];

// Hook para animación de contadores
function useCountUp(end: number, duration: number = 2000) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    const startValue = 0;
    
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = startValue + (end - startValue) * easeOutQuart;
      
      setCount(currentCount);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [end, duration, isVisible]);

  return { count, setIsVisible };
}

function StatCard({ stat }: { stat: typeof stats[0] }) {
  const { count, setIsVisible } = useCountUp(stat.value, 2000);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById(`stat-${stat.id}`);
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [stat.id, setIsVisible]);

  const displayValue = stat.id === 'volume' || stat.id === 'rating' 
    ? count.toFixed(1) 
    : Math.floor(count).toLocaleString();

  return (
    <div 
      id={`stat-${stat.id}`}
      className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
    >
      {/* Icon */}
      <div className="text-4xl md:text-5xl mb-3">
        {stat.icon}
      </div>
      
      {/* Value */}
      <div className="text-2xl md:text-3xl font-bold text-white mb-2">
        {displayValue}{stat.suffix}
      </div>
      
      {/* Label */}
      <div className="text-blue-100 text-sm md:text-base font-medium">
        {stat.label}
      </div>
    </div>
  );
}

export default function StatsSection() {
  return (
    <div className="text-center text-white">
      {/* Header */}
      <div className="mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Confianza en Números
        </h2>
        <p className="text-lg text-blue-100 max-w-2xl mx-auto">
          Nuestra plataforma crece día a día gracias a la confianza de artesanos y compradores
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
        {stats.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </div>

      {/* Trust Indicators */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4">
            <span className="text-2xl">🔐</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Seguridad Blockchain</h3>
          <p className="text-blue-100 text-sm">
            Todas las transacciones están protegidas por la tecnología Stellar
          </p>
        </div>
        
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4">
            <span className="text-2xl">⚡</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Transacciones Rápidas</h3>
          <p className="text-blue-100 text-sm">
            Confirmaciones en segundos con comisiones mínimas
          </p>
        </div>
        
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4">
            <span className="text-2xl">🌍</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Acceso Global</h3>
          <p className="text-blue-100 text-sm">
            Conecta artesanos y compradores de todo el mundo
          </p>
        </div>
      </div>
    </div>
  );
}
