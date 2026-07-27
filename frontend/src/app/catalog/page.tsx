"use client";

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { MOCK_PRODUCTS } from '@/lib/products';



const CATEGORIES = ['All', 'Sarees', 'Blouses', 'Bodycon', 'Tops', 'Bridal Wear'];

const CatalogPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = MOCK_PRODUCTS.filter(p => 
    (selectedCategory === 'All' || p.category === selectedCategory) &&
    (p.title.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <main className="bg-white min-h-screen">
      <Navbar />
      
      {/* Page Header */}
      <section className="pt-40 pb-20 bg-premium-black text-white text-center">
        <div className="container mx-auto px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="heading-lux mb-4"
          >
            The <span className="text-gold italic">Collection</span>
          </motion.h1>
          <p className="text-white/40 uppercase tracking-[0.3em] text-xs">Curated Excellence for Every Occasion</p>
        </div>
      </section>

      {/* Filters & Content */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 space-y-6 md:space-y-0 border-b border-premium-black/5 pb-8">
            {/* Category Pills */}
            <div className="flex flex-wrap justify-center gap-4">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-2 text-[10px] uppercase tracking-widest transition-all duration-300 border ${selectedCategory === cat ? 'bg-premium-black text-white border-premium-black' : 'text-premium-black/60 border-premium-black/10 hover:border-gold hover:text-gold'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-80">
              <input 
                type="text" 
                placeholder="Search designs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-beige-light border-none px-6 py-3 text-sm focus:ring-1 focus:ring-gold outline-none text-premium-black"
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-premium-black/40" size={18} />
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-premium-black/40 uppercase tracking-widest text-sm">No products found in this category.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default CatalogPage;
