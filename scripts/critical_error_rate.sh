#!/usr/bin/env bash
set -euo pipefail

# Config
FRONTEND_DIR="frontend"
BACKEND_DIR="backend"

# Helpers
has_cmd() { command -v "$1" >/dev/null 2>&1; }

log() { echo "[critical-metric] $*"; }

# 1) Contar LOC (TS/TSX/RS)
log "Contando líneas de código (TS/TSX/RS)..."
LOC_TS=$(find "$FRONTEND_DIR/src" -type f \( -name "*.ts" -o -name "*.tsx" \) -print0 2>/dev/null | xargs -0 cat 2>/dev/null | wc -l | awk '{print $1+0}')
LOC_RS=$(find "$BACKEND_DIR" -type f -name "*.rs" -print0 2>/dev/null | xargs -0 cat 2>/dev/null | wc -l | awk '{print $1+0}')
TOTAL_LOC=$(( LOC_TS + LOC_RS ))
if [ "${TOTAL_LOC}" -eq 0 ]; then
  log "No se encontraron líneas de código relevantes (TS/TSX/RS)." >&2
  TOTAL_LOC=1
fi
log "LOC Frontend (TS/TSX): ${LOC_TS}"
log "LOC Backend  (RS):     ${LOC_RS}"
log "LOC Totales:           ${TOTAL_LOC}"

# 2) Frontend: TypeCheck + ESLint
pushd "$FRONTEND_DIR" >/dev/null || true

CRIT_ERRORS_TS=0
CRIT_ERRORS_ESLINT=0

if [ -f "tsconfig.json" ]; then
  if has_cmd npx; then
    log "Typechecking (tsc --noEmit)..."
    # Capturar solo errores (no warnings), contar líneas
    set +e
    TSC_OUTPUT=$(npx tsc --noEmit 2>&1)
    TSC_STATUS=$?
    set -e
    if [ $TSC_STATUS -ne 0 ]; then
      # Contar líneas que parecen errores (simplificado)
      CRIT_ERRORS_TS=$(printf "%s\n" "$TSC_OUTPUT" | grep -E ": error TS[0-9]+:" | wc -l | awk '{print $1+0}')
      # Fallback si no matchea formato
      if [ "$CRIT_ERRORS_TS" -eq 0 ]; then
        CRIT_ERRORS_TS=$(printf "%s\n" "$TSC_OUTPUT" | grep -E "error" | wc -l | awk '{print $1+0}')
      fi
      log "Errores TS: ${CRIT_ERRORS_TS}"
    else
      log "Typecheck sin errores."
    fi
  else
    log "npx no disponible; se omite tsc."
  fi
else
  log "Sin tsconfig.json; se omite typecheck."
fi

# ESLint (solo errores)
if [ -f "package.json" ]; then
  if has_cmd npx; then
    log "Linting (eslint)..."
    set +e
    ESLINT_OUTPUT=$(npx eslint --ext .ts,.tsx src 2>&1)
    ESLINT_STATUS=$?
    set -e
    if [ $ESLINT_STATUS -ne 0 ]; then
      # Contar solo severidad error: líneas que contienen "error  " en tabla por defecto
      CRIT_ERRORS_ESLINT=$(printf "%s\n" "$ESLINT_OUTPUT" | grep -E "\serror\s" | wc -l | awk '{print $1+0}')
      log "Errores ESLint: ${CRIT_ERRORS_ESLINT}"
    else
      log "ESLint sin errores."
    fi
  else
    log "npx no disponible; se omite eslint."
  fi
fi

popd >/dev/null || true

# 3) Backend: cargo check
CRIT_ERRORS_RUST=0
if has_cmd cargo; then
  pushd "$BACKEND_DIR" >/dev/null || true
  log "Rust check (cargo check --all --message-format short)..."
  set +e
  CARGO_OUTPUT=$(cargo check --all --message-format short 2>&1)
  CARGO_STATUS=$?
  set -e
  if [ $CARGO_STATUS -ne 0 ]; then
    # Contar líneas con "error[" o "error:" formatos comunes
    CRIT_ERRORS_RUST=$(printf "%s\n" "$CARGO_OUTPUT" | grep -E "(^error\[|^error:)" | wc -l | awk '{print $1+0}')
    if [ "$CRIT_ERRORS_RUST" -eq 0 ]; then
      CRIT_ERRORS_RUST=$(printf "%s\n" "$CARGO_OUTPUT" | grep -i "error" | wc -l | awk '{print $1+0}')
    fi
    log "Errores Rust: ${CRIT_ERRORS_RUST}"
  else
    log "Cargo check sin errores."
  fi
  popd >/dev/null || true
else
  log "cargo no disponible; se omite cargo check."
fi

# 4) Agregación y tasa por KLOC
CRIT_ERRORS_TOTAL=$(( CRIT_ERRORS_TS + CRIT_ERRORS_ESLINT + CRIT_ERRORS_RUST ))
KLOC=$(awk -v loc="$TOTAL_LOC" 'BEGIN { printf "%.3f", loc/1000.0 }')
RATE=$(awk -v errs="$CRIT_ERRORS_TOTAL" -v loc="$TOTAL_LOC" 'BEGIN { if(loc==0){print 0}else{ printf "%.3f", (errs/(loc/1000.0)) } }')

log "Errores críticos totales: ${CRIT_ERRORS_TOTAL}"
log "KLOC: ${KLOC}"
log "Tasa de errores críticos por KLOC: ${RATE}"

# 5) Salida final amigable (JSON)
cat <<EOF
{
  "loc_total": ${TOTAL_LOC},
  "loc_frontend_ts_tsx": ${LOC_TS},
  "loc_backend_rs": ${LOC_RS},
  "errors_ts": ${CRIT_ERRORS_TS},
  "errors_eslint": ${CRIT_ERRORS_ESLINT},
  "errors_rust": ${CRIT_ERRORS_RUST},
  "errors_total": ${CRIT_ERRORS_TOTAL},
  "rate_per_kloc": ${RATE}
}
EOF
