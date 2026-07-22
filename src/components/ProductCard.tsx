import React from 'react';
import { Star, ShoppingCart, MessageSquare, Check, Sparkles } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  onSelectProduct: (p: Product) => void;
  onAskAIAboutProduct: (p: Product) => void;
  isAddedToCart?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onSelectProduct,
  onAskAIAboutProduct,
  isAddedToCart
}) => {
  return (
    <div className="group bg-[#0c0c0c] rounded-2xl border border-white/10 hover:border-[#00FF94]/60 shadow-xl transition-all duration-300 flex flex-col overflow-hidden relative">
      {/* Best Seller Tag */}
      {product.isBestSeller && (
        <div className="absolute top-3 left-3 z-10 bg-[#00FF94] text-black font-black text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full shadow-lg flex items-center gap-1 border border-black">
          <Sparkles className="w-3 h-3 fill-black text-black" />
          <span>Top Choice</span>
        </div>
      )}

      {/* Product Image */}
      <div 
        onClick={() => onSelectProduct(product)}
        className="relative h-48 sm:h-52 bg-[#050505] overflow-hidden cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-transparent to-transparent opacity-80" />
        
        {/* Category Badge */}
        <span className="absolute bottom-3 left-3 text-[10px] font-mono font-bold text-slate-200 bg-[#000000]/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 uppercase tracking-widest">
          {product.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Rating */}
          <div className="flex items-center gap-1.5 text-amber-400 text-xs font-mono font-bold mb-2">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span>{product.rating}</span>
            <span className="text-slate-500">({product.reviewCount})</span>
            {product.inStock ? (
              <span className="ml-auto text-[10px] text-[#00FF94] font-mono font-bold bg-[#00FF94]/10 border border-[#00FF94]/30 px-2 py-0.5 rounded-full uppercase tracking-wider">
                STOCK: {product.stockCount}
              </span>
            ) : (
              <span className="ml-auto text-[10px] text-rose-400 font-mono font-bold bg-rose-500/10 border border-rose-500/30 px-2 py-0.5 rounded-full uppercase tracking-wider">
                SOLD OUT
              </span>
            )}
          </div>

          {/* Title */}
          <h3 
            onClick={() => onSelectProduct(product)}
            className="text-white font-black text-base leading-tight uppercase tracking-tight cursor-pointer hover:text-[#00FF94] transition-colors mb-2 line-clamp-2"
          >
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div>
          {/* Price */}
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-2xl font-black font-mono text-white tracking-tight">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-xs font-mono text-slate-500 line-through">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/10">
            <button
              onClick={() => onAddToCart(product)}
              disabled={!product.inStock}
              className={`w-full py-2.5 px-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all ${
                isAddedToCart
                  ? 'bg-[#00FF94] text-black shadow-lg shadow-[#00FF94]/20'
                  : 'bg-white hover:bg-[#00FF94] text-black shadow-md active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed'
              }`}
            >
              {isAddedToCart ? (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>Add Cart</span>
                </>
              )}
            </button>

            <button
              onClick={() => onAskAIAboutProduct(product)}
              className="w-full py-2.5 px-3 rounded-xl text-xs font-black uppercase tracking-wider bg-white/5 hover:bg-white/15 text-white border border-white/15 flex items-center justify-center gap-1.5 transition-all active:scale-95 hover:border-[#00FF94]"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#00FF94]" />
              <span>Ask AI</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
