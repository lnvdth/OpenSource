import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X, Bot, ShieldCheck, PhoneCall, ChevronRight, Zap } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenAiConsult: () => void;
  onOpenContact: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenAiConsult,
  onOpenContact,
  activeSection,
  onNavigate,
  searchQuery,
  onSearchChange,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Trang chủ' },
    { id: 'products', label: 'Sản phẩm' },
    { id: 'categories', label: 'Danh mục' },
    { id: 'why-us', label: 'Giới thiệu' },
    { id: 'reviews', label: 'Đánh giá' },
    { id: 'contact', label: 'Liên hệ' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#090d16]/85 backdrop-blur-2xl border-b border-slate-800/80 transition-all duration-300">
      {/* Top Banner - Sleek Dark Neon accent */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border-b border-slate-800/50 text-slate-300 text-xs sm:text-sm py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 text-center sm:text-left">
          <div className="flex items-center gap-2 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Cam kết 100% linh kiện chính hãng – Kiểm tra QC test kỹ lưỡng trước khi đóng gói</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-slate-400">
            <span className="flex items-center gap-1">
              <PhoneCall className="w-3.5 h-3.5 text-blue-400" /> Hotline: <strong className="text-white">0988 123 456</strong>
            </span>
            <span className="text-slate-700">|</span>
            <span className="text-cyan-400 font-medium">Giao hỏa tốc 2H toàn quốc</span>
          </div>
        </div>
      </div>

      {/* Main Glass Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo */}
          <button 
            onClick={() => handleNavClick('hero')}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/25 group-hover:scale-105 group-hover:shadow-blue-500/40 transition-all duration-300 border border-blue-400/30">
              <Zap className="w-5 h-5 text-white fill-white" />
            </div>
            <div>
              <div className="font-extrabold text-xl text-white tracking-tight flex items-center gap-1 group-hover:text-blue-400 transition-colors">
                Linh Kiện <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Điện Tử</span>
              </div>
              <p className="text-[10px] text-blue-400/80 tracking-widest uppercase font-mono font-bold">ElectroTech Glass Edition</p>
            </div>
          </button>

          {/* Search Bar (Desktop) */}
          <div className="hidden lg:flex flex-1 max-w-md mx-4 relative">
            <input
              type="text"
              placeholder="Tìm kiếm Arduino, ESP32, Cảm biến, IC..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-900/80 border border-slate-700/70 rounded-full text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/80 focus:border-blue-500 focus:bg-slate-900 transition-all shadow-inner"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            {searchQuery && (
              <button 
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs font-bold"
              >
                ✕
              </button>
            )}
          </div>

          {/* Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeSection === item.id
                    ? 'text-cyan-400 bg-blue-950/60 border border-blue-500/30 shadow-sm shadow-blue-500/10 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Toggle (Mobile/Tablet) */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="lg:hidden p-2 text-slate-300 hover:text-white hover:bg-slate-800/80 rounded-xl transition-colors"
              title="Tìm kiếm"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* AI Advisor Button */}
            <button
              onClick={onOpenAiConsult}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 bg-emerald-950/50 text-emerald-300 hover:bg-emerald-900/60 border border-emerald-500/40 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-lg shadow-emerald-950/50 group"
              title="Tư vấn sơ đồ mạch AI"
            >
              <Bot className="w-4 h-4 text-emerald-400 animate-pulse group-hover:rotate-12 transition-transform" />
              <span className="bg-gradient-to-r from-emerald-300 to-teal-200 bg-clip-text text-transparent">Tư vấn AI</span>
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 bg-blue-950/50 hover:bg-blue-900/60 border border-blue-500/30 text-blue-300 rounded-xl transition-all font-medium flex items-center gap-2 group shadow-lg shadow-blue-950/50"
              aria-label="Giỏ hàng"
            >
              <ShoppingBag className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline text-xs font-bold text-slate-200">Giỏ hàng</span>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md shadow-cyan-500/30 animate-bounce">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </button>

            {/* CTA Button "Mua ngay" */}
            <button
              onClick={() => handleNavClick('products')}
              className="hidden xl:flex items-center gap-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 hover:from-blue-500 hover:to-indigo-500 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-lg shadow-blue-600/30 border border-blue-400/30 active:scale-95"
            >
              <span>Mua ngay</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Search Bar Collapsible (Mobile) */}
        {isSearchOpen && (
          <div className="lg:hidden pb-4 pt-1 border-t border-slate-800">
            <div className="relative">
              <input
                type="text"
                placeholder="Tìm sản phẩm (VD: Arduino, ESP32...)"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-800/80 bg-slate-950/95 backdrop-blur-2xl space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-base font-medium transition-colors ${
                  activeSection === item.id
                    ? 'text-cyan-400 bg-blue-950/60 font-semibold border border-blue-500/30'
                    : 'text-slate-300 hover:bg-slate-800/60'
                }`}
              >
                {item.label}
              </button>
            ))}
            
            <div className="pt-2 flex flex-col gap-2 px-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAiConsult();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-emerald-950/70 text-emerald-300 font-semibold text-sm rounded-xl border border-emerald-500/40"
              >
                <Bot className="w-4 h-4 text-emerald-400" />
                <span>Trợ Lý Kỹ Thuật AI Sơ Đồ Mạch</span>
              </button>
              <button
                onClick={() => handleNavClick('products')}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-sm rounded-xl shadow-lg shadow-blue-600/30 text-center"
              >
                Mua Ngay
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

