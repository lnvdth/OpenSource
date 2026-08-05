import React, { useState } from 'react';
import { X, Phone, Mail, MapPin, Send, CheckCircle, Clock } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', note: '' });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div 
        className="relative bg-slate-900/95 backdrop-blur-2xl text-slate-100 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-800 animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700 rounded-full cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8">
          <div className="mb-6">
            <span className="text-xs font-bold uppercase text-cyan-400 bg-blue-950/80 px-3 py-1 rounded-full border border-blue-500/30">
              Hỗ Trợ Kỹ Thuật 24/7
            </span>
            <h2 className="text-2xl font-black text-white mt-3">
              Liên Hệ Tư Vấn Linh Kiện
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Đội ngũ kỹ sư điện tử sẽ phản hồi tư vấn sơ đồ mạch & báo giá trong 10 phút.
            </p>
          </div>

          {submitted ? (
            <div className="py-8 text-center space-y-3">
              <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
              <h3 className="font-bold text-white text-lg">Đã gửi yêu cầu thành công!</h3>
              <p className="text-xs text-slate-400">Cảm ơn bạn. Kỹ thuật viên sẽ liên hệ lại ngay lập tức.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Họ và tên *</label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: Trần Văn Nam"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Số điện thoại / Zalo *</label>
                <input
                  type="tel"
                  required
                  placeholder="0988 123 456"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Nội dung tư vấn / Đồ án cần hỗ trợ</label>
                <textarea
                  rows={3}
                  placeholder="Mô tả dự án hoặc linh kiện bạn đang cần tìm..."
                  value={formData.note}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400 focus:outline-none"
                />
              </div>

              <div className="bg-blue-950/60 p-3.5 rounded-xl border border-blue-500/30 text-[11px] text-cyan-300 space-y-1">
                <div className="flex items-center gap-1.5 font-bold">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Thời gian làm việc: 8h00 - 21h00 (Tất cả các ngày trong tuần)</span>
                </div>
                <p className="text-slate-300">Hotline hỗ trợ trực tiếp: <strong className="text-cyan-400 font-mono">0988 123 456</strong></p>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-blue-600/30 border border-blue-400/30 cursor-pointer flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                <Send className="w-4 h-4" />
                <span>Gửi Yêu Cầu Tư Vấn</span>
              </button>
            </form>
          )}

        </div>
      </div>
    </div>
  );
};
