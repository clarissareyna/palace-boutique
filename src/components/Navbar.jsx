'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import useCartStore from '@/store/cartStore';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const getTotalItems = useCartStore((state) => state.getTotalItems);

  // Actualizar el contador cuando cambie el carrito
  useEffect(() => {
    setCartCount(getTotalItems());
  }, [getTotalItems]);

  // Suscribirse a cambios del store
  useEffect(() => {
    const unsubscribe = useCartStore.subscribe((state) => {
      setCartCount(state.getTotalItems());
    });
    
    return unsubscribe;
  }, []);

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Menu hamburguesa (móvil) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo centrado */}
          <Link href="/" className="absolute left-1/2 transform -translate-x-1/2">
            <Image
              src="/images/logochan.png"
              alt="Palace Boutique"
              width={120}
              height={80}
              className="object-contain"
              priority
            />
          </Link>

          {/* Links de navegación (desktop) */}
          <div className="hidden lg:flex space-x-8 ml-auto items-center">
            <Link 
              href="/" 
              className="text-gray-900 hover:text-amber-700 font-medium transition-colors"
            >
              Inicio
            </Link>
            <Link 
              href="/productos" 
              className="text-gray-900 hover:text-amber-700 font-medium transition-colors"
            >
              Productos
            </Link>
            
            {/* Carrito */}
            <Link 
              href="/carrito" 
              className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ShoppingBag size={24} className="text-gray-900" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-xs rounded-full min-w-[20px] h-5 flex items-center justify-center font-bold px-1">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Carrito (móvil) */}
          <Link 
            href="/carrito" 
            className="lg:hidden relative p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ShoppingBag size={24} className="text-gray-900" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-xs rounded-full min-w-[20px] h-5 flex items-center justify-center font-bold px-1">
                {cartCount}
              </span>
            )}
          </Link>
        </div>

        {/* Menu móvil */}
        {isOpen && (
          <div className="lg:hidden pb-4 space-y-2">
            <Link 
              href="/" 
              className="block px-4 py-2 text-gray-900 hover:bg-gray-100 rounded-md font-medium"
              onClick={() => setIsOpen(false)}
            >
              Inicio
            </Link>
            <Link 
              href="/productos" 
              className="block px-4 py-2 text-gray-900 hover:bg-gray-100 rounded-md font-medium"
              onClick={() => setIsOpen(false)}
            >
              Productos
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}