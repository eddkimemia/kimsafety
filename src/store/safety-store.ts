import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product } from '@/lib/types';

interface UserInfo {
  id: string;
  name: string;
  email: string;
  phone?: string;
}

interface SafetyState {
  cart: CartItem[];
  wishlist: string[];
  user: UserInfo | null;
  token: string | null;
  isCartOpen: boolean;
  isMobileMenuOpen: boolean;
  searchQuery: string;

  setSearchQuery: (query: string) => void;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartItemCount: () => number;
  toggleCart: () => void;
  setCartOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  setAuth: (user: UserInfo, token: string) => void;
  logout: () => void;
}

function getInitialToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('kimsafety-auth-token');
}

export const useSafetyStore = create<SafetyState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      user: null,
      token: getInitialToken(),
      isCartOpen: false,
      isMobileMenuOpen: false,
      searchQuery: '',

      setSearchQuery: (query) => set({ searchQuery: query }),

      addToCart: (product, quantity = 1) => {
        const state = get();
        const existingItem = state.cart.find(
          (item) => item.product.id === product.id
        );
        if (existingItem) {
          set({
            cart: state.cart.map((item) =>
              item.product.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          });
        } else {
          set({ cart: [...state.cart, { product, quantity }] });
        }
      },
      removeFromCart: (productId) => {
        set((state) => ({
          cart: state.cart.filter((item) => item.product.id !== productId),
        }));
      },
      updateCartQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }
        set((state) => ({
          cart: state.cart.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          ),
        }));
      },
      clearCart: () => set({ cart: [] }),
      getCartTotal: () => {
        return get().cart.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        );
      },
      getCartItemCount: () => {
        return get().cart.reduce((count, item) => count + item.quantity, 0);
      },

      toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
      setCartOpen: (open) => set({ isCartOpen: open }),
      toggleMobileMenu: () =>
        set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
      toggleWishlist: (productId) => {
        const { wishlist } = get();
        if (wishlist.includes(productId)) {
          set({ wishlist: wishlist.filter((id) => id !== productId) });
        } else {
          set({ wishlist: [...wishlist, productId] });
        }
      },
      isInWishlist: (productId) => get().wishlist.includes(productId),
      setAuth: (user, token) => {
        set({ user, token });
        if (typeof window !== 'undefined') localStorage.setItem('kimsafety-auth-token', token);
      },
      logout: () => {
        set({ user: null, token: null });
        if (typeof window !== 'undefined') localStorage.removeItem('kimsafety-auth-token');
      },
    }),
    {
      name: 'kimsafety-storage',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        user: state.user,
        token: state.token,
      }),
    }
  )
);
