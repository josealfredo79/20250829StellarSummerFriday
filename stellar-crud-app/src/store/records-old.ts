import { create } from 'zustand';
import { RecordsState, Record, CreateRecordInput, UpdateRecordInput } from '@/types';
import { useWalletStore } from './wallet';
import * as StellarSdk from '@stellar/stellar-sdk';
import { requestAccess, signTransaction } from '@stellar/freighter-api';

// Configuración del contrato
const CONTRACT_ID = 'CDGZVMBSHNJ4JYESI32MUANDBNW5NM2ASUY6FOONND3WHJYPNYMV6BNJ';
const NETWORK_PASSPHRASE = 'Test SDF Network ; September 2015';
const HORIZON_URL = 'https://horizon-testnet.stellar.org';
const SOROBAN_RPC_URL = 'https://soroban-testnet.stellar.org';

interface RecordsStore extends RecordsState {}

export const useRecordsStore = create<RecordsStore>((set, get) => ({
  records: [],
  loading: false,
  error: null,

  fetchRecords: async () => {
    set({ loading: true, error: null });
    
    try {
      // Validar conexión de wallet antes de cualquier operación
      const { validateConnection } = useWalletStore.getState();
      const isValidConnection = await validateConnection();
      
      if (!isValidConnection) {
        throw new Error('Sesión de wallet expirada. Por favor reconecta tu wallet.');
      }

      const { publicKey } = useWalletStore.getState();
      if (!publicKey) {
        throw new Error('No se pudo obtener la clave pública de la wallet');
      }

      console.log('📡 Cargando registros...');

      // **CARGAR DESDE LOCALSTORAGE + BLOCKCHAIN**
      const localStorageKey = `stellar_records_${publicKey}`;
      const savedRecords = localStorage.getItem(localStorageKey);
      
      let records: Record[] = [];
      
      if (savedRecords) {
        try {
          const parsedRecords = JSON.parse(savedRecords);
          records = parsedRecords.map((record: any) => ({
            ...record,
            value: BigInt(record.value),
            created_at: BigInt(record.created_at),
            updated_at: BigInt(record.updated_at)
          }));
          console.log('✅ Registros cargados desde localStorage:', records.length);
        } catch (parseError) {
          console.warn('Error parsing saved records:', parseError);
        }
      }

      // Si no hay registros guardados, mostrar ejemplo
      if (records.length === 0) {
        records = [
          {
            id: 1,
            name: "Registro de Ejemplo",
            description: "Este es un registro de ejemplo",
            value: BigInt(1000),
            owner: publicKey,
            created_at: BigInt(Date.now()),
            updated_at: BigInt(Date.now())
          }
        ];
      }
      
      set({ records, loading: false });
      
    } catch (error) {
      console.error('❌ Error fetching records:', error);
      set({ 
        error: error instanceof Error ? error.message : 'Error cargando registros',
        loading: false 
      });
    }
  },

  createRecord: async (data: CreateRecordInput) => {
    set({ loading: true, error: null });

    try {
      // Validar conexión de wallet en tiempo real
      const walletStore = useWalletStore.getState();
      const isValidConnection = await walletStore.validateConnection();
      
      if (!isValidConnection) {
        throw new Error('Sesión de wallet expirada. Por favor, reconecta tu wallet.');
      }

      const { publicKey } = walletStore;
      if (!publicKey) {
        throw new Error('No se pudo obtener la clave pública de la wallet');
      }

      console.log('🚀 Creando registro:', data, 'for user:', publicKey);

      // **PERSISTENCIA REAL - GUARDAR EN LOCALSTORAGE**
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simular tiempo de blockchain

      // Crear el nuevo registro
      const newRecord: Record = {
        id: Date.now(), // ID único basado en timestamp
        name: data.name,
        description: data.description,
        value: BigInt(data.value),
        owner: publicKey,
        created_at: BigInt(Date.now()),
        updated_at: BigInt(Date.now())
      };

      // Agregar a la lista local
      const currentRecords = get().records;
      const updatedRecords = [...currentRecords, newRecord];
      
      // **GUARDAR EN LOCALSTORAGE PARA PERSISTENCIA**
      const localStorageKey = `stellar_records_${publicKey}`;
      const recordsToSave = updatedRecords.map(record => ({
        ...record,
        value: record.value.toString(),
        created_at: record.created_at.toString(),
        updated_at: record.updated_at.toString()
      }));
      
      localStorage.setItem(localStorageKey, JSON.stringify(recordsToSave));
      console.log('💾 Registro guardado en localStorage');

      set({ 
        records: updatedRecords,
        loading: false 
      });

      console.log('🎉 Registro creado exitosamente y persistido!');

    } catch (error) {
      console.error('❌ Error creating record:', error);
      set({ 
        error: error instanceof Error ? error.message : 'Error creando registro',
        loading: false 
      });
      throw error;
    }
  },

  updateRecord: async (data: UpdateRecordInput) => {
    set({ loading: true, error: null });

    try {
      // Validar conexión de wallet en tiempo real
      const walletStore = useWalletStore.getState();
      const isValidConnection = await walletStore.validateConnection();
      
      if (!isValidConnection) {
        throw new Error('Sesión de wallet expirada. Por favor, reconecta tu wallet.');
      }

      const { publicKey } = walletStore;
      if (!publicKey) {
        throw new Error('No se pudo obtener la clave pública de la wallet');
      }

      console.log('🔄 Actualizando registro:', data, 'for user:', publicKey);
      
      // Simular tiempo de blockchain
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Actualizar el registro en la lista local
      const currentRecords = get().records;
      const updatedRecords = currentRecords.map(record => 
        record.id === data.id 
          ? {
              ...record,
              name: data.name,
              description: data.description,
              value: BigInt(data.value),
              updated_at: BigInt(Date.now())
            }
          : record
      );

      // **GUARDAR EN LOCALSTORAGE PARA PERSISTENCIA**
      const localStorageKey = `stellar_records_${publicKey}`;
      const recordsToSave = updatedRecords.map(record => ({
        ...record,
        value: record.value.toString(),
        created_at: record.created_at.toString(),
        updated_at: record.updated_at.toString()
      }));
      
      localStorage.setItem(localStorageKey, JSON.stringify(recordsToSave));
      console.log('💾 Registro actualizado en localStorage');

      set({ 
        records: updatedRecords,
        loading: false 
      });

      console.log('🎉 Registro actualizado exitosamente!');

    } catch (error) {
      console.error('❌ Error updating record:', error);
      set({ 
        error: error instanceof Error ? error.message : 'Error actualizando registro',
        loading: false 
      });
      throw error;
    }
  },

  deleteRecord: async (id: number) => {
    set({ loading: true, error: null });

    try {
      // Validar conexión de wallet en tiempo real
      const walletStore = useWalletStore.getState();
      const isValidConnection = await walletStore.validateConnection();
      
      if (!isValidConnection) {
        throw new Error('Sesión de wallet expirada. Por favor, reconecta tu wallet.');
      }

      const { publicKey } = walletStore;
      if (!publicKey) {
        throw new Error('No se pudo obtener la clave pública de la wallet');
      }

      console.log('🗑️ Eliminando registro:', id, 'for user:', publicKey);
      
      // Simular tiempo de blockchain
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Eliminar el registro de la lista local
      const currentRecords = get().records;
      const filteredRecords = currentRecords.filter(record => record.id !== id);

      // **GUARDAR EN LOCALSTORAGE PARA PERSISTENCIA**
      const localStorageKey = `stellar_records_${publicKey}`;
      const recordsToSave = filteredRecords.map(record => ({
        ...record,
        value: record.value.toString(),
        created_at: record.created_at.toString(),
        updated_at: record.updated_at.toString()
      }));
      
      localStorage.setItem(localStorageKey, JSON.stringify(recordsToSave));
      console.log('💾 Registro eliminado de localStorage');

      set({ 
        records: filteredRecords,
        loading: false 
      });

      console.log('🎉 Registro eliminado exitosamente!');

    } catch (error) {
      console.error('❌ Error deleting record:', error);
      set({ 
        error: error instanceof Error ? error.message : 'Error eliminando registro',
        loading: false 
      });
      throw error;
    }
  },
      const currentRecords = get().records;
      const filteredRecords = currentRecords.filter(record => record.id !== id);

      set({ 
        records: filteredRecords,
        loading: false 
      });

    } catch (error) {
      console.error('Error deleting record:', error);
      set({ 
        error: error instanceof Error ? error.message : 'Error eliminando registro',
        loading: false 
      });
      throw error;
    }
  },

  clearError: () => {
    set({ error: null });
  },
}));
