import React from 'react';
import { ArrowRight, PhoneCall, CheckCircle2, Truck, ShieldCheck, Zap, Sparkles, Star } from 'lucide-react';

// Using the generated realistic 3D studio electronic components hero image
import heroImage from '../assets/images/hero_electronics_components_1785901457476.jpg';

interface HeroProps {
  onExploreProducts: () => void;
  onOpenConsult: () => void;
  onOpenAiConsult: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreProducts,
  onOpenConsult,
  onOpenAiConsult,
}) => {
  return (
    <section id="hero" className="relative pt-8 pb-16 lg:pt-14 lg:pb-24 overflow-hidden">
      {/* Background Tech Decorative Radial Lights */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-950/70 text-cyan-300 text-xs sm:text-sm font-semibold border border-blue-500/30 shadow-lg shadow-blue-950/50 backdrop-blur-md">
              <Zap className="w-4 h-4 text-cyan-400 fill-cyan-400 animate-pulse" />
              <span>Hệ thống phân phối linh kiện điện tử #1 Việt Nam</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight sm:leading-tight lg:leading-tight">
              Linh Kiện Điện Tử Chính Hãng –{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300">
                Giá Tốt
              </span>{' '}
              – Giao Hàng Toàn Quốc
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
              Cung cấp Arduino, ESP32, Raspberry Pi, cảm biến, module, IC, điện trở, tụ điện và hàng nghìn linh kiện điện tử chất lượng cao cho học tập, nghiên cứu và sản xuất.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onExploreProducts}
                className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-base rounded-2xl shadow-xl shadow-blue-600/30 border border-blue-400/30 transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer active:scale-95"
              >
                <span>Xem sản phẩm</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenConsult}
                className="w-full sm:w-auto px-6 py-3.5 bg-slate-900/80 hover:bg-slate-800 text-slate-200 font-semibold text-base rounded-2xl border border-slate-700/80 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg backdrop-blur-md cursor-pointer active:scale-95"
              >
                <PhoneCall className="w-4 h-4 text-cyan-400" />
                <span>Liên hệ tư vấn</span>
              </button>
            </div>

            {/* Quick AI Advisor Hint */}
            <div className="pt-2">
              <button
                onClick={onOpenAiConsult}
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-emerald-300 font-medium bg-emerald-950/60 hover:bg-emerald-900/70 border border-emerald-500/40 px-4 py-2.5 rounded-xl transition-all shadow-lg backdrop-blur-md cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>Bạn muốn làm đồ án IoT? Thử ngay <strong className="text-emerald-200 underline underline-offset-2">Trợ Lý Kỹ Thuật AI</strong> tư vấn sơ đồ mạch miễn phí</span>
              </button>
            </div>

            {/* Quick Features Micro List */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-3 text-left">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-slate-300">100% Cam Kết Chính Hãng</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-cyan-400 shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-slate-300">Giao Hỏa Tốc 2H</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-indigo-400 shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-slate-300">Bảo Hành 1 Đổi 1</span>
              </div>
            </div>

          </div>

          {/* Right Column: High Quality Image & Glass Floating Badges */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Image Frame with Glass Ambient Border & Glow */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-700/80 bg-slate-900/80 backdrop-blur-xl group p-2">
                <img
                  src={heroImage}
                  alt="Linh kiện điện tử Arduino, ESP32, Raspberry Pi, cảm biến, module"
                  className="w-full h-auto object-cover rounded-2xl transform group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                
                {/* Glass Overlay Badge */}
                <div className="absolute bottom-5 left-5 right-5 bg-slate-950/80 backdrop-blur-2xl p-3.5 rounded-2xl border border-slate-700/80 shadow-2xl flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-white">Arduino • ESP32 • Raspberry Pi</p>
                    <p className="text-[11px] text-slate-400">Đầy đủ chứng nhận CO/CQ nhà sản xuất</p>
                  </div>
                  <span className="px-3 py-1 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-[11px] font-bold rounded-xl shadow-lg shadow-emerald-500/20">
                    Sẵn Hàng
                  </span>
                </div>
              </div>

              {/* Floating Glass Badge 1: Top Right */}
              <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 bg-slate-900/90 backdrop-blur-2xl p-3.5 rounded-2xl shadow-2xl border border-slate-700/80 flex items-center gap-3 animate-bounce-slow">
                <div className="w-10 h-10 rounded-xl bg-blue-950/80 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Zap className="w-5 h-5 text-blue-400 fill-blue-400" />
                </div>
                <div className="text-left pr-2">
                  <p className="text-xs text-slate-400 font-medium">Kho Linh Kiện</p>
                  <p className="text-sm font-bold text-white">5.000+ Mã Hàng</p>
                </div>
              </div>

              {/* Floating Glass Badge 2: Bottom Left */}
              <div className="absolute -bottom-6 -left-4 sm:-bottom-6 sm:-left-6 bg-slate-900/90 backdrop-blur-2xl p-3.5 rounded-2xl shadow-2xl border border-slate-700/80 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-950/80 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                </div>
                <div className="text-left pr-2">
                  <p className="text-xs text-slate-400 font-medium">Khách Hàng Hài Lòng</p>
                  <p className="text-sm font-bold text-white">4.9 / 5.0 Rating</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
