"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingCart, User, Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import Image from 'next/image';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const cartItems = useSelector((state: RootState) => (state as any).cart.cartItems);
  const cartCount = cartItems.reduce((acc: number, item: any) => acc + (item.qty || 0), 0);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-premium-black/95 border-b border-roseGold/10 backdrop-blur-md py-4 shadow-xl' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-3 hover:scale-105 transition-transform group">
          <div className="relative w-10 h-10 overflow-hidden rounded-full border border-gold/40 stitch-border bg-plum-dark">
             <Image src="/images/logo.png" alt="Stitch Logo" fill sizes="40px" className="object-cover opacity-90 group-hover:scale-110 transition-transform" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-xl font-elegant text-gold tracking-[0.2em] font-bold">STITCH</span>
            <span className="text-[8px] font-modern text-roseGold tracking-[0.3em] font-light mt-0.5">COUTURE</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-10 text-xs tracking-[0.25em] font-semibold text-white/80 uppercase">
          <Link href="/catalog" className="hover:text-roseGold hover:-translate-y-px transition-all duration-300">The Catalog</Link>
          <Link href="/booking" className="hover:text-roseGold hover:-translate-y-px transition-all duration-300">Book Styling</Link>
          <Link href="/services" className="hover:text-roseGold hover:-translate-y-px transition-all duration-300">Our Atelier</Link>
          <div className="flex items-center space-x-6 pl-6 border-l border-white/10">
            <Link href="/cart" className="hover:text-roseGold transition-colors relative">
              <ShoppingCart size={18} />
              {mounted && cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-roseGold text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link href="/login" className="hover:text-roseGold transition-colors">
              <User size={18} />
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center space-x-4">
           <Link href="/cart" className="text-white hover:text-roseGold transition-colors">
              <ShoppingCart size={20} />
           </Link>
           <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-roseGold transition-colors">
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-premium-black border-t border-roseGold/10"
          >
            <div className="flex flex-col p-6 space-y-6 text-xs tracking-[0.25em] font-semibold text-white/80 uppercase">
              <Link href="/catalog" onClick={() => setIsOpen(false)}>The Catalog</Link>
              <Link href="/booking" onClick={() => setIsOpen(false)}>Book Styling</Link>
              <Link href="/services" onClick={() => setIsOpen(false)}>Our Atelier</Link>
              <Link href="/login" onClick={() => setIsOpen(false)}>My Account</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
