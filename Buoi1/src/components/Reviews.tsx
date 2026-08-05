import React from 'react';
import { REVIEWS } from '../data/products';
import { Star, Quote, ThumbsUp } from 'lucide-react';

export const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-20 relative border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 bg-blue-950/70 px-3.5 py-1.5 rounded-full border border-blue-500/30 shadow-md">
            Phản Hồi Thực Tế
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
            Đánh Giá Từ Khách Hàng
          </h2>
          <p className="text-slate-400 text-base mt-2">
            Xem cộng đồng Maker, Sinh viên và Kỹ sư nói gì về sản phẩm & dịch vụ của chúng tôi
          </p>
        </div>

        {/* 3 Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-slate-900/60 backdrop-blur-xl p-8 rounded-3xl border border-slate-800/80 shadow-xl hover:shadow-2xl hover:border-blue-500/50 hover:bg-slate-800/70 transition-all duration-300 flex flex-col justify-between relative group hover:-translate-y-1.5"
            >
              <Quote className="w-10 h-10 text-slate-700 absolute top-6 right-6 opacity-60 group-hover:text-cyan-400 transition-colors" />

              <div>
                {/* Star Rating ⭐⭐⭐⭐⭐ */}
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400" />
                  ))}
                </div>

                {/* Comment Content */}
                <p className="text-slate-200 text-sm leading-relaxed italic mb-6">
                  "{review.comment}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-slate-700 shadow-md"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-bold text-white text-base">{review.name}</h4>
                    <p className="text-xs text-cyan-400 font-medium">{review.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[11px] text-slate-400 font-mono">
                  <ThumbsUp className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Đã mua hàng</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
