import './globals.css';
import Link from 'next/link';
import { CartProvider } from '../context/cart-context';

export const metadata = {
  title: 'My Next.js App',
  description: 'With shared header and footer',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <CartProvider>
          <header className="bg-blue-600 text-white p-4 shadow-md flex items-center justify-between max-w-7xl mx-auto w-full">
            <Link href="/" className="flex items-center space-x-2 whitespace-nowrap">
              <span className="text-2xl font-bold tracking-wide hover:text-gray-200 transition">Next JS</span>
            </Link>

            <nav className="flex space-x-6 text-lg font-medium whitespace-nowrap">
              <Link
                href="/"
                className="relative group px-2 py-1 hover:text-gray-200 transition"
              >
                Home
                <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform"></span>
              </Link>

              <Link
                href="/plp"
                className="relative group px-2 py-1 hover:text-gray-200 transition"
              >
                PLP
                <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform"></span>
              </Link>

              <Link
                href="/cart"
                className="relative group px-2 py-1 hover:text-gray-200 transition flex items-center"
                aria-label="Shopping Cart"
              >
                🛒
                <span className="ml-1">Cart</span>
                <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform"></span>
              </Link>
            </nav>
          </header>



          {/* Page Content */}
          <main className="flex-grow">{children}</main>

          <footer className="bg-gray-100 text-center py-4 text-sm text-gray-600">
            © 2025 My Next.js App. All rights reserved.
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
