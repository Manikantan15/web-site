"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import StitchAnimation from "@/components/StitchAnimation";
import { ArrowRight, Star, ShieldCheck, Truck, Ruler, Scissors, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-premium-black overflow-x-hidden">
      <Navbar />
      <Hero />

      {/* Unique Stitch Animation Divider */}
      <div className="bg-premium-black py-10">
        <StitchAnimation />
      </div>

      {/* Premium How It Works Section */}
      <section className="py-32 bg-beige-light text-premium-black stitch-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-20 mb-32">
            <div className="lg:w-1/2 space-y-8">
              <h2 className="text-roseGold uppercase tracking-[0.3em] text-[10px] font-bold">The Art of Fit</h2>
              <h3 className="text-4xl md:text-5xl font-elegant tracking-tight leading-tight">
                Couture, <span className="text-gold italic">Handcrafted</span> for You
              </h3>
              <p className="text-base text-premium-black/75 font-light leading-relaxed">
                We've reimagined bespoke fashion for the modern woman. No crowded boutiques or tedious trial schedules. Our elite female designers and master tailors come directly to your home, offering luxury styling, precise body contour mapping, and curated fabric books.
              </p>
              <div className="space-y-4 pt-6">
                {[
                   { icon: <Ruler size={18} />, text: "Custom Neckline & Silhouette Contour Mapping" },
                   { icon: <Scissors size={18} />, text: "Artisanal Zardozi & Hand Embroidery" },
                   { icon: <CheckCircle size={18} />, text: "Doorstep Trials & Fit Guarantee" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <div className="text-roseGold">{item.icon}</div>
                    <span className="text-xs uppercase tracking-widest font-semibold">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 relative">
               <motion.div 
                 initial={{ opacity: 0, x: 30 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="relative h-[600px] w-full bg-beige-dark overflow-hidden shadow-2xl stitch-border"
               >
                  <Image 
                    src="/images/Embellished Sweetheart Bridal Blouse.png" 
                    alt="Embroidering Bridal Wear" 
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw" 
                    className="object-cover object-center hover:scale-105 transition-all duration-700"
                  />
               </motion.div>
               <div className="absolute -bottom-6 -left-6 bg-plum p-8 hidden md:block border border-roseGold/20">
                  <p className="text-gold text-3xl font-elegant">100%</p>
                  <p className="text-white/60 text-[9px] uppercase tracking-widest font-bold">Bespoke Fit Promise</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid with Hover Effects */}
      <section className="py-32 bg-beige text-premium-black relative">
        <div className="container mx-auto px-6 text-center mb-20">
           <h2 className="heading-lux mb-4">Our <span className="text-roseGold italic">Atelier</span> Services</h2>
           <p className="text-premium-black/60 uppercase tracking-[0.2em] text-[10px] font-bold">Premium custom creation delivered to your private residence</p>
        </div>
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { title: "Designer Blouses", desc: "Perfect sweetheart, boatneck, or backless styles fully contoured to your body shape.", price: "From ₹2,499", img: "/images/Embellished Sweetheart Bridal Blouse.png" },
             { title: "Bespoke Sarees", desc: "Delicate organza, handwoven georgette, and rich silks with tailored falls and pre-stitched pleating.", price: "From ₹7,999", img: "/images/Varanasi Silk Kanjeevaram Saree.png" },
             { title: "Glitz Bodycons & Bridal", desc: "Showstopping hand-stitched lehengas, sweetheart bridal gowns, and form-sculpting bodycon dresses.", price: "From ₹4,999", img: "/images/Ivory Zardozi Mirror-Work Lehenga.png" }
           ].map((service, i) => (
             <motion.div 
               key={i}
               whileHover={{ y: -10 }}
               className="group relative h-[480px] overflow-hidden bg-plum cursor-pointer shadow-lg stitch-border"
             >
                <Image src={service.img} alt={service.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover opacity-50 group-hover:opacity-85 transition-opacity duration-700" />
                <div className="absolute inset-0 bg-linear-to-t from-premium-black via-premium-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 w-full text-white">
                   <p className="text-gold font-bold text-xs mb-2">{service.price}</p>
                   <h4 className="text-2xl font-elegant mb-3">{service.title}</h4>
                   <p className="text-white/70 text-xs mb-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 leading-relaxed font-light">{service.desc}</p>
                   <Link href="/booking" className="text-[10px] uppercase tracking-widest font-bold border-b border-roseGold pb-2 text-roseGold hover:text-gold hover:border-gold transition-colors">Book Styling Consultation</Link>
                </div>
             </motion.div>
           ))}
        </div>
      </section>

      {/* Final CTA with unique layout */}
      <section className="py-40 bg-premium-black text-white relative border-t border-roseGold/10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-xl">
             <h2 className="text-4xl md:text-6xl font-elegant leading-none mb-8">Ready to <span className="text-roseGold italic">Design</span> Your Dream Look?</h2>
             <p className="text-white/60 text-base font-light mb-10 leading-relaxed">Experience a highly personalized luxury fashion consultation at your home with our master designers.</p>
             <Link href="/booking" className="btn-rose px-12 py-5 inline-block text-center stitch-border">
                Schedule Personal Visit
                <ArrowRight className="inline-block ml-4" />
             </Link>
          </div>
          <div className="relative w-64 h-64 md:w-80 md:h-80">
             <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
               className="absolute inset-0 border border-dashed border-roseGold/20 rounded-full"
             />
             <div className="absolute inset-4 border border-roseGold/5 rounded-full flex items-center justify-center text-roseGold">
                <Scissors size={40} />
             </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
