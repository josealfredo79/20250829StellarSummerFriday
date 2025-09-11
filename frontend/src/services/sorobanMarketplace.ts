
import { SorobanContractService } from './sorobanContract';

const contractService = new SorobanContractService();

export async function createProduct({ name, description, price, publicKey }: { name: string; description: string; price: string; publicKey: string }) {
	try {
		const hash = await contractService.createRecord({
			name,
			description,
			value: parseInt(price, 10) || 0,
		}, publicKey);
		return { success: true, message: hash };
	} catch (error) {
		return { success: false, message: error instanceof Error ? error.message : 'Error desconocido' };
	}
}

export async function registerProducer({ name, publicKey }: { name: string; publicKey: string }) {
	// Implementación mínima: solo estructura, sin lógica real de contrato
	return { success: true, message: 'Productor registrado (mock).' };
}
// Fin de la versión mock mínima. No debe haber más código debajo de esta línea.