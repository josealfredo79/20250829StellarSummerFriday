#!/bin/bash

# Memo - Un script simple para guardar y recordar comandos.

# Archivo para almacenar los comandos
STORAGE_FILE="$HOME/.memo_commands"

# Asegurarse de que el archivo de almacenamiento exista
touch "$STORAGE_FILE"

# Función para mostrar la ayuda
show_help() {
    echo "Uso: memo <comando> [argumentos]"
    echo ""
    echo "Comandos:"
    echo "  save <nombre> \"<comando>\"  - Guarda un nuevo comando con un nombre."
    echo "  run <nombre>               - Ejecuta un comando guardado."
    echo "  list                       - Muestra todos los comandos guardados."
    echo "  rm <nombre>                - Elimina un comando guardado."
    echo "  help                       - Muestra este mensaje de ayuda."
}

# --- Lógica de los subcomandos ---

# Guardar un comando
save_command() {
    if [ -z "$1" ] || [ -z "$2" ]; then
        echo "Error: Se requiere un nombre y un comando para guardar."
        show_help
        exit 1
    fi

    local name="$1"
    local command_to_save="$2"

    # Verificar si el nombre ya existe y eliminar la línea antigua
    if grep -q "^${name}|" "$STORAGE_FILE"; then
        echo "El nombre '$name' ya existe. Actualizando el comando."
        # Usar sed para eliminar la línea que coincide con el nombre
        sed -i "/^${name}|/d" "$STORAGE_FILE"
    fi

    # Guardar el nuevo comando
    echo "${name}|${command_to_save}" >> "$STORAGE_FILE"
    echo "Comando '$name' guardado."
}

# Ejecutar un comando
run_command() {
    if [ -z "$1" ]; then
        echo "Error: Se requiere el nombre del comando a ejecutar."
        show_help
        exit 1
    fi

    local name="$1"
    local command_to_run=$(grep "^${name}|" "$STORAGE_FILE" | cut -d'|' -f2-)

    if [ -z "$command_to_run" ]; then
        echo "Error: No se encontró un comando con el nombre '$name'."
        exit 1
    fi

    echo "Ejecutando '$name': $command_to_run"
    eval "$command_to_run"
}

# Listar todos los comandos
list_commands() {
    if [ ! -s "$STORAGE_FILE" ]; then
        echo "No hay comandos guardados."
        exit 0
    fi

    echo "Comandos guardados:"
    # Usar awk para un formato más limpio
    awk -F'|' '{ printf "  \033[1;32m%-20s\033[0m %s\n", $1, $2 }' "$STORAGE_FILE"
}

# Eliminar un comando
remove_command() {
    if [ -z "$1" ]; then
        echo "Error: Se requiere el nombre del comando a eliminar."
        show_help
        exit 1
    fi

    local name="$1"

    if grep -q "^${name}|" "$STORAGE_FILE"; then
        # Usar sed para eliminar la línea in-place
        sed -i "/^${name}|/d" "$STORAGE_FILE"
        echo "Comando '$name' eliminado."
    else
        echo "Error: No se encontró un comando con el nombre '$name'."
        exit 1
    fi
}

# --- Punto de entrada del script ---
case "$1" in
    save)
        save_command "$2" "$3"
        ;;
    run)
        run_command "$2"
        ;;
    list)
        list_commands
        ;;
    rm)
        remove_command "$2"
        ;;
    help|*)
        show_help
        ;;
esac
