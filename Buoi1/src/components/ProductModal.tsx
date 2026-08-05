import React, { useState } from 'react';
import { Product } from '../types';
import { X, Star, ShoppingCart, Check, ShieldCheck, Truck, Cpu, FileText, CheckCircle2 } from 'lucide-react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1200);
  };

  const formatVND = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="relative bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-gray-400 hover:text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Left: Product Image */}
          <div className="p-6 bg-gray-50 flex flex-col items-center justify-center relative border-b md:border-b-0 md:border-r border-gray-100">
            <img
              src={product.image}
              alt={product.name}
              className="max-h-64 object-contain rounded-xl shadow-sm"
              referrerPolicy="no-referrer"
            />

            <div className="mt-4 w-full bg-white p-3 rounded-xl border border-gray-200 text-xs text-gray-600 space-y-1">
              <div className="flex items-center justify-between font-mono">
                <span>SKU: {product.sku}</span>
                <span className="text-emerald-600 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> QC Pass 100%
                </span>
              </div>
              <p className="text-[11px] text-gray-500">Đóng gói túi chống tĩnh điện ESD bảo vệ chip</p>
            </div>
          </div>

          {/* Right: Detailed Info */}
          <div className="p-6 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-xs font-bold uppercase text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">
                Thông số kỹ thuật
              </span>

              <h2 className="text-xl font-bold text-gray-900 mt-2 leading-snug">
                {product.name}
              </h2>

              {/* Star Rating */}
              <div className="flex items-center gap-1.5 mt-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-sm font-bold text-gray-800">{product.rating}</span>
                <span className="text-xs text-gray-400">({product.reviewsCount} đánh giá từ mua hàng thực tế)</span>
              </div>

              {/* Price */}
              <div className="mt-3 flex items-baseline gap-3">
                <span className="text-2xl font-black text-blue-600">
                  {formatVND(product.price)}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-sm text-gray-400 line-through">
                    {formatVND(product.originalPrice)}
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-600 mt-3 leading-relaxed">
                {product.description}
              </p>

              {/* Specs List */}
              <div className="mt-4 space-y-1.5">
                <p className="text-xs font-bold text-gray-900 flex items-center gap-1">
                  <Cpu className="w-3.5 h-3.5 text-blue-600" />
                  <span>Chi tiết điện áp & cấu hình:</span>
                </p>
                <ul className="text-xs text-gray-600 space-y-1 bg-gray-50 p-3 rounded-xl border border-gray-100 font-mono">
                  {product.specs.map((spec, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-blue-500 font-bold">•</span>
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Quantity Selector & Add to Cart */}
            <div className="pt-3 border-t border-gray-100 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-700">Số lượng mua:</span>
                
                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold"
                  >
                    -
                  </button>
                  <span className="px-4 py-1 text-sm font-bold text-gray-800">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={added}
                className={`w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md ${
                  added
                    ? 'bg-emerald-600 text-white'
                    : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>Đã thêm vào giỏ hàng!</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    <span>Thêm vào giỏ ({formatVND(product.price * quantity)})</span>
                  </>
                )}
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
