"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-premium-black">
      {/* Background Image / Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-linear-to-r from-premium-black via-premium-black/60 to-transparent z-10" />
        <div 
          className="w-full h-full bg-cover bg-center opacity-50 reveal-up scale-105 hover:scale-100 transition-transform duration-4000"
          style={{ backgroundImage: 'url("/images/hero-fashion.png")' }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <h2 className="text-roseGold uppercase tracking-[0.4em] font-bold mb-6 text-[10px] md:text-xs">Bespoke Women's Atelier</h2>
          <h1 className="heading-lux text-white mb-8">
            Couture Made <br /> 
            For Your <span className="text-gold italic font-elegant">Silhouette</span>
          </h1>
          <p className="text-roseGold-light text-sm md:text-base mb-12 max-w-xl leading-relaxed font-medium">
            Bespoke designer blouses, custom-fit sarees, glamorous bodycons, designer tops, and breathtaking bridal wear. Experience the convenience of professional designing and measurements in the comfort of your home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
            <Link href="/booking" className="btn-rose text-center stitch-border">
              Book Custom Fitting
            </Link>
            <Link href="/catalog" className="btn-outline-rose text-center">
              Explore Collection
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 opacity-40"
      >
        <span className="text-[9px] uppercase tracking-[0.3em] text-white">Scroll</span>
        <div className="w-px h-10 bg-roseGold/40" />
      </motion.div>
    </section>
  );
};

export default Hero;
