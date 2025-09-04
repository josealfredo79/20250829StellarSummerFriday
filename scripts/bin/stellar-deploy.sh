#!/bin/bash
# Script profesional para build, install y deploy de contrato Soroban en testnet
# Compatible con soroban-sdk 22.0.8 y CLI 22.x
# Guarda el Contract ID en .env para uso frontend/backend

set -e


CONTRACT_NAME="artisan-marketplace"
WORKSPACE_ROOT=$(cd $(dirname "$0")/../.. && pwd)
CONTRACT_PATH="$WORKSPACE_ROOT/contratosEjemplo/artisan-marketplace"

# Detectar nombre de archivo WASM generado (guion medio o bajo)
WASM_PATH="$CONTRACT_PATH/target/wasm32-unknown-unknown/release/${CONTRACT_NAME}.wasm"
if [ ! -f "$WASM_PATH" ]; then
	ALT_WASM_PATH="$CONTRACT_PATH/target/wasm32-unknown-unknown/release/${CONTRACT_NAME//-/_}.wasm"
	if [ -f "$ALT_WASM_PATH" ]; then
		WASM_PATH="$ALT_WASM_PATH"
	else
		echo "Error: No se encontró el archivo WASM generado ($WASM_PATH ni $ALT_WASM_PATH)" >&2
		exit 1
	fi
fi
IDENTITY="artisan_deployer"
NETWORK="testnet"
ENV_FILE="$CONTRACT_PATH/.env"

# 1. Build
cd "$CONTRACT_PATH"
cargo build --release --target wasm32-unknown-unknown --manifest-path "$CONTRACT_PATH/contracts/${CONTRACT_NAME}/Cargo.toml"
cd "$WORKSPACE_ROOT"

# 2. Install (sube el WASM y obtiene el hash)
WASM_HASH=$(soroban contract install --network $NETWORK --source-account $IDENTITY --wasm "$WASM_PATH")
echo "WASM hash: $WASM_HASH"

# 3. Deploy (crea la instancia y obtiene el contract ID)
CONTRACT_ID=$(soroban contract deploy --network $NETWORK --source-account $IDENTITY --wasm-hash $WASM_HASH)
echo "Contract ID: $CONTRACT_ID"

# 4. Guardar en .env
cat > "$ENV_FILE" <<EOF
CONTRACT_ID=$CONTRACT_ID
NETWORK=$NETWORK
EOF

echo "\nListo. Contract ID guardado en $ENV_FILE"
