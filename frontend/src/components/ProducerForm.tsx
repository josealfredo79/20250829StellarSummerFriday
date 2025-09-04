"use client";
import React, { useState } from 'react';
import { registerProducer } from '../services/sorobanMarketplace';
import { isConnected, getAddress, signTransaction } from '@stellar/freighter-api';

export default function ProducerForm() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [contact, setContact] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
  if (!(await isConnected())) throw new Error('Conecta tu wallet Freighter');
  const { address } = await getAddress();
  const publicKey = address;
  if (!publicKey) throw new Error('No se pudo obtener la clave pública de Freighter');
  const res = await registerProducer({
  producer: publicKey,
        name,
        description,
        contact,
  publicKey,
        signTransaction,
      });
  // Manejar posibles formas de respuesta (sendTransaction del RPC o similar)
  const txHash = res?.hash || res?.transactionHash || res?.id || JSON.stringify(res);
  setResult('¡Productor registrado! Tx: ' + txHash);
    } catch (err: any) {
      setResult('Error: ' + (err.message || err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 border rounded bg-white">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Registrar Productor</h2>
      <input
        className="block w-full mb-2 p-2 border rounded text-gray-800 bg-white placeholder-gray-500"
        placeholder="Nombre"
        value={name}
        onChange={e => setName(e.target.value)}
        required
      />
      <input
        className="block w-full mb-2 p-2 border rounded text-gray-800 bg-white placeholder-gray-500"
        placeholder="Descripción"
        value={description}
        onChange={e => setDescription(e.target.value)}
        required
      />
      <input
        className="block w-full mb-2 p-2 border rounded text-gray-800 bg-white placeholder-gray-500"
        placeholder="Contacto"
        value={contact}
        onChange={e => setContact(e.target.value)}
        required
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
        disabled={loading}
      >
        {loading ? 'Registrando...' : 'Registrar'}
      </button>
      {result && <div className="mt-4 p-2 rounded bg-gray-100 text-gray-800">{result}</div>}
    </form>
  );
}
