import * as StellarSdk from '@stellar/stellar-sdk';
import { rpc } from '@stellar/stellar-sdk';
import { signTransaction } from '@stellar/freighter-api';

// Configuración del contrato Soroban
export const CONTRACT_CONFIG = {
  contractId: 'CDGZVMBSHNJ4JYESI32MUANDBNW5NM2ASUY6FOONND3WHJYPNYMV6BNJ',
  networkPassphrase: 'Test SDF Network ; September 2015',
  sorobanRpcUrl: 'https://soroban-testnet.stellar.org:443',
  horizonUrl: 'https://horizon-testnet.stellar.org'
};

export interface BlockchainRecord {
  id: number;
  name: string;
  description: string;
  value: number;
  owner: string;
  created_at: number;
  updated_at: number;
}

export class SorobanContractService {
  private server: rpc.Server;
  private horizonServer: StellarSdk.Horizon.Server;

  constructor() {
    this.server = new rpc.Server(CONTRACT_CONFIG.sorobanRpcUrl);
    this.horizonServer = new StellarSdk.Horizon.Server(CONTRACT_CONFIG.horizonUrl);
  }

  /**
   * Crear un nuevo registro en la blockchain
   */
  async createRecord(data: {
    name: string;
    description: string;
    value: number;
  }, walletAddress: string): Promise<string> {
    try {
      console.log('🚀 Iniciando creación de registro en blockchain...');
      
      // Cargar cuenta del usuario
      const account = await this.horizonServer.loadAccount(walletAddress);
      
      // Crear el contrato
      const contract = new StellarSdk.Contract(CONTRACT_CONFIG.contractId);
      
      // Construir la operación
      const operation = contract.call(
        'create_record',
        StellarSdk.nativeToScVal(data.name, { type: 'string' }),
        StellarSdk.nativeToScVal(data.description, { type: 'string' }),
        StellarSdk.nativeToScVal(data.value, { type: 'u64' }),
        StellarSdk.nativeToScVal(walletAddress, { type: 'address' })
      );

      // Construir transacción
      const transaction = new StellarSdk.TransactionBuilder(account, {
        fee: StellarSdk.BASE_FEE,
        networkPassphrase: CONTRACT_CONFIG.networkPassphrase,
      })
        .addOperation(operation)
        .setTimeout(30)
        .build();

      // Simular para obtener el footprint
      console.log('📡 Simulando transacción...');
      const simulationResult = await this.server.simulateTransaction(transaction);
      
      if (rpc.Api.isSimulationError(simulationResult)) {
        throw new Error(`Error de simulación: ${JSON.stringify(simulationResult)}`);
      }

      // Preparar transacción con footprint
      const preparedTransaction = rpc.assembleTransaction(
        transaction,
        simulationResult
      ).build();

      // Firmar con Freighter
      console.log('✍️ Firmando transacción con Freighter...');
      const signedResult = await signTransaction(preparedTransaction.toXDR(), {
        networkPassphrase: CONTRACT_CONFIG.networkPassphrase,
      });

      if (signedResult.error) {
        throw new Error(`Error firmando: ${signedResult.error}`);
      }

      // Enviar transacción
      console.log('📤 Enviando transacción a la blockchain...');
      const signedTransaction = StellarSdk.TransactionBuilder.fromXDR(
        signedResult.signedTxXdr,
        CONTRACT_CONFIG.networkPassphrase
      );

      const sendResult = await this.server.sendTransaction(signedTransaction);
      
      if (sendResult.status === 'ERROR') {
        throw new Error(`Error enviando transacción: ${sendResult.errorResult}`);
      }

      // Esperar confirmación
      console.log('⏳ Esperando confirmación...');
      const hash = sendResult.hash;
      let getResponse = await this.server.getTransaction(hash);
      
      while (getResponse.status === rpc.Api.GetTransactionStatus.NOT_FOUND) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        getResponse = await this.server.getTransaction(hash);
      }

      if (getResponse.status === rpc.Api.GetTransactionStatus.SUCCESS) {
        console.log('✅ ¡Registro creado exitosamente en blockchain!');
        return hash;
      } else {
        throw new Error(`Transacción falló: ${getResponse.status}`);
      }

    } catch (error) {
      console.error('❌ Error creando registro en blockchain:', error);
      throw error;
    }
  }

  /**
   * Leer todos los registros de la blockchain
   */
  async readRecords(walletAddress: string): Promise<BlockchainRecord[]> {
    try {
      console.log('📖 Leyendo registros desde blockchain...');
      
      // Cargar cuenta
      const account = await this.horizonServer.loadAccount(walletAddress);
      
      // Crear contrato
      const contract = new StellarSdk.Contract(CONTRACT_CONFIG.contractId);
      
      // Operación para listar registros
      const operation = contract.call('list_records');

      // Construir transacción de solo lectura
      const transaction = new StellarSdk.TransactionBuilder(account, {
        fee: StellarSdk.BASE_FEE,
        networkPassphrase: CONTRACT_CONFIG.networkPassphrase,
      })
        .addOperation(operation)
        .setTimeout(30)
        .build();

      // Simular para obtener resultado
      const simulationResult = await this.server.simulateTransaction(transaction);
      
      if (rpc.Api.isSimulationError(simulationResult)) {
        console.warn('⚠️ Error simulando lectura:', JSON.stringify(simulationResult));
        return [];
      }

      // Decodificar resultado
      if (simulationResult.result?.retval) {
        const decodedResult = StellarSdk.scValToNative(simulationResult.result.retval);
        console.log('✅ Registros leídos desde blockchain:', decodedResult);
        
        // Convertir formato de blockchain a nuestro formato
        if (Array.isArray(decodedResult)) {
          return decodedResult.map((record: any) => ({
            id: Number(record.id || record.key || Date.now()),
            name: record.name || 'Sin nombre',
            description: record.description || 'Sin descripción',
            value: Number(record.value || 0),
            owner: record.owner || walletAddress,
            created_at: Number(record.created_at || Date.now()),
            updated_at: Number(record.updated_at || Date.now())
          }));
        } else if (decodedResult) {
          // Si es un solo registro
          return [{
            id: Number(decodedResult.id || Date.now()),
            name: decodedResult.name || 'Sin nombre',
            description: decodedResult.description || 'Sin descripción',
            value: Number(decodedResult.value || 0),
            owner: decodedResult.owner || walletAddress,
            created_at: Number(decodedResult.created_at || Date.now()),
            updated_at: Number(decodedResult.updated_at || Date.now())
          }];
        }
      }

      console.log('📭 No se encontraron registros en blockchain');
      return [];
      
    } catch (error) {
      console.error('❌ Error leyendo registros desde blockchain:', error);
      // En caso de error, retornar array vacío en lugar de lanzar excepción
      return [];
    }
  }

  /**
   * Actualizar un registro existente
   */
  async updateRecord(id: number, data: {
    name: string;
    description: string;
    value: number;
  }, walletAddress: string): Promise<string> {
    try {
      console.log(`🔄 Actualizando registro ${id} en blockchain...`);
      
      const account = await this.horizonServer.loadAccount(walletAddress);
      const contract = new StellarSdk.Contract(CONTRACT_CONFIG.contractId);
      
      const operation = contract.call(
        'update_record',
        StellarSdk.nativeToScVal(id, { type: 'u64' }),
        StellarSdk.nativeToScVal(data.name, { type: 'string' }),
        StellarSdk.nativeToScVal(data.description, { type: 'string' }),
        StellarSdk.nativeToScVal(data.value, { type: 'u64' })
      );

      const transaction = new StellarSdk.TransactionBuilder(account, {
        fee: StellarSdk.BASE_FEE,
        networkPassphrase: CONTRACT_CONFIG.networkPassphrase,
      })
        .addOperation(operation)
        .setTimeout(30)
        .build();

      // Simular, firmar y enviar (similar a createRecord)
      const simulationResult = await this.server.simulateTransaction(transaction);
      
      if (rpc.Api.isSimulationError(simulationResult)) {
        throw new Error(`Error de simulación: ${JSON.stringify(simulationResult)}`);
      }

      const preparedTransaction = rpc.assembleTransaction(
        transaction,
        simulationResult
      ).build();

      const signedResult = await signTransaction(preparedTransaction.toXDR(), {
        networkPassphrase: CONTRACT_CONFIG.networkPassphrase,
      });

      if (signedResult.error) {
        throw new Error(`Error firmando: ${signedResult.error}`);
      }

      const signedTransaction = StellarSdk.TransactionBuilder.fromXDR(
        signedResult.signedTxXdr,
        CONTRACT_CONFIG.networkPassphrase
      );

      const sendResult = await this.server.sendTransaction(signedTransaction);
      
      if (sendResult.status === 'ERROR') {
        throw new Error(`Error enviando transacción: ${sendResult.errorResult}`);
      }

      console.log('✅ ¡Registro actualizado exitosamente en blockchain!');
      return sendResult.hash;
      
    } catch (error) {
      console.error('❌ Error actualizando registro en blockchain:', error);
      throw error;
    }
  }

  /**
   * Eliminar un registro
   */
  async deleteRecord(id: number, walletAddress: string): Promise<string> {
    try {
      console.log(`🗑️ Eliminando registro ${id} de blockchain...`);
      
      const account = await this.horizonServer.loadAccount(walletAddress);
      const contract = new StellarSdk.Contract(CONTRACT_CONFIG.contractId);
      
      const operation = contract.call(
        'delete_record',
        StellarSdk.nativeToScVal(id, { type: 'u64' })
      );

      const transaction = new StellarSdk.TransactionBuilder(account, {
        fee: StellarSdk.BASE_FEE,
        networkPassphrase: CONTRACT_CONFIG.networkPassphrase,
      })
        .addOperation(operation)
        .setTimeout(30)
        .build();

      // Simular, firmar y enviar
      const simulationResult = await this.server.simulateTransaction(transaction);
      
      if (rpc.Api.isSimulationError(simulationResult)) {
        throw new Error(`Error de simulación: ${JSON.stringify(simulationResult)}`);
      }

      const preparedTransaction = rpc.assembleTransaction(
        transaction,
        simulationResult
      ).build();

      const signedResult = await signTransaction(preparedTransaction.toXDR(), {
        networkPassphrase: CONTRACT_CONFIG.networkPassphrase,
      });

      if (signedResult.error) {
        throw new Error(`Error firmando: ${signedResult.error}`);
      }

      const signedTransaction = StellarSdk.TransactionBuilder.fromXDR(
        signedResult.signedTxXdr,
        CONTRACT_CONFIG.networkPassphrase
      );

      const sendResult = await this.server.sendTransaction(signedTransaction);
      
      if (sendResult.status === 'ERROR') {
        throw new Error(`Error enviando transacción: ${sendResult.errorResult}`);
      }

      console.log('✅ ¡Registro eliminado exitosamente de blockchain!');
      return sendResult.hash;
      
    } catch (error) {
      console.error('❌ Error eliminando registro de blockchain:', error);
      throw error;
    }
  }
}

// Instancia singleton del servicio
export const sorobanService = new SorobanContractService();
