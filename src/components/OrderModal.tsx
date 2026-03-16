"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Plus, Minus, MoveRight, Check } from "lucide-react";
import { useState } from "react";

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: {
    title: string;
    img: string;
    price: string;
  };
}

export default function OrderModal({ isOpen, onClose, product }: OrderModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [isOrdered, setIsOrdered] = useState(false);

  if (!isOpen) return null;

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOrdered(true);
    setTimeout(() => {
      setIsOrdered(false);
      onClose();
    }, 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-primary/60 backdrop-blur-sm"
          onClick={onClose}
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row"
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 transition-colors z-10 text-white md:text-primary"
          >
            <X size={24} />
          </button>

          {isOrdered ? (
            <div className="w-full p-20 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 rounded-full bg-green-500 text-white flex items-center justify-center mb-6 shadow-lg shadow-green-500/20">
                <Check size={40} />
              </div>
              <h2 className="text-4xl font-display font-bold text-primary mb-4">Order Received!</h2>
              <p className="text-primary/60">Your delicious treats are being prepared.</p>
            </div>
          ) : (
            <>
              <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
                <img 
                  src={product?.img || "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2072&auto=format&fit=crop"} 
                  alt={product?.title} 
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="w-full md:w-1/2 p-8 md:p-12">
                <div className="flex items-center space-x-2 text-accent mb-4">
                  <ShoppingBag size={20} />
                  <span className="text-sm font-bold uppercase tracking-widest">Fresh Order</span>
                </div>
                <h2 className="text-4xl font-display font-bold text-primary mb-2">
                  {product?.title || "Artisan Bread"}
                </h2>
                <p className="text-primary/60 mb-8 leading-relaxed">
                  Handcrafted using organic ingredients and our 30-year-old starter. Perfectly crusty on the outside, airy on the inside.
                </p>

                <form onSubmit={handleOrder} className="space-y-8">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">Quantity</span>
                    <div className="flex items-center space-x-4 bg-warm-50 p-2 rounded-2xl">
                      <button 
                        type="button"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-10 h-10 rounded-xl bg-white flex items-center justify-center hover:bg-accent hover:text-white transition-all shadow-sm"
                      >
                        <Minus size={18} />
                      </button>
                      <span className="text-xl font-bold w-4 text-center">{quantity}</span>
                      <button 
                        type="button"
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-10 h-10 rounded-xl bg-white flex items-center justify-center hover:bg-accent hover:text-white transition-all shadow-sm"
                      >
                        <Plus size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between text-primary/60">
                      <span>Total Price</span>
                      <span className="font-bold text-primary">$ {(quantity * 8.5).toFixed(2)}</span>
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg hover:bg-primary-light transition-all shadow-xl flex items-center justify-center group"
                    >
                      Confirm Order
                      <MoveRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                    </button>
                  </div>
                </form>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
