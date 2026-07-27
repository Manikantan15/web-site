"use client";

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { LayoutDashboard, ShoppingBag, Users, CalendarCheck, BarChart3, Plus, Search, Edit, Trash2 } from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <main className="bg-beige-light min-h-screen">
      <Navbar />

      <section className="pt-40 pb-20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Admin Sidebar */}
            <aside className="lg:w-1/5">
              <div className="bg-premium-black p-8 text-white shadow-2xl">
                <div className="mb-10 text-center">
                   <p className="text-[10px] text-gold uppercase tracking-[0.3em] font-bold mb-2">Management</p>
                   <h3 className="font-elegant text-2xl">Control Panel</h3>
                </div>

                <nav className="space-y-2">
                  {[
                    { id: 'dashboard', label: 'Overview', icon: <LayoutDashboard size={18} /> },
                    { id: 'products', label: 'Products', icon: <ShoppingBag size={18} /> },
                    { id: 'bookings', label: 'Bookings', icon: <CalendarCheck size={18} /> },
                    { id: 'users', label: 'Users', icon: <Users size={18} /> },
                    { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={18} /> },
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-4 p-4 text-[10px] uppercase tracking-widest font-bold transition-all duration-300 ${activeTab === tab.id ? 'bg-gold text-premium-black' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                    >
                      {tab.icon}
                      <span>{tab.label}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Admin Content */}
            <div className="lg:w-4/5">
              <div className="bg-white p-10 shadow-sm border border-gold/5">
                
                {/* Stats Grid */}
                {activeTab === 'dashboard' && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                      {[
                        { label: 'Total Revenue', value: '₹12.4L', change: '+12%', icon: <BarChart3 className="text-gold" /> },
                        { label: 'Orders', value: '458', change: '+5%', icon: <ShoppingBag className="text-gold" /> },
                        { label: 'Visits', value: '82', change: '+24%', icon: <CalendarCheck className="text-gold" /> },
                        { label: 'New Users', value: '124', change: '+8%', icon: <Users className="text-gold" /> },
                      ].map((stat, i) => (
                        <div key={i} className="bg-beige-light p-6 border border-gold/5">
                           <div className="flex justify-between items-center mb-4">
                              {stat.icon}
                              <span className="text-[10px] text-green-500 font-bold">{stat.change}</span>
                           </div>
                           <p className="text-[10px] uppercase tracking-widest text-premium-black/40 font-bold mb-1">{stat.label}</p>
                           <h4 className="text-2xl font-elegant text-premium-black">{stat.value}</h4>
                        </div>
                      ))}
                    </div>

                    <h3 className="text-xl font-elegant mb-6 uppercase tracking-widest">Recent Activity</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="border-b border-premium-black/5 text-[10px] uppercase tracking-widest text-premium-black/40 font-bold">
                            <th className="pb-4">Order ID</th>
                            <th className="pb-4">Customer</th>
                            <th className="pb-4">Product</th>
                            <th className="pb-4">Status</th>
                            <th className="pb-4">Total</th>
                          </tr>
                        </thead>
                        <tbody className="text-xs uppercase tracking-wider font-medium text-premium-black/70">
                          {[1, 2, 3, 4].map(i => (
                            <tr key={i} className="border-b border-premium-black/5">
                              <td className="py-4">#ST-982{i}</td>
                              <td className="py-4">Alex Sterling</td>
                              <td className="py-4">Silk Tuxedo</td>
                              <td className="py-4"><span className="text-gold">Processing</span></td>
                              <td className="py-4 font-bold">₹21,250</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}

                {activeTab === 'products' && (
                  <div>
                    <div className="flex justify-between items-center mb-10">
                      <div className="relative w-80">
                         <input type="text" placeholder="Search products..." className="w-full bg-beige-light border-none px-6 py-3 text-xs outline-none focus:ring-1 focus:ring-gold" />
                         <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-premium-black/40" size={16} />
                      </div>
                      <button className="btn-gold flex items-center space-x-2 py-3 px-8 text-xs">
                         <Plus size={16} />
                         <span>Add Product</span>
                      </button>
                    </div>

                    <div className="space-y-4">
                       {[1, 2, 3].map(i => (
                         <div key={i} className="flex items-center justify-between p-4 bg-beige-light border border-gold/5 group">
                            <div className="flex items-center space-x-6">
                               <div className="w-16 h-20 bg-white relative">
                                  <img src="/images/hero.png" className="w-full h-full object-cover" />
                               </div>
                               <div>
                                  <h4 className="font-bold text-sm uppercase tracking-wide">Premium Silk Tuxedo</h4>
                                  <p className="text-[10px] text-premium-black/40 uppercase tracking-widest">Wedding • Stock: 12</p>
                               </div>
                            </div>
                            <div className="flex items-center space-x-4">
                               <span className="font-bold text-sm">₹25,000</span>
                               <button className="p-2 hover:bg-gold hover:text-premium-black transition-colors"><Edit size={16} /></button>
                               <button className="p-2 hover:bg-red-500 hover:text-white transition-colors"><Trash2 size={16} /></button>
                            </div>
                         </div>
                       ))}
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

export default AdminDashboard;
