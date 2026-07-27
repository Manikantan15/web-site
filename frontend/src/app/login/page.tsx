"use client";

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Mail, Lock, Phone, ArrowRight } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '@/store/slices/authSlice';

const LoginPage = () => {
  const [authMethod, setAuthMethod] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login logic
    if (email && password) {
       const mockUser = { id: '1', name: 'Alex Sterling', email };
       const mockToken = 'mock-jwt-token';
       dispatch(loginSuccess({ user: mockUser, token: mockToken }));
       alert('Login Successful! Details saved.');
       const searchParams = new URLSearchParams(window.location.search);
       const redirect = searchParams.get('redirect');
       window.location.href = redirect ? `/${redirect}` : '/dashboard';
    } else {
       alert('Please fill in all fields.');
    }
  };

  const handleGoogleLogin = () => {
    // Simulated Google OAuth Flow mapping to Stitch Account
    const mockGoogleUser = { 
      id: 'g_' + Math.floor(Math.random()*10000), 
      name: 'Google User', 
      email: 'user@gmail.com',
      googleId: 'true' 
    };
    const mockToken = 'mock-google-jwt-token';
    dispatch(loginSuccess({ user: mockGoogleUser, token: mockToken }));
    alert('Google Login Successful! Stitch Account linked.');
    const searchParams = new URLSearchParams(window.location.search);
    const redirect = searchParams.get('redirect');
    window.location.href = redirect ? `/${redirect}` : '/dashboard';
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
            {/* Decorative Gold Bar */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gold" />

            <div className="text-center mb-12">
              <h1 className="text-4xl font-elegant text-premium-black mb-4 tracking-tight">Welcome <span className="text-gold italic">Back</span></h1>
              <p className="text-premium-black/40 text-xs uppercase tracking-widest font-bold">Sign in to your premium account</p>
            </div>

            {/* Auth Method Toggle */}
            <div className="flex mb-10 border-b border-premium-black/5">
              <button 
                onClick={() => setAuthMethod('email')}
                className={`flex-1 pb-4 text-[10px] uppercase tracking-widest font-bold transition-all duration-300 ${authMethod === 'email' ? 'text-gold border-b-2 border-gold' : 'text-premium-black/40'}`}
              >
                Email
              </button>
              <button 
                onClick={() => setAuthMethod('phone')}
                className={`flex-1 pb-4 text-[10px] uppercase tracking-widest font-bold transition-all duration-300 ${authMethod === 'phone' ? 'text-gold border-b-2 border-gold' : 'text-premium-black/40'}`}
              >
                Phone OTP
              </button>
            </div>

            <form className="space-y-6" onSubmit={handleLogin}>
              {authMethod === 'email' ? (
                <>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-premium-black/60">Email Address</label>
                    <div className="relative">
                      <input 
                        type="email" 
                        id="email"
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="concierge@stitch.in" 
                        className="w-full bg-beige-light border-none p-4 pl-12 outline-none focus:ring-1 focus:ring-gold" 
                      />
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/60" size={18} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-premium-black/60">Password</label>
                      <Link href="#" className="text-[10px] text-gold uppercase font-bold hover:underline">Forgot?</Link>
                    </div>
                    <div className="relative">
                      <input 
                        type="password" 
                        id="password"
                        name="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••" 
                        className="w-full bg-beige-light border-none p-4 pl-12 outline-none focus:ring-1 focus:ring-gold" 
                      />
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/60" size={18} />
                    </div>
                  </div>
                </>
              ) : (
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-premium-black/60">Phone Number</label>
                  <div className="relative">
                    <input type="tel" id="phone" name="phone" placeholder="+91 00000 00000" className="w-full bg-beige-light border-none p-4 pl-12 outline-none focus:ring-1 focus:ring-gold" />
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/60" size={18} />
                  </div>
                  <p className="text-[9px] text-premium-black/40 italic">We'll send a 6-digit verification code</p>
                </div>
              )}

              <button className="btn-gold w-full group py-4">
                Sign In
                <ArrowRight className="inline-block ml-3 group-hover:translate-x-2 transition-transform" />
              </button>
            </form>

            <div className="mt-12 text-center">
              <p className="text-[10px] uppercase tracking-widest text-premium-black/40 font-bold mb-6">Or continue with</p>
              <button onClick={handleGoogleLogin} className="w-full border border-premium-black/10 py-3 flex items-center justify-center space-x-3 hover:bg-beige-light transition-colors duration-300">
                 <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" className="w-5 h-5" alt="Google" />
                 <span className="text-[10px] uppercase tracking-widest font-bold">Google Login</span>
              </button>
            </div>

            <div className="mt-10 text-center text-sm">
              <span className="text-premium-black/60">New to Stitch? </span>
              <Link href="/register" className="text-gold font-bold hover:underline">Create Account</Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default LoginPage;
