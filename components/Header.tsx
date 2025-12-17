import Image from 'next/image';

export default function Header() {
  return (
    <header className="py-4 flex justify-center border-b">
      <Image src="/logo-produz.png" alt="Produz" width={140} height={40} />
    </header>
  );
}
