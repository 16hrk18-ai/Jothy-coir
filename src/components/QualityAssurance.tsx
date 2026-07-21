import { motion } from 'motion/react';
import { QA_STANDARDS } from '../data';
import { ShieldCheck, FlaskConical, Truck, Award, Settings, Sparkles } from 'lucide-react';

const iconMap = {
  ShieldCheck: ShieldCheck,
  FlaskConical: FlaskConical,
  Truck: Truck,
  Award: Award,
  Settings: Settings,
  Sparkles: Sparkles,
};

export default function QualityAssurance() {
  return (
    <section id="quality" className="py-24 bg-surface-container-low border-y border-outline-variant/20">
      <div className="px-6 md:px-12 xl:px-20 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-sans text-sm font-bold uppercase tracking-widest mb-3 block">
            Manufacturing Protocols
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-on-surface">
            Quality Assurance Standards
          </h2>
        </div>

        {/* Quality Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {QA_STANDARDS.map((std, idx) => {
            const IconComponent = iconMap[std.iconName] || ShieldCheck;
            return (
              <motion.div
                key={std.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="p-8 md:p-10 rounded-2xl bg-white border border-outline-variant/30 hover:border-primary/30 transition-all duration-300 group shadow-sm flex flex-col items-start"
              >
                {/* Custom Styled Icon wrapper */}
                <div className="w-14 h-14 rounded-xl bg-primary-fixed/20 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-on-primary transition-all duration-300">
                  <IconComponent className="w-7 h-7" />
                </div>

                <h3 className="font-display text-xl font-bold text-on-surface mb-3 group-hover:text-primary transition-colors">
                  {std.title}
                </h3>
                
                <p className="text-on-surface-variant text-sm md:text-base leading-relaxed">
                  {std.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
