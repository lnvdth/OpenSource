import React from 'react';
import { ShoppingCart, PhoneCall, Sparkles, CheckCircle2 } from 'lucide-react';

interface CtaSectionProps {
  onBuyNow: () => void;
  onOpenConsult: () => void;
  onOpenAiConsult: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({
  onBuyNow,
  onOpenConsult,
  onOpenAiConsult,
}) => {
  return (
    <section className="py-16 relative overflow-hidden border-b border-slate-800/80">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-cyan-500/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <div className="max-w-4xl mx-auto space-y-6 bg-slate-900/80 backdrop-blur-2xl p-8 sm:p-12 rounded-3xl border border-slate-700/80 shadow-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-950/80 text-cyan-300 text-xs sm:text-sm font-semibold border border-blue-500/30 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Ưu đãi đặc biệt: Giảm 10% cho đơn hàng linh kiện đầu tiên</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Bạn đang tìm linh kiện điện tử chất lượng?
          </h2>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal">
            Đặt hàng ngay hôm nay để nhận linh kiện chính hãng 100%, bảo hành 1 đổi 1 và sự hỗ trợ tư vấn kỹ thuật sơ đồ mạch chuyên nghiệp từ đội ngũ kỹ sư.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={onBuyNow}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold text-lg rounded-2xl shadow-xl shadow-blue-600/30 border border-blue-400/30 transition-all duration-300 flex items-center justify-center gap-3 group active:scale-95 cursor-pointer"
            >
              <ShoppingCart className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
              <span>Mua ngay hôm nay</span>
            </button>

            <button
              onClick={onOpenConsult}
              className="w-full sm:w-auto px-7 py-4 bg-slate-800/90 hover:bg-slate-700 text-slate-100 font-bold text-base rounded-2xl border border-slate-700 backdrop-blur-md transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-95 shadow-lg"
            >
              <PhoneCall className="w-4 h-4 text-cyan-400" />
              <span>Liên hệ tư vấn kỹ thuật</span>
            </button>
          </div>

          {/* Micro Guarantee Badges */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-slate-300 font-medium border-t border-slate-800">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Đóng gói túi anti-static ESD
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Giao toàn quốc 1-3 ngày
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Đổi trả trong 7 ngày
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};
