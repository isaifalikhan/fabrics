import { motion } from 'motion/react';
import { Search, SlidersHorizontal, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/src/utils/cn';

const fabricSamples = [
  { id: 1, name: 'Lustrous Satin', type: 'Silk Blend', weight: '120 GSM', image: 'https://picsum.photos/seed/satin/800/1000' },
  { id: 2, name: 'Technical Mesh', type: 'Recycled Poly', weight: '240 GSM', image: 'https://picsum.photos/seed/mesh-fabric/800/1000' },
  { id: 3, name: 'Organic Twill', type: 'Cotton', weight: '310 GSM', image: 'https://picsum.photos/seed/twill/800/1000' },
  { id: 4, name: 'Carbon Weave', type: 'Industrial', weight: '450 GSM', image: 'https://picsum.photos/seed/carbon-fiber/800/1000' },
  { id: 5, name: 'Velvet Noir', type: 'Premium', weight: '380 GSM', image: 'https://picsum.photos/seed/velvet/800/1000' },
  { id: 6, name: 'Sheer Organza', type: 'Synthetic', weight: '40 GSM', image: 'https://picsum.photos/seed/organza/800/1000' },
];

export default function Fabrics() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="px-6 py-20 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-steel-blue font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block"
          >
            Material Library
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl"
          >
            THE <span className="italic">FABRIC</span> GALLERY
          </motion.h1>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input 
              type="text" 
              placeholder="Search materials..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-12 pr-6 text-xs focus:outline-none focus:border-steel-blue transition-colors"
            />
          </div>
          <button className="w-12 h-12 rounded-full glass-morphism flex items-center justify-center text-white/60 hover:text-white transition-colors">
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {fabricSamples.map((fabric, i) => (
          <motion.div
            key={fabric.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-6">
              <img 
                src={fabric.image} 
                alt={fabric.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                <div className="w-12 h-12 rounded-full glass-morphism flex items-center justify-center text-white">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-serif text-2xl mb-1">{fabric.name}</h3>
                <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">{fabric.type}</p>
              </div>
              <span className="text-xs font-mono text-steel-blue">{fabric.weight}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
