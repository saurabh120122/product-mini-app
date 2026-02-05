import { create } from 'zustand';

export interface CartItem {
  id: number;
  title: string;
  price: number;
  quantity: number;
  thumbnail: string;
}

interface CartState {
  cart: CartItem[];
  count: number;
  addToCart: (product: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  cart: [],
  count: 0,

  addToCart: (product) =>
    set((state) => {
      const existingItem = state.cart.find((item) => item.id === product.id);
      
      if (existingItem) {
        return {
          count: state.count + 1,
          cart: state.cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      
      return {
        count: state.count + 1,
        cart: [...state.cart, { ...product, quantity: 1 }],
      };
    }),

  removeFromCart: (id) =>
    set((state) => {
      const existingItem = state.cart.find((item) => item.id === id);
      
      if (!existingItem) return state;
      
      if (existingItem.quantity > 1) {
        return {
          count: state.count - 1,
          cart: state.cart.map((item) =>
            item.id === id
              ? { ...item, quantity: item.quantity - 1 }
              : item
          ),
        };
      }
      
      return {
        count: state.count - 1,
        cart: state.cart.filter((item) => item.id !== id),
      };
    }),

  clearCart: () => set({ cart: [], count: 0 }),

  getCartTotal: () => {
    const state = get();
    return state.cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  },
}));
