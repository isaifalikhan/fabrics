import { motion } from 'motion/react';
import { Calendar, User, ArrowRight } from 'lucide-react';

const posts = [
  {
    id: 1,
    title: 'The Rise of Bio-Synthetic Fibers in 2026',
    excerpt: 'How lab-grown textiles are replacing traditional synthetics in high-performance luxury wear.',
    date: 'March 15, 2026',
    author: 'Dr. Elena Rossi',
    category: 'Innovation',
    image: 'https://picsum.photos/seed/blog1/800/500'
  },
  {
    id: 2,
    title: 'Milan Fashion Week: Technical Trends',
    excerpt: 'A deep dive into the structural fabrics dominating the runways this season.',
    date: 'February 28, 2026',
    author: 'Marco Vieri',
    category: 'Trends',
    image: 'https://picsum.photos/seed/blog2/800/500'
  },
  {
    id: 3,
    title: 'Zero-Waste Weaving: A New Standard',
    excerpt: 'Implementing AI-driven tension control to eliminate textile waste during production.',
    date: 'February 10, 2026',
    author: 'Sarah Chen',
    category: 'Sustainability',
    image: 'https://picsum.photos/seed/blog3/800/500'
  }
];

export default function Blogs() {
  return (
    <div className="px-6 py-20 max-w-7xl mx-auto">
      <div className="mb-20">
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-steel-blue font-bold uppercase tracking-[0.3em] text-[10px] mb-4 block"
        >
          Editorial
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-5xl md:text-7xl mb-8"
        >
          THE <span className="italic">NEXUS</span> JOURNAL
        </motion.h1>
        <p className="text-white/40 max-w-2xl leading-relaxed">
          Insights from the intersection of textile engineering, luxury design, and sustainable innovation.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-20">
        {posts.map((post, i) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <div className="relative aspect-video rounded-3xl overflow-hidden">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-6 left-6">
                <span className="bg-white text-obsidian px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  {post.category}
                </span>
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-6 text-[10px] uppercase tracking-widest text-white/40 font-bold">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3 h-3" />
                  {post.date}
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-3 h-3" />
                  {post.author}
                </div>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl group-hover:text-steel-blue transition-colors duration-300">
                {post.title}
              </h2>
              <p className="text-white/60 leading-relaxed">
                {post.excerpt}
              </p>
              <button className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-white hover:text-steel-blue transition-colors group/btn">
                Read Article <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mt-32 p-12 glass-morphism rounded-3xl text-center">
        <h3 className="font-serif text-3xl mb-6">Stay Informed</h3>
        <p className="text-white/40 mb-8 max-w-md mx-auto text-sm">
          Subscribe to our monthly journal for the latest in textile innovation and industry trends.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input 
            type="email" 
            placeholder="Your email address" 
            className="flex-1 bg-white/5 border border-white/10 rounded-full py-4 px-8 text-xs focus:outline-none focus:border-steel-blue transition-colors"
          />
          <button className="bg-white text-obsidian px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-steel-blue hover:text-white transition-colors">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
}
