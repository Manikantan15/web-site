"use client";
// @ts-nocheck

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star, ShoppingCart, Shield, Truck, RotateCcw, Heart,
  Scissors, Sparkles, ChevronDown, Plus, Minus, ChevronRight,
  CreditCard, CheckCircle, ArrowLeft, Package
} from 'lucide-react';
import Image from 'next/image';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/store/slices/cartSlice';
import { MOCK_PRODUCTS } from '@/lib/products';

/* ── Step indicator ─────────────────────────────── */
const STEPS = ['Product', 'Customise', 'Checkout'];

const StepBar = ({ current }: { current: number }) => (
  <div className="flex items-center justify-center mb-14 gap-0">
    {STEPS.map((label, i) => {
      const done = i < current;
      const active = i === current;
      return (
        <React.Fragment key={i}>
          <div className="flex flex-col items-center gap-1.5">
            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all duration-300
              ${done ? 'bg-gold border-gold text-plum-dark' : active ? 'bg-plum border-plum text-white' : 'bg-white border-roseGold/30 text-premium-black/30'}`}>
              {done ? <CheckCircle size={16} /> : i + 1}
            </div>
            <span className={`text-[9px] uppercase tracking-widest font-bold ${active ? 'text-plum' : done ? 'text-gold' : 'text-premium-black/30'}`}>{label}</span>
          </div>
          {i < STEPS.length - 1 && (
            <div className={`h-px w-20 mx-2 mb-5 transition-all duration-500 ${done ? 'bg-gold' : 'bg-roseGold/20'}`} />
          )}
        </React.Fragment>
      );
    })}
  </div>
);

/* ── Slide animation ─────────────────────────────── */
const slide = {
  initial: (dir: number) => ({ opacity: 0, x: dir > 0 ? 80 : -80 }),
  animate: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -80 : 80 }),
};

/* ── SelectField helper ──────────────────────────── */
const SelectField = ({ label, value, onChange, options }: {
  label: string; value: string; onChange: (v: string) => void; options: string[];
}) => (
  <div className="space-y-2">
    <label className="block text-[9px] uppercase tracking-widest font-bold text-premium-black/60">{label}</label>
    <div className="relative">
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full bg-beige-light border border-roseGold/20 py-3 px-4 text-xs focus:ring-1 focus:ring-roseGold outline-none text-premium-black appearance-none font-medium cursor-pointer"
      >
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
      <ChevronDown size={13} className="absolute right-4 top-1/2 -translate-y-1/2 text-roseGold pointer-events-none" />
    </div>
  </div>
);

/* ── Main page ───────────────────────────────────── */
const ProductDetailPage = () => {
  const { id } = useParams();
  const router = useRouter();
  const dispatch = useDispatch();

  const product = MOCK_PRODUCTS.find(p => p._id === id) || MOCK_PRODUCTS[0];
  const discountedPrice = product.price * (1 - product.discount / 100);

  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [liked, setLiked] = useState(false);

  // Step 1 — customisation
  const [material, setMaterial] = useState('Pure Banarasi Silk');
  const [neckStyle, setNeckStyle] = useState('Sweetheart Neck');
  const [sleeveLength, setSleeveLength] = useState('Classic Elbow-Length');
  const [embroidery, setEmbroidery] = useState('Minimalist Gold Zari Thread');
  const [silhouette, setSilhouette] = useState('Standard Contoured Fit');
  const [colorPalette, setColorPalette] = useState('Signature Ruby Red');

  // Step 2 — payment
  const [payMethod, setPayMethod] = useState<'card' | 'upi' | 'cod'>('card');
  const [paid, setPaid] = useState(false);

  const go = (next: number) => { setDir(next > step ? 1 : -1); setStep(next); };

  const customSummary = `[${material} | ${neckStyle} | ${sleeveLength} | ${embroidery} | ${silhouette}]`;

  const handleAddToCart = () => {
    dispatch(addToCart({
      _id: product._id,
      title: product.title + ' ' + customSummary,
      price: discountedPrice,
      qty: quantity,
      image: product.images[0],
    }));
    go(2);
  };

  const handlePay = () => {
    setPaid(true);
    setTimeout(() => router.push('/cart'), 1800);
  };

  const total = (discountedPrice * quantity).toLocaleString();

  return (
    <main className="bg-beige-light min-h-screen">
      <Navbar />

      <section className="pt-40 pb-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <StepBar current={step} />

          <AnimatePresence mode="wait" custom={dir}>

            {/* ── STEP 0 : Product Overview ───────────── */}
            {step === 0 && (
              <motion.div key="step0" custom={dir} variants={slide}
                initial="initial" animate="animate" exit="exit"
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-16"
              >
                {/* Image gallery */}
                <div className="space-y-4">
                  <div className="relative h-[600px] w-full bg-white border border-roseGold/10 overflow-hidden stitch-border shadow-md">
                    <Image src={product.images[selectedImage]} alt={product.title} fill
                      className="object-cover transition-transform duration-500 hover:scale-105 cursor-zoom-in" />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {product.images.map((img, idx) => (
                      <button key={idx} onClick={() => setSelectedImage(idx)}
                        className={`relative h-24 border-2 transition-all stitch-border ${selectedImage === idx ? 'border-roseGold' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                        <Image src={img} alt={product.title} fill className="object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Info */}
                <div className="flex flex-col justify-start">
                  <div className="flex items-center space-x-2 mb-4">
                    {[...Array(5)].map((_, i) => <Star key={i} size={13} fill="currentColor" className="text-gold" />)}
                    <span className="text-[10px] font-bold uppercase tracking-widest text-premium-black/50">
                      {product.rating} · Designer Choice
                    </span>
                  </div>

                  <h1 className="text-4xl font-elegant text-premium-black mb-6 font-bold leading-tight">{product.title}</h1>

                  <div className="flex items-center gap-4 mb-8">
                    <span className="text-3xl font-bold text-premium-black">₹{discountedPrice.toLocaleString()}</span>
                    {product.discount > 0 && (
                      <span className="text-lg text-premium-black/35 line-through">₹{product.price.toLocaleString()}</span>
                    )}
                    <span className="bg-roseGold/15 text-roseGold text-[9px] font-bold px-3 py-1 border border-roseGold/10 uppercase tracking-widest">
                      Custom Stitch Included
                    </span>
                  </div>

                  <p className="text-premium-black/70 leading-relaxed mb-10 text-sm italic font-medium">
                    Bespoke high-fashion attire tailored individually to your measurements. Made from the finest luxury fabrics and handcrafted at our couture studio.
                  </p>

                  {/* Guarantee badges */}
                  <div className="grid grid-cols-3 gap-4 p-6 bg-white border border-roseGold/10 mb-10">
                    {[
                      { icon: Shield, label: 'Fit Guarantee' },
                      { icon: Truck, label: 'Doorstep Trial' },
                      { icon: RotateCcw, label: 'Free Alterations' },
                    ].map(({ icon: Icon, label }) => (
                      <div key={label} className="text-center space-y-2">
                        <Icon className="mx-auto text-roseGold" size={20} />
                        <p className="text-[8px] uppercase tracking-widest font-bold text-premium-black/55">{label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Quantity + CTA */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex items-center border border-roseGold/20 bg-white">
                      <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-4 hover:bg-beige-light text-roseGold"><Minus size={14} /></button>
                      <span className="px-6 font-bold text-sm text-premium-black">{quantity}</span>
                      <button onClick={() => setQuantity(quantity + 1)} className="p-4 hover:bg-beige-light text-roseGold"><Plus size={14} /></button>
                    </div>
                    <button
                      onClick={() => go(1)}
                      className="btn-rose flex-1 py-4 flex items-center justify-center gap-3 group stitch-border"
                    >
                      <Scissors size={16} />
                      <span>Customise Your Order</span>
                      <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button onClick={() => setLiked(l => !l)}
                      className={`p-4 border border-roseGold/20 bg-white transition-colors ${liked ? 'text-red-500' : 'hover:text-red-400'}`}>
                      <Heart size={18} fill={liked ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ── STEP 1 : Customise ──────────────────── */}
            {step === 1 && (
              <motion.div key="step1" custom={dir} variants={slide}
                initial="initial" animate="animate" exit="exit"
                transition={{ duration: 0.35 }}
                className="max-w-3xl mx-auto"
              >
                <div className="bg-white border border-roseGold/15 shadow-lg stitch-border p-10">
                  <div className="flex items-center gap-3 mb-8 pb-6 border-b border-roseGold/10">
                    <Sparkles size={20} className="text-roseGold" />
                    <div>
                      <h2 className="text-xl font-elegant font-bold text-premium-black">Atelier Customisation</h2>
                      <p className="text-[10px] uppercase tracking-widest text-premium-black/50 mt-0.5">Choose your material, design & style preferences</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <SelectField label="Fabric Material" value={material} onChange={setMaterial} options={[
                      'Pure Banarasi Silk', 'Kanjivaram Silk', 'Chanderi Cotton-Silk',
                      'Georgette Chiffon', 'Raw Silk Dupion', 'Velvet Luxury', 'Organza Net',
                    ]} />
                    <SelectField label="Colour Palette" value={colorPalette} onChange={setColorPalette} options={[
                      'Signature Ruby Red', 'Royal Emerald Green', 'Midnight Navy Blue',
                      'Champagne Gold', 'Blush Rose Pink', 'Classic Ivory White', 'Deep Plum Purple',
                    ]} />
                    <SelectField label="Neckline Design" value={neckStyle} onChange={setNeckStyle} options={[
                      'Sweetheart Neck', 'Deep Plunge V-Neck', 'Sleek Boatneck',
                      'Royal High-Neck', 'Elegant Backless', 'Square Neckline', 'Off-Shoulder',
                    ]} />
                    <SelectField label="Sleeve Style" value={sleeveLength} onChange={setSleeveLength} options={[
                      'Sleeveless Cut', 'Chic Cap Sleeves', 'Classic Elbow-Length',
                      'Graceful Full Sleeves', 'Bell Sleeves', 'Cold-Shoulder',
                    ]} />
                    <SelectField label="Artisanal Embroidery" value={embroidery} onChange={setEmbroidery} options={[
                      'Minimalist Gold Zari Thread', 'Heavy Zardozi Embroidery',
                      'Sparkling Mirror Craftsmanship', 'Exclusive Beads & Sequin Work',
                      'Resham Thread Floral', 'Plain No Embroidery',
                    ]} />
                    <SelectField label="Silhouette & Fit" value={silhouette} onChange={setSilhouette} options={[
                      'Standard Contoured Fit', 'Extra-Firm Shaping Fit',
                      'Elegant Fluid Drape', 'A-Line Flared', 'Straight Fit',
                    ]} />
                  </div>

                  {/* Live Preview Summary */}
                  <div className="bg-beige-light border border-roseGold/10 p-5 mb-8 rounded-sm">
                    <p className="text-[9px] uppercase tracking-widest font-bold text-premium-black/50 mb-3">Your Custom Configuration</p>
                    <div className="flex flex-wrap gap-2">
                      {[material, colorPalette, neckStyle, sleeveLength, embroidery, silhouette].map(tag => (
                        <span key={tag} className="bg-white text-premium-black text-[10px] font-semibold px-3 py-1 border border-roseGold/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button onClick={() => go(0)}
                      className="flex items-center gap-2 px-6 py-4 border border-roseGold/20 text-xs font-bold uppercase tracking-widest hover:bg-beige-light transition-colors">
                      <ArrowLeft size={14} /> Back
                    </button>
                    <button onClick={handleAddToCart}
                      className="btn-rose flex-1 py-4 flex items-center justify-center gap-3 group stitch-border">
                      <ShoppingCart size={16} />
                      <span>Add to Cart & Proceed</span>
                      <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ── STEP 2 : Checkout ───────────────────── */}
            {step === 2 && (
              <motion.div key="step2" custom={dir} variants={slide}
                initial="initial" animate="animate" exit="exit"
                transition={{ duration: 0.35 }}
                className="max-w-3xl mx-auto"
              >
                {paid ? (
                  <div className="bg-white border border-gold/20 p-16 text-center stitch-border shadow-lg">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}>
                      <CheckCircle size={64} className="mx-auto text-gold mb-6" />
                    </motion.div>
                    <h2 className="text-3xl font-elegant font-bold text-premium-black mb-3">Order Confirmed!</h2>
                    <p className="text-sm text-premium-black/60 font-medium">Redirecting you to your cart…</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                    {/* Order summary */}
                    <div className="md:col-span-2 bg-plum text-white p-8 stitch-border">
                      <h3 className="font-elegant text-xl font-bold text-gold mb-6">Order Summary</h3>
                      <div className="relative h-36 mb-5 overflow-hidden">
                        <Image src={product.images[0]} alt={product.title} fill className="object-cover opacity-70" />
                      </div>
                      <p className="font-elegant text-sm font-bold mb-1">{product.title}</p>
                      <p className="text-[10px] text-white/50 mb-5">{material} · {colorPalette}</p>
                      <div className="space-y-2 text-xs text-white/70 border-t border-white/10 pt-4">
                        <div className="flex justify-between"><span>Price</span><span>₹{discountedPrice.toLocaleString()}</span></div>
                        <div className="flex justify-between"><span>Qty</span><span>×{quantity}</span></div>
                        <div className="flex justify-between"><span>Shipping</span><span className="text-gold">FREE</span></div>
                        <div className="flex justify-between font-bold text-white text-sm pt-2 border-t border-white/10">
                          <span>Total</span><span className="text-gold">₹{total}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-6 pt-4 border-t border-white/10">
                        <Package size={14} className="text-roseGold" />
                        <span className="text-[10px] text-white/50 uppercase tracking-widest">Doorstep delivery included</span>
                      </div>
                    </div>

                    {/* Payment panel */}
                    <div className="md:col-span-3 bg-white border border-roseGold/10 p-8 shadow-lg">
                      <div className="flex items-center gap-3 mb-8">
                        <CreditCard size={20} className="text-roseGold" />
                        <h3 className="font-elegant text-xl font-bold text-premium-black">Payment Method</h3>
                      </div>

                      <div className="space-y-3 mb-8">
                        {([
                          { id: 'card', label: 'Credit / Debit Card', sub: 'Visa, Mastercard, RuPay' },
                          { id: 'upi', label: 'UPI / GPay / PhonePe', sub: 'Instant secure transfer' },
                          { id: 'cod', label: 'Cash on Delivery', sub: 'Pay when you receive' },
                        ] as const).map(opt => (
                          <button key={opt.id} onClick={() => setPayMethod(opt.id)}
                            className={`w-full flex items-center gap-4 p-4 border-2 text-left transition-all duration-200
                              ${payMethod === opt.id ? 'border-roseGold bg-roseGold/5' : 'border-roseGold/15 hover:border-roseGold/40'}`}>
                            <div className={`w-4 h-4 rounded-full border-2 flex-none transition-colors
                              ${payMethod === opt.id ? 'border-roseGold bg-roseGold' : 'border-premium-black/20'}`} />
                            <div>
                              <p className="text-sm font-bold text-premium-black">{opt.label}</p>
                              <p className="text-[10px] text-premium-black/50">{opt.sub}</p>
                            </div>
                          </button>
                        ))}
                      </div>

                      {payMethod === 'card' && (
                        <div className="space-y-4 mb-8">
                          <input placeholder="Name on card" className="w-full border border-roseGold/20 bg-beige-light px-4 py-3 text-sm font-medium outline-none focus:ring-1 focus:ring-roseGold" />
                          <input placeholder="1234  5678  9012  3456" className="w-full border border-roseGold/20 bg-beige-light px-4 py-3 text-sm font-medium outline-none focus:ring-1 focus:ring-roseGold" />
                          <div className="grid grid-cols-2 gap-4">
                            <input placeholder="MM / YY" className="w-full border border-roseGold/20 bg-beige-light px-4 py-3 text-sm font-medium outline-none focus:ring-1 focus:ring-roseGold" />
                            <input placeholder="CVV" className="w-full border border-roseGold/20 bg-beige-light px-4 py-3 text-sm font-medium outline-none focus:ring-1 focus:ring-roseGold" />
                          </div>
                        </div>
                      )}

                      {payMethod === 'upi' && (
                        <div className="mb-8">
                          <input placeholder="yourname@upi" className="w-full border border-roseGold/20 bg-beige-light px-4 py-3 text-sm font-medium outline-none focus:ring-1 focus:ring-roseGold" />
                        </div>
                      )}

                      {payMethod === 'cod' && (
                        <div className="mb-8 p-4 bg-gold/10 border border-gold/20 text-xs font-medium text-premium-black/70">
                          Pay ₹{total} in cash when your order arrives at your doorstep.
                        </div>
                      )}

                      <div className="flex gap-4">
                        <button onClick={() => go(1)}
                          className="flex items-center gap-2 px-6 py-4 border border-roseGold/20 text-xs font-bold uppercase tracking-widest hover:bg-beige-light transition-colors">
                          <ArrowLeft size={14} /> Back
                        </button>
                        <button onClick={handlePay}
                          className="btn-gold flex-1 py-4 flex items-center justify-center gap-3 group">
                          <Shield size={16} />
                          <span>Place Order · ₹{total}</span>
                        </button>
                      </div>

                      <p className="text-[9px] text-center mt-5 text-premium-black/35 uppercase tracking-widest">
                        🔒 Secured by Razorpay · 256-bit SSL Encryption
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default ProductDetailPage;
