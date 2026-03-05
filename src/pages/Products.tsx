import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, ChevronRight, Info, Table } from 'lucide-react';
import { cn } from '@/src/utils/cn';

const categories = ['All', 'Luxury Silk', 'Technical Mesh', 'Sustainable Bio', 'Industrial Knit'];
const products = [
  {
    id: 1,
    name: 'Aura Silk 400',
    category: 'Luxury Silk',
    image: 'https://picsum.photos/seed/aura/600/800',
    specs: { gsm: '400', width: '150cm', composition: '100% Mulberry Silk', finish: 'Liquid Luster' },
    description: 'The pinnacle of luxury weaving, offering a weightless feel with industrial-grade durability.'
  },
  {
    id: 2,
    name: 'Titan Mesh X',
    category: 'Technical Mesh',
    image: 'https://picsum.photos/seed/titan/600/800',
    specs: { gsm: '280', width: '140cm', composition: '80% Nylon, 20% Elastane', finish: 'Hydro-Shield' },
    description: 'Engineered for high-impact performance, featuring multi-directional stretch and moisture management.'
  },
  {
    id: 3,
    name: 'Bio-Cell V3',
    category: 'Sustainable Bio',
    image: 'https://picsum.photos/seed/bio/600/800',
    specs: { gsm: '320', width: '160cm', composition: '100% Lenzing Lyocell', finish: 'Carbon Neutral' },
    description: 'A breakthrough in circular textiles, derived from sustainably managed forests.'
  },
  {
    id: 4,
    name: 'Onyx Knit Pro',
    category: 'Industrial Knit',
    image: 'https://picsum.photos/seed/onyx/600/800',
    specs: { gsm: '550', width: '145cm', composition: '60% Wool, 40% Recycled Poly', finish: 'Thermal Lock' },
    description: 'Heavyweight industrial knit designed for structural outerwear and architectural applications.'
  },
  {
    id: 5,
    name: 'Nebula Satin',
    category: 'Luxury Silk',
    image: 'https://picsum.photos/seed/nebula/600/800',
    specs: { gsm: '380', width: '150cm', composition: '95% Silk, 5% Lycra', finish: 'Deep Matte' },
    description: 'A sophisticated matte finish with a subtle stretch for modern tailoring.'
  },
  {
    id: 6,
    name: 'Vortex Grid',
    category: 'Technical Mesh',
    image: 'https://picsum.photos/seed/vortex/600/800',
    specs: { gsm: '120', width: '180cm', composition: '100% Recycled Polyester', finish: 'Air-Flow' },
    description: 'Ultra-lightweight grid structure for high-ventilation athletic wear.'
  }
];

function ProductCard({ product }: { product: typeof products[0] }) {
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
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-center border-b border-obsidian/10 pb-2">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-obsidian/40">{key}</span>
                    <span className="text-sm font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <button className="w-full py-3 bg-obsidian text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-steel-blue transition-colors flex items-center justify-center gap-2">
              Request Sample <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="px-6 py-20 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-steel-blue font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block"
          >
            Technical Catalog
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl"
          >
            FABRIC <span className="italic">SPECIFICATIONS</span>
          </motion.h1>
        </div>
        
        <div className="flex flex-wrap gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-300",
                activeCategory === cat 
                  ? "bg-white text-obsidian" 
                  : "border border-white/10 text-white/40 hover:border-white/40"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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

      {/* Technical Table Section */}
      <section className="mt-32">
        <div className="flex items-center gap-4 mb-12">
          <Table className="w-6 h-6 text-steel-blue" />
          <h2 className="font-serif text-3xl">Technical Comparison</h2>
        </div>
        
        <div className="overflow-x-auto glass-morphism rounded-xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                <th className="p-6 text-[10px] uppercase tracking-widest font-bold text-white/40">Product Name</th>
                <th className="p-6 text-[10px] uppercase tracking-widest font-bold text-white/40">Weight (GSM)</th>
                <th className="p-6 text-[10px] uppercase tracking-widest font-bold text-white/40">Width</th>
                <th className="p-6 text-[10px] uppercase tracking-widest font-bold text-white/40">Composition</th>
                <th className="p-6 text-[10px] uppercase tracking-widest font-bold text-white/40">Finish</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="p-6 font-serif text-lg">{p.name}</td>
                  <td className="p-6 text-sm font-mono text-steel-blue">{p.specs.gsm}</td>
                  <td className="p-6 text-sm font-mono">{p.specs.width}</td>
                  <td className="p-6 text-sm text-white/60">{p.specs.composition}</td>
                  <td className="p-6 text-sm italic text-white/60">{p.specs.finish}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
