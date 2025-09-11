# MCP Server - Frontend Tools

Servidor MCP en TypeScript para tareas del frontend:

Herramientas incluidas:
- checkEnv: valida variables NEXT_PUBLIC_* requeridas.
- buildFrontend: ejecuta `npm run build` en el frontend.
- fixSorobanService: diagnóstico de duplicados en `src/services/sorobanMarketplace.ts`.
- sorobanTx: herramienta simulada para registrar payloads de transacciones.

Uso rápido:
1. Instalar dependencias:
   npm install
2. Ejecutar en modo dev:
   npm run dev
3. Build + start:
   npm run build && npm start

Configura el cliente MCP para apuntar a este servidor (puerto/stdin según tu cliente).
