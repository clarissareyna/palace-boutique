'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Heart, ArrowLeft, Minus, Plus, Star } from 'lucide-react';
import { getProductById, getAllProducts } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import useCartStore from '@/store/cartStore';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    if (params.id) {
      const foundProduct = getProductById(params.id);
      if (foundProduct) {
        setProduct(foundProduct);
        setSelectedSize(foundProduct.sizes[0]);
        setSelectedColor(foundProduct.colors[0]);

        // Obtener productos relacionados de la misma categoría
        const allProducts = getAllProducts();
        const related = allProducts
          .filter(p => p.category === foundProduct.category && p.id !== foundProduct.id)
          .slice(0, 4);
        setRelatedProducts(related);
      }
    }
  }, [params.id]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
    }).format(price);
  };

  const handleQuantityChange = (type) => {
    if (type === 'increase') {
      setQuantity(prev => prev + 1);
    } else if (type === 'decrease' && quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const handleAddToCart = () => {
  addItem(product, selectedSize, selectedColor, quantity);

   alert(`✅ ¡Agregado al carrito!\n\n${product.name}\nTalla: ${selectedSize}\nColor: ${selectedColor}\nCantidad: ${quantity}`);
};

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">Producto no encontrado</p>
          <Link href="/productos" className="text-amber-600 hover:text-amber-700 font-semibold">
            Volver a productos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-amber-600">Inicio</Link>
            <span className="text-gray-400">/</span>
            <Link href="/productos" className="text-gray-500 hover:text-amber-600">Productos</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium capitalize">{product.category}</span>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Botón volver */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-amber-600 transition-colors"
        >
          <ArrowLeft size={20} />
          Volver
        </button>
      </div>

      {/* Detalle del producto */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Imagen del producto */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="relative aspect-square rounded-xl overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              {/* Badge de categoría */}
              <div className="absolute top-4 left-4 bg-amber-600 text-white px-4 py-2 rounded-full text-sm font-semibold uppercase">
                {product.category}
              </div>
              {/* Botón wishlist */}
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`absolute top-4 right-4 p-3 rounded-full transition-colors ${
                  isWishlisted ? 'bg-red-500 text-white' : 'bg-white text-gray-700'
                } shadow-lg hover:scale-110 transform`}
              >
                <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>

          {/* Información del producto */}
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
            
            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={20} className="text-amber-500 fill-amber-500" />
                ))}
              </div>
              <span className="text-gray-600">(48 reseñas)</span>
            </div>

            {/* Precio */}
            <div className="mb-6">
              <span className="text-4xl font-bold text-amber-600">
                {formatPrice(product.price)}
              </span>
              <p className="text-sm text-gray-500 mt-1">Envío gratis en compras mayores a $999</p>
            </div>

            {/* Descripción */}
            <p className="text-gray-700 text-lg mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Selector de color */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">Color: {selectedColor}</h3>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-12 h-12 rounded-full border-2 transition-all ${
                      selectedColor === color ? 'border-amber-600 scale-110' : 'border-gray-300'
                    }`}
                    style={{
                      backgroundColor: 
                        color.toLowerCase() === 'negro' ? '#000' :
                        color.toLowerCase() === 'blanco' ? '#fff' :
                        color.toLowerCase() === 'rojo' ? '#ef4444' :
                        color.toLowerCase().includes('azul') ? '#3b82f6' :
                        color.toLowerCase() === 'rosa' || color.toLowerCase() === 'rosado' ? '#ec4899' :
                        color.toLowerCase() === 'dorado' ? '#fbbf24' :
                        color.toLowerCase() === 'café' ? '#92400e' :
                        color.toLowerCase() === 'beige' || color.toLowerCase() === 'crema' ? '#d4a574' :
                        color.toLowerCase() === 'multicolor' ? 'linear-gradient(45deg, #f87171, #fbbf24, #34d399)' :
                        '#9ca3af'
                    }}
                    title={color}
                  />
                ))}
              </div>
            </div>

            {/* Selector de talla */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">Talla</h3>
              <div className="flex gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                      selectedSize === size
                        ? 'bg-amber-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Selector de cantidad */}
            <div className="mb-8">
              <h3 className="font-semibold text-gray-900 mb-3">Cantidad</h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => handleQuantityChange('decrease')}
                  className="w-12 h-12 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                  disabled={quantity === 1}
                >
                  <Minus size={20} />
                </button>
                <span className="text-2xl font-semibold w-12 text-center">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange('increase')}
                  className="w-12 h-12 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-amber-600 text-white py-4 rounded-xl font-semibold hover:bg-amber-700 transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
              >
                <ShoppingCart size={20} />
                Agregar al Carrito
              </button>
              <button
                className="px-6 py-4 border-2 border-amber-600 text-amber-600 rounded-xl font-semibold hover:bg-amber-50 transition-colors"
              >
                Comprar Ahora
              </button>
            </div>

            {/* Info adicional */}
            <div className="mt-8 bg-gray-50 rounded-xl p-6 space-y-3">
              <div className="flex items-center gap-3 text-gray-700">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>En stock - Envío inmediato</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Envío gratis en compras mayores a $999 MXN</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>Devoluciones gratis dentro de 30 días</span>
              </div>
            </div>
          </div>
        </div>

        {/* Productos relacionados */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8">Productos Relacionados</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
