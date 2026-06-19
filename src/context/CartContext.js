'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const initialState = {
  items: [], // items are objects: { id, slug, name, price, image, size, color, qty }
  lastOrder: null
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'INIT_STATE':
      return {
        ...state,
        ...action.payload
      };

    case 'ADD_ITEM': {
      const { id, size, color, qty } = action.payload;
      const existingItemIndex = state.items.findIndex(
        item => item.id === id && item.size === size && item.color === color
      );

      let newItems;
      if (existingItemIndex > -1) {
        newItems = state.items.map((item, idx) => {
          if (idx === existingItemIndex) {
            return { ...item, qty: item.qty + qty };
          }
          return item;
        });
      } else {
        newItems = [...state.items, action.payload];
      }

      const updatedState = { ...state, items: newItems };
      if (typeof window !== 'undefined') {
        localStorage.setItem('nawa_cart_items', JSON.stringify(newItems));
      }
      return updatedState;
    }

    case 'REMOVE_ITEM': {
      const { id, size, color } = action.payload;
      const newItems = state.items.filter(
        item => !(item.id === id && item.size === size && item.color === color)
      );

      const updatedState = { ...state, items: newItems };
      if (typeof window !== 'undefined') {
        localStorage.setItem('nawa_cart_items', JSON.stringify(newItems));
      }
      return updatedState;
    }

    case 'SET_QTY': {
      const { id, size, color, qty } = action.payload;
      const newItems = state.items.map(item => {
        if (item.id === id && item.size === size && item.color === color) {
          return { ...item, qty: Math.max(1, qty) };
        }
        return item;
      });

      const updatedState = { ...state, items: newItems };
      if (typeof window !== 'undefined') {
        localStorage.setItem('nawa_cart_items', JSON.stringify(newItems));
      }
      return updatedState;
    }

    case 'CLEAR_CART': {
      const updatedState = { ...state, items: [] };
      if (typeof window !== 'undefined') {
        localStorage.removeItem('nawa_cart_items');
      }
      return updatedState;
    }

    case 'PLACE_ORDER': {
      const orderId = `NAWA-${Date.now().toString().slice(-6)}${Math.floor(100 + Math.random() * 900)}`;
      const orderDetails = {
        id: orderId,
        items: state.items,
        subtotal: action.payload.subtotal,
        shipping: action.payload.shipping,
        discount: action.payload.discount || 0,
        couponCode: action.payload.couponCode || null,
        total: action.payload.total,
        customer: action.payload.customer,
        placedAt: new Date().toISOString()
      };

      if (typeof window !== 'undefined') {
        localStorage.setItem(`orders:${orderId}`, JSON.stringify(orderDetails));
        localStorage.setItem('orders:lastOrder', JSON.stringify(orderDetails));
        localStorage.removeItem('nawa_cart_items');
      }

      return {
        ...state,
        items: [],
        lastOrder: orderDetails
      };
    }

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedItems = localStorage.getItem('nawa_cart_items');
      const lastOrder = localStorage.getItem('orders:lastOrder');
      
      const payload = {};
      if (storedItems) {
        try {
          payload.items = JSON.parse(storedItems);
        } catch (e) {
          console.error("Failed to parse cart items from localStorage", e);
        }
      }
      if (lastOrder) {
        try {
          payload.lastOrder = JSON.parse(lastOrder);
        } catch (e) {
          console.error("Failed to parse last order from localStorage", e);
        }
      }
      
      dispatch({ type: 'INIT_STATE', payload });
    }
  }, []);

  // Compute totals
  const count = state.items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  // Free shipping over ₹1499, otherwise ₹79
  const shipping = count > 0 && subtotal >= 1499 ? 0 : (count > 0 ? 79 : 0);
  const totalBeforeDiscount = subtotal + shipping;

  const addItem = (item) => {
    dispatch({ type: 'ADD_ITEM', payload: item });
  };

  const removeItem = (id, size, color) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { id, size, color } });
  };

  const setQty = (id, size, color, qty) => {
    dispatch({ type: 'SET_QTY', payload: { id, size, color, qty } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const placeOrder = (customer, subtotalVal, shippingVal, discountVal, couponCodeVal, totalVal) => {
    dispatch({
      type: 'PLACE_ORDER',
      payload: {
        customer,
        subtotal: subtotalVal,
        shipping: shippingVal,
        discount: discountVal,
        couponCode: couponCodeVal,
        total: totalVal
      }
    });
  };

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        lastOrder: state.lastOrder,
        count,
        subtotal,
        shipping,
        totalBeforeDiscount,
        addItem,
        removeItem,
        setQty,
        clearCart,
        placeOrder
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
