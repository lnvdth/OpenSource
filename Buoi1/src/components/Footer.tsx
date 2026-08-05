import React from 'react';
import { Phone, Mail, MapPin, ShieldCheck, Truck, Facebook, MessageCircle, Github, Globe, ArrowUp, Zap } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenPolicy: (type: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenPolicy }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Intro */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/20 border border-blue-400/30">
                <Zap className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="font-extrabold text-2xl text-white tracking-tight">
                Linh Kiện <span className="text-cyan-400">Điện Tử</span>
              </span>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Hệ thống chuyên phân phối linh kiện điện tử, bo mạch Arduino, ESP32, Raspberry Pi, cảm biến, IC và nguồn chính hãng. Đồng hành cùng học sinh, sinh viên và nhà phát triển IoT Việt Nam.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 hover:bg-blue-600 hover:border-blue-500 text-slate-400 hover:text-white flex items-center justify-center transition-all shadow-md"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://zalo.me"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 hover:bg-blue-500 hover:border-blue-400 text-slate-400 hover:text-white flex items-center justify-center transition-all shadow-md"
                title="Zalo Kỹ Thuật"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:border-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-all shadow-md"
                title="GitHub Code Sample"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-base">Liên Kết Nhanh</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onNavigate('hero')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  Trang chủ
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('products')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  Sản phẩm nổi bật
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('categories')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  Danh mục linh kiện
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('why-us')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  Giới thiệu cửa hàng
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('reviews')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  Đánh giá khách hàng
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Customer Policies */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-base">Chính Sách Khách Hàng</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onOpenPolicy('warranty')} className="hover:text-cyan-400 transition-colors flex items-center gap-1.5 cursor-pointer">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Chính sách bảo hành</span>
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPolicy('shipping')} className="hover:text-cyan-400 transition-colors flex items-center gap-1.5 cursor-pointer">
                  <Truck className="w-4 h-4 text-cyan-400" />
                  <span>Chính sách vận chuyển</span>
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPolicy('return')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  Đổi trả trong 7 ngày
                </button>
              </li>
              <li>
                <button onClick={() => onOpenPolicy('privacy')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  Bảo mật thông tin
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Information */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-base">Thông Tin Liên Hệ</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-white">Hotline / Zalo:</p>
                  <p className="text-cyan-400 font-mono font-semibold">0988 123 456</p>
                  <p className="text-xs text-slate-400">024 7777 8888 (Tổng đài)</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-white">Email Kỹ Thuật:</p>
                  <p className="text-slate-300">hotro@linhkiendientu.vn</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-white">Địa Chỉ Showroom:</p>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    123 Điện Biên Phủ, Phường 15, Quận Bình Thạnh, TP. Hồ Chí Minh
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Copyright & Scroll Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="text-center sm:text-left">
            Bản quyền © 2026 <strong className="text-slate-300">Linh Kiện Điện Tử Official</strong>. Tất cả các quyền được bảo lưu.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-300 hover:text-white bg-slate-900 border border-slate-800 hover:bg-blue-600 hover:border-blue-500 px-3 py-1.5 rounded-xl transition-all cursor-pointer shadow-md"
          >
            <span>Về đầu trang</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
