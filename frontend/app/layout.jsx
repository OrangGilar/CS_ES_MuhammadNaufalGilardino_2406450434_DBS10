import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'Dinosaurus',
  description: 'Shop the latest items',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="bg-off-white">
      <body className="min-h-screen bg-off-white text-midnight-ink antialiased">
        <Navbar />
        <main className="max-w-page mx-auto px-6 py-12">
          {children}
        </main>
      </body>
    </html>
  );
}
