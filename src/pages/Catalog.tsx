import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, ChevronRight, Info, Download, Search, X } from 'lucide-react';
import { cn } from '@/src/utils/cn';
import { fabricDatabase } from '../data/textileData';

const categories = ['All', 'Knitted', 'Technical', 'Premium'];
const fiberTypes = ['All', 'Cotton/Poly', '100% Cotton', 'Poly/Spandex', 'High-Luster Cotton'];

function ProductCard({ product }: { product: typeof fabricDatabase[0] }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="relative h-[500px] w-full perspective-1000 group cursor-pointer"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        className="relative w-full h-full transition-all duration-700 preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 100 }}
      >
        {/* Front Side */}
        <div className="absolute inset-0 backface-hidden rounded-sm overflow-hidden border border-white/5">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <span className="text-[10px] uppercase tracking-widest text-steel-blue font-bold mb-2 block">{product.category}</span>
            <h3 className="font-serif text-2xl">{product.name}</h3>
          </div>
          <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-10 h-10 rounded-full glass-morphism flex items-center justify-center">
              <Info className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Back Side (Specs) */}
        <div className="absolute inset-0 backface-hidden rounded-sm overflow-hidden bg-white text-obsidian p-8 rotate-y-180">
          <div className="h-full flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-6">
                <h3 className="font-serif text-2xl">{product.name}</h3>
                <span className="text-[10px] font-bold uppercase tracking-widest bg-obsidian text-white px-2 py-1 rounded">Spec Sheet</span>
              </div>
              <p className="text-sm text-obsidian/60 mb-8 leading-relaxed">
                {product.description}
              </p>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-obsidian/10 pb-2">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-obsidian/40">GSM</span>
                  <span className="text-sm font-medium">{product.gsm}</span>
                </div>
                <div className="flex justify-between items-center border-b border-obsidian/10 pb-2">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-obsidian/40">Width</span>
                  <span className="text-sm font-medium">{product.width}</span>
                </div>
                <div className="flex justify-between items-center border-b border-obsidian/10 pb-2">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-obsidian/40">Fiber</span>
                  <span className="text-sm font-medium">{product.fiber}</span>
                </div>
              </div>
            </div>
            
            <button className="w-full py-3 bg-obsidian text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-steel-blue transition-colors flex items-center justify-center gap-2">
              Download PDF <Download className="w-3 h-3" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Catalog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeFiber, setActiveFiber] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const filteredProducts = useMemo(() => {
    return fabricDatabase.filter(product => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      const matchesFiber = activeFiber === 'All' || product.fiber === activeFiber;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesFiber && matchesSearch;
    });
  }, [activeCategory, activeFiber, searchQuery]);

  return (
    <div className="px-6 py-20 max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
      {/* Faceted Side Filter */}
      <aside className={cn(
        "lg:w-64 shrink-0 space-y-12 transition-all duration-500",
        !isSidebarOpen && "lg:w-0 lg:opacity-0 lg:pointer-events-none"
      )}>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest mb-6 text-steel-blue">Categories</h3>
          <div className="flex flex-col gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "text-left text-sm transition-colors hover:text-steel-blue",
                  activeCategory === cat ? "text-white font-bold" : "text-white/40"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest mb-6 text-steel-blue">Fiber Type</h3>
          <div className="flex flex-col gap-3">
            {fiberTypes.map((fiber) => (
              <button
                key={fiber}
                onClick={() => setActiveFiber(fiber)}
                className={cn(
                  "text-left text-sm transition-colors hover:text-steel-blue",
                  activeFiber === fiber ? "text-white font-bold" : "text-white/40"
                )}
              >
                {fiber}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-white/5">
          <button 
            onClick={() => {
              setActiveCategory('All');
              setActiveFiber('All');
              setSearchQuery('');
            }}
            className="text-[10px] font-bold uppercase tracking-widest text-white/20 hover:text-white transition-colors"
          >
            Reset Filters
          </button>
        </div>
      </aside>

      <div className="flex-1">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <button 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="w-10 h-10 rounded-full glass-morphism flex items-center justify-center text-white/60 hover:text-white transition-colors"
              >
                <Filter className="w-4 h-4" />
              </button>
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-steel-blue font-bold uppercase tracking-[0.3em] text-[10px]"
              >
                Technical Catalog
              </motion.span>
            </div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-serif text-5xl md:text-7xl"
            >
              FABRIC <span className="italic">CATALOG</span>
            </motion.h1>
          </div>
          
          <div className="relative w-full md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input 
              type="text" 
              placeholder="Search materials..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-12 pr-6 text-xs focus:outline-none focus:border-steel-blue transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-32 text-center">
            <p className="text-white/20 font-serif text-2xl">No materials match your current filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
