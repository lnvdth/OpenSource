import React from 'react';
import { CATEGORIES } from '../data/products';
import { Cpu, Wifi, HardDrive, Layers, Activity, Microchip, Zap, BatteryCharging, ArrowUpRight } from 'lucide-react';

interface CategoriesProps {
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export const Categories: React.FC<CategoriesProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  // Map icon strings to Lucide components
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu': return <Cpu className="w-7 h-7" />;
      case 'Wifi': return <Wifi className="w-7 h-7" />;
      case 'HardDrive': return <HardDrive className="w-7 h-7" />;
      case 'Layers': return <Layers className="w-7 h-7" />;
      case 'Activity': return <Activity className="w-7 h-7" />;
      case 'Microchip': return <Microchip className="w-7 h-7" />;
      case 'Zap': return <Zap className="w-7 h-7" />;
      case 'BatteryCharging': return <BatteryCharging className="w-7 h-7" />;
      default: return <Cpu className="w-7 h-7" />;
    }
  };

  return (
    <section id="categories" className="py-16 relative border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 bg-blue-950/70 px-3.5 py-1.5 rounded-full border border-blue-500/30 shadow-md">
              Danh Mục Sản Phẩm
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2 tracking-tight">
              Danh Mục Nổi Bật
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Khám phá hàng nghìn linh kiện điện tử chất lượng cao phục vụ dự án của bạn
            </p>
          </div>

          <button
            onClick={() => onSelectCategory('all')}
            className="self-start md:self-auto text-sm font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 group"
          >
            <span>Xem tất cả danh mục ({CATEGORIES.reduce((acc, c) => acc + c.count, 0)}+ sản phẩm)</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Categories Grid (8 Cards) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`group text-left p-5 rounded-2xl transition-all duration-300 cursor-pointer flex flex-col justify-between relative overflow-hidden backdrop-blur-xl ${
                  isSelected
                    ? 'bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 border border-blue-400/50 text-white shadow-xl shadow-blue-500/30 scale-[1.02]'
                    : 'bg-slate-900/60 border border-slate-800/80 hover:border-blue-500/50 hover:bg-slate-800/70 shadow-lg text-slate-200 hover:-translate-y-1'
                }`}
              >
                {/* Background Glow */}
                <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-xl pointer-events-none transition-opacity ${
                  isSelected ? 'bg-cyan-400/30' : 'bg-blue-500/20 opacity-0 group-hover:opacity-100'
                }`} />

                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl transition-all duration-300 ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-slate-800/80 text-blue-400 group-hover:bg-blue-600 group-hover:text-white'
                  }`}>
                    {getCategoryIcon(cat.iconName)}
                  </div>
                  
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-slate-800/80 text-slate-300 group-hover:bg-blue-950/80 group-hover:text-cyan-300 border border-slate-700/50'
                  }`}>
                    {cat.count}+ sp
                  </span>
                </div>

                <div>
                  <h3 className={`font-bold text-lg mb-1 transition-colors ${
                    isSelected ? 'text-white' : 'text-slate-100 group-hover:text-cyan-400'
                  }`}>
                    {cat.name}
                  </h3>
                  <p className={`text-xs line-clamp-2 ${
                    isSelected ? 'text-blue-100' : 'text-slate-400'
                  }`}>
                    {cat.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};
