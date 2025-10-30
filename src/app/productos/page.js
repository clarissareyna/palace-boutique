'use client';

import { useState, useEffect } from 'react';
import ProductCard from '@/components/ProductCard';
import { getAllProducts } from '@/lib/products';
import { Filter, X } from 'lucide-react';

export default function ProductosPage() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [priceRange, setPriceRange] = useState('todos');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const allProducts = getAllProducts();
    setProducts(allProducts);
    setFilteredProducts(allProducts);
  }, []);

  useEffect(() => {
    let filtered = [...products];

    // Filtrar por categoría
    if (selectedCategory !== 'todos') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Filtrar por precio
    if (priceRange !== 'todos') {
      switch (priceRange) {
        case 'bajo':
          filtered = filtered.filter(p => p.price < 500);
          break;
        case 'medio':
          filtered = filtered.filter(p => p.price >= 500 && p.price < 1000);
          break;
        case 'alto':
          filtered = filtered.filter(p => p.price >= 1000);
          break;
      }
    }

    setFilteredProducts(filtered);
  }, [selectedCategory, priceRange, products]);

  const categories = [
    { value: 'todos', label: 'Todos los Productos', emoji: '🛍️' },
    { value: 'vestidos', label: 'Vestidos', emoji: '👗' },
    { value: 'blusas', label: 'Blusas', emoji: '👚' },
    { value: 'accesorios', label: 'Accesorios', emoji: '👜' },
  ];

  const priceRanges = [
    { value: 'todos', label: 'Todos los Precios' },
    { value: 'bajo', label: 'Menos de $500' },
    { value: 'medio', label: '$500 - $1,000' },
    { value: 'alto', label: 'Más de $1,000' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-600 to-amber-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">Nuestra Colección</h1>
          <p className="text-amber-100">Descubre las mejores prendas y accesorios</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Filtros - Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            {/* Botón para mostrar filtros en móvil */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden w-full bg-white p-4 rounded-lg shadow-md flex items-center justify-between mb-4"
            >
              <span className="font-semibold flex items-center gap-2">
                <Filter size={20} />
                Filtros
              </span>
              {showFilters ? <X size={20} /> : <Filter size={20} />}
            </button>

            {/* Panel de filtros */}
            <div className={`${showFilters ? 'block' : 'hidden'} lg:block bg-white p-6 rounded-lg shadow-md sticky top-24`}>
              <h2 className="text-xl font-bold mb-4">Filtrar por</h2>

              {/* Categorías */}
              <div className="mb-6">
                <h3 className="font-semibold mb-3 text-gray-700">Categoría</h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.value}
                      onClick={() => setSelectedCategory(cat.value)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        selectedCategory === cat.value
                          ? 'bg-amber-600 text-white'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                      }`}
                    >
                      <span className="mr-2">{cat.emoji}</span>
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Rango de Precio */}
              <div>
                <h3 className="font-semibold mb-3 text-gray-700">Precio</h3>
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <button
                      key={range.value}
                      onClick={() => setPriceRange(range.value)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        priceRange === range.value
                          ? 'bg-amber-600 text-white'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Botón limpiar filtros */}
              {(selectedCategory !== 'todos' || priceRange !== 'todos') && (
                <button
                  onClick={() => {
                    setSelectedCategory('todos');
                    setPriceRange('todos');
                  }}
                  className="w-full mt-4 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
                >
                  Limpiar Filtros
                </button>
              )}
            </div>
          </aside>

          {/* Grid de productos */}
          <div className="flex-1">
            {/* Contador de productos */}
            <div className="mb-6">
              <p className="text-gray-600">
                Mostrando <span className="font-semibold text-gray-900">{filteredProducts.length}</span> productos
              </p>
            </div>

            {/* Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No se encontraron productos con estos filtros</p>
                <button
                  onClick={() => {
                    setSelectedCategory('todos');
                    setPriceRange('todos');
                  }}
                  className="mt-4 px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
                >
                  Ver todos los productos
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}