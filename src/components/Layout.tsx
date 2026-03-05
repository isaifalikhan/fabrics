import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './Navbar';
import MagneticCursor from './MagneticCursor';
import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();

  return (
    <div className="relative min-h-screen">
      <MagneticCursor />
      <Navbar />
      
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="pt-24"
        >
          {children}
        </motion.main>
      </AnimatePresence>

      <footer className="py-20 px-6 border-t border-white/5 bg-obsidian">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="font-serif text-3xl mb-6">TEXTILE NEXUS</h2>
            <p className="text-white/40 max-w-md leading-relaxed">
              Leading the global textile industry through ultra-luxury manufacturing, 
              cinematic innovation, and sustainable excellence.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest mb-6 text-steel-blue">Navigation</h3>
            <ul className="space-y-4 text-sm text-white/60">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/fabrics" className="hover:text-white transition-colors">Fabrics</Link></li>
              <li><Link to="/catalog" className="hover:text-white transition-colors">Catalog</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/innovation" className="hover:text-white transition-colors">R&D</Link></li>
              <li><Link to="/impact" className="hover:text-white transition-colors">Impact</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link to="/blogs" className="hover:text-white transition-colors">Blogs</Link></li>
              <li><Link to="/vr" className="hover:text-white transition-colors">VR Experience</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest mb-6 text-steel-blue">Contact</h3>
            <ul className="space-y-4 text-sm text-white/60">
              <li>Inquiry@textilenexus.com</li>
              <li>+1 (555) 0123 4567</li>
              <li>Milan, Italy</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex justify-between items-center text-[10px] uppercase tracking-widest text-white/20">
          <span>© 2026 Textile Nexus. All rights reserved.</span>
          <div className="flex gap-8">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
