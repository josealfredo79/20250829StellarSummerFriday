# Backend - Smart Contracts Soroban

Esta carpeta contiene todos los smart contracts del proyecto Stellar Artisan Marketplace.

## 📁 Estructura

### `/artisan-marketplace/`
Contrato principal del marketplace que incluye:
- Registro de productores
- Gestión de productos
- Sistema de categorías
- Verificación de usuarios

**Estado:** ✅ Desplegado en Testnet  
**Dirección:** `CB2GV3F2EZ4X5B6DNOX7LBCS4BXYXOLG3FI6MQMWKCW6OMCUYNZ7TBO5`

<!-- La versión `artisan-marketplace-clean/` fue fusionada en `artisan-marketplace/` y ya no existe como carpeta separada. -->

### `/examples/`
Contratos de ejemplo para aprendizaje:
- `hello-world/` - Contrato básico de saludo
- `crud-records/` - Operaciones CRUD simples
- `data-types/` - Ejemplos de tipos de datos
- `functions/` - Funciones y llamadas
- `ifelse/` - Lógica condicional
- `library/` - Uso de librerías

## 🚀 Comandos Útiles

### Compilar contrato
```bash
cargo build --release --target wasm32-unknown-unknown --manifest-path backend/artisan-marketplace/Cargo.toml
```

### Optimizar WASM
```bash
stellar contract optimize --wasm backend/artisan-marketplace/target/wasm32-unknown-unknown/release/artisan_marketplace.wasm
```

### Desplegar a testnet
```bash
stellar contract deploy --wasm backend/artisan-marketplace/target/wasm32-unknown-unknown/release/artisan_marketplace.optimized.wasm --source-account [identity] --network testnet
```

### Invocar funciones
```bash
stellar contract invoke --id CB2GV3F2EZ4X5B6DNOX7LBCS4BXYXOLG3FI6MQMWKCW6OMCUYNZ7TBO5 --source-account [identity] --network testnet -- initialize --admin [address]
```

## 📝 Notas de Desarrollo

- Usar soroban-sdk v22.x para nuevos contratos
- Asegurar compatibilidad con Stellar CLI v23+
- Todos los tipos deben tener anotación `#[contracttype]`
- Usar `panic!()` en lugar de `env.panic()`
