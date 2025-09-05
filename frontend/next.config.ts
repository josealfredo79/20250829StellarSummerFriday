import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optimizaciones de Performance
  experimental: {
    optimizeCss: true,
    optimizePackageImports: [
      'lucide-react',
      '@stellar/stellar-sdk',
      'zustand'
    ],
  },
  
  // Optimizaciones de Build
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? {
      exclude: ['error', 'warn']
    } : false,
  },
  
  // Optimizaciones de Imagen
  images: {
    formats: ['image/webp', 'image/avif'],
  },
  
  // Headers de Performance
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          }
        ],
      },
    ];
  },
  
  // Compresión
  compress: true,
};

export default nextConfig;
