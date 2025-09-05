# 🎨 Stellar Artisan Marketplace - Diseño UI/UX Principal

## 🎯 Concepto de Diseño

### **Visión**
Una plataforma elegante y moderna que conecte artesanos con compradores a través de blockchain, transmitiendo confianza, autenticidad y calidad artesanal.

### **Principios de Diseño**
- **Claridad**: Navegación intuitiva y propósito claro
- **Confianza**: Elementos visuales que refuercen la seguridad blockchain
- **Artesanal**: Estética que respete y celebre el trabajo artesanal
- **Modernidad**: UI contemporánea sin sacrificar usabilidad

---

## 🏗️ Estructura de la Página Principal

### **1. Hero Section (Área Principal)**
```
┌─────────────────────────────────────────────────────────────┐
│  [Logo]                    [Connect Wallet] [Language]      │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│           Descubre Productos Artesanales                    │
│              Únicos en Blockchain                           │
│                                                             │
│    Conectamos artesanos con compradores a través de        │
│         la tecnología Stellar Soroban                      │
│                                                             │
│     [Explorar Productos]  [Ser Artesano]                  │
│                                                             │
│              ✓ Autenticidad Garantizada                    │
│              ✓ Regalías para Artesanos                     │
│              ✓ Certificaciones On-Chain                    │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### **2. Navigation Cards (Opciones Principales)**
```
┌──────────────┬──────────────┬──────────────┬──────────────┐
│   🛍️ COMPRAR │  👨‍🎨 VENDER   │   📋 GESTIÓN  │   ℹ️ INFO    │
│              │              │              │              │
│ Explora el   │ Registrate   │ Panel de     │ Cómo         │
│ marketplace  │ como         │ control para │ funciona     │
│ y descubre   │ artesano y   │ artesanos    │ la           │
│ productos    │ vende tus    │ registrados  │ plataforma   │
│ únicos       │ creaciones   │              │              │
│              │              │              │              │
│ [Explorar]   │ [Registrar]  │ [Mi Panel]   │ [Aprender]   │
└──────────────┴──────────────┴──────────────┴──────────────┘
```

### **3. Featured Categories (Categorías Destacadas)**
```
┌─────────────────────────────────────────────────────────────┐
│                   Categorías Populares                      │
├─────────────────────────────────────────────────────────────┤
│  [🏺 Cerámica]  [👕 Textiles]  [💎 Joyería]  [🖼️ Arte]    │
│                                                             │
│  [🧴 Cosmética] [🍯 Alimentos] [🏠 Hogar]  [🔧 Otros]     │
└─────────────────────────────────────────────────────────────┘
```

### **4. Stats & Trust Section**
```
┌─────────────────────────────────────────────────────────────┐
│              Confianza en Números                           │
├─────────────────────────────────────────────────────────────┤
│   📊 Productos    👥 Artesanos    ✅ Certificados         │
│     Activos       Verificados     Emitidos                │
│                                                             │
│   🔗 Contratos    💰 Volumen      ⭐ Calificación          │
│     Inteligentes  Transacciones   Promedio                │
└─────────────────────────────────────────────────────────────┘
```

### **5. How It Works (Cómo Funciona)**
```
┌─────────────────────────────────────────────────────────────┐
│                    ¿Cómo Funciona?                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  1️⃣ CONECTA       2️⃣ EXPLORA      3️⃣ COMPRA/VENDE       │
│                                                             │
│  Conecta tu       Descubre        Realiza transacciones   │
│  wallet Stellar   productos       seguras con             │
│  de forma         auténticos      certificación           │
│  segura           y únicos        blockchain              │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎨 Especificaciones de Diseño

### **Paleta de Colores**
```css
/* Primarios */
--stellar-blue: #4F46E5    /* Azul Stellar principal */
--stellar-light: #818CF8   /* Azul claro para acentos */
--stellar-dark: #312E81    /* Azul oscuro para contraste */

/* Secundarios */
--artisan-gold: #F59E0B    /* Dorado artesanal */
--success-green: #10B981   /* Verde para estados exitosos */
--warning-amber: #F97316   /* Ámbar para advertencias */

/* Neutros */
--gray-50: #F9FAFB
--gray-100: #F3F4F6
--gray-500: #6B7280
--gray-900: #111827
```

### **Tipografía**
```css
/* Headers */
font-family: 'Inter', sans-serif;
font-weight: 600-800;

/* Body text */
font-family: 'Inter', sans-serif;
font-weight: 400-500;

/* Accent/Handwritten touch */
font-family: 'Caveat', cursive; /* Para elementos artesanales */
```

### **Espaciado y Grids**
- **Container máximo**: 1200px
- **Grid principal**: 12 columnas con gap de 24px
- **Spacing scale**: 4, 8, 12, 16, 24, 32, 48, 64, 96px
- **Border radius**: 8px para cards, 12px para botones principales

---

## 🚀 Componentes Clave

### **1. Wallet Connection Button**
```
Estado Desconectado:
┌─────────────────────┐
│ 🔗 Connect Wallet   │
└─────────────────────┘

Estado Conectado:
┌─────────────────────┐
│ 👤 GXXX...XXXX ↓   │
│   • Mi Perfil       │
│   • Mis Productos   │
│   • Desconectar     │
└─────────────────────┘
```

### **2. Action Cards (Tarjetas de Acción)**
```
┌──────────────────────┐
│  [Icono Grande]      │
│                      │
│    Título Claro      │
│                      │
│  Descripción breve   │
│  en 2-3 líneas que   │
│  explique la acción  │
│                      │
│   [Call to Action]   │
└──────────────────────┘
```

### **3. Stats Counter**
```
┌──────────────┐
│  📊 1,234    │
│  Productos   │
│  Activos     │
└──────────────┘
```

---

## 🎯 User Experience (UX)

### **User Journeys Principales**

#### **1. Comprador Nuevo**
1. Llega → Ve hero section clara
2. Entiende propuesta → Explora categorías
3. Ve productos → Conecta wallet si necesario
4. Compra → Proceso guiado

#### **2. Artesano Nuevo**
1. Llega → Identifica "Ser Artesano"
2. Lee beneficios → Se registra
3. Conecta wallet → Completa perfil
4. Crea productos → Inicia ventas

#### **3. Usuario Existente**
1. Llega → Conecta wallet automáticamente
2. Ve dashboard personalizado → Acceso directo a funciones
3. Gestiona productos/compras → Workflow eficiente

### **Micro-interacciones**
- Hover effects sutiles en cards y botones
- Loading states para operaciones blockchain
- Success/error toasts para feedback inmediato
- Smooth transitions entre secciones

### **Responsive Breakpoints**
- **Desktop**: 1024px+ (experiencia completa)
- **Tablet**: 768px-1023px (navegación adaptada)
- **Mobile**: <768px (stack vertical, menú hamburguesa)

---

## 🔧 Implementación Técnica

### **Estructura de Componentes**
```
src/app/page.tsx                    # Página principal
├── components/home/
│   ├── HeroSection.tsx             # Sección principal
│   ├── NavigationCards.tsx         # Tarjetas de navegación
│   ├── FeaturedCategories.tsx      # Categorías populares
│   ├── StatsSection.tsx            # Estadísticas y confianza
│   ├── HowItWorks.tsx              # Cómo funciona
│   └── WalletConnection.tsx        # Conexión wallet
└── components/ui/
    ├── Button.tsx                  # Botones reutilizables
    ├── Card.tsx                    # Cards base
    └── Badge.tsx                   # Badges y etiquetas
```

### **Estados de la Aplicación**
- **wallet**: Estado de conexión y usuario
- **ui**: Estados de loading, modales, toasts
- **products**: Cache de productos para preview
- **routing**: Navegación y estado de página actual

---

## ✅ Criterios de Validación

### **Usabilidad**
- [ ] La propuesta de valor es clara en 5 segundos
- [ ] Los CTAs principales son obvios y atractivos
- [ ] La navegación es intuitiva sin explicación
- [ ] Funciona perfectamente en mobile

### **Performance**
- [ ] Carga inicial < 2 segundos
- [ ] Interacciones fluidas sin lag
- [ ] Imágenes optimizadas y lazy loading
- [ ] Bundle size optimizado

### **Accesibilidad**
- [ ] Contraste WCAG AA compliant
- [ ] Navegación por teclado funcional
- [ ] Screen readers compatibles
- [ ] Textos alternativos en imágenes

### **Conversión**
- [ ] Path claro para cada tipo de usuario
- [ ] Confianza establecida visualmente
- [ ] Fricción mínima para comenzar
- [ ] Beneficios claros y prominentes

---

Este diseño equilibra modernidad con calidez artesanal, establece confianza a través de elementos blockchain, y guía claramente a los usuarios hacia sus objetivos principales.
