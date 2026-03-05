import { motion } from 'motion/react';
import { Scissors, Droplets, Truck, ShieldCheck, Zap, Layers } from 'lucide-react';

const services = [
  {
    title: 'Custom Weaving',
    description: 'Bespoke textile construction tailored to your specific technical requirements and aesthetic vision.',
    icon: Scissors,
    features: ['Custom GSM', 'Unique Fiber Blends', 'Proprietary Patterns']
  },
  {
    title: 'Advanced Dyeing',
    description: 'Eco-efficient dyeing processes using closed-loop water systems and non-toxic pigments.',
    icon: Droplets,
    features: ['Pantone Matching', 'UV Resistance', 'Anti-Microbial Finishes']
  },
  {
    title: 'Global Logistics',
    description: 'Seamless B2B fulfillment with dedicated distribution hubs in major global fashion capitals.',
    icon: Truck,
    features: ['Real-time Tracking', 'Customs Handling', 'Express Delivery']
  },
  {
    title: 'Quality Assurance',
    description: 'Rigorous multi-stage testing to ensure every meter of fabric meets our zero-defect standard.',
    icon: ShieldCheck,
    features: ['Tensile Testing', 'Color Fastness', 'Shrinkage Control']
  },
  {
    title: 'R&D Consultation',
    description: 'Expert guidance on material selection and technical engineering for high-performance applications.',
    icon: Zap,
    features: ['Prototyping', 'Material Analysis', 'Innovation Workshops']
  },
  {
    title: 'Finishing Services',
    description: 'Specialized textile treatments including water repellency, fire retardancy, and moisture wicking.',
    icon: Layers,
    features: ['Nano-Shield', 'Thermal Lock', 'Soft-Hand Finish']
  }
];

export default function Services() {
  return (
    <div className="px-6 py-20 max-w-7xl mx-auto">
      <div className="mb-20">
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-steel-blue font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block"
        >
          Our Solutions
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-5xl md:text-7xl mb-8"
        >
          INDUSTRIAL <span className="italic">SERVICES</span>
        </motion.h1>
        <p className="text-white/40 max-w-2xl leading-relaxed">
          Beyond manufacturing, we provide a comprehensive suite of technical services 
          designed to support the world's most innovative luxury brands.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="p-10 glass-morphism rounded-3xl border border-white/5 hover:border-steel-blue/30 transition-all duration-500 group"
          >
            <div className="w-14 h-14 rounded-2xl bg-steel-blue/10 flex items-center justify-center text-steel-blue mb-8 group-hover:bg-steel-blue group-hover:text-white transition-all duration-500">
              <service.icon className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-2xl mb-4">{service.title}</h3>
            <p className="text-white/40 text-sm leading-relaxed mb-8">
              {service.description}
            </p>
            <ul className="space-y-3">
              {service.features.map((feature, j) => (
                <li key={j} className="flex items-center gap-3 text-[10px] uppercase tracking-widest font-bold text-white/60">
                  <div className="w-1 h-1 rounded-full bg-steel-blue" />
                  {feature}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <section className="mt-32 p-12 lg:p-20 glass-morphism rounded-[3rem] text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-steel-blue/5 pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="font-serif text-4xl md:text-6xl mb-8">READY TO START YOUR <span className="italic">PROJECT?</span></h2>
          <p className="text-white/60 mb-12 leading-relaxed">
            Our team of technical experts is ready to help you bring your creative vision to life 
            with the world's most advanced textile solutions.
          </p>
          <button className="bg-white text-obsidian px-12 py-5 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-steel-blue hover:text-white transition-all duration-500">
            Consult with an Expert
          </button>
        </div>
      </section>
    </div>
  );
}
