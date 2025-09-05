#!/bin/bash
# Script profesional para build, install y deploy de contrato Soroban en testnet
# Compatible con soroban-sdk 22.0.8 y CLI 22.x
# Guarda el Contract ID en .env para uso frontend/backend

set -e

# --- Configuración ---
CONTRACT_NAME="artisan-marketplace"
# Cargo reemplaza guiones con guiones bajos en los nombres de los artefactos.
ARTIFACT_NAME="${CONTRACT_NAME//-/_}"
WORKSPACE_ROOT=$(cd $(dirname "$0")/../.. && pwd)
CONTRACT_WORKSPACE_PATH="$WORKSPACE_ROOT/backend/artisan-marketplace"
WASM_PATH="$CONTRACT_WORKSPACE_PATH/target/wasm32-unknown-unknown/release/${ARTIFACT_NAME}.wasm"
IDENTITY="test_deployer"
NETWORK="testnet"
ENV_FILE="$WORKSPACE_ROOT/frontend/.env.local"

# --- Pasos del Despliegue ---

# 1. Compilar el contrato desde la raíz del workspace de Cargo.
echo "Compilando el contrato '$CONTRACT_NAME'..."
cd "$CONTRACT_WORKSPACE_PATH"
cargo build --release --target wasm32-unknown-unknown -p "$CONTRACT_NAME"

# Verificar que el archivo WASM existe antes de continuar.
if [ ! -f "$WASM_PATH" ]; then
    echo "Error: No se encontró el archivo WASM generado en la ruta esperada:" >&2
    echo "$WASM_PATH" >&2
    exit 1
fi
echo "Compilación exitosa. Archivo WASM encontrado en: $WASM_PATH"

# Volver a la raíz del proyecto
cd "$WORKSPACE_ROOT"

# 2. Instalar el contrato en la red.
echo "Instalando el contrato en la red '$NETWORK'..."
WASM_HASH=$(soroban contract install --network $NETWORK --source $IDENTITY --wasm "$WASM_PATH")
echo "WASM hash: $WASM_HASH"

# 3. Desplegar una nueva instancia del contrato.
echo "Desplegando el contrato..."
CONTRACT_ID=$(soroban contract deploy --network $NETWORK --source $IDENTITY --wasm-hash "$WASM_HASH")
echo "Contract ID: $CONTRACT_ID"

# 4. Guardar el ID del contrato en el archivo .env del frontend.
echo "Guardando Contract ID en $ENV_FILE..."
touch "$ENV_FILE"
# Elimina la línea antigua si existe para evitar duplicados.
sed -i '/^NEXT_PUBLIC_ARTISAN_MARKETPLACE_CONTRACT_ID=/d' "$ENV_FILE"
# Agrega la nueva variable de entorno.
echo "NEXT_PUBLIC_ARTISAN_MARKETPLACE_CONTRACT_ID=$CONTRACT_ID" >> "$ENV_FILE"

echo "\n¡Listo! El despliegue ha finalizado."
echo "El Contract ID '$CONTRACT_ID' se ha guardado en '$ENV_FILE' para que el frontend pueda usarlo."


