import { motion } from 'motion/react';
import { History, Target, Users, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="px-6 py-20 max-w-7xl mx-auto">
      <section className="mb-32 text-center max-w-4xl mx-auto">
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-steel-blue font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block"
        >
          Our Heritage
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-5xl md:text-7xl mb-12 leading-tight"
        >
          WEAVING A LEGACY OF <br /> <span className="italic">EXCELLENCE</span>
        </motion.h1>
        <p className="text-white/60 text-lg leading-relaxed">
          Founded in 1984 in the heart of Milan, Textile Nexus has evolved from a small family-owned 
          weaving mill into a global leader in ultra-luxury industrial textiles. Our journey is 
          defined by a relentless pursuit of perfection and a deep respect for the materials we handle.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
        <div className="relative aspect-square rounded-3xl overflow-hidden">
          <img 
            src="https://picsum.photos/seed/heritage/1000/1000" 
            alt="Heritage" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-steel-blue/20 mix-blend-overlay" />
        </div>
        <div className="space-y-12">
          <div className="flex gap-6">
            <div className="w-12 h-12 rounded-full border border-steel-blue flex items-center justify-center shrink-0 text-steel-blue">
              <History className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-2xl mb-4">40 Years of Innovation</h3>
              <p className="text-white/40 text-sm leading-relaxed">
                Four decades of pioneering textile technology, from the first automated looms 
                to today's AI-driven neural weaving systems.
              </p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="w-12 h-12 rounded-full border border-steel-blue flex items-center justify-center shrink-0 text-steel-blue">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-2xl mb-4">Precision Mission</h3>
              <p className="text-white/40 text-sm leading-relaxed">
                Our mission is to provide the world's most demanding luxury brands with 
                textiles that exceed the highest standards of technical performance.
              </p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="w-12 h-12 rounded-full border border-steel-blue flex items-center justify-center shrink-0 text-steel-blue">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-2xl mb-4">Global Community</h3>
              <p className="text-white/40 text-sm leading-relaxed">
                A diverse team of engineers, designers, and master weavers working 
                together across three continents to redefine the industry.
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="py-20 border-t border-white/5 text-center">
        <h2 className="font-serif text-4xl mb-16">OUR VALUES</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
          <div className="p-10 glass-morphism rounded-3xl">
            <Award className="w-10 h-10 text-steel-blue mx-auto mb-6" />
            <h4 className="font-serif text-xl mb-4">Quality First</h4>
            <p className="text-white/40 text-xs leading-relaxed uppercase tracking-widest">Zero-defect production standards</p>
          </div>
          <div className="p-10 glass-morphism rounded-3xl">
            <Target className="w-10 h-10 text-steel-blue mx-auto mb-6" />
            <h4 className="font-serif text-xl mb-4">Innovation</h4>
            <p className="text-white/40 text-xs leading-relaxed uppercase tracking-widest">24% R&D reinvestment rate</p>
          </div>
          <div className="p-10 glass-morphism rounded-3xl">
            <Users className="w-10 h-10 text-steel-blue mx-auto mb-6" />
            <h4 className="font-serif text-xl mb-4">Integrity</h4>
            <p className="text-white/40 text-xs leading-relaxed uppercase tracking-widest">100% Traceable supply chain</p>
          </div>
        </div>
      </section>
    </div>
  );
}
