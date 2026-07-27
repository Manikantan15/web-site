"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, User } from 'lucide-react';
import { io, Socket } from 'socket.io-client';

const socket: Socket = io('http://localhost:5000'); // Update with your backend URL

const FloatingChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<{ sender: string; text: string; time: string }[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    socket.on('receive_message', (data) => {
      setMessages((prev) => [...prev, { sender: 'Tailor', text: data.message, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    });

    return () => {
      socket.off('receive_message');
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const getAIResponse = (userMsg: string) => {
    const msg = userMsg.toLowerCase();
    if (msg.includes('price') || msg.includes('cost')) return "Our bespoke suits start from ₹15,000. Each piece is custom-crafted to your unique measurements.";
    if (msg.includes('time') || msg.includes('days') || msg.includes('delivery')) return "Standard delivery takes 7-10 business days. We offer expedited 3-day delivery for urgent wedding orders.";
    if (msg.includes('booking') || msg.includes('visit')) return "You can book a master tailor visit directly from our 'Book a Visit' page. We'll come to your home for measurements.";
    if (msg.includes('fabric') || msg.includes('material')) return "We use premium Italian wool, Egyptian cotton, and authentic Indian silks. You can also provide your own fabric if preferred.";
    if (msg.includes('hello') || msg.includes('hi')) return "Hello! I'm your Stitch AI assistant. How can I help you with your tailoring needs today?";
    return "That's a great question! One of our master tailors will be with you shortly. In the meantime, would you like to explore our latest wedding collection?";
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      const userMsg = message;
      setMessages((prev) => [...prev, { sender: 'You', text: userMsg, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
      setMessage('');

      // AI Response Simulation
      setTimeout(() => {
        const aiMsg = getAIResponse(userMsg);
        setMessages((prev) => [...prev, { sender: 'AI Assistant', text: aiMsg, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
      }, 1500);

      // Real Socket Emit
      const data = { room: 'user_room', message: userMsg, sender: 'Customer' };
      socket.emit('send_message', data);
    }
  };

  return (
    <div className="fixed bottom-10 right-10 z-100">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white w-80 md:w-96 h-[500px] shadow-2xl flex flex-col border border-gold/20"
          >
            {/* Header */}
            <div className="bg-premium-black p-4 flex justify-between items-center">
              <div className="flex items-center space-x-3 text-white">
                <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center text-premium-black font-bold">T</div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-bold">Stitch AI Concierge</p>
                  <p className="text-[8px] text-gold uppercase tracking-widest flex items-center">
                    <span className="w-1 h-1 bg-green-500 rounded-full mr-1 animate-pulse" /> Online
                  </p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="grow p-4 overflow-y-auto bg-beige-light space-y-4">
              {messages.length === 0 && (
                <div className="text-center py-10">
                   <p className="text-[10px] uppercase tracking-[0.2em] text-premium-black/40 font-bold">Ask us about your fit or measurements.</p>
                </div>
              )}
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex flex-col ${msg.sender === 'You' ? 'items-end' : 'items-start'}`}>
                  <p className="text-[8px] uppercase tracking-widest font-bold text-premium-black/30 mb-1">{msg.sender}</p>
                  <div className={`max-w-[80%] p-3 text-xs leading-relaxed ${msg.sender === 'You' ? 'bg-gold text-premium-black rounded-l-lg rounded-tr-lg' : 'bg-white text-premium-black rounded-r-lg rounded-tl-lg shadow-sm border border-gold/10'}`}>
                    {msg.text}
                  </div>
                  <span className="text-[8px] text-premium-black/40 mt-1 uppercase font-bold">{msg.time}</span>
                </div>
              ))}
            </div>

            {/* Input */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-premium-black/5 flex items-center space-x-2">
              <input 
                type="text" 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..." 
                className="grow bg-beige-light border-none p-3 text-xs outline-none focus:ring-1 focus:ring-gold"
              />
              <button type="submit" className="bg-premium-black text-gold p-3 hover:bg-gold hover:text-premium-black transition-all">
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gold text-premium-black p-5 shadow-2xl flex items-center justify-center relative"
      >
        <MessageSquare size={28} />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-ping opacity-75" />
      </motion.button>
    </div>
  );
};

export default FloatingChat;
