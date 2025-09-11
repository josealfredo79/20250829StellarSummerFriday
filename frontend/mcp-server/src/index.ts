import { Server as McpServer, Tool } from "@modelcontextprotocol/sdk";
import { spawn } from "node:child_process";
import { promises as fs } from "node:fs";
import path from "node:path";

const server = new McpServer({ name: "frontend-tools", version: "0.1.0" });

// Helper: run shell command and return output
async function run(cmd: string, args: string[], cwd: string) {
  return new Promise<{ code: number; stdout: string; stderr: string }>((resolve) => {
    const child = spawn(cmd, args, { cwd, shell: false });
    let stdout = ""; let stderr = "";
    child.stdout.on("data", d => stdout += d.toString());
    child.stderr.on("data", d => stderr += d.toString());
    child.on("close", code => resolve({ code: code ?? 0, stdout, stderr }));
  });
}

// Tool: checkEnv
server.tool("checkEnv", async () => {
  const required = [
    "NEXT_PUBLIC_SOROBAN_CONTRACT_ID",
    "NEXT_PUBLIC_HORIZON_URL",
    "NEXT_PUBLIC_SOROBAN_RPC_URL",
    "NEXT_PUBLIC_STELLAR_NETWORK"
  ];
  const missing: string[] = [];
  const values: Record<string, string | undefined> = {};
  for (const k of required) {
    const v = process.env[k];
    values[k] = v;
    if (!v) missing.push(k);
  }
  return { content: [{ type: "text", text: JSON.stringify({ missing, values }, null, 2) }] };
});

// Tool: buildFrontend
server.tool("buildFrontend", async (args) => {
  const root = path.resolve(__dirname, "..", "..");
  const frontendDir = path.join(root);
  const result = await run("npm", ["run", "build"], frontendDir);
  return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
});

// Tool: fixSorobanService (diagnóstico)
server.tool("fixSorobanService", async () => {
  const svc = path.resolve(__dirname, "..", "..", "src", "services", "sorobanMarketplace.ts");
  const content = await fs.readFile(svc, "utf8");
  const issues: string[] = [];
  if ((content.match(/export async function createProduct\(/g) || []).length > 1) issues.push("createProduct duplicado");
  if ((content.match(/export async function registerProducer\(/g) || []).length > 1) issues.push("registerProducer duplicado");
  if ((content.match(/import[\s\S]*@stellar\/stellar-sdk/g) || []).length > 1) issues.push("imports @stellar/stellar-sdk duplicados");
  return { content: [{ type: "text", text: JSON.stringify({ file: svc, issuesCount: issues.length, issues }, null, 2) }] };
});

// Tool: sorobanTx (simulada)
server.tool("sorobanTx", async (args) => {
  // Solo registra los parámetros (no envía nada real)
  return { content: [{ type: "text", text: JSON.stringify({ received: args }, null, 2) }] };
});

server.start();
