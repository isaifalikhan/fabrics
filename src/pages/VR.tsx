import { motion } from 'motion/react';
import { Zap, Play, Box, Move } from 'lucide-react';

export default function VR() {
  return (
    <div className="px-6 py-20 max-w-7xl mx-auto min-h-[80vh] flex flex-col justify-center">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-steel-blue font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block"
          >
            Immersive Experience
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl mb-8"
          >
            VIRTUAL <br /> <span className="italic">FACTORY TOUR</span>
          </motion.h1>
          <p className="text-white/40 max-w-md leading-relaxed mb-10">
            Step inside our state-of-the-art Milan facility from anywhere in the world. 
            Experience the precision of our AI-looms and the artistry of our master weavers 
            in full 360° immersion.
          </p>
          
          <div className="space-y-6 mb-12">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full glass-morphism flex items-center justify-center text-steel-blue">
                <Box className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest">Full 3D Environment</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full glass-morphism flex items-center justify-center text-steel-blue">
                <Move className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest">Interactive Hotspots</span>
            </div>
          </div>

          <button className="bg-white text-obsidian px-10 py-5 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-steel-blue hover:text-white transition-all duration-500 flex items-center gap-3 group">
            Launch VR Experience
            <Zap className="w-4 h-4" />
          </button>
        </div>

        <div className="relative group">
          <div className="absolute -inset-4 bg-steel-blue/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          <div className="relative aspect-square rounded-3xl overflow-hidden glass-morphism border border-white/10">
            <img 
              src="https://picsum.photos/seed/vr-factory/1000/1000" 
              alt="VR Factory" 
              className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-24 h-24 rounded-full bg-white text-obsidian flex items-center justify-center shadow-2xl"
              >
                <Play className="w-8 h-8 fill-current translate-x-1" />
              </motion.button>
            </div>
            <div className="absolute bottom-8 left-8 right-8">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-white/40 mb-1">Current Location</p>
                  <p className="font-serif text-xl italic">Milan Facility Hub</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] uppercase tracking-widest font-bold text-white/40 mb-1">Status</p>
                  <div className="flex items-center gap-2 text-emerald-400">
                    <div className="w-2 h-2 rounded-full bg-current animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Online</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
