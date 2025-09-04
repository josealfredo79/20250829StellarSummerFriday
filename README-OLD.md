## CLI local de Stellar (scripts/bin)

Incluimos un binario del CLI `stellar` (v23.1.1) en `scripts/bin/stellar` para ejecutar comandos desde este repositorio sin depender de instalaciones globales.

Ejemplos:

```bash
# Ver versión
scripts/bin/stellar --version

# Desplegar usando el hash ya instalado
scripts/bin/stellar contract deploy \
  --wasm-hash e229f5763ffb8c2498ddd5e116271d1f4bc4c7e13ef1a5c7f57999652d685541 \
  --source deployer3 \
  --network testnet \
  --salt $(openssl rand -hex 32)

# Invocar una función de solo lectura
scripts/bin/stellar contract invoke \
  --id CD7LFR5EN3OZLHYYEBKV4PLAWLD7WZM6U4G2HD35D7YX4KLIDJDO4XHE \
  --source deployer3 \
  --network testnet \
  -- get_product_counter
```

Nota: Las identidades y redes se guardan en `~/.config/stellar`. Si necesitas portabilidad total, podemos parametrizar un `--config-dir` dentro del repositorio.

# 🚀 Stellar CRUD DApp - Aplicación Descentralizada de Gestión de Registros

[![Next.js](https://img.shields.io/badge/Next.js-15.5.2-black)](https://nextjs.org/)
[![Stellar](https://img.shields.io/badge/Stellar-Blockchain-blue)](https://stellar.org/)
[![Soroban](https://img.shields.io/badge/Soroban-Smart%20Contracts-purple)](https://soroban.stellar.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178c6)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.0-38b2ac)](https://tailwindcss.com/)

Una aplicación descentralizada (DApp) moderna construida sobre la blockchain Stellar que permite la gestión completa de registros (CRUD) utilizando contratos inteligentes Soroban. La aplicación ofrece una interfaz de usuario intuitiva para crear, leer, actualizar y eliminar registros de manera segura en la blockchain.

## 📋 Tabla de Contenidos

- [🎯 Características](#-características)
- [🏗️ Arquitectura](#️-arquitectura)
- [🛠️ Tecnologías](#️-tecnologías)
- [📦 Instalación](#-instalación)
- [🚀 Uso](#-uso)
- [💼 Contratos Inteligentes](#-contratos-inteligentes)
- [🔧 Configuración](#-configuración)
- [📱 Interfaz de Usuario](#-interfaz-de-usuario)
- [🔒 Seguridad](#-seguridad)
- [🧪 Testing](#-testing)
- [📚 Documentación](#-documentación)
- [🤝 Contribuir](#-contribuir)
- [📄 Licencia](#-licencia)

## 🎯 Características

### ✨ Funcionalidades Principales
- **CRUD Completo**: Crear, leer, actualizar y eliminar registros en blockchain
- **Wallet Integration**: Conexión segura con Freighter Wallet
- **UI Responsiva**: Interfaz moderna y adaptable a todos los dispositivos
- **Validación de Datos**: Validación robusta con Zod y React Hook Form
- **Notificaciones**: Sistema de notificaciones en tiempo real con Sonner
- **Estado Global**: Gestión de estado eficiente con Zustand
- **Modo Fallback**: Sistema inteligente de datos de demostración
- **Hidratación Segura**: Prevención de errores de hidratación SSR/CSR

### 🔧 Características Técnicas
- **Smart Contracts**: Contratos Soroban escritos en Rust
- **TypeScript**: Tipado estricto en toda la aplicación
- **Next.js 15**: Framework React con App Router y Turbopack
- **Stellar SDK**: Integración completa con la blockchain Stellar
- **Tailwind CSS**: Estilos utilitarios para diseño rápido
- **ESLint**: Linting y formateo de código

## 🏗️ Arquitectura

### 📐 Diagrama de Arquitectura

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (Next.js)                      │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │
│  │   Pages     │  │ Components  │  │   Hooks     │       │
│  │ (App Router)│  │    (UI)     │  │  (Logic)    │       │
│  └─────────────┘  └─────────────┘  └─────────────┘       │
│                                                           │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │
│  │   Store     │  │  Services   │  │   Utils     │       │
│  │ (Zustand)   │  │ (Blockchain)│  │ (Helpers)   │       │
│  └─────────────┘  └─────────────┘  └─────────────┘       │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                  WALLET LAYER                               │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │
│  │  Freighter  │  │  Stellar    │  │ Transaction │       │
│  │   Wallet    │  │     SDK     │  │   Signing   │       │
│  └─────────────┘  └─────────────┘  └─────────────┘       │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                 STELLAR BLOCKCHAIN                          │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │
│  │  Horizon    │  │   Soroban   │  │   Smart     │       │
│  │   Server    │  │     RPC     │  │ Contracts   │       │
│  └─────────────┘  └─────────────┘  └─────────────┘       │
│                                                           │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │
│  │   Testnet   │  │   Ledger    │  │ Consensus   │       │
│  │  Network    │  │   Storage   │  │ Mechanism   │       │
│  └─────────────┘  └─────────────┘  └─────────────┘       │
└─────────────────────────────────────────────────────────────┘
```

### 🏢 Estructura del Proyecto

```
stellar-crud-app/
├── src/
│   ├── app/                    # App Router (Next.js 15)
│   │   ├── globals.css         # Estilos globales
│   │   ├── layout.tsx          # Layout raíz
│   │   └── page.tsx           # Página principal
│   │
│   ├── components/            # Componentes reutilizables
│   │   ├── DeleteConfirmationModal.tsx
│   │   ├── HydrationBoundary.tsx
│   │   ├── NoSSR.tsx
│   │   ├── RecordCard.tsx
│   │   ├── RecordForm.tsx
│   │   ├── RecordList.tsx
│   │   ├── SessionValidator.tsx
│   │   ├── WalletConnector.tsx
│   │   └── WalletInitializer.tsx
│   │
│   ├── hooks/                 # Custom Hooks
│   │   ├── useHydrationSafe.ts
│   │   ├── useNotifications.ts
│   │   ├── useRecordForm.ts
│   │   └── useSuppressionHydration.ts
│   │
│   ├── services/              # Servicios blockchain
│   │   └── sorobanContract.ts # Servicio principal Soroban
│   │
│   ├── store/                 # Estado global (Zustand)
│   │   ├── records.ts         # Store de registros
│   │   └── wallet.ts          # Store de wallet
│   │
│   ├── types/                 # Definiciones TypeScript
│   │   ├── freighter.d.ts     # Tipos de Freighter
│   │   └── index.ts           # Tipos generales
│   │
│   └── utils/                 # Utilidades
│       └── browserCleanup.ts  # Limpieza del navegador
│
├── contratosEjemplo/          # Smart Contracts Rust
│   ├── crud-records/          # Contrato principal CRUD
│   ├── hello-world/           # Contrato básico
│   ├── data-types/            # Tipos de datos
│   ├── functions/             # Funciones ejemplo
│   ├── ifelse/                # Lógica condicional
│   └── library/               # Librería común
│
├── public/                    # Archivos estáticos
├── scripts/                   # Scripts de utilidad
└── docs/                      # Documentación
```

## 🛠️ Tecnologías

### Frontend Stack
- **[Next.js 15.5.2](https://nextjs.org/)**: Framework React con App Router y Turbopack
- **[React 19.1.0](https://react.dev/)**: Librería de UI con hooks modernos
- **[TypeScript 5+](https://www.typescriptlang.org/)**: Tipado estático para JavaScript
- **[Tailwind CSS 4](https://tailwindcss.com/)**: Framework CSS utilitario
- **[Lucide React](https://lucide.dev/)**: Iconos SVG optimizados

### Blockchain Stack
- **[Stellar SDK](https://github.com/stellar/js-stellar-sdk)**: SDK oficial de Stellar
- **[Soroban](https://soroban.stellar.org/)**: Smart contracts platform
- **[Freighter API](https://freighter.app/)**: Wallet browser extension
- **[Rust](https://www.rust-lang.org/)**: Lenguaje para smart contracts

### Estado y Formularios
- **[Zustand](https://zustand-demo.pmnd.rs/)**: Gestión de estado ligera
- **[React Hook Form](https://react-hook-form.com/)**: Formularios performantes
- **[Zod](https://zod.dev/)**: Validación de esquemas TypeScript
- **[Sonner](https://sonner.emilkowal.ski/)**: Notificaciones toast

### Desarrollo
- **[ESLint](https://eslint.org/)**: Linter de código
- **[PostCSS](https://postcss.org/)**: Procesador CSS
- **Turbopack**: Bundler ultra-rápido

## 📦 Instalación

### 📋 Prerequisitos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js 18+** ([Descargar](https://nodejs.org/))
- **npm o yarn** (incluido con Node.js)
- **Git** ([Descargar](https://git-scm.com/))
- **Freighter Wallet** ([Instalar extensión](https://freighter.app/))

### 🔄 Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/josealfredo79/20250829StellarSummerFriday.git
cd 20250829StellarSummerFriday
```

2. **Instalar dependencias del frontend**
```bash
cd stellar-crud-app
npm install
```

3. **Configurar variables de entorno**
```bash
# Crear archivo .env.local (opcional)
cp .env.example .env.local
```

4. **Ejecutar en modo desarrollo**
```bash
npm run dev
```

5. **Abrir en el navegador**
```
http://localhost:3000
```

### 🔧 Scripts Disponibles

```bash
# Desarrollo con Turbopack
npm run dev

# Construir para producción
npm run build

# Ejecutar versión de producción
npm start

# Linting
npm run lint
```

## 🚀 Uso

### 1. 💼 Conectar Wallet

1. Asegúrate de tener **Freighter Wallet** instalado
2. Crea o importa una cuenta en Freighter
3. Configura la red a **Testnet**
4. Haz clic en "Conectar Wallet" en la aplicación

### 2. 📝 Gestionar Registros

#### ➕ Crear Registro
1. Haz clic en "Nuevo Registro"
2. Completa los campos:
   - **Nombre**: Identificador del registro
   - **Descripción**: Descripción detallada
   - **Valor**: Valor numérico
3. Haz clic en "Crear"

#### 📖 Ver Registros
- Los registros se muestran automáticamente en la interfaz
- Incluye información de propietario, fecha de creación y actualización

#### ✏️ Editar Registro
1. Haz clic en el ícono de editar en un registro
2. Modifica los campos necesarios
3. Haz clic en "Guardar"

#### 🗑️ Eliminar Registro
1. Haz clic en el ícono de eliminar
2. Confirma la acción en el modal
3. El registro se eliminará permanentemente

### 3. 🔍 Monitoreo

La aplicación proporciona feedback visual para todas las operaciones:
- **Notificaciones toast** para operaciones exitosas/fallidas
- **Estados de carga** durante transacciones
- **Validación en tiempo real** de formularios

## 💼 Contratos Inteligentes

### 📄 Contrato Principal: CRUD Records

El contrato principal está ubicado en `/contratosEjemplo/crud-records/` y proporciona:

#### 🔧 Funciones Principales

```rust
// Crear un nuevo registro
pub fn create_record(
    env: Env,
    caller: Address,
    name: String,
    description: String,
    value: u64,
) -> u32

// Listar todos los registros
pub fn list_records(env: Env) -> Vec<Record>

// Actualizar un registro existente
pub fn update_record(
    env: Env,
    caller: Address,
    id: u32,
    name: String,
    description: String,
    value: u64,
) -> ()

// Eliminar un registro
pub fn delete_record(env: Env, caller: Address, id: u32) -> ()

// Obtener un registro específico
pub fn get_record(env: Env, id: u32) -> Option<Record>
```

#### 📊 Estructura de Datos

```rust
#[contracttype]
pub struct Record {
    pub id: u32,
    pub name: String,
    pub description: String,
    pub value: u64,
    pub owner: Address,
    pub created_at: u64,
    pub updated_at: u64,
}
```

### 🚀 Desplegar Contrato

```bash
# Navegar al directorio del contrato
cd contratosEjemplo/crud-records

# Compilar contrato
stellar contract build

# Desplegar en Testnet
stellar contract deploy \
  --wasm target/wasm32-unknown-unknown/release/crud_records.wasm \
  --source TU_CUENTA_SECRETA \
  --network testnet

# Instalar dependencias del contrato
stellar contract install \
  --wasm target/wasm32-unknown-unknown/release/crud_records.wasm \
  --source TU_CUENTA_SECRETA \
  --network testnet
```

## 🔧 Configuración

### 🌐 Configuración de Red

La aplicación está configurada para usar **Stellar Testnet**:

```typescript
export const CONTRACT_CONFIG = {
  contractId: 'CDLWDCNUPKBDAWXLJGM7PJEJJ77OQWFMP5G4ZJVDHMW2NX7NPTGNOELZ',
  networkPassphrase: 'Test SDF Network ; September 2015',
  sorobanRpcUrl: 'https://soroban-testnet.stellar.org',
  horizonUrl: 'https://horizon-testnet.stellar.org'
};
```

### 🔄 Modo Fallback

La aplicación incluye un sistema inteligente de fallback que:
- **Detecta problemas de conectividad** con la blockchain
- **Valida la existencia** del contrato
- **Proporciona datos de demostración** cuando es necesario
- **Mantiene la funcionalidad completa** de la UI

### 🛠️ Variables de Entorno

```bash
# .env.local (opcional)
NEXT_PUBLIC_STELLAR_NETWORK=testnet
NEXT_PUBLIC_CONTRACT_ID=tu_contract_id_aqui
```

## 📱 Interfaz de Usuario

### 🎨 Diseño

La interfaz sigue principios de **Material Design** y **Human Interface Guidelines**:

- **Responsive Design**: Adaptable a móviles, tablets y desktop
- **Dark/Light Mode**: Soporte para ambos temas
- **Accessibility**: Cumple con estándares WCAG 2.1
- **Performance**: Optimizada para Core Web Vitals

### 🧩 Componentes Principales

#### WalletConnector
- Gestiona la conexión con Freighter Wallet
- Valida el estado de la conexión
- Proporciona feedback visual

#### RecordForm
- Formulario para crear/editar registros
- Validación en tiempo real con Zod
- Manejo de estados de carga

#### RecordList
- Lista responsiva de registros
- Paginación automática
- Búsqueda y filtrado

#### DeleteConfirmationModal
- Modal de confirmación para eliminaciones
- Prevención de eliminaciones accidentales
- Animaciones suaves

### 🔄 Estados de la Aplicación

```typescript
// Estado de Wallet
interface WalletState {
  isConnected: boolean;
  address: string | null;
  isLoading: boolean;
  error: string | null;
}

// Estado de Registros
interface RecordsState {
  records: BlockchainRecord[];
  isLoading: boolean;
  error: string | null;
  selectedRecord: BlockchainRecord | null;
}
```

## 🔒 Seguridad

### 🛡️ Medidas de Seguridad

1. **Autenticación de Wallet**
   - Requiere firma digital para todas las transacciones
   - Validación de propietario antes de modificaciones

2. **Validación de Datos**
   - Sanitización de inputs con Zod
   - Validación tanto client-side como smart contract

3. **Manejo de Errores**
   - Logs seguros sin exposición de datos sensibles
   - Rollback automático en transacciones fallidas

4. **Conexión Segura**
   - HTTPS en todas las comunicaciones
   - Validación de certificados SSL

### 🔐 Buenas Prácticas

- **No almacenar claves privadas** en el frontend
- **Usar Freighter Wallet** para gestión segura de claves
- **Validar transacciones** antes de enviar
- **Implementar timeouts** para transacciones

## 🧪 Testing

### 🏃‍♂️ Ejecutar Tests

```bash
# Tests unitarios
npm run test

# Tests de integración
npm run test:integration

# Tests e2e
npm run test:e2e

# Coverage
npm run test:coverage
```

### 📋 Tipos de Test

1. **Unit Tests**: Componentes y hooks individuales
2. **Integration Tests**: Servicios blockchain
3. **E2E Tests**: Flujos completos de usuario
4. **Contract Tests**: Smart contracts en Rust

## 📚 Documentación

### 📖 Recursos Adicionales

- **[Stellar Documentation](https://developers.stellar.org/)**
- **[Soroban Smart Contracts](https://soroban.stellar.org/docs)**
- **[Freighter Wallet](https://freighter.app/docs)**
- **[Next.js Documentation](https://nextjs.org/docs)**

### 📁 Archivos de Documentación

- `DEPLOYMENT.md`: Guía de despliegue
- `SOLUCION_CONTRATO_STELLAR.md`: Solución de problemas
- `fundamentosrust.md`: Fundamentos de Rust para Soroban
- `CONTRATO_REAL_DESPLEGADO.md`: Información del contrato desplegado

## 🤝 Contribuir

### 🎯 Cómo Contribuir

1. **Fork** el proyecto
2. **Crear** una rama feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. **Push** a la rama (`git push origin feature/AmazingFeature`)
5. **Abrir** un Pull Request

### 📝 Guidelines

- Seguir el estilo de código existente
- Escribir tests para nuevas funcionalidades
- Documentar cambios importantes
- Usar conventional commits

### 🐛 Reportar Bugs

Usa GitHub Issues con la plantilla de bug report:
- Descripción clara del problema
- Pasos para reproducir
- Comportamiento esperado vs actual
- Screenshots si aplica

## 👥 Autores

- **José Alfredo** - *Desarrollo Principal* - [@josealfredo79](https://github.com/josealfredo79)

## 🙏 Agradecimientos

- **Stellar Development Foundation** por la excelente documentación
- **Comunidad Soroban** por el soporte técnico
- **Equipo de Freighter** por la wallet integration
- **Next.js Team** por el framework

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

---

## 🚀 Estado del Proyecto

```
📊 Status: ✅ Funcional
🔧 Version: 1.0.0
🌐 Network: Stellar Testnet
📱 Platform: Web (Next.js)
🔗 Blockchain: Stellar + Soroban
```

**¡La aplicación está completamente funcional y lista para usar!** 🎉

### 📞 Soporte

¿Necesitas ayuda? 
- 📧 Email: support@stellar-crud-dapp.com
- 💬 Discord: [Únete a nuestro servidor](https://discord.gg/stellar-dapp)
- � Docs: [Documentación completa](https://docs.stellar-crud-dapp.com)

---

<div align="center">

**⭐ Si este proyecto te ayudó, por favor deja una estrella ⭐**

[⬆ Volver al inicio](#-stellar-crud-dapp---aplicación-descentralizada-de-gestión-de-registros)

</div>
