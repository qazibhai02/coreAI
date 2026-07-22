import React from 'react';
import { ShoppingBag, Search, Bot, Package, HelpCircle, Ticket, Settings, BarChart2, ShieldCheck, Sparkles, Navigation } from 'lucide-react';
import { PageId } from '../types';

interface NavbarProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  cartCount: number;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  openAgentWidget: () => void;
  isAgentActive: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  setCurrentPage,
  cartCount,
  searchQuery,
  setSearchQuery,
  openAgentWidget,
  isAgentActive
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#050505]/95 backdrop-blur-xl border-b border-white/10 text-white">
      {/* Top Banner */}
      <div className="bg-[#0f0f0f] border-b border-white/10 px-4 py-2 text-xs font-mono flex items-center justify-between">
        <div className="flex items-center gap-3 mx-auto sm:mx-0">
          <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full border border-[#00FF94] text-[#00FF94] text-[10px] font-bold uppercase tracking-wider">
            Active / 24-7 Online
          </span>
          <span className="text-slate-300 font-bold uppercase tracking-wider">
            ALWAYS ASSIST AGENTS <span className="text-[#00FF94]">•</span> Live AI Support & Logistics
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-xs font-mono text-slate-400">
          <button onClick={() => setCurrentPage('faq')} className="hover:text-[#00FF94] transition-colors flex items-center gap-1 uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" /> FAQs
          </button>
          <span>/</span>
          <button onClick={() => setCurrentPage('returns')} className="hover:text-[#00FF94] transition-colors flex items-center gap-1 uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" /> Returns & Warranty
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => setCurrentPage('home')}
              className="flex items-center gap-3 group text-left focus:outline-none"
            >
              <div className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center font-black tracking-tighter text-lg shadow-lg group-hover:bg-[#00FF94] transition-colors">
                AI
              </div>
              <div>
                <div className="flex items-center gap-2 font-black text-xl tracking-wider text-white uppercase leading-none">
                  <span>CORE_AI</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full border border-[#00FF94] text-[#00FF94] font-mono font-bold tracking-widest">
                    v2.0
                  </span>
                </div>
                <p className="text-[10px] font-mono text-slate-400 tracking-widest uppercase mt-1">Autonomous Support Hub</p>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-2 text-xs font-black uppercase tracking-widest">
              <button
                onClick={() => setCurrentPage('shop')}
                className={`px-3.5 py-2 rounded-xl transition-all ${
                  currentPage === 'shop' || currentPage === 'home'
                    ? 'bg-white text-black font-extrabold shadow-md'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                Catalog
              </button>
              <button
                onClick={() => setCurrentPage('orders')}
                className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
                  currentPage === 'orders'
                    ? 'bg-white text-black font-extrabold shadow-md'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Package className="w-4 h-4 text-[#00FF94]" />
                <span>Orders</span>
              </button>
              <button
                onClick={() => setCurrentPage('faq')}
                className={`px-3.5 py-2 rounded-xl transition-all ${
                  currentPage === 'faq'
                    ? 'bg-white text-black font-extrabold shadow-md'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                FAQs
              </button>
              <button
                onClick={() => setCurrentPage('tickets')}
                className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
                  currentPage === 'tickets'
                    ? 'bg-white text-black font-extrabold shadow-md'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Ticket className="w-4 h-4 text-amber-400" />
                <span>Tickets</span>
              </button>
            </nav>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md hidden lg:block relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="SEARCH CATALOG, ORDERS, OR ASK AI..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setCurrentPage('shop');
                }
              }}
              className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/15 rounded-xl text-xs font-mono text-white placeholder-slate-500 uppercase tracking-wider focus:outline-none focus:border-[#00FF94] focus:ring-1 focus:ring-[#00FF94] transition-all"
            />
          </div>

          {/* Action Tools & Cart */}
          <div className="flex items-center gap-3">
            {/* AI Assistant Quick Trigger */}
            <button
              onClick={openAgentWidget}
              className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#00FF94] text-black font-black text-xs uppercase tracking-wider shadow-lg shadow-[#00FF94]/20 hover:bg-emerald-300 transition-all active:scale-95"
            >
              <Bot className="w-4 h-4 text-black" />
              <span className="hidden sm:inline">Ask AI Agent</span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-black"></span>
              </span>
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setCurrentPage('cart')}
              className={`relative p-2.5 rounded-xl border transition-all ${
                currentPage === 'cart'
                  ? 'bg-white text-black border-white'
                  : 'bg-white/5 border-white/15 text-slate-200 hover:border-white'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#00FF94] text-black font-mono font-black text-[11px] w-5 h-5 rounded-full flex items-center justify-center shadow-md border border-black">
                  {cartCount}
                </span>
              )}
            </button>

            <div className="h-6 w-px bg-white/10 mx-1 hidden sm:block"></div>

            <button
              onClick={() => setCurrentPage('admin-settings')}
              title="Agent Studio Settings"
              className={`p-2.5 rounded-xl border transition-all ${
                currentPage === 'admin-settings'
                  ? 'bg-white text-black border-white'
                  : 'bg-white/5 border-white/15 text-slate-400 hover:text-white hover:border-white/30'
              }`}
            >
              <Settings className="w-4 h-4" />
            </button>

            <button
              onClick={() => setCurrentPage('analytics')}
              title="Agent Performance & Analytics"
              className={`p-2.5 rounded-xl border transition-all ${
                currentPage === 'analytics'
                  ? 'bg-white text-black border-white'
                  : 'bg-white/5 border-white/15 text-slate-400 hover:text-white hover:border-white/30'
              }`}
            >
              <BarChart2 className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
