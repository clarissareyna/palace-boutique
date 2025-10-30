export const products = [
  // VESTIDOS
  {
    id: 1,
    name: "Vestido Elegante Negro",
    category: "vestidos",
    price: 1299,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=600&fit=crop",
    description: "Vestido negro elegante perfecto para ocasiones especiales",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Negro", "Azul Marino"],
    inStock: true,
  },
  {
    id: 2,
    name: "Vestido Floral Verano",
    category: "vestidos",
    price: 899,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&h=600&fit=crop",
    description: "Vestido floral ligero ideal para el verano",
    sizes: ["S", "M", "L"],
    colors: ["Rosa", "Blanco"],
    inStock: true,
  },
  {
    id: 3,
    name: "Vestido Largo de Noche",
    category: "vestidos",
    price: 2499,
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500&h=600&fit=crop",
    description: "Vestido largo elegante para eventos formales",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Rojo", "Negro", "Dorado"],
    inStock: true,
  },
  {
    id: 4,
    name: "Vestido Casual Denim",
    category: "vestidos",
    price: 699,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&h=600&fit=crop",
    description: "Vestido casual de mezclilla para el día a día",
    sizes: ["S", "M", "L"],
    colors: ["Azul"],
    inStock: true,
  },

  // BLUSAS
  {
    id: 5,
    name: "Blusa Blanca Clásica",
    category: "blusas",
    price: 599,
    image: "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=500&h=600&fit=crop",
    description: "Blusa blanca clásica para cualquier ocasión",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blanco", "Crema"],
    inStock: true,
  },
  {
    id: 6,
    name: "Blusa de Seda Estampada",
    category: "blusas",
    price: 799,
    image: "https://images.unsplash.com/photo-1624206112918-b140f087b5fb?w=500&h=600&fit=crop",
    description: "Blusa de seda con estampado floral elegante",
    sizes: ["S", "M", "L"],
    colors: ["Multicolor", "Azul"],
    inStock: true,
  },
  {
    id: 7,
    name: "Blusa Romántica con Encaje",
    category: "blusas",
    price: 699,
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=500&h=600&fit=crop",
    description: "Blusa con detalles de encaje y corte romántico",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Rosa", "Blanco", "Negro"],
    inStock: true,
  },
  {
    id: 8,
    name: "Blusa Casual Rayas",
    category: "blusas",
    price: 499,
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=500&h=600&fit=crop",
    description: "Blusa casual con rayas perfecta para el día",
    sizes: ["S", "M", "L"],
    colors: ["Azul/Blanco", "Negro/Blanco"],
    inStock: true,
  },

  // ACCESORIOS
  {
    id: 9,
    name: "Bolsa de Mano Elegante",
    category: "accesorios",
    price: 1499,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&h=600&fit=crop",
    description: "Bolsa de mano en piel sintética de alta calidad",
    sizes: ["Única"],
    colors: ["Negro", "Café", "Beige"],
    inStock: true,
  },
  {
    id: 10,
    name: "Collar de Perlas",
    category: "accesorios",
    price: 899,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=600&fit=crop",
    description: "Collar elegante de perlas sintéticas",
    sizes: ["Única"],
    colors: ["Blanco", "Rosado"],
    inStock: true,
  },
  {
    id: 11,
    name: "Aretes Dorados",
    category: "accesorios",
    price: 399,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&h=600&fit=crop",
    description: "Aretes elegantes con baño de oro",
    sizes: ["Única"],
    colors: ["Dorado", "Plateado"],
    inStock: true,
  },
  {
    id: 12,
    name: "Pañuelo de Seda",
    category: "accesorios",
    price: 299,
    image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500&h=600&fit=crop",
    description: "Pañuelo de seda con diseño exclusivo",
    sizes: ["Única"],
    colors: ["Rojo", "Azul", "Rosa"],
    inStock: true,
  },
];

// Función para obtener todos los productos
export const getAllProducts = () => products;

// Función para obtener productos por categoría
export const getProductsByCategory = (category) => {
  return products.filter(product => product.category === category);
};

// Función para obtener un producto por ID
export const getProductById = (id) => {
  return products.find(product => product.id === parseInt(id));
};

// Función para filtrar productos por rango de precio
export const filterProductsByPrice = (minPrice, maxPrice) => {
  return products.filter(product => product.price >= minPrice && product.price <= maxPrice);
};