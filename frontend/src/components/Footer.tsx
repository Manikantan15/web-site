import React from 'react';
import Link from 'next/link';
import { Globe, Info, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-premium-black text-white/60 py-20 border-t border-roseGold/10">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <div className="flex flex-col leading-none">
            <h2 className="text-2xl font-elegant text-gold tracking-[0.2em] font-bold">STITCH</h2>
            <span className="text-[9px] font-modern text-roseGold tracking-[0.3em] font-light mt-1">COUTURE</span>
          </div>
          <p className="text-sm leading-relaxed max-w-xs font-medium text-white/90">
            Luxury custom dressmaking and bridal design at your doorstep. We bring the bespoke fashion atelier to you, ensuring an impeccable silhouette.
          </p>
          <div className="flex space-x-4">
            <Link href="#" className="hover:text-roseGold transition-colors"><Globe size={20} /></Link>
            <Link href="#" className="hover:text-roseGold transition-colors"><Info size={20} /></Link>
          </div>
        </div>

        <div>
          <h3 className="text-white uppercase tracking-[0.2em] mb-8 text-xs font-bold">The Collections</h3>
          <ul className="space-y-4 text-sm font-medium text-white/90">
            <li><Link href="/catalog" className="hover:text-roseGold transition-colors">Bridal & Lehengas</Link></li>
            <li><Link href="/catalog" className="hover:text-roseGold transition-colors">Sarees & Blouses</Link></li>
            <li><Link href="/catalog" className="hover:text-roseGold transition-colors">Bodycon Dresses</Link></li>
            <li><Link href="/catalog" className="hover:text-roseGold transition-colors">Bespoke Tops & Corsets</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white uppercase tracking-[0.2em] mb-8 text-xs font-bold">Support</h3>
          <ul className="space-y-4 text-sm font-medium text-white/90">
            <li><Link href="/contact" className="hover:text-roseGold transition-colors">Contact Us</Link></li>
            <li><Link href="/faq" className="hover:text-roseGold transition-colors">FAQs</Link></li>
            <li><Link href="/shipping" className="hover:text-roseGold transition-colors">Alterations & Fitting</Link></li>
            <li><Link href="/privacy" className="hover:text-roseGold transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white uppercase tracking-[0.2em] mb-8 text-xs font-bold">Contact Info</h3>
          <ul className="space-y-4 text-sm font-medium text-white/90">
            <li className="flex items-start space-x-3">
              <MapPin size={16} className="text-roseGold mt-1 shrink-0" />
              <span>123 Couture Avenue, New Delhi, India 110001</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={16} className="text-roseGold shrink-0" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={16} className="text-roseGold shrink-0" />
              <span>concierge@stitchcouture.in</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-6 mt-20 pt-8 border-t border-white/5 text-center text-[10px] uppercase tracking-[0.3em] font-semibold text-white/70">
        &copy; {new Date().getFullYear()} STITCH COUTURE Services. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
