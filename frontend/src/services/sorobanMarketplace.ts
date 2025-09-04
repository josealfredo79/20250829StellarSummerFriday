// src/services/sorobanMarketplace.ts

import { Horizon, TransactionBuilder, Networks, Operation, xdr, StrKey, nativeToScVal } from '@stellar/stellar-sdk';

const contractId = process.env.NEXT_PUBLIC_SOROBAN_CONTRACT_ID!;
const rpcUrl = process.env.NEXT_PUBLIC_SOROBAN_RPC_URL || 'https://soroban-testnet.stellar.org';
const horizonUrl = process.env.NEXT_PUBLIC_HORIZON_URL || 'https://horizon-testnet.stellar.org';
const network = process.env.NEXT_PUBLIC_STELLAR_NETWORK === 'testnet'
  ? Networks.TESTNET
  : Networks.PUBLIC;

// Cliente de Horizon para cargar cuentas (no usar Soroban RPC aquí)
const server = new Horizon.Server(horizonUrl);

export async function registerProducer({
  producer,
  name,
  description,
  contact,
  publicKey,
  signTransaction,
}: {
  producer: string;
  name: string;
  description: string;
  contact: string;
  publicKey: string;
  signTransaction: (xdr: string, opts: any) => Promise<{ signedTxXdr: string }>;
}) {
  // 1. Obtener cuenta fuente usando Server (Horizon)
  const account = await server.loadAccount(publicKey);

  // 2. Construir la transacción Soroban
  const tx = new TransactionBuilder(account, {
    fee: '10000',
    networkPassphrase: network,
  })
    .addOperation(Operation.invokeContractFunction({
      contract: contractId,
      function: 'register_producer',
      args: [
  nativeToScVal(producer, { type: 'address' }),
        xdr.ScVal.scvString(name),
        xdr.ScVal.scvString(description),
        xdr.ScVal.scvString(contact),
      ],
    }))
    .setTimeout(60)
    .build();

  // 3. Firmar con Freighter
  const { signedTxXdr } = await signTransaction(tx.toXDR(), { network: process.env.NEXT_PUBLIC_STELLAR_NETWORK?.toUpperCase() });

  // 4. Enviar la transacción usando el endpoint de Soroban RPC
  const response = await fetch(`${rpcUrl}/transactions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      transaction: signedTxXdr,
      // Nota: algunos nodos no requieren esta propiedad. Mantener simple.
    }),
  });
  const sendResponse = await response.json();
  return sendResponse;
}
