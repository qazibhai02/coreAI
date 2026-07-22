import React, { useState } from 'react';
import { 
  Sparkles, Search, SlidersHorizontal, ShoppingCart, Trash2, ArrowRight, 
  CheckCircle2, ShieldCheck, Truck, RefreshCw, HelpCircle, Ticket, 
  Settings, BarChart2, Star, Plus, MessageSquare, Bot, QrCode, Tag 
} from 'lucide-react';
import { PageId, Product, Order, CartItem, FAQItem, SupportTicket, AgentSettings } from '../types';
import { ProductCard } from './ProductCard';
import { OrderTrackingCard } from './OrderTrackingCard';

interface StoreFrontProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  products: Product[];
  orders: Order[];
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  faqs: FAQItem[];
  tickets: SupportTicket[];
  selectedProduct: Product | null;
  setSelectedProduct: (p: Product | null) => void;
  onAddToCart: (p: Product) => void;
  onAskAIAboutProduct: (p: Product) => void;
  onGenerateReturnLabel: (orderId: string) => void;
  onOpenTicketModal: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  appliedDiscount: { code: string; percent: number } | null;
  setAppliedDiscount: (d: { code: string; percent: number } | null) => void;
  agentSettings: AgentSettings;
  setAgentSettings: React.Dispatch<React.SetStateAction<AgentSettings>>;
  onOpenAgentWidget: () => void;
  onAskAIAgent: (query: string) => void;
}

export const StoreFront: React.FC<StoreFrontProps> = ({
  currentPage,
  setCurrentPage,
  products,
  orders,
  cart,
  setCart,
  faqs,
  tickets,
  selectedProduct,
  setSelectedProduct,
  onAddToCart,
  onAskAIAboutProduct,
  onGenerateReturnLabel,
  onOpenTicketModal,
  searchQuery,
  setSearchQuery,
  appliedDiscount,
  setAppliedDiscount,
  agentSettings,
  setAgentSettings,
  onOpenAgentWidget,
  onAskAIAgent
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(300);
  const [couponInput, setCouponInput] = useState('');
  const [couponMessage, setCouponMessage] = useState<string | null>(null);
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);

  // Filter products
  const filteredProducts = products.filter(p => {
    const matchesSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesPrice = p.price <= maxPrice;
    return matchesSearch && matchesCat && matchesPrice;
  });

  // Cart Calculations
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = appliedDiscount ? (subtotal * appliedDiscount.percent) / 100 : 0;
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 4.99;
  const total = Math.max(0, subtotal - discountAmount + shipping);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (code === 'WELCOME15') {
      setAppliedDiscount({ code: 'WELCOME15', percent: 15 });
      setCouponMessage('✅ 15% Promo Code WELCOME15 Applied!');
    } else if (code === 'SAVE20') {
      setAppliedDiscount({ code: 'SAVE20', percent: 20 });
      setCouponMessage('✅ VIP 20% Promo Code SAVE20 Applied!');
    } else {
      setCouponMessage('❌ Invalid code. Ask AI Support for active coupons!');
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const newOrderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderSuccess(`Order ${newOrderId} placed successfully! Tracking update emailed.`);
    setCart([]);
    setTimeout(() => {
      setCurrentPage('orders');
      setOrderSuccess(null);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#050505] bg-grid-pattern text-white pb-24 relative">
      
      {/* SHOP / HOME VIEW */}
      {(currentPage === 'home' || currentPage === 'shop') && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
          
          {/* Hero Spotlight Header */}
          <div className="relative overflow-hidden rounded-3xl bg-[#0c0c0c] border border-white/15 p-8 sm:p-12 shadow-2xl">
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-6 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black border border-[#00FF94] text-[#00FF94] text-[10px] font-mono font-bold uppercase tracking-widest">
                  <span className="w-2 h-2 rounded-full bg-[#00FF94] animate-ping" />
                  <span>CORE_AI SYSTEM ONLINE v2.0</span>
                </div>

                <h1 className="text-5xl sm:text-7xl font-black tracking-tighter uppercase leading-[0.85]">
                  ALWAYS <br />
                  <span className="text-stroke-white">ASSIST</span> <br />
                  AGENTS
                </h1>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-normal max-w-lg">
                  Your intelligent bridge between complex inventory and satisfied customers. Instant answers, live tracking, seamless returns, 24/7 reliability.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={onOpenAgentWidget}
                    className="px-6 py-3.5 rounded-xl bg-[#00FF94] text-black font-black text-xs uppercase tracking-widest shadow-xl shadow-[#00FF94]/20 hover:bg-emerald-300 flex items-center gap-2 transition-all active:scale-95"
                  >
                    <Bot className="w-4 h-4 text-black" />
                    <span>Launch AI Assistant</span>
                  </button>
                  <button
                    onClick={() => setCurrentPage('orders')}
                    className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 font-black text-xs uppercase tracking-widest flex items-center gap-2 transition-all"
                  >
                    <Truck className="w-4 h-4 text-[#00FF94]" />
                    <span>Track Shipment</span>
                  </button>
                </div>
              </div>

              {/* Stat Card Overlay / Teaser */}
              <div className="lg:w-80 bg-[#141414]/90 border border-white/15 rounded-2xl p-6 backdrop-blur-xl shadow-2xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Live Metric Dashboard</span>
                  <span className="w-2 h-2 rounded-full bg-[#00FF94]" />
                </div>
                <div className="grid grid-cols-2 gap-4 font-mono">
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest">RESOLUTION</p>
                    <p className="text-2xl font-black text-[#00FF94]">99.8%</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest">LATENCY</p>
                    <p className="text-2xl font-black text-white">0.2s</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest">THREADS</p>
                    <p className="text-2xl font-black text-white">1,402</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest">STATUS</p>
                    <p className="text-2xl font-black text-[#00FF94]">OPTIMAL</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Filters & Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0c0c0c] p-4 rounded-2xl border border-white/10">
            
            {/* Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1 md:pb-0">
              {['all', 'audio', 'wearables', 'accessories', 'home-tech', 'software'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#00FF94] text-black shadow-md'
                      : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cat === 'all' ? 'All Items' : cat.replace('-', ' ')}
                </button>
              ))}
            </div>

            {/* Price Cap Filter */}
            <div className="flex items-center gap-3 shrink-0 text-xs font-mono text-slate-400 uppercase tracking-wider">
              <SlidersHorizontal className="w-4 h-4 text-[#00FF94]" />
              <span>Max Price: <strong className="text-white">${maxPrice}</strong></span>
              <input
                type="range"
                min={30}
                max={300}
                step={10}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-28 accent-[#00FF94] cursor-pointer"
              />
            </div>

          </div>

          {/* Product Grid */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-black text-white uppercase tracking-wider flex items-center gap-2">
                <span>Inventory Catalog</span>
                <span className="text-xs font-mono text-[#00FF94]">({filteredProducts.length} ITEMS)</span>
              </h2>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-[#0c0c0c] border border-white/10 rounded-2xl p-12 text-center space-y-4">
                <Search className="w-10 h-10 text-slate-600 mx-auto" />
                <h3 className="text-base font-black text-white uppercase">No items match your query</h3>
                <p className="text-xs text-slate-400 font-mono">Try adjusting filters or ask CORE_AI to look up inventory.</p>
                <button
                  onClick={() => onAskAIAgent('Find top rated tech accessories in stock')}
                  className="px-5 py-2.5 bg-[#00FF94] text-black text-xs font-black uppercase tracking-wider rounded-xl shadow-md"
                >
                  Query AI Catalog Search
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={onAddToCart}
                    onSelectProduct={(p) => {
                      setSelectedProduct(p);
                      setCurrentPage('product-detail');
                    }}
                    onAskAIAboutProduct={onAskAIAboutProduct}
                    isAddedToCart={cart.some(i => i.product.id === product.id)}
                  />
                ))}
              </div>
            )}
          </div>

        </div>
      )}

      {/* PRODUCT DETAIL VIEW */}
      {currentPage === 'product-detail' && selectedProduct && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          <button
            onClick={() => setCurrentPage('shop')}
            className="text-xs font-mono font-bold text-slate-400 hover:text-[#00FF94] flex items-center gap-1 mb-2 uppercase tracking-widest"
          >
            ← Return to Catalog
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-[#0c0c0c] border border-white/15 rounded-3xl p-6 sm:p-10 shadow-2xl">
            {/* Image */}
            <div className="rounded-2xl overflow-hidden bg-[#050505] border border-white/10 h-80 sm:h-96">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Info */}
            <div className="space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-xs font-mono font-bold text-[#00FF94] uppercase tracking-widest bg-[#00FF94]/10 px-3 py-1 rounded-full border border-[#00FF94]/30">
                  {selectedProduct.category}
                </span>

                <h1 className="text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">{selectedProduct.name}</h1>

                <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span>{selectedProduct.rating} rating</span>
                  <span className="text-slate-500 font-normal">({selectedProduct.reviewCount} reviews)</span>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed">{selectedProduct.description}</p>

                {/* Features List */}
                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-200">System Specifications:</h4>
                  <ul className="space-y-2 text-xs text-slate-300">
                    {selectedProduct.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#00FF94] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-black font-mono text-white">${selectedProduct.price.toFixed(2)}</span>
                  {selectedProduct.originalPrice && (
                    <span className="text-sm font-mono text-slate-500 line-through">${selectedProduct.originalPrice.toFixed(2)}</span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => onAddToCart(selectedProduct)}
                    className="py-3.5 px-4 rounded-xl bg-[#00FF94] hover:bg-emerald-300 text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>
                  <button
                    onClick={() => onAskAIAboutProduct(selectedProduct)}
                    className="py-3.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-black text-xs uppercase tracking-wider border border-white/15 flex items-center justify-center gap-2"
                  >
                    <Bot className="w-4 h-4 text-[#00FF94]" />
                    <span>Ask AI Questions</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CART & CHECKOUT VIEW */}
      {currentPage === 'cart' && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          <h1 className="text-3xl font-black uppercase text-white flex items-center gap-3">
            <ShoppingCart className="w-7 h-7 text-[#00FF94]" />
            <span>Shopping Cart ({cart.length})</span>
          </h1>

          {orderSuccess && (
            <div className="p-4 rounded-2xl bg-[#00FF94]/20 border border-[#00FF94] text-[#00FF94] font-mono font-bold text-sm text-center uppercase tracking-wider">
              🎉 {orderSuccess}
            </div>
          )}

          {cart.length === 0 ? (
            <div className="bg-[#0c0c0c] border border-white/10 rounded-3xl p-12 text-center space-y-4">
              <ShoppingCart className="w-12 h-12 text-slate-600 mx-auto" />
              <h3 className="text-xl font-black text-white uppercase">Your Cart is Empty</h3>
              <p className="text-xs text-slate-400 font-mono">Explore catalog items or request promotional codes from CORE_AI.</p>
              <button
                onClick={() => setCurrentPage('shop')}
                className="px-6 py-3 bg-[#00FF94] text-black text-xs font-black uppercase tracking-wider rounded-xl shadow-lg"
              >
                Browse Catalog
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Cart List */}
              <div className="lg:col-span-2 space-y-4">
                {cart.map((item) => (
                  <div key={item.product.id} className="bg-[#0c0c0c] border border-white/10 rounded-2xl p-4 flex items-center justify-between gap-4">
                    <img src={item.product.image} alt={item.product.name} className="w-16 h-16 rounded-xl object-cover" referrerPolicy="no-referrer" />
                    <div className="flex-1 overflow-hidden">
                      <h4 className="font-black text-white text-sm uppercase truncate">{item.product.name}</h4>
                      <p className="text-xs font-mono text-slate-400">${item.product.price.toFixed(2)} each</p>
                    </div>
                    <div className="flex items-center gap-3 font-mono">
                      <span className="text-xs font-bold text-white">QTY: {item.quantity}</span>
                      <button
                        onClick={() => setCart(prev => prev.filter(i => i.product.id !== item.product.id))}
                        className="p-2 text-rose-400 hover:bg-white/10 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary Sidebar */}
              <div className="bg-[#0c0c0c] border border-white/10 rounded-3xl p-6 space-y-5 h-fit">
                <h3 className="font-black text-white text-lg uppercase tracking-wider border-b border-white/10 pb-3">Order Summary</h3>

                {/* Promo Coupon Form */}
                <form onSubmit={handleApplyCoupon} className="space-y-2">
                  <label className="text-xs font-mono text-slate-400 block uppercase">Promo Code</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="WELCOME15"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="flex-1 px-3 py-2 bg-white/5 border border-white/15 rounded-xl text-xs font-mono text-white uppercase focus:outline-none focus:border-[#00FF94]"
                    />
                    <button type="submit" className="px-4 py-2 bg-white text-black font-black text-xs uppercase tracking-wider rounded-xl">
                      Apply
                    </button>
                  </div>
                  {couponMessage && (
                    <p className="text-[11px] font-mono text-[#00FF94] mt-1">{couponMessage}</p>
                  )}
                  <p className="text-[11px] font-mono text-slate-500">Ask AI Agent "Apply WELCOME15" for 15% off!</p>
                </form>

                {/* Price Table */}
                <div className="space-y-2.5 text-xs font-mono border-t border-white/10 pt-4">
                  <div className="flex justify-between text-slate-400">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  {appliedDiscount && (
                    <div className="flex justify-between text-[#00FF94] font-bold">
                      <span>Discount ({appliedDiscount.code})</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-400">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? <strong className="text-[#00FF94]">FREE</strong> : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-base font-black text-white border-t border-white/10 pt-3">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full py-3.5 bg-[#00FF94] text-black font-black text-xs uppercase tracking-widest rounded-xl shadow-lg transition-all active:scale-95"
                >
                  Complete Order (${total.toFixed(2)})
                </button>
              </div>

            </div>
          )}
        </div>
      )}

      {/* ORDERS & TRACKING VIEW */}
      {currentPage === 'orders' && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-black uppercase text-white flex items-center gap-3">
              <Truck className="w-7 h-7 text-[#00FF94]" />
              <span>Logistics & Shipment Tracking</span>
            </h1>
            <button
              onClick={() => onAskAIAgent('Look up my recent order status')}
              className="px-4 py-2.5 bg-[#00FF94] text-black font-black text-xs uppercase tracking-wider rounded-xl shadow-md flex items-center gap-2"
            >
              <Bot className="w-4 h-4" />
              <span>Query AI Shipment Status</span>
            </button>
          </div>

          <div className="space-y-6">
            {orders.map((order) => (
              <OrderTrackingCard
                key={order.id}
                order={order}
                onGenerateReturnLabel={onGenerateReturnLabel}
                onAskAIAgent={onAskAIAgent}
              />
            ))}
          </div>
        </div>
      )}

      {/* RETURNS & WARRANTY VIEW */}
      {currentPage === 'returns' && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          <div className="bg-[#0c0c0c] border border-white/15 rounded-3xl p-6 sm:p-10 space-y-6">
            <div className="flex items-center gap-4">
              <ShieldCheck className="w-10 h-10 text-[#00FF94]" />
              <div>
                <h1 className="text-3xl font-black uppercase text-white">30-Day Automated Return RMA System</h1>
                <p className="text-xs font-mono text-slate-400">Instant QR Label Dispatch Powered by CORE_AI Agent</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs font-mono">
              <div className="bg-black p-5 rounded-2xl border border-white/10 space-y-1">
                <p className="font-bold text-white uppercase">1. Instant QR Code</p>
                <p className="text-slate-400 text-[11px]">No printer required. Scan code at carrier hub.</p>
              </div>
              <div className="bg-black p-5 rounded-2xl border border-white/10 space-y-1">
                <p className="font-bold text-white uppercase">2. Prepaid Express</p>
                <p className="text-slate-400 text-[11px]">Free prepaid return shipping label included.</p>
              </div>
              <div className="bg-black p-5 rounded-2xl border border-white/10 space-y-1">
                <p className="font-bold text-[#00FF94] uppercase">3. Instant Scan Refund</p>
                <p className="text-slate-400 text-[11px]">Automated credit issued upon initial drop-off.</p>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-4">
              <h3 className="font-black uppercase text-white text-sm">Select Eligible Order for Return:</h3>
              {orders.map((ord) => (
                <div key={ord.id} className="bg-black p-5 rounded-2xl border border-white/10 flex items-center justify-between gap-4 font-mono">
                  <div>
                    <span className="font-black text-white text-base">{ord.id}</span>
                    <p className="text-xs text-slate-400">Delivered {ord.date} • Total ${ord.total.toFixed(2)}</p>
                  </div>
                  <button
                    onClick={() => onGenerateReturnLabel(ord.id)}
                    className="px-4 py-2.5 bg-[#00FF94] text-black font-black text-xs uppercase tracking-wider rounded-xl shadow-md flex items-center gap-2"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Generate RMA QR Label</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* FAQS VIEW */}
      {currentPage === 'faq' && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-black uppercase text-white">Frequently Asked Questions</h1>
            <p className="text-xs font-mono text-slate-400">Knowledge Base & AI Assisted Guidance</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.id} className="bg-[#0c0c0c] border border-white/10 rounded-2xl p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-[#00FF94] uppercase tracking-widest bg-[#00FF94]/10 border border-[#00FF94]/30 px-3 py-1 rounded-full">
                    {faq.category}
                  </span>
                  <button
                    onClick={() => onAskAIAgent(`Explain more about: ${faq.question}`)}
                    className="text-xs font-mono text-slate-400 hover:text-[#00FF94] flex items-center gap-1 uppercase tracking-wider"
                  >
                    <Bot className="w-3.5 h-3.5 text-[#00FF94]" /> Ask AI
                  </button>
                </div>
                <h3 className="font-black uppercase text-white text-base">{faq.question}</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TICKETS VIEW */}
      {currentPage === 'tickets' && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-black uppercase text-white flex items-center gap-3">
              <Ticket className="w-7 h-7 text-amber-400" />
              <span>Human Support Escalations</span>
            </h1>
            <button
              onClick={onOpenTicketModal}
              className="px-4 py-2.5 bg-amber-400 text-black font-black text-xs uppercase tracking-wider rounded-xl shadow-md flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Submit Priority Ticket</span>
            </button>
          </div>

          <div className="space-y-4 font-mono">
            {tickets.map((tck) => (
              <div key={tck.id} className="bg-[#0c0c0c] border border-white/10 rounded-2xl p-6 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <span className="font-black text-amber-400">{tck.id}</span>
                    <span className="bg-white/10 text-slate-300 px-2.5 py-1 rounded text-[11px] uppercase">{tck.category}</span>
                  </div>
                  <span className="bg-amber-400/20 text-amber-300 px-3 py-1 rounded-full font-bold uppercase text-[10px] tracking-wider">
                    {tck.status}
                  </span>
                </div>
                <h3 className="font-black text-white text-base uppercase">{tck.subject}</h3>
                <p className="text-xs text-slate-300 font-sans">{tck.message}</p>
                {tck.agentNotes && (
                  <div className="bg-black p-3 rounded-xl border border-white/10 text-[11px] text-[#00FF94]">
                    <strong>Manager Note:</strong> {tck.agentNotes}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* OWNER ADMIN SETTINGS VIEW */}
      {currentPage === 'admin-settings' && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          <div className="bg-[#0c0c0c] border border-white/15 rounded-3xl p-6 sm:p-10 space-y-6">
            <div className="flex items-center gap-4">
              <Settings className="w-8 h-8 text-[#00FF94]" />
              <div>
                <h1 className="text-3xl font-black uppercase text-white">CORE_AI Owner Studio</h1>
                <p className="text-xs font-mono text-slate-400">Configure System Prompts, Agent Identity & Behavior Rules</p>
              </div>
            </div>

            <div className="space-y-5 text-xs font-mono">
              <div>
                <label className="block text-slate-300 font-bold uppercase mb-2">Agent Public Identifier</label>
                <input
                  type="text"
                  value={agentSettings.agentName}
                  onChange={(e) => setAgentSettings(s => ({ ...s, agentName: e.target.value }))}
                  className="w-full px-4 py-3 bg-black border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#00FF94]"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-bold uppercase mb-2">Greeting Message</label>
                <textarea
                  rows={2}
                  value={agentSettings.welcomeMessage}
                  onChange={(e) => setAgentSettings(s => ({ ...s, welcomeMessage: e.target.value }))}
                  className="w-full px-4 py-3 bg-black border border-white/15 rounded-xl text-white focus:outline-none focus:border-[#00FF94]"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-bold uppercase mb-2">System Instructions (Gemini 3.6 Flash)</label>
                <textarea
                  rows={6}
                  value={agentSettings.systemPrompt}
                  onChange={(e) => setAgentSettings(s => ({ ...s, systemPrompt: e.target.value }))}
                  className="w-full px-4 py-3 bg-black border border-white/15 rounded-xl text-white text-[11px] focus:outline-none focus:border-[#00FF94]"
                />
              </div>

              <div className="p-4 bg-[#00FF94]/10 rounded-2xl border border-[#00FF94]/40 text-[#00FF94] text-xs font-bold uppercase tracking-wider">
                ✅ Settings automatically applied to live agent threads!
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ANALYTICS VIEW */}
      {currentPage === 'analytics' && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          <div className="flex items-center gap-4">
            <BarChart2 className="w-10 h-10 text-[#00FF94]" />
            <div>
              <h1 className="text-3xl font-black uppercase text-white">Agent Performance Telemetry</h1>
              <p className="text-xs font-mono text-slate-400">Real-time Metrics & Customer Resolution Rates</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 font-mono">
            <div className="bg-[#0c0c0c] border border-white/10 p-6 rounded-2xl space-y-2">
              <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-widest">CSAT Rating</span>
              <span className="text-3xl font-black text-[#00FF94]">98.6%</span>
              <p className="text-[10px] text-slate-500">1,420 Ratings</p>
            </div>

            <div className="bg-[#0c0c0c] border border-white/10 p-6 rounded-2xl space-y-2">
              <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-widest">Resolved Threads</span>
              <span className="text-3xl font-black text-white">3,892</span>
              <p className="text-[10px] text-slate-500">0% Human Fallback</p>
            </div>

            <div className="bg-[#0c0c0c] border border-white/10 p-6 rounded-2xl space-y-2">
              <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-widest">Avg Latency</span>
              <span className="text-3xl font-black text-[#00FF94]">0.20s</span>
              <p className="text-[10px] text-slate-500">Gemini 3.6 Flash</p>
            </div>

            <div className="bg-[#0c0c0c] border border-white/10 p-6 rounded-2xl space-y-2">
              <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-widest">RMA Labels</span>
              <span className="text-3xl font-black text-white">412</span>
              <p className="text-[10px] text-slate-500">Instant QR Codes</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
