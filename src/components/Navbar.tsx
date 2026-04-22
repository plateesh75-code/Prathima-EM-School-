import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SCHOOL_INFO, ASSETS } from '../constants';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Academics', href: '#academics' },
    { name: 'Features', href: '#features' },
    { name: 'Admissions', href: '#admissions' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className={`fixed top-0 w-full z-[60] transition-transform duration-300 ${scrolled ? '-translate-y-full' : 'translate-y-0'} hidden md:block`}>
        <div className="bg-school-blue-dark text-white/90 py-2 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-xs font-medium tracking-wide">
            <div className="flex items-center gap-6">
              <a href={`mailto:${SCHOOL_INFO.email}`} className="flex items-center gap-2 hover:text-school-orange transition-colors">
                <Mail size={14} className="text-school-orange" />
                {SCHOOL_INFO.email}
              </a>
              <a href={`tel:${SCHOOL_INFO.phones[0]}`} className="flex items-center gap-2 hover:text-school-orange transition-colors">
                <Phone size={14} className="text-school-orange" />
                +91 {SCHOOL_INFO.phones[0]}
              </a>
            </div>
            <div className="flex items-center gap-4">
              <span>School Timings: 9 AM - 5 PM</span>
            </div>
          </div>
        </div>
      </div>

      <nav 
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? 'top-0 bg-white shadow-md py-2' : 'top-0 md:top-8 bg-transparent py-4'
        }`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center overflow-hidden shadow-md border-2 border-school-orange/20 hover:scale-105 transition-transform duration-300">
              <img 
                src={ASSETS.logo} 
                alt="Prathima School Logo" 
                className="w-full h-full object-contain p-1" 
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Removed text spans since logo already contains "PRATHIMA ENGLISH MEDIUM SCHOOL" */}
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-school-orange ${
                  scrolled ? 'text-slate-700' : 'text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#admissions"
              className="bg-school-orange text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/20"
            >
              Enroll Now
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${scrolled ? 'text-slate-900' : 'text-white'}`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-3 text-base font-medium text-slate-700 transition-colors hover:bg-school-cream hover:text-school-blue"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 px-3 flex flex-col gap-4">
                 <a 
                  href={`tel:${SCHOOL_INFO.phones[0]}`}
                  className="flex items-center gap-2 text-school-blue font-medium"
                >
                  <Phone size={18} /> {SCHOOL_INFO.phones[0]}
                </a>
                <a 
                  href="#admissions"
                  onClick={() => setIsOpen(false)}
                  className="w-full bg-school-blue text-white text-center py-3 rounded-xl font-bold shadow-lg"
                >
                  Apply Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
    </>
  );
}
