import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { Star, ShoppingCart, Eye, Check, Search, Filter } from 'lucide-react';

interface ProductGridProps {
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  searchQuery: string;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  selectedCategory,
  onSelectCategory,
  onAddToCart,
  onQuickView,
  searchQuery,
}) => {
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});
  const [priceSort, setPriceSort] = useState<'default' | 'asc' | 'desc'>('default');

  const handleAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedItemIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  // Filter products by category, search query, and sort
  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.specs.some((s) => s.toLowerCase().includes(q))
      );
    }

    if (priceSort === 'asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (priceSort === 'desc') {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [selectedCategory, searchQuery, priceSort]);

  // Format currency VND
  const formatVND = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  return (
    <section id="products" className="py-16 relative border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 bg-blue-950/70 px-3.5 py-1.5 rounded-full border border-blue-500/30 shadow-md">
            Kho Linh Kiện Điện Tử
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
            Sản Phẩm Nổi Bật
          </h2>
          <p className="text-slate-400 text-base mt-2">
            Cam kết 100% linh kiện chính hãng, kiểm định thông số kỹ thuật nghiêm ngặt trước khi xuất kho
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 bg-slate-900/80 backdrop-blur-xl p-3 sm:p-4 rounded-2xl border border-slate-800 shadow-xl">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            <button
              onClick={() => onSelectCategory('all')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 border border-blue-400/30'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white border border-slate-700/50'
              }`}
            >
              Tất cả ({PRODUCTS.length})
            </button>

            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 border border-blue-400/30'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white border border-slate-700/50'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 self-end md:self-auto shrink-0">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={priceSort}
              onChange={(e) => setPriceSort(e.target.value as any)}
              className="text-xs sm:text-sm font-medium bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="default">Sắp xếp: Mặc định</option>
              <option value="asc">Giá: Thấp đến Cao</option>
              <option value="desc">Giá: Cao đến Thấp</option>
            </select>
          </div>
        </div>

        {/* Search Results Info if active */}
        {searchQuery && (
          <div className="mb-6 flex items-center justify-between bg-blue-950/60 text-cyan-300 px-4 py-2.5 rounded-xl border border-blue-500/40 text-sm backdrop-blur-md">
            <span>Tìm thấy <strong>{filteredProducts.length}</strong> sản phẩm cho từ khóa "<strong>{searchQuery}</strong>"</span>
            <button
              onClick={() => onSelectCategory('all')}
              className="font-bold underline text-cyan-400 hover:text-cyan-200"
            >
              Đặt lại bộ lọc
            </button>
          </div>
        )}

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-slate-900/80 backdrop-blur-xl rounded-2xl p-12 text-center border border-slate-800 my-6 max-w-md mx-auto shadow-2xl">
            <Search className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-200">Không tìm thấy sản phẩm</h3>
            <p className="text-slate-400 text-sm mt-1">Vui lòng thử tìm từ khóa khác hoặc chuyển danh mục sản phẩm.</p>
            <button
              onClick={() => {
                onSelectCategory('all');
              }}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold shadow-lg shadow-blue-600/30"
            >
              Xem tất cả linh kiện
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const isJustAdded = addedItemIds[product.id];
              const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

              return (
                <div
                  key={product.id}
                  onClick={() => onQuickView(product)}
                  className="group bg-slate-900/60 backdrop-blur-xl rounded-2xl border border-slate-800/80 shadow-xl hover:shadow-2xl hover:border-blue-500/50 transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer relative hover:-translate-y-1.5"
                >
                  {/* Image Header Container */}
                  <div className="relative aspect-4/3 bg-slate-950 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                    />

                    {/* Discount Badge */}
                    {discountPercent > 0 && (
                      <span className="absolute top-3 left-3 bg-red-600/90 text-white font-bold text-[11px] px-2.5 py-1 rounded-xl shadow-lg shadow-red-950/50 border border-red-400/30 backdrop-blur-md">
                        -{discountPercent}%
                      </span>
                    )}

                    {/* Stock Tag */}
                    <span className="absolute top-3 right-3 bg-emerald-950/80 border border-emerald-500/40 backdrop-blur-md text-emerald-300 text-[10px] font-bold px-2.5 py-1 rounded-xl shadow-lg">
                      Còn hàng
                    </span>

                    {/* Quick View Floating Overlay Button */}
                    <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickView(product);
                        }}
                        className="px-4 py-2 bg-slate-900/90 border border-slate-700 text-slate-100 font-semibold text-xs rounded-xl shadow-xl flex items-center gap-1.5 hover:bg-blue-600 hover:text-white hover:border-blue-500 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Xem thông số</span>
                      </button>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    
                    {/* Category Label */}
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase font-bold text-cyan-400 bg-blue-950/60 border border-blue-500/30 px-2.5 py-0.5 rounded-lg">
                        {CATEGORIES.find((c) => c.id === product.category)?.name || 'Linh Kiện'}
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono">SKU: {product.sku}</span>
                    </div>

                    {/* Product Name */}
                    <h3 className="font-bold text-slate-100 text-base line-clamp-2 leading-snug group-hover:text-cyan-400 transition-colors">
                      {product.name}
                    </h3>

                    {/* Specs Micro Badge */}
                    <p className="text-xs text-slate-400 line-clamp-1 bg-slate-950/80 p-1.5 rounded-lg border border-slate-800 font-mono">
                      {product.specs[0]}
                    </p>

                    {/* Star Rating ⭐⭐⭐⭐⭐ */}
                    <div className="flex items-center gap-1">
                      <div className="flex items-center text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                        ))}
                      </div>
                      <span className="text-xs font-bold text-slate-200 ml-1">{product.rating.toFixed(1)}</span>
                      <span className="text-xs text-slate-400">({product.reviewsCount})</span>
                    </div>

                    {/* Price & Add to Cart Button */}
                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
                      <div>
                        <div className="text-base sm:text-lg font-black text-cyan-400">
                          {formatVND(product.price)}
                        </div>
                        {product.originalPrice > product.price && (
                          <div className="text-xs text-slate-500 line-through">
                            {formatVND(product.originalPrice)}
                          </div>
                        )}
                      </div>

                      <button
                        onClick={(e) => handleAdd(e, product)}
                        className={`px-3.5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-lg active:scale-95 cursor-pointer ${
                          isJustAdded
                            ? 'bg-emerald-600 text-white border border-emerald-400/40'
                            : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white border border-blue-400/30 hover:shadow-blue-500/20'
                        }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Đã thêm</span>
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="w-4 h-4 text-cyan-300" />
                            <span>Thêm giỏ</span>
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
