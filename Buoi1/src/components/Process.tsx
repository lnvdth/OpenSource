import React from 'react';
import { Search, ShoppingBag, CreditCard, PackageCheck, ArrowRight } from 'lucide-react';

export const Process: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Chọn sản phẩm',
      desc: 'Tìm kiếm & chọn đúng mã linh kiện điện tử bạn cần trong hệ thống 5.000+ mã hàng chính hãng.',
      icon: <Search className="w-6 h-6 text-cyan-400" />
    },
    {
      number: '02',
      title: 'Thêm vào giỏ',
      desc: 'Tùy chỉnh số lượng, kiểm tra bảng thông số điện áp & cấu hình chân cắm tương thích.',
      icon: <ShoppingBag className="w-6 h-6 text-cyan-400" />
    },
    {
      number: '03',
      title: 'Thanh toán',
      desc: 'Chọn hình thức thanh toán COD khi nhận hàng hoặc chuyển khoản ngân hàng / ví điện tử ZaloPay / MoMo.',
      icon: <CreditCard className="w-6 h-6 text-cyan-400" />
    },
    {
      number: '04',
      title: 'Nhận hàng',
      desc: 'Đơn hàng được đóng gói bọt khí & niêm phong chống tĩnh điện, kiểm tra hàng trước khi nhận.',
      icon: <PackageCheck className="w-6 h-6 text-cyan-400" />
    }
  ];

  return (
    <section id="process" className="py-20 relative border-b border-slate-800/80 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 bg-blue-950/70 px-3.5 py-1.5 rounded-full border border-blue-500/30 shadow-md">
            Đơn Giản & Tiện Lợi
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
            Quy Trình Mua Hàng 4 Bước
          </h2>
          <p className="text-slate-400 text-base mt-2">
            Trải nghiệm đặt hàng linh kiện điện tử nhanh chóng, minh bạch và an toàn tuyệt đối
          </p>
        </div>

        {/* 4 Steps Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="bg-slate-900/60 backdrop-blur-xl p-6 rounded-3xl border border-slate-800/80 hover:border-blue-500/50 hover:bg-slate-800/70 transition-all duration-300 relative group flex flex-col justify-between shadow-xl hover:-translate-y-1.5"
            >
              <div>
                {/* Step Top Header */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-3xl font-black font-mono text-cyan-400 opacity-80 group-hover:text-cyan-300 transition-colors">
                    {step.number}
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-blue-950/80 border border-blue-500/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-cyan-500 transition-all">
                    {React.cloneElement(step.icon, { className: 'w-6 h-6 text-cyan-400 group-hover:text-white transition-colors' })}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {step.title}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {step.desc}
                </p>
              </div>

              {/* Connecting Arrow for Desktop */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 -translate-y-1/2 z-20 pointer-events-none">
                  <ArrowRight className="w-6 h-6 text-blue-500/40" />
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
