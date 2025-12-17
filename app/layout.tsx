import './globals.css';

export const metadata = {
  title: 'Produz',
  description: 'Consulta de reservas Produz'
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
