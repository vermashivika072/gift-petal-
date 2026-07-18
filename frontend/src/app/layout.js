import '../styles/globals.css';
import { Inter, Poppins } from 'next/font/google';
import { CartProvider } from '@/context/CartContext';
import { Toaster } from 'react-hot-toast';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AIchatbot from '../components/AIchatbot'; 


const inter = Inter({ 
  subsets: ['latin'], 
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({ 
  subsets: ['latin'], 
  weight: ['300', '400', '500', '600', '700'], 
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata = {
  title: 'Gift Petals | Premium Gift Shop',
  description: 'Gift Petals is a beautifully crafted gift marketplace for celebrations, surprises, and special moments.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} scroll-smooth`}>
      <body className="antialiased"> 
        <CartProvider>
          <div className="relative flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
          </div>
          <Toaster position="top-right" />
          <AIchatbot />
        </CartProvider>
      </body>
    </html>
  );
}