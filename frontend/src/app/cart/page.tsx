"use client";

import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { removeFromCart, addToCart, clearCart } from '@/store/slices/cartSlice';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const CartPage = () => {
  const { cartItems } = useSelector((state: RootState) => state.cart);
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shipping = subtotal > 10000 ? 0 : 500;
  const total = subtotal + shipping;

  return (
    <main className="bg-beige-light min-h-screen">
      <Navbar />

      <section className="pt-40 pb-20">
        <div className="container mx-auto px-6">
          <h1 className="heading-lux mb-12 text-premium-black">Your <span className="text-gold italic">Basket</span></h1>

          {cartItems.length === 0 ? (
            <div className="bg-white p-20 text-center shadow-xl">
              <p className="text-premium-black/40 uppercase tracking-[0.2em] mb-8">Your cart is empty.</p>
              <Link href="/catalog" className="btn-gold px-12">Continue Shopping</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Items List */}
              <div className="lg:col-span-2 space-y-6">
                {cartItems.map((item) => (
                  <motion.div 
                    layout
                    key={item._id}
                    className="bg-white p-6 flex items-center space-x-6 shadow-sm border border-gold/5"
                  >
                    <div className="relative w-24 h-32 shrink-0">
                       <Image src={item.image} alt={item.title} fill className="object-cover" />
                    </div>
                    <div className="grow">
                      <h3 className="text-lg font-medium uppercase tracking-wide text-premium-black">{item.title}</h3>
                      <p className="text-gold font-bold mb-4">₹{item.price.toLocaleString()}</p>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center border border-premium-black/10">
                          <button 
                            onClick={() => dispatch(addToCart({ ...item, qty: Math.max(1, item.qty - 1) }))}
                            className="p-2 hover:bg-beige-light"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="px-4 text-sm font-bold">{item.qty}</span>
                          <button 
                            onClick={() => dispatch(addToCart({ ...item, qty: item.qty + 1 }))}
                            className="p-2 hover:bg-beige-light"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <button 
                          onClick={() => dispatch(removeFromCart(item._id))}
                          className="text-premium-black/20 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                    <div className="text-right hidden sm:block">
                      <p className="text-xl font-bold text-premium-black">₹{(item.price * item.qty).toLocaleString()}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Summary */}
              <div className="bg-premium-black text-white p-8 h-fit shadow-2xl sticky top-32">
                <h2 className="text-2xl font-elegant mb-8 text-gold">Order Summary</h2>
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-sm uppercase tracking-widest text-white/60">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm uppercase tracking-widest text-white/60">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : `₹${shipping.toLocaleString()}`}</span>
                  </div>
                  <div className="pt-4 border-t border-white/10 flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span className="text-gold">₹{total.toLocaleString()}</span>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    if (!user) {
                      alert('Please sign in to proceed to checkout.');
                      window.location.href = '/login?redirect=cart';
                      return;
                    }
                    alert('Redirecting to Secure Razorpay Checkout...');
                    // Simulate successful payment
                    setTimeout(() => {
                      alert('Payment Successful! Order #ST-' + Math.floor(Math.random()*10000) + ' confirmed.');
                      dispatch(clearCart());
                      window.location.href = '/dashboard';
                    }, 2000);
                  }}
                  className="btn-gold w-full group py-4"
                >
                  Proceed to Checkout
                  <ArrowRight className="inline-block ml-3 group-hover:translate-x-2 transition-transform" />
                </button>
                <p className="text-[9px] text-center mt-6 text-white/30 uppercase tracking-[0.2em]">Secure Checkout powered by Razorpay</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default CartPage;
