# Prompt de Diseño UX/UI - Conexión de Wallet Profesional
## Artisan Marketplace - Stellar Blockchain

---

## 🎯 **Objetivos del Diseño**

### **Usuario Final**
- Artesanos que quieren registrar y vender productos
- Compradores que buscan productos auténticos
- Usuarios nuevos en blockchain (necesitan guía clara)

### **Experiencia Deseada**
- **Simplicidad**: Proceso de conexión en 3 clics máximo
- **Confianza**: Indicadores visuales de seguridad blockchain
- **Claridad**: Explicaciones sin jerga técnica
- **Accesibilidad**: Funciona en móvil y desktop perfectamente

---

## 🎨 **Sistema de Diseño**

### **Paleta de Colores**
```css
/* Primarios */
--wallet-primary: #3B82F6;      /* Azul confianza */
--wallet-success: #10B981;      /* Verde conexión exitosa */
--wallet-warning: #F59E0B;      /* Ámbar precaución */
--wallet-error: #EF4444;        /* Rojo error */

/* Secundarios */
--wallet-bg: rgba(255,255,255,0.95);
--wallet-border: rgba(59,130,246,0.2);
--wallet-shadow: rgba(0,0,0,0.1);
```

### **Tipografía**
- **Títulos**: Inter Bold, 18-24px
- **Cuerpo**: Inter Medium, 14-16px  
- **Detalles**: Inter Regular, 12-14px
- **Addresses**: Mono space, 12px

### **Espaciado**
- **Micro**: 4px, 8px
- **Estándar**: 12px, 16px, 24px
- **Macro**: 32px, 48px

---

## 🔧 **Componentes de Interfaz**

### **1. Header Wallet Button**
```
Estado: Desconectado
┌─────────────────────────┐
│  🔗 Conectar Wallet     │  ← Botón principal header
└─────────────────────────┘

Estado: Conectado  
┌─────────────────────────┐
│  👤 G4C7...J8K9  ⚡    │  ← Address truncado + indicador
└─────────────────────────┘
```

### **2. Modal de Conexión Principal**
```
┌──────────────────────────────────────┐
│  ✨ Conecta tu Wallet                │
│                                      │
│  🔐 Conectarse es seguro y gratuito  │
│                                      │
│  ┌─ Freighter Detectado ────────────┐ │
│  │  🦌 Freighter Wallet             │ │
│  │  Extensión oficial de Stellar    │ │
│  │  [ Conectar Ahora ]              │ │
│  └──────────────────────────────────┘ │
│                                      │
│  📱 ¿No tienes wallet?               │
│  [ Instalar Freighter ]             │
└──────────────────────────────────────┘
```

### **3. Estados de Proceso**
```
Conectando:
┌──────────────────────┐
│  ⏳ Conectando...    │  ← Spinner animado
│  Confirma en Freighter │
└──────────────────────┘

Éxito:
┌──────────────────────┐
│  ✅ ¡Conectado!      │  ← Animación de éxito
│  G4C7...J8K9        │
└──────────────────────┘

Error:
┌──────────────────────┐
│  ❌ Error conexión   │  ← Mensaje claro
│  [ Reintentar ]     │
└──────────────────────┘
```

---

## 🚀 **Flujo de Usuario (User Journey)**

### **Paso 1: Llegada a la Página**
```
Usuario llega → Ve botón "Conectar Wallet" → Click
```

### **Paso 2: Modal de Bienvenida**
```
Modal se abre → Explica beneficios → Detecta Freighter automáticamente
```

### **Paso 3: Proceso de Conexión**
```
Click "Conectar" → Freighter popup → Usuario autoriza → Confirmación
```

### **Paso 4: Estado Conectado**
```
Modal se cierra → Header muestra estado → Acceso a funcionalidades
```

---

## 📱 **Responsive Design**

### **Desktop (>768px)**
- Modal centrado, 400px ancho
- Botones grandes, hover effects
- Tooltips informativos

### **Móvil (<768px)**  
- Modal fullscreen bottom sheet
- Botones touch-friendly (44px min)
- Swipe gestures intuitivos

---

## 🔐 **Mensajes de Seguridad**

### **Confianza y Transparencia**
```
✅ "Tu wallet permanece bajo tu control"
🔐 "Conexión segura vía protocolo Stellar"
⚡ "Sin comisiones por conectar"
🌐 "Trabaja con Stellar Testnet/Mainnet"
```

### **Guías para Principiantes**
```
❓ "¿Qué es una wallet?"
💡 "¿Por qué necesito conectarme?"
🎯 "¿Cómo funciona la autenticación?"
📖 "Tutorial paso a paso"
```

---

## ⚡ **Micro-interacciones**

### **Animaciones Sutiles**
- **Hover**: Escala 1.02, duración 200ms
- **Loading**: Spinner suave, opacity pulse
- **Success**: Check animado, green flash
- **Error**: Shake effect, red highlight

### **Feedback Visual**
- **Estados**: Loading, success, error, idle
- **Transiciones**: Ease-out, 300ms estándar
- **Focus**: Outline azul accesible

---

## 🛠 **Especificaciones Técnicas**

### **Estructura de Componentes**
```
WalletConnectionModal/
├── WalletButton.tsx           ← Botón header
├── ConnectionModal.tsx        ← Modal principal  
├── WalletStatus.tsx          ← Indicador estado
├── FreighterDetector.tsx     ← Detección automática
├── ConnectionSteps.tsx       ← Guía paso a paso
├── ErrorHandler.tsx          ← Manejo errores
└── SuccessConfirmation.tsx   ← Confirmación éxito
```

### **Estados de Aplicación**
```typescript
interface WalletState {
  isConnected: boolean;
  isConnecting: boolean; 
  publicKey: string | null;
  error: string | null;
  freighterDetected: boolean;
  networkType: 'testnet' | 'mainnet';
}
```

### **Props y APIs**
```typescript
interface WalletConnectionProps {
  onConnect?: (publicKey: string) => void;
  onDisconnect?: () => void;
  onError?: (error: string) => void;
  showNetworkSwitch?: boolean;
  autoDetect?: boolean;
}
```

---

## 🎪 **Casos de Uso Especiales**

### **Usuario Primera Vez**
1. Welcome tour automático
2. Explicación beneficios blockchain
3. Link a tutorial Freighter
4. Soporte paso a paso

### **Usuario Experimentado**  
1. Conexión rápida 1-click
2. Switching entre wallets
3. Network selection
4. Advanced settings

### **Errores Comunes**
1. Freighter no instalado → Link descarga
2. Usuario rechaza → Explicar por qué necesario
3. Red incorrecta → Guía cambio network
4. Conexión perdida → Auto-reconexión

---

## 📊 **Métricas de Éxito**

### **UX Metrics**
- **Time to Connect**: < 30 segundos
- **Success Rate**: > 95%
- **User Drop-off**: < 10% en modal
- **Mobile Usability**: 100% responsive

### **Technical Metrics**
- **Loading Time**: < 2 segundos
- **Error Recovery**: Automática
- **Accessibility**: WCAG 2.1 AA
- **Browser Support**: 99% modern browsers

---

## 🎨 **Mockups de Referencia**

### **Inspiración de Diseño**
- **MetaMask**: Simplicidad y claridad
- **Phantom**: Onboarding suave  
- **Rainbow**: Animaciones deliciosas
- **Coinbase**: Confianza y profesionalismo

### **Mejores Prácticas**
- Loading states informativos
- Error messages accionables  
- Success confirmations satisfactorias
- Progressive disclosure para features avanzadas

---

**🚀 OBJETIVO: Crear la experiencia de conexión de wallet más intuitiva y confiable del ecosistema Stellar, que convierta usuarios web2 en usuarios blockchain sin fricción.**
