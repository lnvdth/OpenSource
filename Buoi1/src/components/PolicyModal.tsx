import React from 'react';
import { X, ShieldCheck, Truck, RotateCcw, Lock } from 'lucide-react';

interface PolicyModalProps {
  policyType: string | null;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ policyType, onClose }) => {
  if (!policyType) return null;

  const getContent = () => {
    switch (policyType) {
      case 'warranty':
        return {
          title: 'Chính Sách Bảo Hành Linh Kiện Điện Tử',
          icon: <ShieldCheck className="w-8 h-8 text-emerald-500" />,
          sections: [
            {
              heading: '1. Thời hạn bảo hành',
              text: 'Bo mạch Arduino, ESP32, Raspberry Pi bảo hành 6 - 12 tháng. Các module điện tử bảo hành 3 tháng. IC và cảm biến bảo hành lỗi 1 đổi 1 ngay khi nhận hàng.'
            },
            {
              heading: '2. Điều kiện bảo hành',
              text: 'Sản phẩm còn nguyên tem niêm phong của ElectroTech, không bị cháy nổ vi mạch do cắm ngược nguồn điện quá áp, không hỏng hóc cơ học do va đập nước vào.'
            },
            {
              heading: '3. Quy trình bảo hành nhanh',
              text: 'Khách hàng liên hệ Hotline 0988 123 456 hoặc mang trực tiếp tới Showroom. Kỹ thuật viên kiểm tra và đổi ngay sản phẩm mới trong 15 phút.'
            }
          ]
        };
      case 'shipping':
        return {
          title: 'Chính Sách Vận Chuyển & Đóng Gói',
          icon: <Truck className="w-8 h-8 text-blue-500" />,
          sections: [
            {
              heading: '1. Giao hàng hỏa tốc 2H',
              text: 'Áp dụng cho khách hàng khu vực nội thành TP.Hồ Chí Minh và Hà Nội. Nhận hàng ngay sau 2 tiếng kể từ lúc chốt đơn.'
            },
            {
              heading: '2. Giao toàn quốc 1-3 ngày',
              text: 'Miễn phí vận chuyển cho tất cả đơn hàng từ 500.000đ trở lên qua các đơn vị vận chuyển uy tín GHTK, Viettel Post, ShopeeExpress.'
            },
            {
              heading: '3. Tiêu chuẩn đóng gói chống tĩnh điện',
              text: 'Mọi chip vi xử lý IC, Arduino, cảm biến đều được bọc túi ESD chống tĩnh điện chuyên dụng và mút xốp bọc bọt khí chống sốc va đập.'
            }
          ]
        };
      case 'return':
        return {
          title: 'Chính Sách Đổi Trả Trong 7 Ngày',
          icon: <RotateCcw className="w-8 h-8 text-indigo-500" />,
          sections: [
            {
              heading: '1. Hỗ trợ đổi trả miễn phí',
              text: 'Cho phép đổi trả trong 7 ngày nếu sản phẩm giao không đúng thông số, nhầm lẫn loại linh kiện hoặc bị lỗi do nhà sản xuất.'
            },
            {
              heading: '2. Hoàn tiền 100%',
              text: 'Trường hợp hết hàng thay thế, cửa hàng cam kết hoàn tiền 100% qua tài khoản ngân hàng trong vòng 24 giờ làm việc.'
            }
          ]
        };
      default:
        return {
          title: 'Chính Sách Bảo Mật Thông Tin',
          icon: <Lock className="w-8 h-8 text-gray-700" />,
          sections: [
            {
              heading: '1. Bảo mật dữ liệu khách hàng',
              text: 'Toàn bộ thông tin số điện thoại, địa chỉ giao hàng và lịch sử đơn hàng của quý khách được mã hóa an toàn và cam kết không tiết lộ cho bên thứ ba.'
            }
          ]
        };
    }
  };

  const content = getContent();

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

        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800 shadow-md">
              {content.icon}
            </div>
            <h2 className="text-xl font-bold text-white leading-tight">
              {content.title}
            </h2>
          </div>

          <div className="space-y-4 text-xs text-slate-300 leading-relaxed bg-slate-950/80 p-5 rounded-2xl border border-slate-800">
            {content.sections.map((s, idx) => (
              <div key={idx} className="space-y-1">
                <h4 className="font-bold text-cyan-400 text-sm">{s.heading}</h4>
                <p className="text-slate-300">{s.text}</p>
              </div>
            ))}
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-blue-600/30 border border-blue-400/30 cursor-pointer transition-all active:scale-95"
          >
            Đã Hiểu & Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
