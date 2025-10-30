'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import useCartStore from '@/store/cartStore';

export default function CarritoPage() {
  const [mounted, setMounted] = useState(false);
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const getTotal = useCartStore((state) => state.getTotal);

  useEffect(() => {
    setMounted(true);
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
    }).format(price);
  };

  const subtotal = mounted ? getSubtotal() : 0;
  const shippingCost = subtotal >= 999 ? 0 : 99;
  const total = mounted ? getTotal() : 0;

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Cargando carrito...</p>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <ShoppingBag className="mx-auto text-gray-400 mb-4" size={80} />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Tu carrito está vacío</h2>
          <p className="text-gray-600 mb-8">
            ¡Agrega productos increíbles a tu carrito y comienza a comprar!
          </p>
          <Link
            href="/productos"
            className="inline-flex items-center gap-2 bg-amber-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-amber-700 transition-colors"
          >
            Ir a Productos
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Carrito de Compras</h1>
          <p className="text-gray-600">
            Tienes {items.length} {items.length === 1 ? 'producto' : 'productos'} en tu carrito
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Lista de productos */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <div
                key={`${item.id}-${item.size}-${item.color}-${index}`}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex gap-6">
                  {/* Imagen */}
                  <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Información */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <Link
                          href={`/productos/${item.id}`}
                          className="text-lg font-semibold text-gray-900 hover:text-amber-600 transition-colors"
                        >
                          {item.name}
                        </Link>
                        <div className="flex gap-4 mt-1 text-sm text-gray-600">
                          <span>Talla: <span className="font-medium">{item.size}</span></span>
                          <span>Color: <span className="font-medium">{item.color}</span></span>
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(item.id, item.size, item.color)}
                        className="text-red-500 hover:text-red-700 transition-colors p-2 hover:bg-red-50 rounded-full"
                        title="Eliminar"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>

                    {/* Precio y controles de cantidad */}
                    <div className="flex justify-between items-center mt-4">
                      <span className="text-2xl font-bold text-amber-600">
                        {formatPrice(item.price)}
                      </span>

                      {/* Controles de cantidad */}
                      <div className="flex items-center gap-3 bg-gray-100 rounded-lg p-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-white rounded transition-colors"
                          disabled={item.quantity === 1}
                        >
                          <Minus size={16} />
                        </button>
                        <span className="w-8 text-center font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-white rounded transition-colors"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>

                    {/* Subtotal del item */}
                    <div className="mt-3 text-right text-sm text-gray-600">
                      Subtotal: <span className="font-semibold text-gray-900">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Botón limpiar carrito */}
            <button
              onClick={() => {
                if (confirm('¿Estás segura de que quieres vaciar el carrito?')) {
                  clearCart();
                }
              }}
              className="w-full py-3 text-red-600 hover:text-red-700 font-semibold hover:bg-red-50 rounded-lg transition-colors"
            >
              Vaciar Carrito
            </button>
          </div>

          {/* Resumen del pedido */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-md sticky top-24">
              <h2 className="text-2xl font-bold mb-6">Resumen del Pedido</h2>

              {/* Desglose */}
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({items.reduce((acc, item) => acc + item.quantity, 0)} productos)</span>
                  <span className="font-semibold">{formatPrice(subtotal)}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Envío</span>
                  <span className="font-semibold">
                    {shippingCost === 0 ? (
                      <span className="text-green-600">¡Gratis!</span>
                    ) : (
                      formatPrice(shippingCost)
                    )}
                  </span>
                </div>

                {subtotal < 999 && subtotal > 0 && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-800">
                    💡 Agrega {formatPrice(999 - subtotal)} más para envío gratis
                  </div>
                )}

                <div className="border-t pt-4">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span className="text-amber-600">{formatPrice(total)}</span>
                  </div>
                </div>
              </div>

              {/* Botón de checkout */}
              <Link
                href="/checkout"
                className="block w-full bg-amber-600 text-white text-center py-4 rounded-xl font-semibold hover:bg-amber-700 transition-colors shadow-lg hover:shadow-xl mb-4"
              >
                Proceder al Pago
              </Link>

              <Link
                href="/productos"
                className="block w-full text-center py-3 text-amber-600 hover:text-amber-700 font-semibold hover:bg-amber-50 rounded-lg transition-colors"
              >
                Seguir Comprando
              </Link>

              {/* Info adicional */}
              <div className="mt-6 pt-6 border-t space-y-3 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Compra 100% segura</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Devoluciones gratis en 30 días</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>Atención al cliente 24/7</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
