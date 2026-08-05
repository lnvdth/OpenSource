import React, { useState } from 'react';
import { X, Bot, Send, Sparkles, Cpu, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';

interface AiConsultModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCartByNames?: (names: string[]) => void;
}

export const AiConsultModal: React.FC<AiConsultModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);

  if (!isOpen) return null;

  const sampleQuestions = [
    'Mạch ESP32 đo nhiệt độ độ ẩm gửi Zalo/Web cần những linh kiện nào?',
    'Dự án cảnh báo báo cháy tự động bằng Arduino Uno R3?',
    'Cách chọn module hạ áp DC-DC từ nguồn tổ ong 12V xuống 5V an toàn?'
  ];

  const handleConsult = async (queryText?: string) => {
    const q = queryText || prompt;
    if (!q.trim()) return;

    setLoading(true);
    setResponse(null);

    try {
      const res = await fetch('/api/ai-consult', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: q }),
      });

      const data = await res.json();
      setResponse(data.reply || 'Cảm ơn bạn! Đã nhận được yêu cầu tư vấn.');
    } catch (err) {
      setResponse('Hệ thống hỗ trợ kỹ thuật sẵn sàng giải đáp trực tiếp qua Zalo/Hotline: 0988.123.456!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div 
        className="relative bg-slate-900/95 backdrop-blur-2xl text-slate-100 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-800 animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 border-b border-emerald-500/30 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 backdrop-blur-md flex items-center justify-center text-emerald-400 shadow-md">
              <Bot className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-bold">Trợ Lý AI Tư Vấn Sơ Đồ Mạch</h2>
              <p className="text-xs text-emerald-300">Gợi ý danh mục linh kiện & thông số điện áp tự động</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          
          {/* Sample prompts */}
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
              💡 Gợi ý ý tưởng dự án phổ biến:
            </span>
            <div className="flex flex-wrap gap-2">
              {sampleQuestions.map((sq, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setPrompt(sq);
                    handleConsult(sq);
                  }}
                  className="text-xs bg-slate-950/80 hover:bg-slate-800 text-emerald-300 border border-emerald-500/30 px-3 py-1.5 rounded-xl transition-colors text-left font-medium cursor-pointer"
                >
                  {sq}
                </button>
              ))}
            </div>
          </div>

          {/* Input Box */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-300">
              Nhập ý tưởng hoặc yêu cầu mạch của bạn:
            </label>
            <div className="flex gap-2">
              <textarea
                rows={2}
                placeholder="Ví dụ: Cần mua linh kiện gì cho mạch điều khiển động cơ bước bằng ESP32 qua ứng dụng điện thoại?"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="flex-1 p-3 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-400 focus:outline-none"
              />
              <button
                onClick={() => handleConsult()}
                disabled={loading || !prompt.trim()}
                className="px-5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-600/20 border border-emerald-400/30 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                <span className="hidden sm:inline">Tư vấn ngay</span>
              </button>
            </div>
          </div>

          {/* Response Box */}
          {loading && (
            <div className="p-6 bg-emerald-950/40 rounded-2xl border border-emerald-500/30 text-center space-y-2">
              <Loader2 className="w-8 h-8 text-emerald-400 animate-spin mx-auto" />
              <p className="text-xs font-bold text-emerald-300">
                Đang phân tích sơ đồ mạch & lập danh sách linh kiện tối ưu...
              </p>
            </div>
          )}

          {response && !loading && (
            <div className="p-5 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 border-b border-slate-800 pb-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>Gợi ý tư vấn kỹ thuật:</span>
              </div>

              <div className="text-xs text-slate-200 leading-relaxed whitespace-pre-line font-mono">
                {response}
              </div>

              <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Đã kiểm tra tương thích linh kiện
                </span>
                <button
                  onClick={onClose}
                  className="text-cyan-400 hover:underline font-bold cursor-pointer"
                >
                  Đóng & Chọn mua linh kiện ➔
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
