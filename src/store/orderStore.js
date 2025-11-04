import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useOrderStore = create(
  persist(
    (set, get) => ({
      // Estado inicial
      orders: [],
      currentOrder: null,

      // Crear una nueva orden
      createOrder: (orderData) => {
        const newOrder = {
          id: `ORD-${Date.now()}`,
          ...orderData,
          status: 'pendiente',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        set({
          orders: [newOrder, ...get().orders],
          currentOrder: newOrder,
        });

        return newOrder;
      },

      // Obtener orden por ID
      getOrderById: (orderId) => {
        return get().orders.find(order => order.id === orderId);
      },

      // Obtener todas las órdenes
      getAllOrders: () => {
        return get().orders;
      },

      // Actualizar estado de orden
      updateOrderStatus: (orderId, status) => {
        const updatedOrders = get().orders.map(order =>
          order.id === orderId
            ? { ...order, status, updatedAt: new Date().toISOString() }
            : order
        );
        set({ orders: updatedOrders });
      },

      // Limpiar orden actual
      clearCurrentOrder: () => {
        set({ currentOrder: null });
      },
    }),
    {
      name: 'order-storage',
    }
  )
);

export default useOrderStore;