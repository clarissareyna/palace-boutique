import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCartStore = create(
  persist(
    (set, get) => ({
      // Estado inicial
      items: [],
      
      // Agregar producto al carrito
      addItem: (product, size, color, quantity = 1) => {
        const { items } = get();
        
        // Verificar si el producto ya existe con la misma talla y color
        const existingItemIndex = items.findIndex(
          item => item.id === product.id && item.size === size && item.color === color
        );

        if (existingItemIndex > -1) {
          // Si existe, aumentar la cantidad
          const newItems = [...items];
          newItems[existingItemIndex].quantity += quantity;
          set({ items: newItems });
        } else {
          // Si no existe, agregarlo
          set({
            items: [
              ...items,
              {
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                size,
                color,
                quantity,
                category: product.category,
              },
            ],
          });
        }
      },

      // Remover producto del carrito
      removeItem: (id, size, color) => {
        set({
          items: get().items.filter(
            item => !(item.id === id && item.size === size && item.color === color)
          ),
        });
      },

      // Actualizar cantidad de un producto
      updateQuantity: (id, size, color, quantity) => {
        if (quantity < 1) return;
        
        const newItems = get().items.map(item =>
          item.id === id && item.size === size && item.color === color
            ? { ...item, quantity }
            : item
        );
        set({ items: newItems });
      },

      // Limpiar carrito
      clearCart: () => {
        set({ items: [] });
      },

      // Obtener total de items
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      // Obtener subtotal
      getSubtotal: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
      },

      // Obtener total (con envío si aplica)
      getTotal: () => {
        const subtotal = get().getSubtotal();
        const shippingCost = subtotal >= 999 ? 0 : 99;
        return subtotal + shippingCost;
      },
    }),
    {
      name: 'cart-storage', // nombre en localStorage
    }
  )
);

export default useCartStore;