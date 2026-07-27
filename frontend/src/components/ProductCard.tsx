"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Star } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/store/slices/cartSlice';

interface Product {
  _id: string;
  title: string;
  price: number;
  discount: number;
  rating: number;
  category: string;
  images: string[];
}

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const dispatch = useDispatch();
  const discountedPrice = product.price * (1 - product.discount / 100);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // prevent link navigation
    dispatch(addToCart({
      _id: product._id,
      title: product.title,
      price: discountedPrice,
      qty: 1,
      image: product.images[0],
    }));
  };

  return (
    <Link href={`/catalog/${product._id}`} className="block group cursor-pointer">
      {/* Image Container — fixed aspect ratio, image fills correctly */}
      <div className="relative w-full overflow-hidden bg-beige-light mb-4 shadow-sm border border-premium-black/5 group-hover:shadow-lg transition-all duration-300" style={{ paddingBottom: '133%' /* 3:4 ratio */ }}>
        <Image
          src={product.images[0]}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        {/* Discount Badge */}
        {product.discount > 0 && (
          <div className="absolute top-3 left-3 bg-roseGold text-white text-[9px] uppercase tracking-widest px-2 py-1 z-10 font-bold">
            {product.discount}% OFF
          </div>
        )}
        {/* Add to Cart Overlay */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
          <button
            onClick={handleAddToCart}
            className="w-full bg-premium-black text-gold text-[10px] uppercase tracking-widest font-bold py-3 flex items-center justify-center gap-2 hover:bg-roseGold hover:text-white transition-colors duration-200"
          >
            <ShoppingCart size={14} />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="text-center space-y-1.5 px-1">
        <p className="text-[9px] uppercase tracking-widest text-premium-black/40 font-bold">{product.category}</p>
        <h3 className="font-elegant text-base text-premium-black group-hover:text-roseGold transition-colors leading-snug">{product.title}</h3>

        {/* Ratings */}
        <div className="flex items-center justify-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={11}
              fill={i < Math.round(product.rating) ? 'currentColor' : 'none'}
              className={i < Math.round(product.rating) ? 'text-gold' : 'text-premium-black/20'}
            />
          ))}
          <span className="text-[10px] text-premium-black/40 ml-1 font-medium">{product.rating}</span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-center gap-2">
          <p className="text-sm font-semibold text-premium-black">₹{Math.round(discountedPrice).toLocaleString()}</p>
          {product.discount > 0 && (
            <p className="text-xs text-premium-black/35 line-through">₹{product.price.toLocaleString()}</p>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;