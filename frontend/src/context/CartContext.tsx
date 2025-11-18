import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { CartItem, Product } from '../types';
import { cartAPI } from '../services/api';
import { useAuth } from './AuthContext';
import { logger } from '../utils/logger';
import { TOAST_MESSAGES } from '../utils/constants';
import toast from 'react-hot-toast';

interface CartContextType {
  cartItems: CartItem[];
  loading: boolean;
  addToCart: (product: Product, quantity?: number) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  getCartItemCount: () => number;
  getCartTotal: () => number;
  refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCartItems([]);
      return;
    }

    try {
      setLoading(true);
      const response = await cartAPI.getCart();
      if (response.success && response.data) {
        setCartItems(response.data.items || []);
      }
    } catch (error) {
      logger.error('Error fetching cart', { error });
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) {
      refreshCart();
    } else {
      setCartItems([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  const addToCart = useCallback(async (product: Product, quantity: number = 1) => {
    if (!isAuthenticated) {
      toast.error(TOAST_MESSAGES.LOGIN_REQUIRED);
      return;
    }

    try {
      const response = await cartAPI.addToCart(product.id, quantity);
      if (response.success) {
        await refreshCart();
        toast.success(TOAST_MESSAGES.ADD_TO_CART_SUCCESS);
      }
    } catch (error) {
      logger.error('Error adding to cart', { error, productId: product.id, quantity });
    }
  }, [isAuthenticated, refreshCart]);

  const updateQuantity = async (productId: string, quantity: number) => {
    if (!isAuthenticated) {
      toast.error('Please login to update cart');
      return;
    }

    try {
      if (quantity <= 0) {
        await removeFromCart(productId);
        return;
      }

      const response = await cartAPI.updateCartItem(productId, quantity);
      if (response.success) {
        await refreshCart();
        toast.success(TOAST_MESSAGES.UPDATE_CART_SUCCESS);
      }
    } catch (error) {
      logger.error('Error updating cart', { error, productId, quantity });
    }
  };

  const removeFromCart = async (productId: string) => {
    if (!isAuthenticated) {
      return;
    }

    try {
      const response = await cartAPI.removeFromCart(productId);
      if (response.success) {
        await refreshCart();
        toast.success(TOAST_MESSAGES.REMOVE_FROM_CART_SUCCESS);
      }
    } catch (error) {
      logger.error('Error removing from cart', { error, productId });
    }
  };

  const clearCart = async () => {
    if (!isAuthenticated) {
      return;
    }

    try {
      const response = await cartAPI.clearCart();
      if (response.success) {
        await refreshCart();
        toast.success(TOAST_MESSAGES.CLEAR_CART_SUCCESS);
      }
    } catch (error) {
      logger.error('Error clearing cart', { error });
    }
  };

  const getCartItemCount = useCallback(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);

  const getCartTotal = useCallback(() => {
    return cartItems.reduce((total, item) => {
      const productPrice = item.product?.price || 0;
      return total + productPrice * item.quantity;
    }, 0);
  }, [cartItems]);

  const value: CartContextType = {
    cartItems,
    loading,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getCartItemCount,
    getCartTotal,
    refreshCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

