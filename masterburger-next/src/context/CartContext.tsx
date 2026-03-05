"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { MenuItem } from '@/data/menuData';

export interface CartItem extends MenuItem {
  quantity: number;
  selectedOptions?: {
    drink?: MenuItem;
    dessert?: MenuItem;
    ingredients?: string[];
    instructions?: string;
  };
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: MenuItem, quantity?: number, options?: CartItem['selectedOptions']) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  toggleCart: () => void;
  cartTotal: number;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from local storage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('master-burger-cart');
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart', e);
      }
    }
  }, []);

  // Save cart to local storage on change
  useEffect(() => {
    localStorage.setItem('master-burger-cart', JSON.stringify(items));
  }, [items]);

  const addItem = (item: MenuItem, quantity = 1, options?: CartItem['selectedOptions']) => {
    setItems(prev => {
      // Check if item with same options exists
      const existingItemIndex = prev.findIndex(i =>
        i.id === item.id &&
        JSON.stringify(i.selectedOptions) === JSON.stringify(options)
      );

      if (existingItemIndex > -1) {
        const newItems = [...prev];
        newItems[existingItemIndex].quantity += quantity;
        return newItems;
      }

      return [...prev, { ...item, quantity, selectedOptions: options }];
    });
    setIsCartOpen(true);
  };

  const removeItem = (itemId: string) => {
    setItems(prev => prev.filter(i => i.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity < 1) {
      removeItem(itemId);
      return;
    }
    setItems(prev => prev.map(i => i.id === itemId ? { ...i, quantity } : i));
  };

  const clearCart = () => {
    setItems([]);
  };

  const toggleCart = () => {
    setIsCartOpen(prev => !prev);
  };

  const cartTotal = items.reduce((total, item) => {
    let itemPrice = Number(item.price);
    if (item.selectedOptions?.drink) itemPrice += Number(item.selectedOptions.drink.price);
    if (item.selectedOptions?.dessert) itemPrice += Number(item.selectedOptions.dessert.price);
    return total + (itemPrice * item.quantity);
  }, 0);

  const cartCount = items.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      isCartOpen,
      toggleCart,
      cartTotal,
      cartCount
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
