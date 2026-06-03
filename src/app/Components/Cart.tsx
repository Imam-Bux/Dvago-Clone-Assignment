"use client";
import React, { useState } from "react";
import Image from "next/image";
import { useCart } from "./../Context/CartContext";
import { supabase } from "./../supabase/supabase";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes, faMinus, faPlus, faTrash, faShoppingBag } from "@fortawesome/free-solid-svg-icons";

export default function Cart() {
  const { isCartOpen, closeCart, cartItems, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isCartOpen) return null;

  const handleCheckout = async () => {
    if (cartItems.length === 0) return;
    
    setIsSubmitting(true);
    try {
      const orderRecords = cartItems.map((item) => ({
        date: new Date().toISOString(),
        name: item.name,
        quantity: item.quantity,
        price: item.price * item.quantity 
      }));

      const { error } = await supabase
        .from("Orders")
        .insert(orderRecords);

      if (error) {
        throw error;
      }

      alert("Order placed successfully!");
      clearCart();
      closeCart();
    } catch (err: unknown) {
      console.error("Order insertion failed:", err);
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred";
      alert("Failed to place order: " + errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[150] select-none">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300" onClick={closeCart} />

      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col animate-[slideIn_0.3s_ease-out]">
        
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
          <div className="flex items-center space-x-2">
            <FontAwesomeIcon icon={faShoppingBag} className="text-primary w-5 h-5" />
            <h2 className="text-lg font-bold text-gray-800">Your Basket</h2>
            <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center">
              {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </div>
          <button onClick={closeCart} className="text-gray-400 hover:text-black p-1 transition-colors cursor-pointer">
            <FontAwesomeIcon icon={faTimes} size="lg" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-3">
              <FontAwesomeIcon icon={faShoppingBag} size="3x" className="opacity-30" />
              <p className="text-sm font-medium">Your cart is empty</p>
              <button onClick={closeCart} className="text-xs text-primary font-bold underline cursor-pointer">
                Continue Shopping
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex items-center space-x-4 bg-white p-3 border border-gray-100 rounded-xl shadow-xs">
                <div className="relative w-16 h-16 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0 border border-gray-100">
                  <Image src={item.image} alt={item.name} fill className="object-contain p-1" />
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="text-xs sm:text-sm font-bold text-gray-800 truncate">{item.name}</h4>
                  <p className="text-xs text-gray-400 font-medium mt-0.5 w-max">Rs. {item.price.toFixed(2)}</p>
                  
                  <p className="text-xs font-semibold text-gray-900 mt-1 w-max">
                    Total: Rs. {(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>

                <div className="flex flex-col items-end justify-between space-y-2 flex-shrink-0">
                  <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-red-500 text-xs transition-colors cursor-pointer p-0.5">
                    <FontAwesomeIcon icon={faTrash} />
                  </button>
                  
                  <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50 overflow-hidden">
                    <button onClick={() => updateQuantity(item.id, -1)} className="px-2 py-1 text-gray-500 hover:bg-gray-200 text-xs transition-colors cursor-pointer">
                      <FontAwesomeIcon icon={faMinus} size="xs" />
                    </button>
                    <span className="px-1 text-xs font-bold text-gray-800 min-w-[24px] text-center">
                      {item.quantity}
                    </span>
                    <button onClick={() => updateQuantity(item.id, 1)} className="px-2 py-1 text-gray-500 hover:bg-gray-200 text-xs transition-colors cursor-pointer">
                      <FontAwesomeIcon icon={faPlus} size="xs" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-4 border-t border-gray-100 bg-gray-50 space-y-3 shadow-[0_-4px_12px_rgba(0,0,0,0.03)] flex-shrink-0">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 font-medium">Subtotal</span>
              <span className="text-gray-400 font-semibold w-max">Rs. {getCartTotal().toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 font-medium">Delivery Charges</span>
              <span className="text-green-600 font-semibold text-xs w-max">FREE</span>
            </div>
            <hr className="border-gray-200/60" />
            <div className="flex items-center justify-between">
              <span className="text-base font-bold text-gray-800">Total Amount</span>
              <span className="text-lg font-extrabold text-primary w-max">Rs. {getCartTotal().toFixed(2)}</span>
            </div>

            <button
              onClick={handleCheckout}
              disabled={isSubmitting}
              className="w-full bg-primary text-white py-3.5 rounded-xl font-bold text-sm tracking-wide shadow-md hover:bg-primary/90 transition-all active:scale-[0.99] cursor-pointer mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "PLACING ORDER..." : "PLACE ORDER"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}