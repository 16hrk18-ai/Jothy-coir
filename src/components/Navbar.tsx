import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Track active section
      const sections = ['home', 'products', 'quality', 'infrastructure', 'gallery', 'downloads', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'Products', id: 'products' },
    { label: 'Quality', id: 'quality' },
    { label: 'Operations', id: 'gallery' },
    { label: 'Contact', id: 'contact' },
  ];

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offset = 80; // height of fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 w-full z-[100] transition-all duration-300 ${
          isScrolled 
            ? 'py-3.5 shadow-md border-b border-outline-variant/30' 
            : 'py-5 border-b border-outline-variant/10'
        } glass-nav`}
      >
        <div className="flex justify-between items-center w-full px-6 md:px-12 xl:px-20 mx-auto max-w-7xl">
          {/* Logo */}
          <button 
            onClick={() => scrollToSection('home')}
            className="font-display text-2xl md:text-3xl font-extrabold tracking-tighter text-primary cursor-pointer focus:outline-none"
            id="nav-logo"
          >
            Jothy Coir
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-10 items-center">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`font-sans text-sm font-semibold tracking-wide cursor-pointer pb-1 transition-all duration-200 border-b-2 hover:text-primary ${
                  activeSection === link.id || (link.id === 'gallery' && activeSection === 'gallery')
                    ? 'text-primary border-primary font-bold'
                    : 'text-on-surface-variant border-transparent'
                } focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded`}
                id={`nav-link-${link.id}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-primary text-on-primary px-6 py-2.5 rounded-lg font-sans text-sm font-semibold shadow-lg shadow-primary/10 btn-polish focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
              id="nav-cta-desktop"
            >
              Request Bulk Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-primary focus:outline-none"
              aria-label="Toggle menu"
              id="mobile-menu-toggle"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[60px] z-[99] bg-white border-b border-outline-variant/30 shadow-xl md:hidden px-6 py-8 flex flex-col gap-6"
            id="mobile-menu-drawer"
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`font-sans text-lg font-medium text-left py-2 border-b border-surface-container ${
                  activeSection === link.id
                    ? 'text-primary font-semibold'
                    : 'text-on-surface-variant'
                }`}
                id={`mobile-nav-link-${link.id}`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full bg-primary text-on-primary py-4 rounded-lg font-sans text-base font-semibold shadow-md shadow-primary/10 text-center btn-polish cursor-pointer"
              id="nav-cta-mobile"
            >
              Request Bulk Quote
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
