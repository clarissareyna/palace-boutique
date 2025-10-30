'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Check } from 'lucide-react';
import { useState } from 'react';
import useCartStore from '@/store/cartStore';

export default function ProductCard({ product }) {
  const [isAdded, setIsAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
    }).format(price);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Agregar al carrito con valores por defecto
    addItem(product, product.sizes[0], product.colors[0], 1);
    
    // Mostrar feedback visual
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 group">
      {/* Imagen del producto */}
      <Link href={`/productos/${product.id}`} className="block relative h-80 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Badge de categoría */}
        <div className="absolute top-4 left-4 bg-amber-600 text-white px-3 py-1 rounded-full text-xs font-semibold uppercase">
          {product.category}
        </div>
      </Link>

      {/* Información del producto */}
      <div className="p-4">
        <Link href={`/productos/${product.id}`}>
          <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-amber-600 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        {/* Colores disponibles */}
        <div className="flex gap-2 mb-3">
          {product.colors.slice(0, 3).map((color, index) => (
            <div
              key={index}
              className="w-6 h-6 rounded-full border-2 border-gray-300"
              style={{
                backgroundColor: color.toLowerCase() === 'negro' ? '#000' :
                               color.toLowerCase() === 'blanco' ? '#fff' :
                               color.toLowerCase() === 'rojo' ? '#ef4444' :
                               color.toLowerCase() === 'azul' || color.toLowerCase() === 'azul marino' ? '#3b82f6' :
                               color.toLowerCase() === 'rosa' ? '#ec4899' :
                               color.toLowerCase() === 'dorado' ? '#fbbf24' :
                               color.toLowerCase() === 'café' ? '#92400e' :
                               color.toLowerCase() === 'beige' ? '#d4a574' :
                               '#9ca3af'
              }}
              title={color}
            />
          ))}
          {product.colors.length > 3 && (
            <span className="text-xs text-gray-500 self-center">+{product.colors.length - 3}</span>
          )}
        </div>

        {/* Precio y botón */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-2xl font-bold text-amber-600">
            {formatPrice(product.price)}
          </span>
          
          <button
            onClick={handleAddToCart}
            className={`p-3 rounded-full transition-all shadow-md hover:shadow-lg ${
              isAdded 
                ? 'bg-green-600 text-white' 
                : 'bg-amber-600 text-white hover:bg-amber-700'
            }`}
            title="Agregar al carrito"
          >
            {isAdded ? <Check size={20} /> : <ShoppingCart size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
}