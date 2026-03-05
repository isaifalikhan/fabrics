import { motion, useScroll, useTransform } from 'motion/react';
import { Leaf, Droplets, Recycle, Award, Globe, Wind, Factory, ShieldCheck } from 'lucide-react';
import { useRef } from 'react';

const certifications = [
  { name: 'Global Recycled Standard', icon: Recycle },
  { name: 'OEKO-TEX Standard 100', icon: Award },
  { name: 'Bluesign System Partner', icon: Globe },
  { name: 'Cradle to Cradle Certified', icon: Leaf },
  { name: 'BCI Cotton Member', icon: Wind },
  { name: 'ISO 14001 Environmental', icon: Award },
];

export default function Impact() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const waterSaved = useTransform(scrollYProgress, [0, 1], [0, 1245000]);

  return (
    <div ref={containerRef} className="px-6 py-20 max-w-7xl mx-auto">
      <div className="mb-20 text-center">
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-steel-blue font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block"
        >
          ESG Transparency
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-5xl md:text-7xl mb-8"
        >
          SUSTAINABLE <br /> <span className="italic">EXCELLENCE</span>
        </motion.h1>
        <p className="text-white/40 max-w-2xl mx-auto leading-relaxed">
          We believe that luxury and responsibility are inseparable. Our commitment 
          to the circular economy is woven into every fiber we produce.
        </p>
      </div>

      {/* Water Savings Counter */}
      <section className="mb-32 py-20 glass-morphism rounded-3xl text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-steel-blue/40 via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10">
          <Droplets className="w-12 h-12 text-steel-blue mx-auto mb-6" />
          <h2 className="text-[10px] uppercase tracking-widest font-bold text-white/40 mb-4">Total Water Saved (Liters)</h2>
          <motion.div className="font-serif text-6xl md:text-8xl text-white mb-8">
            {/* Simple counter simulation */}
            <motion.span>
              {Math.floor(1245000).toLocaleString()}
            </motion.span>
          </motion.div>
          <p className="text-sm text-white/40 max-w-md mx-auto">
            Through our closed-loop dyeing processes, we've significantly reduced 
            freshwater consumption compared to industry standards.
          </p>
        </div>
      </section>

      {/* Circular Economy Flow */}
      <section className="mb-32">
        <h2 className="font-serif text-4xl mb-16 text-center">CIRCULAR FLOW</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-white/10 -translate-y-1/2 z-0" />
          
          {[
            { title: 'Source', desc: '100% Traceable Bio-Fibers', icon: Leaf },
            { title: 'Create', desc: 'Zero-Waste AI Weaving', icon: Factory },
            { title: 'Extend', desc: 'Industrial Durability', icon: ShieldCheck },
            { title: 'Renew', desc: 'Fiber-to-Fiber Recycling', icon: Recycle },
          ].map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative z-10 glass-morphism p-8 rounded-2xl text-center"
            >
              <div className="w-16 h-16 rounded-full bg-obsidian border border-steel-blue flex items-center justify-center mx-auto mb-6 text-steel-blue">
                <step.icon className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-xl mb-2">{step.title}</h3>
              <p className="text-xs text-white/40 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Certification Grid */}
      <section className="py-20 border-t border-white/5">
        <h2 className="font-serif text-3xl mb-12">GLOBAL CERTIFICATIONS</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {certifications.map((cert, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="flex flex-col items-center text-center group cursor-pointer"
            >
              <div className="w-16 h-16 rounded-full glass-morphism flex items-center justify-center mb-4 group-hover:bg-steel-blue transition-colors duration-500">
                <cert.icon className="w-6 h-6 text-white/40 group-hover:text-white" />
              </div>
              <span className="text-[10px] uppercase tracking-widest font-bold text-white/20 group-hover:text-white/60 transition-colors">
                {cert.name}
              </span>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
