'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '../components/Header';

export default function Home() {
  const [cpf, setCpf] = useState('');
  const [erro, setErro] = useState('');
  const router = useRouter();

  async function consultar() {
    setErro('');
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cpf })
    });
    const data = await res.json();
    if (data.status === 'ok') {
      sessionStorage.setItem('reserva', JSON.stringify(data));
      router.push('/resultado');
    } else {
      setErro('Reserva não encontrada');
    }
  }

  return (
    <>
      <Header />
      <main className="max-w-md mx-auto p-6">
        <h1 className="text-xl font-semibold mb-6">Consulte sua reserva</h1>
        <input
          placeholder="CPF"
          className="w-full border rounded px-3 py-2 mb-4"
          value={cpf}
          onChange={e => setCpf(e.target.value)}
        />
        <button onClick={consultar} className="w-full bg-orange-500 text-white py-3 rounded">
          Consultar
        </button>
        {erro && <p className="text-red-600 mt-4">{erro}</p>}
      </main>
    </>
  );
}
