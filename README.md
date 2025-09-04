# Stellar Artisan Marketplace

Un marketplace descentralizado para artesanos construido sobre Stellar Soroban, que permite a productores registrarse, crear productos y gestionar su inventario de forma transparente en blockchain.

## 📋 Descripción del Proyecto

Este proyecto combina:
- **Smart Contract Soroban**: Lógica de negocio en Rust desplegada en Stellar Testnet
- **Frontend Next.js**: Interfaz web moderna para interactuar con el contrato
- **Integración Freighter**: Wallet nativo de Stellar para autenticación

## 🏗️ Estructura del Proyecto

```
stellar-artisan-marketplace/
├── backend/                           # 🦀 Smart Contracts & Backend Logic
│   ├── artisan-marketplace/           # Contrato principal Soroban
│   └── examples/                      # Contratos de ejemplo
│
├── frontend/                          # 🌐 Next.js Web Application
│   ├── src/                           # Código fuente React/Next.js
│   ├── public/                        # Recursos estáticos
│   └── package.json                   # Dependencias frontend
│
├── docs/                              # 📚 Documentación del proyecto
├── scripts/                           # 🔧 Scripts de automatización
└── assets/                            # 🖼️ Recursos compartidos
```

## 🚀 Contrato Desplegado

**Dirección del Contrato:** `CB2GV3F2EZ4X5B6DNOX7LBCS4BXYXOLG3FI6MQMWKCW6OMCUYNZ7TBO5`  
**Red:** Stellar Testnet  
**Explorer:** [Ver en Stellar Expert](https://stellar.expert/explorer/testnet/contract/CB2GV3F2EZ4X5B6DNOX7LBCS4BXYXOLG3FI6MQMWKCW6OMCUYNZ7TBO5)

## ✨ Funcionalidades

### Smart Contract
- ✅ Inicialización del marketplace
- ✅ Registro de productores artesanos
- ✅ Creación y gestión de productos
- ✅ Sistema de categorías (Artesanías, Textiles, Joyería, etc.)
- ✅ Verificación de productores
- ✅ Gestión de estados de productos

### Frontend
- ✅ Conexión con Freighter Wallet
- ✅ Formulario de registro de productores
- ✅ Interfaz responsive y moderna
- ✅ Manejo de estados y notificaciones
- ✅ Integración completa con Stellar Testnet

## 🛠️ Desarrollo

### Requisitos
- Node.js 18+
- Rust 1.70+
- Stellar CLI v23+
- Freighter Wallet

### Configuración Rápida

1. **Clonar y configurar:**
```bash
git clone [repo-url]
cd stellar-artisan-marketplace
```

2. **Frontend:**
```bash
cd frontend
npm install
cp .env.example .env.local
# Configurar variables de entorno
npm run dev
```

3. **Backend (Contratos):**
```bash
cargo build --release --target wasm32-unknown-unknown --manifest-path backend/artisan-marketplace/Cargo.toml
stellar contract optimize --wasm backend/artisan-marketplace/target/wasm32-unknown-unknown/release/artisan_marketplace.wasm
stellar contract deploy --wasm backend/artisan-marketplace/target/wasm32-unknown-unknown/release/artisan_marketplace.optimized.wasm --source-account [identity] --network testnet
```

## 📖 Documentación

- [Guía de Deployment](./docs/deployment-guide.md)
- [Solución de Contratos](./docs/stellar-contract-solution.md)
- [Fundamentos de Rust](./docs/rust-fundamentals.md)
- [Documentación del Contrato](./docs/contract-deployment.md)

## 🎯 Estado del Proyecto

- ✅ Smart Contract desplegado y funcional
- ✅ Frontend integrado con Stellar
- ✅ Wallet Freighter conectado
- ✅ Formularios de registro funcionando
- 🔄 Funcionalidades de productos (en desarrollo)

## 🤝 Contribuir

Este proyecto está en desarrollo activo. Para contribuir:

1. Fork el repositorio
2. Crea una rama feature
3. Realiza tus cambios
4. Envía un Pull Request

## 📄 Licencia

MIT License

---

**Desarrollado con ❤️ para la comunidad Stellar**
