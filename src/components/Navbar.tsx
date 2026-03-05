import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/utils/cn';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Fabrics', path: '/fabrics' },
  { name: 'Catalog', path: '/catalog' },
  { name: 'Services', path: '/services' },
  { name: 'R&D', path: '/innovation' },
  { name: 'Impact', path: '/impact' },
  { name: 'About', path: '/about' },
  { name: 'Blogs', path: '/blogs' },
  { name: 'VR', path: '/vr' },
];

export default function Navbar() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4"
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between glass-morphism rounded-full px-6 md:px-8 py-3">
        <Link to="/" className="flex items-center gap-2 group shrink-0">
          <div className="w-6 h-6 md:w-8 md:h-8 bg-steel-blue rounded-sm rotate-45 group-hover:rotate-90 transition-transform duration-500" />
          <span className="font-serif text-lg md:text-xl font-bold tracking-tighter">TEXTILE NEXUS</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "text-[10px] xl:text-xs font-medium tracking-widest uppercase transition-colors hover:text-steel-blue relative py-1",
                location.pathname === item.path ? "text-white" : "text-white/60"
              )}
            >
              {item.name}
              {location.pathname === item.path && (
                <motion.div
                  layoutId="nav-underline"
                  className="absolute bottom-0 left-0 right-0 h-px bg-steel-blue"
                />
              )}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:block bg-white text-obsidian px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-steel-blue hover:text-white transition-colors">
            Contact
          </button>
          
          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center glass-morphism rounded-full text-white"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-4 right-4 lg:hidden glass-morphism rounded-3xl p-8 z-40"
          >
            <div className="flex flex-col gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "text-sm font-bold uppercase tracking-[0.2em] transition-colors",
                    location.pathname === item.path ? "text-steel-blue" : "text-white/60"
                  )}
                >
                  {item.name}
                </Link>
              ))}
              <hr className="border-white/10" />
              <button className="w-full bg-white text-obsidian py-4 rounded-full text-xs font-bold uppercase tracking-widest">
                Contact Us
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
