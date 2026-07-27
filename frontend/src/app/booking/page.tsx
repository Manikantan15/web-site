"use client";

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, MapPin, CheckCircle, ArrowLeft } from 'lucide-react';

const BookingPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    notes: '',
    clothProvided: false
  });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <main className="bg-beige-light min-h-screen">
      <Navbar />

      <section className="pt-40 pb-20">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="bg-white p-12 shadow-2xl border border-gold/10">
            {/* Progress Bar */}
            <div className="flex justify-between mb-16 relative">
               <div className="absolute top-1/2 left-0 w-full h-px bg-gold/20 -translate-y-1/2 z-0" />
               {[1, 2, 3].map(i => (
                 <div key={i} className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500 ${step >= i ? 'bg-gold text-premium-black' : 'bg-white border border-gold/30 text-gold/40'}`}>
                   {step > i ? <CheckCircle size={16} /> : i}
                 </div>
               ))}
            </div>

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2 className="text-3xl font-elegant mb-8 text-premium-black">Schedule your <span className="text-gold italic">Atelier Visit</span></h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    <div className="space-y-4">
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-premium-black/60">Select Date</label>
                      <div className="relative">
                        <input 
                          type="date" 
                          value={formData.date}
                          onChange={(e) => setFormData({...formData, date: e.target.value})}
                          className="w-full bg-beige-light border-none p-4 pl-12 outline-none focus:ring-1 focus:ring-gold" 
                        />
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" size={18} />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-premium-black/60">Preferred Time</label>
                      <div className="relative">
                        <select 
                          value={formData.time}
                          onChange={(e) => setFormData({...formData, time: e.target.value})}
                          className="w-full bg-beige-light border-none p-4 pl-12 outline-none focus:ring-1 focus:ring-gold appearance-none"
                        >
                          <option value="">Select Time Slot</option>
                          <option>10:00 AM - 12:00 PM</option>
                          <option>12:00 PM - 02:00 PM</option>
                          <option>02:00 PM - 04:00 PM</option>
                          <option>04:00 PM - 06:00 PM</option>
                        </select>
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" size={18} />
                      </div>
                    </div>
                  </div>
                  <button 
                    disabled={!formData.date || !formData.time}
                    onClick={nextStep} 
                    className="btn-gold w-full disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continue to Address
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2 className="text-3xl font-elegant mb-8 text-premium-black">Where should we <span className="text-gold italic">Meet?</span></h2>
                  <div className="space-y-6 mb-12">
                    <div className="relative">
                      <textarea 
                        value={formData.address}
                        onChange={(e) => setFormData({...formData, address: e.target.value})}
                        placeholder="Enter full address..." 
                        rows={4}
                        className="w-full bg-beige-light border-none p-4 pl-12 outline-none focus:ring-1 focus:ring-gold"
                      />
                      <MapPin className="absolute left-4 top-4 text-gold" size={18} />
                    </div>
                    <div className="flex items-center space-x-4 p-4 bg-beige-light border border-gold/10">
                       <input 
                         type="checkbox" 
                         id="cloth" 
                         checked={formData.clothProvided}
                         onChange={(e) => setFormData({...formData, clothProvided: e.target.checked})}
                         className="w-5 h-5 accent-gold" 
                        />
                       <label htmlFor="cloth" className="text-sm text-premium-black/70">I will provide my own fabric for stitching.</label>
                    </div>
                  </div>
                  <div className="flex space-x-4">
                    <button onClick={prevStep} className="w-1/3 border border-premium-black/10 flex items-center justify-center space-x-2 text-[10px] uppercase tracking-widest font-bold">
                       <ArrowLeft size={14} />
                       <span>Back</span>
                    </button>
                    <button 
                      disabled={!formData.address}
                      onClick={nextStep} 
                      className="btn-gold flex-1 disabled:opacity-50"
                    >
                      Confirm Details
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div 
                  key="step3"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="w-24 h-24 bg-gold rounded-full flex items-center justify-center mx-auto mb-8">
                    <CheckCircle size={48} className="text-premium-black" />
                  </div>
                  <h2 className="text-4xl font-elegant mb-4 text-premium-black">Request <span className="text-gold italic">Submitted</span></h2>
                  <p className="text-premium-black/60 mb-12 max-w-md mx-auto leading-relaxed">
                    Our master tailor will review your request and contact you shortly to confirm the visit. We look forward to creating your masterpiece.
                  </p>
                  <button onClick={() => window.location.href = '/'} className="btn-gold px-12">Back to Home</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default BookingPage;
