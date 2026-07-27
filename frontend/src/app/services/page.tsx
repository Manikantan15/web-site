"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Scissors, Ruler, Truck, ShieldCheck, Clock, Star } from 'lucide-react';

const ServicesPage = () => {
  const services = [
    {
      icon: <Scissors className="text-roseGold" size={36} />,
      title: "Bespoke Dressmaking",
      desc: "Our elite female designers create customized pattern drafts from scratch for your blouses, sarees, bodycons, and gowns, ensuring a silhouette that is exclusively yours."
    },
    {
      icon: <Ruler className="text-roseGold" size={36} />,
      title: "Doorstep Design Consult",
      desc: "Experience luxury style mapping at home. Our personal stylists visit you with premium fabric swatches, collar/neckline books, and custom embroidery booklets."
    },
    {
      icon: <Star className="text-roseGold" size={36} />,
      title: "Bridal & Lehenga Concierge",
      desc: "Dedicated senior designers for your big day, coordinating everything from heavy zardozi wedding lehengas and sweetheart bridal gowns to bridesmaid outfits."
    },
    {
      icon: <ShieldCheck className="text-roseGold" size={36} />,
      title: "Doorstep Alteration Promise",
      desc: "We guarantee an immaculate fit. If any subtle adjustments are desired after delivery, our designer will visit you at home for a complimentary correction check."
    },
    {
      icon: <Clock className="text-roseGold" size={36} />,
      title: "Express Couture Stitch",
      desc: "Need it for a last-minute gala or festive party? Our express tailor shop can hand-cut, stitch, detail, and deliver your customized blouse or top in just 3 days."
    },
    {
      icon: <Truck className="text-roseGold" size={36} />,
      title: "Saree Fall & Pico Finish",
      desc: "Receive your sarees fully ready to wear. We provide professional fall stitching, elegant pico edges, and premium pre-stitched pleating options."
    }
  ];

  return (
    <main className="bg-beige-light min-h-screen">
      <Navbar />

      <section className="pt-40 pb-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h1 className="heading-lux text-premium-black mb-6">Our <span className="text-roseGold italic">Atelier</span> Services</h1>
            <p className="text-premium-black/60 uppercase tracking-[0.3em] text-[10px] max-w-2xl mx-auto leading-relaxed font-bold">
              From the initial contour mapping to the final embroidery stitch, we offer a luxury design journey tailored exclusively for the modern woman.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                viewport={{ once: true }}
                className="bg-white border border-roseGold/10 p-10 hover:border-roseGold/40 hover:shadow-lg transition-all duration-300 group stitch-border"
              >
                <div className="mb-6 transform group-hover:scale-105 transition-transform duration-500">
                  {service.icon}
                </div>
                <h3 className="text-lg font-elegant text-premium-black mb-4 uppercase tracking-widest font-semibold">{service.title}</h3>
                <p className="text-premium-black/70 text-xs leading-relaxed font-light">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default ServicesPage;
