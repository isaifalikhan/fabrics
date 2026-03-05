import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import Marquee from 'react-fast-marquee';
import { ArrowRight, Cpu, Globe, ShieldCheck, Factory, Zap, Box } from 'lucide-react';
import { useRef } from 'react';
import { factoryStats } from '../data/textileData';

const fabrics = [
  { name: 'Interlock Knit', image: 'https://picsum.photos/seed/interlock/400/600' },
  { name: 'French Terry', image: 'https://picsum.photos/seed/terry/400/600' },
  { name: 'Scuba Knitted', image: 'https://picsum.photos/seed/scuba/400/600' },
  { name: 'Mercerized Cotton', image: 'https://picsum.photos/seed/mercerized/400/600' },
];

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div ref={containerRef} className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <motion.div 
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-black/60 z-10" />
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover"
            poster="https://picsum.photos/seed/textile-hero/1920/1080"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-weaving-machine-in-a-factory-41144-large.mp4" type="video/mp4" />
          </video>
        </motion.div>

        <div className="relative z-20 text-center px-6">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-steel-blue font-bold uppercase tracking-[0.3em] text-xs mb-6 block"
          >
            Ultra-Luxury Industrial Manufacturer
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-serif text-6xl md:text-8xl lg:text-9xl mb-8 leading-[0.9]"
          >
            THE FUTURE OF <br /> <span className="italic">WEAVING</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col md:flex-row items-center justify-center gap-6"
          >
            <Link to="/catalog" className="bg-white text-obsidian px-10 py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-steel-blue hover:text-white transition-all duration-500 flex items-center gap-3 group">
              Explore Catalog
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/innovation" className="border border-white/20 hover:border-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-sm transition-all duration-500">
              Our Innovation
            </Link>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">Scroll to explore</span>
          <div className="w-px h-12 bg-gradient-to-b from-steel-blue to-transparent" />
        </motion.div>
      </section>

      {/* Industrial Stats Counter */}
      <section className="py-32 px-6 bg-obsidian relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
          {[
            { label: 'Factory Area', value: factoryStats.area, icon: Factory },
            { label: 'Monthly Capacity', value: factoryStats.capacity, icon: Zap },
            { label: 'Machinery', value: factoryStats.machinery, icon: Box },
            { label: 'Certifications', value: factoryStats.certifications.length, icon: ShieldCheck },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center md:text-left"
            >
              <div className="w-12 h-12 rounded-full glass-morphism flex items-center justify-center text-steel-blue mb-6 mx-auto md:mx-0">
                <stat.icon className="w-6 h-6" />
              </div>
              <h3 className="text-[10px] uppercase tracking-widest font-bold text-white/40 mb-2">{stat.label}</h3>
              <p className="font-serif text-4xl text-white">{stat.value}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Marquee Fabric Slider */}
      <section className="py-20 bg-white text-obsidian overflow-hidden">
        <div className="mb-12 px-6 max-w-7xl mx-auto flex justify-between items-end">
          <h2 className="font-serif text-4xl">PREMIUM COLLECTIONS</h2>
          <span className="text-xs font-bold uppercase tracking-widest text-obsidian/40">2026 Season</span>
        </div>
        <Marquee speed={50} pauseOnHover gradient={false}>
          {fabrics.map((fabric, i) => (
            <div key={i} className="mx-4 group cursor-pointer" data-cursor="expand">
              <div className="relative w-72 h-[450px] overflow-hidden rounded-sm mb-4">
                <img 
                  src={fabric.image} 
                  alt={fabric.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
              </div>
              <h3 className="font-serif text-xl italic">{fabric.name}</h3>
              <p className="text-[10px] uppercase tracking-widest text-obsidian/60">Technical Spec: 240 GSM</p>
            </div>
          ))}
        </Marquee>
      </section>

      {/* Features Grid */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="space-y-6">
            <div className="w-12 h-12 rounded-full border border-steel-blue flex items-center justify-center text-steel-blue">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl">AI-Driven Weaving</h3>
            <p className="text-white/50 leading-relaxed text-sm">
              Our proprietary neural networks optimize thread tension in real-time, 
              ensuring zero-defect production for high-performance industrial applications.
            </p>
          </div>
          <div className="space-y-6">
            <div className="w-12 h-12 rounded-full border border-steel-blue flex items-center justify-center text-steel-blue">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl">Global Logistics</h3>
            <p className="text-white/50 leading-relaxed text-sm">
              With distribution hubs in Milan, Seoul, and New York, we provide 
              seamless B2B fulfillment for the world's most demanding luxury brands.
            </p>
          </div>
          <div className="space-y-6">
            <div className="w-12 h-12 rounded-full border border-steel-blue flex items-center justify-center text-steel-blue">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl">Certified Excellence</h3>
            <p className="text-white/50 leading-relaxed text-sm">
              Holding the highest ESG certifications, we guarantee transparency 
              from raw fiber sourcing to final textile finishing.
            </p>
          </div>
        </div>
      </section>

      {/* Parallax Reveal */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <img 
            src="https://picsum.photos/seed/industrial/1920/1080" 
            alt="Industrial" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-obsidian/80" />
        </motion.div>
        
        <div className="relative z-10 text-center max-w-3xl px-6">
          <h2 className="font-serif text-4xl md:text-6xl mb-8">CRAFTING THE UNSEEN</h2>
          <p className="text-white/60 mb-10 leading-relaxed">
            Behind every luxury garment is a technical masterpiece. We provide the 
            structural integrity that allows creative vision to flourish.
          </p>
          <button className="text-steel-blue font-bold uppercase tracking-widest text-xs border-b border-steel-blue pb-2 hover:text-white hover:border-white transition-colors">
            View Innovation Report
          </button>
        </div>
      </section>
    </div>
  );
}
