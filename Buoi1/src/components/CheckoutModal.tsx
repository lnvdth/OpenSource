import React, { useState } from 'react';
import { CartItem, CheckoutFormData } from '../types';
import { X, CheckCircle, Truck, CreditCard, ShieldCheck, Copy, Phone, MapPin, User, FileText } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onOrderSuccess: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  onOrderSuccess,
}) => {
  const [formData, setFormData] = useState<CheckoutFormData>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: 'Hồ Chí Minh',
    note: '',
    paymentMethod: 'cod',
  });

  const [isCompleted, setIsCompleted] = useState(false);
  const [orderCode, setOrderCode] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingFee = subtotal >= 500000 ? 0 : 30000;
  const grandTotal = subtotal + shippingFee;

  const formatVND = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.address) {
      alert('Vui lòng điền đầy đủ Họ tên, Số điện thoại và Địa chỉ giao hàng.');
      return;
    }

    const randomCode = 'LK-' + Math.floor(100000 + Math.random() * 900000);
    setOrderCode(randomCode);
    setIsCompleted(true);
  };

  const handleFinish = () => {
    onOrderSuccess();
    setIsCompleted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div 
        className="relative bg-slate-900/95 backdrop-blur-2xl text-slate-100 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-800 animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700 rounded-full cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isCompleted ? (
          /* Order Receipt Confirmation View */
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-emerald-950/80 text-emerald-400 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20 animate-bounce">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase text-emerald-400 bg-emerald-950/80 px-3.5 py-1 rounded-full border border-emerald-500/30">
                Đặt Hàng Thành Công
              </span>
              <h2 className="text-2xl font-black text-white mt-3">
                Cảm ơn bạn đã ủng hộ cửa hàng!
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Mã đơn hàng: <strong className="text-cyan-400 font-mono text-base">{orderCode}</strong>
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="bg-slate-950/80 p-6 rounded-2xl border border-slate-800 text-left space-y-3 text-xs text-slate-300">
              <div className="flex justify-between border-b border-slate-800 pb-2 font-bold text-white">
                <span>Người nhận: {formData.fullName} ({formData.phone})</span>
                <span className="text-cyan-400">{formData.city}</span>
              </div>

              <div className="space-y-1">
                <p className="font-semibold text-slate-200">Sản phẩm đã đặt ({items.length} loại):</p>
                {items.map((i) => (
                  <div key={i.product.id} className="flex justify-between text-slate-400">
                    <span>{i.product.name} x{i.quantity}</span>
                    <span className="font-mono text-slate-200">{formatVND(i.product.price * i.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-800 flex justify-between font-extrabold text-sm text-white">
                <span>Tổng tiền thanh toán:</span>
                <span className="text-cyan-400 font-black">{formatVND(grandTotal)}</span>
              </div>

              <div className="bg-blue-950/60 p-3 rounded-xl border border-blue-500/30 text-[11px] text-cyan-300 flex items-center gap-2">
                <Truck className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>
                  Phương thức: <strong>{formData.paymentMethod === 'cod' ? 'Thanh toán COD khi nhận hàng' : 'Chuyển khoản / Ví điện tử'}</strong>. Nhân viên kỹ thuật sẽ gọi điện xác nhận trong 15 phút!
                </span>
              </div>
            </div>

            <button
              onClick={handleFinish}
              className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold text-sm rounded-xl shadow-lg shadow-blue-600/30 cursor-pointer"
            >
              Hoàn tất & Tiếp tục mua hàng
            </button>
          </div>
        ) : (
          /* Checkout Form View */
          <div className="p-6 sm:p-8">
            <div className="mb-6">
              <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
                <CreditCard className="w-6 h-6 text-cyan-400" />
                <span>Thanh Toán Đơn Hàng Linh Kiện</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Điền thông tin để nhận hàng tận nơi & nhận hướng dẫn kỹ thuật miễn phí
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Họ và tên *</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="Nguyễn Văn A"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400 focus:outline-none"
                    />
                    <User className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Số điện thoại nhận hàng *</label>
                  <div className="relative">
                    <input
                      type="tel"
                      required
                      placeholder="0988 123 456"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400 focus:outline-none"
                    />
                    <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Địa chỉ giao hàng cụ thể *</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="Số nhà, tên đường, phường/xã, quận/huyện..."
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:ring-2 focus:ring-cyan-400 focus:outline-none"
                  />
                  <MapPin className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Payment Method Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2">Hình thức thanh toán:</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                    className={`p-3 rounded-xl border text-left flex items-center justify-between text-xs font-bold cursor-pointer transition-all ${
                      formData.paymentMethod === 'cod'
                        ? 'border-cyan-400/80 bg-blue-950/70 text-cyan-300 shadow-md'
                        : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span>COD (Nhận hàng trả tiền)</span>
                    <Truck className="w-4 h-4 text-cyan-400" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: 'bank' })}
                    className={`p-3 rounded-xl border text-left flex items-center justify-between text-xs font-bold cursor-pointer transition-all ${
                      formData.paymentMethod === 'bank'
                        ? 'border-cyan-400/80 bg-blue-950/70 text-cyan-300 shadow-md'
                        : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span>Chuyển khoản / QR Code</span>
                    <CreditCard className="w-4 h-4 text-cyan-400" />
                  </button>
                </div>
              </div>

              {/* Order Amount Summary */}
              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 flex justify-between items-center text-xs">
                <div>
                  <p className="text-slate-400">Tổng tiền thanh toán ({items.length} món):</p>
                  <p className="text-base font-black text-cyan-400">{formatVND(grandTotal)}</p>
                </div>
                <span className="text-[11px] text-emerald-400 font-bold bg-emerald-950/80 px-2.5 py-1 rounded-lg border border-emerald-500/30">
                  {shippingFee === 0 ? 'Miễn phí vận chuyển' : 'Phí ship: 30.000₫'}
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold text-sm rounded-xl shadow-lg shadow-blue-600/30 border border-blue-400/30 cursor-pointer"
              >
                Xác Nhận Đặt Hàng ({formatVND(grandTotal)})
              </button>

            </form>
          </div>
        )}

      </div>
    </div>
  );
};
