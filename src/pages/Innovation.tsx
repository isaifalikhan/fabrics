import { motion } from 'motion/react';
import { Cpu, Zap, Microscope, Factory, Layers, Activity } from 'lucide-react';
import { cn } from '@/src/utils/cn';

const bentoItems = [
  {
    title: 'Neural Weave AI',
    description: 'Real-time thread optimization using proprietary deep learning models.',
    icon: Cpu,
    size: 'col-span-1 md:col-span-2 row-span-2',
    image: 'https://picsum.photos/seed/ai-weave/1200/800',
    color: 'bg-steel-blue/20'
  },
  {
    title: 'Nano-Shield Finish',
    description: 'Molecular level protection against liquids and abrasions.',
    icon: Zap,
    size: 'col-span-1',
    image: 'https://picsum.photos/seed/nano/600/600',
    color: 'bg-white/5'
  },
  {
    title: 'Bio-Polymer Lab',
    description: 'Developing the next generation of carbon-negative fibers.',
    icon: Microscope,
    size: 'col-span-1',
    image: 'https://picsum.photos/seed/lab/600/600',
    color: 'bg-white/5'
  },
  {
    title: '3D Factory Tour',
    description: 'Experience our Milan facility in immersive 3D space.',
    icon: Factory,
    size: 'col-span-1 md:col-span-2',
    image: 'https://picsum.photos/seed/factory/1200/600',
    color: 'bg-steel-blue/40',
    isInteractive: true
  },
  {
    title: 'Smart Sensors',
    description: 'Integrated fiber sensors for health and performance tracking.',
    icon: Activity,
    size: 'col-span-1',
    image: 'https://picsum.photos/seed/sensor/600/600',
    color: 'bg-white/5'
  },
  {
    title: 'Multi-Layer Tech',
    description: 'Bonding disparate materials for extreme environments.',
    icon: Layers,
    size: 'col-span-1',
    image: 'https://picsum.photos/seed/layers/600/600',
    color: 'bg-white/5'
  }
];

export default function Innovation() {
  return (
    <div className="px-6 py-20 max-w-7xl mx-auto">
      <div className="mb-20">
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-steel-blue font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block"
        >
          Research & Development
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-5xl md:text-7xl mb-8"
        >
          ENGINEERING <br /> <span className="italic">THE FUTURE</span>
        </motion.h1>
        <p className="text-white/40 max-w-2xl leading-relaxed">
          At Textile Nexus, innovation isn't just a department—it's our core identity. 
          We merge traditional craftsmanship with cutting-edge computational design to 
          redefine what a textile can be.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
        {bentoItems.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              "relative rounded-2xl overflow-hidden group cursor-pointer border border-white/5",
              item.size,
              item.color
            )}
          >
            <img 
              src={item.image} 
              alt={item.title}
              className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            
            <div className="absolute inset-0 p-8 flex flex-col justify-between">
              <div className="w-10 h-10 rounded-full glass-morphism flex items-center justify-center text-steel-blue">
                <item.icon className="w-5 h-5" />
              </div>
              
              <div>
                <h3 className="font-serif text-2xl mb-2">{item.title}</h3>
                <p className="text-xs text-white/60 leading-relaxed max-w-[250px]">
                  {item.description}
                </p>
                {item.isInteractive && (
                  <button className="mt-4 text-[10px] font-bold uppercase tracking-widest text-steel-blue flex items-center gap-2 group-hover:text-white transition-colors">
                    Launch Experience <Zap className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tech Stats Section */}
      <section className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-white/5 pt-20">
        {[
          { label: 'Patents Pending', value: '142+' },
          { label: 'R&D Investment', value: '24%' },
          { label: 'AI Models', value: '12' },
          { label: 'New Fibers / Year', value: '8' },
        ].map((stat, i) => (
          <div key={i}>
            <span className="text-[10px] uppercase tracking-widest text-white/40 mb-2 block">{stat.label}</span>
            <span className="font-serif text-4xl text-steel-blue">{stat.value}</span>
          </div>
        ))}
      </section>
    </div>
  );
}
