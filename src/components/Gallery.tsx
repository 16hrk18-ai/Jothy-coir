import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';
import { ZoomIn } from 'lucide-react';

export default function Gallery() {
  const [filter, setFilter] = useState<'all' | 'processing' | 'inventory'>('all');
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const filteredItems = GALLERY_ITEMS.filter(item => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  return (
    <section id="gallery" className="py-24 bg-surface-container-low">
      <div className="px-6 md:px-12 xl:px-20 max-w-7xl mx-auto">
        
        {/* Section Header with Filters */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div>
            <span className="text-primary font-sans text-sm font-bold uppercase tracking-widest mb-3 block">
              Operations Tour
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-on-surface">
              Facility &amp; Logistics Hub
            </h2>
          </div>

          {/* Fully Functional Filters */}
          <div className="flex flex-wrap gap-3 bg-white p-1.5 rounded-full shadow-sm border border-outline-variant/20">
            {(['all', 'processing', 'inventory'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                  filter === cat
                    ? 'bg-primary text-white shadow-md'
                    : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
                }`}
                id={`filter-${cat}`}
              >
                {cat === 'all' ? 'All Units' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid with Motion AnimatePresence */}
        <motion.div 
          layout 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="rounded-xl overflow-hidden group relative bg-white border border-outline-variant/10 shadow-sm cursor-pointer"
                onClick={() => setSelectedImg(item.image)}
                id={`gallery-item-${item.id}`}
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    loading="lazy" 
                    src={item.image}
                  />
                  {/* Subtle dark hover mask */}
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="bg-white/90 p-3 rounded-full text-primary shadow-lg backdrop-blur-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <ZoomIn size={20} />
                    </div>
                  </div>
                </div>

                {/* Info Bar */}
                <div className="p-5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-secondary mb-1 block">
                    {item.category}
                  </span>
                  <h4 className="font-display font-bold text-on-surface text-base mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedImg && (
          <div 
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
            onClick={() => setSelectedImg(null)}
            id="gallery-lightbox"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-5xl w-full max-h-[85vh] flex items-center justify-center"
            >
              <img 
                src={selectedImg} 
                alt="Enlarged Jothy Coir operation facility view" 
                className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
              />
              <p className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-white/70 text-xs font-semibold font-sans tracking-wide">
                Click anywhere to close
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
