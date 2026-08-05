import React from 'react';
import { ShieldCheck, Tag, Truck, Wrench, CheckCircle } from 'lucide-react';

export const WhyUs: React.FC = () => {
  const features = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-cyan-400" />,
      title: 'Chính Hãng 100%',
      desc: 'Tất cả bo mạch Arduino, ESP32, IC và cảm biến đều nhập từ nhà phân phối gốc, kiểm tra thông số kỹ thuật (QC) 100% trước khi xuất xưởng.',
      highlight: 'Tem niêm phong nhà sản xuất'
    },
    {
      icon: <Tag className="w-8 h-8 text-cyan-400" />,
      title: 'Giá Cạnh Tranh',
      desc: 'Tối ưu chi phí nhập trực tiếp số lượng lớn, chiết khấu đặc biệt cho học sinh, sinh viên các trường đại học và xưởng sản xuất thiết bị.',
      highlight: 'Chiết khấu 10-15% cho sinh viên'
    },
    {
      icon: <Truck className="w-8 h-8 text-cyan-400" />,
      title: 'Giao Hàng Nhanh',
      desc: 'Đóng gói túi bọt khí & túi chống tĩnh điện cẩn thận. Giao hàng toàn quốc từ 1-3 ngày, giao hỏa tốc 2 giờ nội thành TP.HCM & Hà Nội.',
      highlight: 'Freeship đơn từ 500.000đ'
    },
    {
      icon: <Wrench className="w-8 h-8 text-cyan-400" />,
      title: 'Hỗ Trợ Kỹ Thuật',
      desc: 'Đội ngũ kỹ sư điện tử giàu kinh nghiệm sẵn sàng tư vấn sơ đồ nguyên lý mạch, cung cấp thư viện code mẫu Arduino/ESP32 hoàn toàn miễn phí.',
      highlight: 'Hỗ trợ 24/7 qua Zalo & Phone'
    }
  ];

  return (
    <section id="why-us" className="py-20 relative border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 bg-blue-950/70 px-3.5 py-1.5 rounded-full border border-blue-500/30 shadow-md">
            Ưu Thế Vượt Trội
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
            Lý Do Chọn Chúng Tôi
          </h2>
          <p className="text-slate-400 text-base mt-2">
            Đồng hành tin cậy của hơn 50.000 sinh viên, kỹ sư và nhà phát triển dự án IoT trên toàn quốc
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-slate-900/60 backdrop-blur-xl p-8 rounded-3xl border border-slate-800/80 hover:border-blue-500/50 hover:bg-slate-800/70 shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
            >
              <div>
                <div className="w-16 h-16 rounded-2xl bg-blue-950/80 border border-blue-500/30 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-cyan-500 transition-all duration-300">
                  {React.cloneElement(item.icon, {
                    className: 'w-8 h-8 text-cyan-400 group-hover:text-white transition-colors',
                  })}
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center gap-2 text-xs font-semibold text-emerald-400">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{item.highlight}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
