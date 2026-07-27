"use client";

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { User, Mail, Lock, Phone, ArrowRight } from 'lucide-react';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });
  const [isVerifying, setIsVerifying] = useState(false);
  const [otp, setOtp] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.email && formData.password) {
       setIsVerifying(true);
       alert('Verification code sent to ' + formData.email);
    } else {
       alert('Please fill in all fields.');
    }
  };

  const handleVerify = () => {
    if (otp === '123456') {
       alert('Email Verified! Account created.');
       window.location.href = '/login';
    } else {
       alert('Invalid code. Try 123456');
    }
  };
  return (
    <main className="bg-premium-black min-h-screen">
      <Navbar />

      <section className="pt-40 pb-20 flex justify-center items-center">
        <div className="container mx-auto px-6 max-w-lg">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-10 md:p-16 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gold" />

            <div className="text-center mb-12">
              <h1 className="text-4xl font-elegant text-premium-black mb-4 tracking-tight">Create <span className="text-gold italic">Account</span></h1>
              <p className="text-premium-black/40 text-xs uppercase tracking-widest font-bold">Join the world of bespoke tailoring</p>
            </div>

            {!isVerifying ? (
              <form className="space-y-6" onSubmit={handleRegister}>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-premium-black/60">Full Name</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Alex Sterling" 
                      className="w-full bg-beige-light border-none p-4 pl-12 outline-none focus:ring-1 focus:ring-gold" 
                    />
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/60" size={18} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-premium-black/60">Email Address</label>
                  <div className="relative">
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="concierge@stitch.in" 
                      className="w-full bg-beige-light border-none p-4 pl-12 outline-none focus:ring-1 focus:ring-gold" 
                    />
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/60" size={18} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-premium-black/60">Phone Number</label>
                  <div className="relative">
                    <input 
                      type="tel" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+91 00000 00000" 
                      className="w-full bg-beige-light border-none p-4 pl-12 outline-none focus:ring-1 focus:ring-gold" 
                    />
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/60" size={18} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-premium-black/60">Password</label>
                  <div className="relative">
                    <input 
                      type="password" 
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      placeholder="••••••••" 
                      className="w-full bg-beige-light border-none p-4 pl-12 outline-none focus:ring-1 focus:ring-gold" 
                    />
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/60" size={18} />
                  </div>
                </div>

                <div className="flex items-center space-x-3 py-2">
                   <input type="checkbox" id="terms" className="w-4 h-4 accent-gold" />
                   <label htmlFor="terms" className="text-[10px] text-premium-black/60 uppercase tracking-widest font-medium">I agree to the <Link href="#" className="text-gold">Terms of Service</Link></label>
                </div>

                <button className="btn-gold w-full group py-4">
                  Register Now
                  <ArrowRight className="inline-block ml-3 group-hover:translate-x-2 transition-transform" />
                </button>
              </form>
            ) : (
              <div className="space-y-8 py-4">
                 <div className="text-center">
                    <p className="text-sm text-premium-black/60 mb-6">Enter the 6-digit code sent to your email.</p>
                    <input 
                      type="text" 
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      className="w-full text-center text-4xl tracking-[0.5em] font-elegant border-b-2 border-gold outline-none pb-4" 
                    />
                 </div>
                 <button onClick={handleVerify} className="btn-gold w-full py-4">Verify & Register</button>
                 <button onClick={() => setIsVerifying(false)} className="w-full text-[10px] uppercase tracking-widest font-bold text-premium-black/40">Change Email</button>
              </div>
            )}

            <div className="mt-10 text-center text-sm">
              <span className="text-premium-black/60">Already have an account? </span>
              <Link href="/login" className="text-gold font-bold hover:underline">Sign In</Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default RegisterPage;
