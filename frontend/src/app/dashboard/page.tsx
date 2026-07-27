"use client";

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { User, Package, Calendar, MessageSquare, Settings, LogOut, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const DashboardPage = () => {
  const [activeTab, setActiveTab] = useState('orders');

  const TABS = [
    { id: 'orders', label: 'My Orders', icon: <Package size={18} /> },
    { id: 'bookings', label: 'Visit Bookings', icon: <Calendar size={18} /> },
    { id: 'chats', label: 'Tailor Chats', icon: <MessageSquare size={18} /> },
    { id: 'profile', label: 'Profile', icon: <User size={18} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={18} /> },
  ];

  return (
    <main className="bg-beige-light min-h-screen">
      <Navbar />

      <section className="pt-40 pb-20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Sidebar */}
            <aside className="lg:w-1/4">
              <div className="bg-premium-black p-8 text-white shadow-2xl">
                <div className="flex items-center space-x-4 mb-10">
                  <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center text-premium-black text-2xl font-elegant">
                    AS
                  </div>
                  <div>
                    <h3 className="font-elegant text-xl">Alex Sterling</h3>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest">Premium Member</p>
                  </div>
                </div>

                <nav className="space-y-2">
                  {TABS.map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center justify-between p-4 text-[10px] uppercase tracking-widest font-bold transition-all duration-300 ${activeTab === tab.id ? 'bg-gold text-premium-black' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                    >
                      <div className="flex items-center space-x-4">
                        {tab.icon}
                        <span>{tab.label}</span>
                      </div>
                      <ChevronRight size={14} className={activeTab === tab.id ? 'opacity-100' : 'opacity-0'} />
                    </button>
                  ))}
                  <button className="w-full flex items-center space-x-4 p-4 text-[10px] uppercase tracking-widest font-bold text-red-400 hover:bg-red-500/10 mt-10 transition-all">
                    <LogOut size={18} />
                    <span>Sign Out</span>
                  </button>
                </nav>
              </div>
            </aside>

            {/* Content Area */}
            <div className="lg:w-3/4">
              <div className="bg-white p-10 shadow-sm border border-gold/5 min-h-[600px]">
                <h2 className="text-3xl font-elegant text-premium-black mb-10 capitalize">{activeTab}</h2>

                {activeTab === 'orders' && (
                  <div className="space-y-6">
                    {[1, 2].map(order => (
                      <div key={order} className="border border-premium-black/5 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:shadow-lg transition-all duration-300">
                        <div className="flex items-center space-x-6">
                          <div className="w-20 h-24 bg-beige-light relative shrink-0">
                            <img src="/images/hero.png" alt="Product" className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <p className="text-[10px] uppercase tracking-widest text-premium-black/40 font-bold mb-1">Order #ST-982{order}</p>
                            <h4 className="text-lg font-medium text-premium-black mb-2 uppercase">Midnight Silk Tuxedo</h4>
                            <p className="text-sm text-gold font-bold">₹21,250</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="bg-gold/10 text-gold text-[10px] font-bold px-4 py-1 uppercase tracking-widest mb-4 inline-block">
                             Stitching In Progress
                          </div>
                          <p className="text-[10px] text-premium-black/40 uppercase tracking-widest font-bold">Est. Delivery: May 20, 2026</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'bookings' && (
                  <div className="space-y-6 text-center py-20">
                    <Calendar size={48} className="mx-auto text-gold mb-6" />
                    <p className="text-premium-black/40 uppercase tracking-widest text-sm">No upcoming visits scheduled.</p>
                    <Link href="/booking" className="btn-gold mt-8 inline-block px-12">Schedule Now</Link>
                  </div>
                )}
                {activeTab === 'chats' && (
                  <div className="space-y-6">
                     <div className="bg-beige-light p-6 flex items-center justify-between border-l-4 border-gold">
                        <div className="flex items-center space-x-4">
                           <div className="w-12 h-12 bg-premium-black rounded-full flex items-center justify-center text-gold font-bold">M</div>
                           <div>
                              <h4 className="font-bold text-sm uppercase tracking-wide">Master Ahmed</h4>
                              <p className="text-xs text-premium-black/60">Your measurements have been verified.</p>
                           </div>
                        </div>
                        <span className="text-[10px] text-premium-black/40 uppercase font-bold">2h ago</span>
                     </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default DashboardPage;
