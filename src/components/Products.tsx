import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS } from '../data';
import { Product } from '../types';
import { Info, Calculator, X, ChevronRight, Check } from 'lucide-react';

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Calculator states
  const [length, setLength] = useState<number>(10);
  const [width, setWidth] = useState<number>(5);
  const [depth, setDepth] = useState<number>(0.15); // in meters
  const [calculatedBlocks, setCalculatedBlocks] = useState<number | null>(null);

  const calculateVolume = () => {
    // 5kg block expands to approx 75 liters (0.075 cubic meters)
    const volumeCubicMeters = length * width * depth;
    const litersNeeded = volumeCubicMeters * 1000;
    const blocksNeeded = Math.ceil(litersNeeded / 75);
    setCalculatedBlocks(blocksNeeded);
  };

  const handleOpenSpecs = (product: Product) => {
    setSelectedProduct(product);
    // Reset calculator
    setCalculatedBlocks(null);
  };

  return (
    <section id="products" className="py-24 bg-white">
      <div className="px-6 md:px-12 xl:px-20 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-sans text-sm font-bold uppercase tracking-widest mb-3 block">
            Product Portfolio
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-on-surface">
            Industrial Coir Solutions
          </h2>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product, idx) => (
            <motion.article 
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="flex flex-col bg-surface-container-low rounded-xl overflow-hidden hover-lift border border-outline-variant/20"
            >
              {/* Image Container with hover zoom */}
              <div className="h-64 overflow-hidden relative group">
                <img 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  loading="lazy" 
                  src={product.image}
                />
                <div className="absolute top-4 right-4 bg-primary/95 text-white text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm shadow-md">
                  EC-Controlled
                </div>
              </div>

              {/* Product Content */}
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="font-display text-xl md:text-2xl font-bold text-on-surface mb-3">
                  {product.name}
                </h3>
                <p className="text-on-surface-variant text-sm md:text-base mb-6 flex-grow leading-relaxed">
                  {product.description}
                </p>
                
                {/* Specs quick grid */}
                <div className="grid grid-cols-2 gap-2.5 mb-6 text-xs bg-white p-4 rounded-lg border border-outline-variant/10">
                  <div className="flex justify-between border-r border-outline-variant/20 pr-2">
                    <span className="text-on-surface-variant">EC Level:</span>
                    <span className="font-semibold text-primary">{product.specs.ecRange}</span>
                  </div>
                  <div className="flex justify-between pl-2">
                    <span className="text-on-surface-variant">pH:</span>
                    <span className="font-semibold text-primary">{product.specs.ph}</span>
                  </div>
                </div>

                <button 
                  onClick={() => handleOpenSpecs(product)}
                  className="w-full bg-primary text-on-primary py-3.5 rounded-lg font-sans font-semibold text-sm tracking-wide btn-polish focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer flex items-center justify-center gap-2"
                  id={`spec-btn-${product.id}`}
                >
                  <Info size={16} />
                  Technical Specifications
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Specification & Interactive Calculator Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              id="spec-modal"
            >
              {/* Modal Header */}
              <div className="sticky top-0 bg-white border-b border-outline-variant/30 px-6 py-5 flex justify-between items-center z-10">
                <h3 className="font-display text-xl md:text-2xl font-bold text-on-surface">
                  {selectedProduct.name} - Technical Specs
                </h3>
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="p-1.5 rounded-full hover:bg-surface-container text-on-surface-variant transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
                  id="close-spec-modal"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 md:p-8 space-y-8">
                {/* Spec Table */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-display font-semibold text-primary text-lg mb-4 flex items-center gap-2">
                      <ChevronRight size={18} className="text-secondary" /> Key Product Features
                    </h4>
                    <ul className="space-y-3">
                      {selectedProduct.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-on-surface-variant">
                          <span className="p-0.5 rounded-full bg-primary-fixed text-primary mt-1 flex-shrink-0">
                            <Check size={12} className="stroke-[3]" />
                          </span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-display font-semibold text-primary text-lg mb-4 flex items-center gap-2">
                      <ChevronRight size={18} className="text-secondary" /> Chemical &amp; Physical Profile
                    </h4>
                    <div className="border border-outline-variant/30 rounded-xl overflow-hidden text-sm divide-y divide-outline-variant/20">
                      <div className="grid grid-cols-2 p-3.5 bg-surface-container-low">
                        <span className="font-medium text-on-surface-variant">Standard Moisture</span>
                        <span className="font-bold text-primary text-right">{selectedProduct.specs.moisture}</span>
                      </div>
                      <div className="grid grid-cols-2 p-3.5 bg-white">
                        <span className="font-medium text-on-surface-variant">Electrical Conductivity (EC)</span>
                        <span className="font-bold text-primary text-right">{selectedProduct.specs.ecRange}</span>
                      </div>
                      <div className="grid grid-cols-2 p-3.5 bg-surface-container-low">
                        <span className="font-medium text-on-surface-variant">Expansion Ratio</span>
                        <span className="font-bold text-primary text-right">{selectedProduct.specs.expansion}</span>
                      </div>
                      <div className="grid grid-cols-2 p-3.5 bg-white">
                        <span className="font-medium text-on-surface-variant">Substrate pH Range</span>
                        <span className="font-bold text-primary text-right">{selectedProduct.specs.ph}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Optional Calculator for 5kg block & Buffered bags */}
                {selectedProduct.id !== 'coir-fibre' && (
                  <div className="bg-surface-container-low border border-primary-fixed-dim/30 rounded-xl p-6">
                    <h4 className="font-display font-bold text-primary text-base md:text-lg mb-3 flex items-center gap-2">
                      <Calculator size={18} className="text-secondary" />
                      Interactive Block Calculator
                    </h4>
                    <p className="text-xs text-on-surface-variant mb-5">
                      Estimate the total number of blocks needed for your specific volume. Input your bed/greenhouse sector dimensions below:
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                          Length (Meters)
                        </label>
                        <input 
                          type="number" 
                          value={length}
                          onChange={(e) => setLength(Math.max(0, parseFloat(e.target.value) || 0))}
                          className="w-full bg-white border border-outline-variant/30 rounded-lg px-3.5 py-2 text-sm text-on-surface focus:outline-none focus:border-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                          Width (Meters)
                        </label>
                        <input 
                          type="number" 
                          value={width}
                          onChange={(e) => setWidth(Math.max(0, parseFloat(e.target.value) || 0))}
                          className="w-full bg-white border border-outline-variant/30 rounded-lg px-3.5 py-2 text-sm text-on-surface focus:outline-none focus:border-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                          Bed Depth (Meters)
                        </label>
                        <input 
                          type="number" 
                          step="0.01"
                          value={depth}
                          onChange={(e) => setDepth(Math.max(0, parseFloat(e.target.value) || 0))}
                          className="w-full bg-white border border-outline-variant/30 rounded-lg px-3.5 py-2 text-sm text-on-surface focus:outline-none focus:border-primary"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 border-t border-outline-variant/20">
                      <button 
                        onClick={calculateVolume}
                        className="w-full sm:w-auto bg-primary text-white text-xs font-semibold px-5 py-2.5 rounded-lg btn-polish cursor-pointer"
                        id="calculate-spec-btn"
                      >
                        Calculate Requirements
                      </button>
                      
                      {calculatedBlocks !== null && (
                        <div className="text-center sm:text-right">
                          <span className="text-xs text-on-surface-variant">Estimated Blocks Needed: </span>
                          <span className="font-display text-lg font-extrabold text-primary block sm:inline">
                            {calculatedBlocks} Blocks
                          </span>
                          <span className="text-[10px] text-on-surface-variant block">
                            (Volume: {(length * width * depth).toFixed(2)} m³ / ~{(length * width * depth * 1000).toFixed(0)} Liters)
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="border-t border-outline-variant/20 px-6 py-4 flex justify-between items-center bg-surface-container-low">
                <span className="text-xs text-on-surface-variant font-medium">Standard B2B packing options available.</span>
                <button
                  onClick={() => {
                    setSelectedProduct(null);
                    const el = document.getElementById('contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-primary text-on-primary text-xs font-semibold px-5 py-2.5 rounded-lg btn-polish cursor-pointer"
                  id="modal-bulk-inquiry"
                >
                  Inquire This Product
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
