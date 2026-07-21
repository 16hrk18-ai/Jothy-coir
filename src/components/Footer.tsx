import { Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full pt-20 pb-12 bg-white border-t border-outline-variant/30">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-16 px-6 md:px-12 xl:px-20 max-w-7xl mx-auto">
        
        {/* Brand Block */}
        <div className="lg:col-span-2">
          <div className="font-display text-2xl md:text-3xl font-extrabold text-primary mb-6 tracking-tighter">
            Jothy Coir
          </div>
          <p className="text-on-surface-variant text-sm md:text-base max-w-sm mb-8 leading-relaxed">
            Global manufacturer of standardized coir substrates. Supporting agricultural productivity through engineered growing media solutions.
          </p>
        </div>

        {/* Column 1: Products */}
        <div>
          <h5 className="font-display font-extrabold text-primary mb-6 text-xs uppercase tracking-widest">
            Products
          </h5>
          <ul className="space-y-4 text-on-surface-variant text-sm font-medium">
            <li>
              <button onClick={() => scrollToSection('products')} className="hover:text-primary transition-colors cursor-pointer text-left">
                Cocopeat Blocks
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('products')} className="hover:text-primary transition-colors cursor-pointer text-left">
                Industrial Fibre
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('products')} className="hover:text-primary transition-colors cursor-pointer text-left">
                Hydroponic Slabs
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('products')} className="hover:text-primary transition-colors cursor-pointer text-left">
                Erosion Control
              </button>
            </li>
          </ul>
        </div>

        {/* Column 2: Operations */}
        <div>
          <h5 className="font-display font-extrabold text-primary mb-6 text-xs uppercase tracking-widest">
            Operations
          </h5>
          <ul className="space-y-4 text-on-surface-variant text-sm font-medium">
            <li>
              <button onClick={() => scrollToSection('quality')} className="hover:text-primary transition-colors cursor-pointer text-left">
                Export Standards
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('infrastructure')} className="hover:text-primary transition-colors cursor-pointer text-left">
                Logistics Partners
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('quality')} className="hover:text-primary transition-colors cursor-pointer text-left">
                Laboratory Access
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('gallery')} className="hover:text-primary transition-colors cursor-pointer text-left">
                Facility Tour
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Resources */}
        <div>
          <h5 className="font-display font-extrabold text-primary mb-6 text-xs uppercase tracking-widest">
            Resources
          </h5>
          <ul className="space-y-4 text-on-surface-variant text-sm font-medium">
            <li>
              <button onClick={() => scrollToSection('downloads')} className="hover:text-primary transition-colors cursor-pointer text-left">
                Technical TDS
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('infrastructure')} className="hover:text-primary transition-colors cursor-pointer text-left">
                Sustainability
              </button>
            </li>
            <li>
              <button onClick={() => alert('Jothy Coir takes user privacy seriously. All data is managed in compliance with global agricultural export regulations.')} className="hover:text-primary transition-colors cursor-pointer text-left">
                Privacy Policy
              </button>
            </li>
          </ul>
        </div>

      </div>

      {/* Footer Bottom Row */}
      <div className="px-6 md:px-12 xl:px-20 max-w-7xl mx-auto mt-20 pt-8 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-6 text-on-surface-variant text-[10px] font-bold tracking-[0.2em] uppercase">
        <div>
          © {currentYear} Jothy Coir Products Pvt Ltd. All Rights Reserved.
        </div>
        <div className="flex items-center gap-8">
          <span>Pollachi, India Hub</span>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noreferrer"
            className="hover:text-primary transition-colors inline-flex items-center gap-1.5 focus:ring-1 focus:ring-primary rounded px-1"
          >
            <Linkedin size={12} className="stroke-[2.5]" /> LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
