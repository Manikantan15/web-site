"use client";

import React from 'react';
import { motion } from 'framer-motion';

const StitchAnimation = () => {
  return (
    <div className="relative w-full h-24 flex items-center justify-center overflow-hidden">
      {/* The Fabric Line */}
      <div className="absolute w-full h-[2px] bg-white/10 top-1/2 -translate-y-1/2" />
      
      {/* The Stitching Trail */}
      <svg className="absolute w-full h-full" preserveAspectRatio="none">
        <motion.path
          d="M 0 48 L 50 48 L 70 30 L 90 48 L 140 48 L 160 30 L 180 48 L 230 48 L 250 30 L 270 48 L 320 48 L 340 30 L 360 48 L 410 48 L 430 30 L 450 48 L 500 48 L 520 30 L 540 48 L 590 48 L 610 30 L 630 48 L 680 48 L 700 30 L 720 48 L 770 48 L 790 30 L 810 48 L 860 48 L 880 30 L 900 48 L 950 48 L 970 30 L 990 48 L 1040 48"
          fill="transparent"
          stroke="#D4AF37"
          strokeWidth="2"
          strokeDasharray="10 5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
      </svg>

      {/* The Needle */}
      <motion.div
        animate={{ 
          x: ['0%', '100%'],
          y: [0, -20, 0] 
        }}
        transition={{ 
          x: { duration: 4, repeat: Infinity, ease: "linear" },
          y: { duration: 0.5, repeat: Infinity, ease: "easeInOut" }
        }}
        className="absolute left-0"
      >
        <div className="w-px h-12 bg-white relative">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full border border-white" />
           <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-gold rounded-full" />
        </div>
      </motion.div>

      <div className="absolute inset-0 bg-linear-to-r from-premium-black via-transparent to-premium-black pointer-events-none" />
    </div>
  );
};

export default StitchAnimation;
