import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { sorobanService, type BlockchainRecord } from '../services/sorobanContract';

export interface Record {
  id: number;
  name: string;
  description: string;
  value: number;
  created_at: string;
  updated_at: string;
  owner: string;
}

interface RecordsState {
  records: Record[];
  isLoading: boolean;
  error: string | null;
  lastUpdate: number;
  isBlockchainMode: boolean;
  
  // Actions
  addRecord: (record: Omit<Record, 'id' | 'created_at' | 'updated_at' | 'owner'>) => Promise<void>;
  updateRecord: (id: number, record: Partial<Omit<Record, 'id' | 'created_at' | 'updated_at' | 'owner'>>) => Promise<void>;
  deleteRecord: (id: number) => Promise<void>;
  loadRecords: () => Promise<void>;
  clearRecords: () => void;
  clearError: () => void;
  toggleBlockchainMode: () => void;
}

// Función helper para convertir BlockchainRecord a Record
const convertFromBlockchain = (blockchainRecord: BlockchainRecord): Record => ({
  id: blockchainRecord.id,
  name: blockchainRecord.name,
  description: blockchainRecord.description,
  value: blockchainRecord.value,
  owner: blockchainRecord.owner,
  created_at: new Date(blockchainRecord.created_at).toISOString(),
  updated_at: new Date(blockchainRecord.updated_at).toISOString()
});

export const useRecordsStore = create<RecordsState>()(
  persist(
    (set, get) => ({
      records: [],
      isLoading: false,
      error: null,
      lastUpdate: 0,
      isBlockchainMode: true, // Por defecto usar blockchain

      toggleBlockchainMode: () => {
        set(state => ({ 
          isBlockchainMode: !state.isBlockchainMode,
          records: [], // Limpiar registros al cambiar de modo
          lastUpdate: Date.now()
        }));
      },

      addRecord: async (recordData) => {
        try {
          console.log('🚀 Iniciando creación de registro:', recordData);
          set({ isLoading: true, error: null });
          
          // Validar sesión antes de la operación
          const { useWalletStore } = await import('./wallet');
          const walletStore = useWalletStore.getState();
          const isValid = await walletStore.validateConnection();
          
          if (!isValid) {
            throw new Error('Sesión de wallet expirada');
          }

          const { isBlockchainMode } = get();
          console.log('🔗 Modo blockchain activado:', isBlockchainMode);

          if (isBlockchainMode) {
            // **MODO BLOCKCHAIN REAL** 🚀
            console.log('🔗 Creando registro en blockchain...');
            
            try {
              const transactionHash = await sorobanService.createRecord(
                {
                  name: recordData.name,
                  description: recordData.description,
                  value: recordData.value
                },
                walletStore.publicKey!
              );

              console.log('✅ Registro creado en blockchain! Hash:', transactionHash);
              
              // Recargar registros desde blockchain
              await get().loadRecords();
              
            } catch (blockchainError) {
              console.error('❌ Error en blockchain, usando fallback localStorage:', blockchainError);
              
              // Fallback a localStorage si falla blockchain
              const newRecord: Record = {
                ...recordData,
                id: Date.now(),
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
                owner: walletStore.publicKey!
              };

              set(state => ({ 
                records: [...state.records, newRecord],
                lastUpdate: Date.now(),
                isLoading: false,
                error: `Blockchain no disponible: ${blockchainError instanceof Error ? blockchainError.message : 'Error desconocido'}`
              }));
              
              console.log('💾 Registro guardado en localStorage como fallback');
              
              // Verificar el estado después de guardar
              const currentState = get();
              console.log('📊 Estado actual después de fallback:', {
                totalRecords: currentState.records.length,
                lastRecord: currentState.records[currentState.records.length - 1],
                isLoading: currentState.isLoading
              });
            }
          } else {
            // **MODO LOCALSTORAGE** 💾
            const newRecord: Record = {
              ...recordData,
              id: Date.now(),
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
              owner: walletStore.publicKey!
            };

            set(state => ({ 
              records: [...state.records, newRecord],
              lastUpdate: Date.now(),
              isLoading: false 
            }));
            
            console.log('💾 Registro guardado en modo localStorage');
            
            // Verificar el estado después de guardar
            const currentState = get();
            console.log('📊 Estado actual después de crear registro:', {
              totalRecords: currentState.records.length,
              lastRecord: currentState.records[currentState.records.length - 1],
              isLoading: currentState.isLoading
            });
          }

          set({ isLoading: false });

        } catch (error) {
          console.error('Error adding record:', error);
          set({ 
            error: error instanceof Error ? error.message : 'Error desconocido',
            isLoading: false 
          });
          throw error;
        }
      },

      updateRecord: async (id, updates) => {
        try {
          set({ isLoading: true, error: null });
          
          // Validar sesión antes de la operación
          const { useWalletStore } = await import('./wallet');
          const walletStore = useWalletStore.getState();
          const isValid = await walletStore.validateConnection();
          
          if (!isValid) {
            throw new Error('Sesión de wallet expirada');
          }

          const { isBlockchainMode } = get();

          if (isBlockchainMode) {
            // **MODO BLOCKCHAIN REAL** 🚀
            console.log('🔗 Actualizando registro en blockchain...');
            
            try {
              const transactionHash = await sorobanService.updateRecord(
                id,
                {
                  name: updates.name || '',
                  description: updates.description || '',
                  value: updates.value || 0
                },
                walletStore.publicKey!
              );

              console.log('✅ Registro actualizado en blockchain! Hash:', transactionHash);
              
              // Recargar registros desde blockchain
              await get().loadRecords();
              
            } catch (blockchainError) {
              console.error('❌ Error en blockchain, usando fallback localStorage:', blockchainError);
              
              // Fallback a localStorage
              set(state => ({
                records: state.records.map(record => 
                  record.id === id 
                    ? { ...record, ...updates, updated_at: new Date().toISOString() }
                    : record
                ),
                lastUpdate: Date.now(),
                isLoading: false,
                error: `Blockchain no disponible: ${blockchainError instanceof Error ? blockchainError.message : 'Error desconocido'}`
              }));
            }
          } else {
            // **MODO LOCALSTORAGE** 💾
            set(state => ({
              records: state.records.map(record => 
                record.id === id 
                  ? { ...record, ...updates, updated_at: new Date().toISOString() }
                  : record
              ),
              lastUpdate: Date.now(),
              isLoading: false
            }));
          }

          set({ isLoading: false });

        } catch (error) {
          console.error('Error updating record:', error);
          set({ 
            error: error instanceof Error ? error.message : 'Error desconocido',
            isLoading: false 
          });
          throw error;
        }
      },

      deleteRecord: async (id) => {
        try {
          set({ isLoading: true, error: null });
          
          // Validar sesión antes de la operación
          const { useWalletStore } = await import('./wallet');
          const walletStore = useWalletStore.getState();
          const isValid = await walletStore.validateConnection();
          
          if (!isValid) {
            throw new Error('Sesión de wallet expirada');
          }

          const { isBlockchainMode } = get();

          if (isBlockchainMode) {
            // **MODO BLOCKCHAIN REAL** 🚀
            console.log('🔗 Eliminando registro de blockchain...');
            
            try {
              const transactionHash = await sorobanService.deleteRecord(
                id,
                walletStore.publicKey!
              );

              console.log('✅ Registro eliminado de blockchain! Hash:', transactionHash);
              
              // Recargar registros desde blockchain
              await get().loadRecords();
              
            } catch (blockchainError) {
              console.error('❌ Error en blockchain, usando fallback localStorage:', blockchainError);
              
              // Fallback a localStorage
              set(state => ({
                records: state.records.filter(record => record.id !== id),
                lastUpdate: Date.now(),
                isLoading: false,
                error: `Blockchain no disponible: ${blockchainError instanceof Error ? blockchainError.message : 'Error desconocido'}`
              }));
            }
          } else {
            // **MODO LOCALSTORAGE** 💾
            set(state => ({
              records: state.records.filter(record => record.id !== id),
              lastUpdate: Date.now(),
              isLoading: false
            }));
          }

          set({ isLoading: false });

        } catch (error) {
          console.error('Error deleting record:', error);
          set({ 
            error: error instanceof Error ? error.message : 'Error desconocido',
            isLoading: false 
          });
          throw error;
        }
      },

      loadRecords: async () => {
        try {
          console.log('📚 Iniciando carga de registros...');
          set({ isLoading: true, error: null });
          
          // Validar sesión antes de la operación
          const { useWalletStore } = await import('./wallet');
          const walletStore = useWalletStore.getState();
          const isValid = await walletStore.validateConnection();
          
          if (!isValid) {
            throw new Error('Sesión de wallet expirada');
          }

          const { isBlockchainMode } = get();
          console.log('🔗 Cargando en modo blockchain:', isBlockchainMode);

          if (isBlockchainMode) {
            // **MODO BLOCKCHAIN REAL** 🚀
            console.log('🔗 Cargando registros desde blockchain...');
            
            try {
              const blockchainRecords = await sorobanService.readRecords(
                walletStore.publicKey!
              );

              const convertedRecords = blockchainRecords.map(convertFromBlockchain);
              
              console.log('✅ Registros cargados desde blockchain:', convertedRecords.length);
              
              set({ 
                records: convertedRecords,
                isLoading: false,
                lastUpdate: Date.now(),
                error: null
              });
              
            } catch (blockchainError) {
              console.error('❌ Error cargando desde blockchain, usando localStorage:', blockchainError);
              
              // Fallback: cargar registros desde localStorage
              console.log('🔄 Intentando cargar registros desde localStorage como fallback...');
              
              set({ 
                isLoading: false,
                lastUpdate: Date.now(),
                error: `Blockchain no disponible: ${blockchainError instanceof Error ? blockchainError.message : 'Error desconocido'}`
              });
            }
          } else {
            // **MODO LOCALSTORAGE** 💾
            // Los registros se cargan automáticamente desde localStorage por persist
            set({ 
              isLoading: false,
              lastUpdate: Date.now()
            });
          }

        } catch (error) {
          console.error('Error loading records:', error);
          set({ 
            error: error instanceof Error ? error.message : 'Error desconocido',
            isLoading: false 
          });
        }
      },

      clearRecords: () => {
        set({ records: [], lastUpdate: Date.now(), error: null });
      },

      clearError: () => {
        set({ error: null });
      }
    }),
    {
      name: 'stellar-records-storage',
      partialize: (state) => ({ 
        records: state.records,
        lastUpdate: state.lastUpdate,
        isBlockchainMode: state.isBlockchainMode
      }),
      onRehydrateStorage: () => (state) => {
        console.log('🔄 Hidratando store de records desde localStorage');
        console.log('📦 Datos cargados:', state);
      }
    }
  )
);
