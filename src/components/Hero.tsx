import { motion } from 'motion/react';
import { ShieldCheck, MapPin, Factory } from 'lucide-react';

export default function Hero() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToDownloads = () => {
    const el = document.getElementById('downloads');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[92vh] md:h-[95vh] w-full flex items-center overflow-hidden pt-24"
    >
      {/* Background with Dark/Green Gradients for immersive reading */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/20 md:to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
        <img 
          alt="Large-scale Pollachi Coir manufacturing facility with industrial processing units" 
          className="w-full h-full object-cover scale-105" 
          src="https://lh3.googleusercontent.com/aida/AP1WRLsibrVqaErCx6Zi4_d7K7QwPV1LRRExorCuZ4iJGH5p0KPG_jacp5BKCa1BD0-rUx74mc_L9PnwSVJvZ3SlcxrPk2KByOhhFyCbVLoJ4SwdxsyTWuZUtQu5SoixNh0aO06qV6R4fORm3w3QSERxZfirmtP03LK9VPGMLRqNNLgzoRlMqLlNnU6VPsCMTs922wijVHCmchd9e1iCfJ8S0C4DVKuenSM9yhWh_WClxEIkLiClvbPY8WYlFdD"
        />
      </div>

      <div className="relative z-20 px-6 md:px-12 xl:px-20 max-w-7xl mx-auto w-full text-white">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.2, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          {/* Main Slogan */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[64px] leading-tight font-extrabold tracking-tight mb-6">
            High-Yield Substrates.<br />
            <span className="text-primary-fixed block sm:inline mt-2 sm:mt-0">
              Engineered for Global Export.
            </span>
          </h1>

          {/* Core Description */}
          <p className="font-sans text-base sm:text-lg md:text-xl text-white/90 mb-10 max-w-2xl leading-relaxed">
            Direct manufacturing of EC-controlled organic growing media. Supplying commercial horticulture and civil engineering sectors with standardized coir solutions since 2009.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-16">
            <button 
              onClick={scrollToContact}
              className="w-full sm:w-auto bg-primary text-on-primary px-10 py-4.5 rounded-lg font-sans font-semibold tracking-wide shadow-2xl hover:shadow-primary/40 text-center btn-polish cursor-pointer"
              id="hero-cta-inquiry"
            >
              Start Bulk Inquiry
            </button>
            <button 
              onClick={scrollToDownloads}
              className="w-full sm:w-auto border border-white/40 text-white px-10 py-4.5 rounded-lg font-sans font-semibold tracking-wide hover:bg-white/10 backdrop-blur-md transition-all text-center btn-polish cursor-pointer"
              id="hero-cta-tech"
            >
              View Technical Sheets
            </button>
          </div>

          {/* Highlight Cards / Indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 md:gap-10 border-t border-white/20 pt-10">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-white/10 text-primary-fixed">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-white/80 font-sans font-semibold uppercase tracking-widest text-xs">
                Certified Manufacturing Hub
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-white/10 text-primary-fixed">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="text-white/80 font-sans font-semibold uppercase tracking-widest text-xs">
                Pollachi, India Export Hub
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-white/10 text-primary-fixed">
                <Factory className="w-5 h-5" />
              </div>
              <span className="text-white/80 font-sans font-semibold uppercase tracking-widest text-xs">
                Direct Facility Source
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
