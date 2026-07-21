import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { STATS } from '../data';

function StatCounter({ target, label, prefix = '', suffix = '', duration = 1500, isText = false, displayText = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView || isText) return;

    let start = 0;
    const end = target;
    const totalSteps = 50;
    const stepTime = Math.max(duration / totalSteps, 15);
    const increment = (end - start) / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target, duration, isText]);

  return (
    <div ref={ref} className="text-center p-6 bg-white rounded-xl border border-outline-variant/20 shadow-sm hover:border-primary/20 transition-all">
      <div className="text-primary font-display text-4xl md:text-5xl font-extrabold mb-2.5">
        {isText ? displayText : `${prefix}${count}${suffix}`}
      </div>
      <div className="text-on-surface-variant font-sans font-semibold uppercase tracking-widest text-xs">
        {label}
      </div>
    </div>
  );
}

export default function Infrastructure() {
  return (
    <section id="infrastructure" className="py-24 bg-white">
      <div className="px-6 md:px-12 xl:px-20 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-sans text-sm font-bold uppercase tracking-widest mb-3 block">
            Facility Overview
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-on-surface">
            Production Infrastructure
          </h2>
        </div>

        {/* Large Featured Facility Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="relative rounded-2xl overflow-hidden shadow-xl mb-16 h-[400px] md:h-[550px] border border-outline-variant/10"
        >
          <img 
            alt="Automated triple-washing and processing line for high-grade cocopeat" 
            className="w-full h-full object-cover" 
            loading="lazy" 
            src="https://lh3.googleusercontent.com/aida/AP1WRLu86w6iNXv3O_UB1N1_g_YXJt-7_u4dbrj51nwSrPBxMq15aqHqaPb6vDVcqs8cwNVLyP8o7dXCCRZyVmefxDQklsJCaamTpvQDYo2LrTc-qSVRNkfHDs7HViha5b4_BwZCIQprbvLeFm3bk5ly8G37C9XxanSIsu59cazUc1SVWGWPwWemZFO9sbfFJg6h76n3h3WJm5HLvoBAxhFt2v8ygNOgQgrWmk1cevzUzuoa1SWCoDXOAKSUTILH"
          />
          {/* Immersive overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
          
          <div className="absolute bottom-8 left-8 right-8 md:bottom-16 md:left-16 max-w-2xl text-white">
            <span className="bg-primary-fixed/25 text-primary-fixed border border-primary-fixed/30 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full backdrop-blur-md mb-4 inline-block">
              Continuous Operation Since 2009
            </span>
            <h3 className="font-display text-2xl md:text-4xl font-extrabold mb-4">
              Consistent Processing
            </h3>
            <p className="text-white/80 text-sm md:text-lg leading-relaxed font-sans">
              Our facility utilizes automated washing and compression systems to maintain chemical and physical uniformity across all export consignments.
            </p>
          </div>
        </motion.div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <StatCounter 
            target={15} 
            label="Years of Experience" 
          />
          <StatCounter 
            target={10} 
            suffix="+" 
            label="Product Categories" 
          />
          <StatCounter 
            target={100} 
            isText={true}
            displayText="Export"
            label="Quality Standards" 
          />
          <StatCounter 
            target={450} 
            suffix=" TN"
            label="Tons Monthly Capacity" 
          />
        </div>

      </div>
    </section>
  );
}
