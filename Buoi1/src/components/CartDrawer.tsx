import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Truck } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, newQty: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onOpenCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOpenCheckout,
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountAmount = discountApplied ? Math.round(subtotal * 0.1) : 0;
  const freeShippingThreshold = 500000;
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const progressPercent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  const formatVND = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'LINHKIEN10' || promoCode.trim().toUpperCase() === 'MAKER') {
      setDiscountApplied(true);
    } else {
      alert('Mã giảm giá không hợp lệ. Hãy thử dùng mã: LINHKIEN10');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/80 backdrop-blur-md">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-slate-900/95 backdrop-blur-2xl text-slate-100 shadow-2xl flex flex-col justify-between border-l border-slate-800 animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-cyan-400" />
              <h2 className="text-lg font-bold text-white">Giỏ Hàng Linh Kiện</h2>
              <span className="text-xs bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold px-2 py-0.5 rounded-full shadow-md">
                {items.reduce((sum, i) => sum + i.quantity, 0)}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800/80 rounded-xl transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Milestone */}
          <div className="px-6 py-3 bg-blue-950/60 border-b border-blue-500/30 text-xs text-cyan-300">
            <div className="flex items-center justify-between font-semibold mb-1">
              <span className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-cyan-400" />
                {isFreeShipping
                  ? ' Bạn đủ điều kiện Miễn Phí Vận Chuyển!'
                  : `Mua thêm ${formatVND(freeShippingThreshold - subtotal)} để Miễn Phí Vận Chuyển`}
              </span>
              <span>{progressPercent}%</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 divide-y divide-slate-800/80">
            {items.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <ShoppingBag className="w-16 h-16 text-slate-600 mx-auto" />
                <h3 className="font-bold text-slate-200 text-base">Giỏ hàng của bạn đang trống</h3>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  Hãy thêm các sản phẩm Arduino, ESP32 hay cảm biến vào giỏ hàng để đặt hàng nhé.
                </p>
                <button
                  onClick={onClose}
                  className="mt-4 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-blue-600/30 cursor-pointer"
                >
                  Khám phá linh kiện
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.product.id} className="pt-4 first:pt-0 flex gap-4 items-center justify-between">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-16 object-cover rounded-xl border border-slate-700 bg-slate-950 shrink-0"
                    referrerPolicy="no-referrer"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-xs text-white line-clamp-1">
                      {item.product.name}
                    </h4>
                    <p className="text-[11px] text-slate-400 font-mono">
                      {formatVND(item.product.price)} / con
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center border border-slate-700 rounded-lg overflow-hidden bg-slate-950">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs cursor-pointer"
                        >
                          -
                        </button>
                        <span className="px-3 py-0.5 text-xs font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-slate-400 hover:text-red-400 p-1 cursor-pointer"
                        title="Xóa linh kiện"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="text-right font-black text-xs text-cyan-400 shrink-0">
                    {formatVND(item.product.price * item.quantity)}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Summary */}
          {items.length > 0 && (
            <div className="p-6 border-t border-slate-800 bg-slate-950/80 space-y-4">
              
              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Mã giảm giá (VD: LINHKIEN10)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs font-mono uppercase text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                />
                <button
                  type="submit"
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-bold rounded-xl cursor-pointer"
                >
                  Áp dụng
                </button>
              </form>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span>Tạm tính ({items.reduce((s, i) => s + i.quantity, 0)} linh kiện):</span>
                  <span className="font-bold text-white">{formatVND(subtotal)}</span>
                </div>

                {discountApplied && (
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>Giảm giá (10%):</span>
                    <span>-{formatVND(discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Phí vận chuyển:</span>
                  <span className={isFreeShipping ? 'text-emerald-400 font-bold' : 'text-slate-200'}>
                    {isFreeShipping ? 'Miễn phí' : '30.000 ₫'}
                  </span>
                </div>

                <div className="pt-2 border-t border-slate-800 flex justify-between items-baseline text-sm">
                  <span className="font-bold text-white">Tổng thanh toán:</span>
                  <span className="text-xl font-black text-cyan-400">
                    {formatVND(subtotal - discountAmount + (isFreeShipping ? 0 : 30000))}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2">
                <button
                  onClick={() => {
                    onClose();
                    onOpenCheckout();
                  }}
                  className="w-full py-3.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold text-sm rounded-xl shadow-lg shadow-blue-600/30 border border-blue-400/30 flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95"
                >
                  <span>Tiến hành đặt hàng</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex justify-between text-[11px] text-slate-400">
                  <button onClick={onClearCart} className="hover:text-red-400 underline cursor-pointer">
                    Xóa tất cả sản phẩm
                  </button>
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Thanh toán an toàn 100%
                  </span>
                </div>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
