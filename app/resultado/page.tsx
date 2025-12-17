'use client';
import Header from '../../components/Header';
import CardInfo from '../../components/CardInfo';

export default function Resultado() {
  const data = JSON.parse(sessionStorage.getItem('reserva') || '{}');
  return (
    <>
      <Header />
      <main className="max-w-md mx-auto p-6">
        <h2 className="text-lg font-semibold mb-4">Olá, {data.nome}</h2>
        <CardInfo label="Hotel" value={data.hotel} />
        <CardInfo label="Quarto" value={data.quarto} />
        <CardInfo label="Check-in" value={data.checkin} />
        <CardInfo label="Check-out" value={data.checkout} />
        <CardInfo label="Extras" value={data.extras} />
      </main>
    </>
  );
}
