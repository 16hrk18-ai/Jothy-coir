import { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Download, Check, HelpCircle } from 'lucide-react';

export default function Documentation() {
  const [downloadingProfile, setDownloadingProfile] = useState(false);
  const [downloadingTDS, setDownloadingTDS] = useState(false);
  const [profileProgress, setProfileProgress] = useState(0);
  const [tdsProgress, setTdsProgress] = useState(0);
  const [downloadedProfile, setDownloadedProfile] = useState(false);
  const [downloadedTDS, setDownloadedTDS] = useState(false);

  const triggerDownload = (type: 'profile' | 'tds') => {
    if (type === 'profile') {
      if (downloadedProfile) return;
      setDownloadingProfile(true);
      setProfileProgress(0);
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 15) + 10;
        if (progress >= 100) {
          setProfileProgress(100);
          setDownloadingProfile(false);
          setDownloadedProfile(true);
          clearInterval(interval);
        } else {
          setProfileProgress(progress);
        }
      }, 200);
    } else {
      if (downloadedTDS) return;
      setDownloadingTDS(true);
      setTdsProgress(0);
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 15) + 10;
        if (progress >= 100) {
          setTdsProgress(100);
          setDownloadingTDS(false);
          setDownloadedTDS(true);
          clearInterval(interval);
        } else {
          setTdsProgress(progress);
        }
      }, 200);
    }
  };

  const handleRequestLabAnalysis = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      // Trigger preset on form (we can communicate this using a custom event or a shared context)
      const selectEl = document.getElementById('product-select-field') as HTMLSelectElement;
      if (selectEl) {
        selectEl.value = 'Custom Mix Substrate';
      }
      const textareaEl = document.getElementById('technical-needs-field') as HTMLTextAreaElement;
      if (textareaEl) {
        textareaEl.value = 'Hello, we would like to request an official laboratory analysis report for EC & pH chemical compliance.';
      }
    }
  };

  return (
    <section id="downloads" className="py-24 bg-white">
      <div className="px-6 md:px-12 xl:px-20 max-w-7xl mx-auto border-y border-outline-variant/20 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Block - Downloads */}
          <div>
            <span className="text-primary font-sans text-sm font-bold uppercase tracking-widest mb-3 block">
              B2B Resources
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-on-surface mb-6">
              Technical Documentation
            </h2>
            <p className="text-on-surface-variant text-base md:text-lg mb-10 max-w-xl leading-relaxed">
              Access comprehensive product specifications and verification documents required for procurement, quality audits, and industrial compliance.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Card 1: Company Profile */}
              <button 
                onClick={() => triggerDownload('profile')}
                disabled={downloadingProfile}
                className={`relative overflow-hidden flex items-center gap-4 p-5 rounded-xl border text-left transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer ${
                  downloadedProfile 
                    ? 'bg-primary/5 border-primary text-primary' 
                    : 'bg-surface-container-low border-outline-variant/30 hover:bg-primary hover:text-white group'
                }`}
                id="download-profile-btn"
              >
                {/* Simulated Download Progress Bar */}
                {downloadingProfile && (
                  <div 
                    className="absolute left-0 top-0 bottom-0 bg-primary-fixed-dim/30 transition-all duration-150" 
                    style={{ width: `${profileProgress}%` }}
                  />
                )}

                <div className={`p-2.5 rounded-lg ${downloadedProfile ? 'bg-primary text-white' : 'bg-white text-primary group-hover:bg-white/20 group-hover:text-white'} transition-colors relative z-10`}>
                  {downloadedProfile ? <Check size={20} /> : <FileText size={20} />}
                </div>

                <div className="relative z-10">
                  <div className="font-bold text-sm">
                    {downloadingProfile 
                      ? `Downloading ${profileProgress}%` 
                      : downloadedProfile 
                        ? 'Company Profile Ready' 
                        : 'Company Profile'
                    }
                  </div>
                  <div className={`text-[10px] ${downloadedProfile ? 'text-primary/70' : 'text-on-surface-variant group-hover:text-white/70'}`}>
                    {downloadedProfile ? 'Saved as PDF' : 'PDF, 4.2 MB'}
                  </div>
                </div>
              </button>

              {/* Card 2: Technical Data Sheet */}
              <button 
                onClick={() => triggerDownload('tds')}
                disabled={downloadingTDS}
                className={`relative overflow-hidden flex items-center gap-4 p-5 rounded-xl border text-left transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer ${
                  downloadedTDS 
                    ? 'bg-primary/5 border-primary text-primary' 
                    : 'bg-surface-container-low border-outline-variant/30 hover:bg-primary hover:text-white group'
                }`}
                id="download-tds-btn"
              >
                {/* Simulated Download Progress Bar */}
                {downloadingTDS && (
                  <div 
                    className="absolute left-0 top-0 bottom-0 bg-primary-fixed-dim/30 transition-all duration-150" 
                    style={{ width: `${tdsProgress}%` }}
                  />
                )}

                <div className={`p-2.5 rounded-lg ${downloadedTDS ? 'bg-primary text-white' : 'bg-white text-primary group-hover:bg-white/20 group-hover:text-white'} transition-colors relative z-10`}>
                  {downloadedTDS ? <Check size={20} /> : <Download size={20} />}
                </div>

                <div className="relative z-10">
                  <div className="font-bold text-sm">
                    {downloadingTDS 
                      ? `Downloading ${tdsProgress}%` 
                      : downloadedTDS 
                        ? 'TDS Data sheet Ready' 
                        : 'Technical Data Sheet'
                    }
                  </div>
                  <div className={`text-[10px] ${downloadedTDS ? 'text-primary/70' : 'text-on-surface-variant group-hover:text-white/70'}`}>
                    {downloadedTDS ? 'Saved as PDF' : 'PDF, 8.5 MB'}
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Right Block - Spec Table Container */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-surface-container rounded-2xl p-8 md:p-12 relative overflow-hidden border border-outline-variant/25 shadow-sm"
          >
            <h3 className="font-display text-xl md:text-2xl font-bold mb-8 text-on-surface flex items-center justify-between">
              Export Specifications 
              <span className="text-xs font-semibold uppercase tracking-wider text-secondary bg-white border border-outline-variant/30 px-3 py-1 rounded-full">
                Global Standards
              </span>
            </h3>

            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4">
                <span className="text-on-surface-variant font-medium">Standard Moisture</span>
                <span className="font-bold text-primary text-base md:text-lg">&lt; 15%</span>
              </div>
              <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4">
                <span className="text-on-surface-variant font-medium">Buffered EC Range</span>
                <span className="font-bold text-primary text-base md:text-lg">&lt; 0.5 mS/cm</span>
              </div>
              <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4">
                <span className="text-on-surface-variant font-medium">Expansion Volume</span>
                <span className="font-bold text-primary text-base md:text-lg">1:5 - 1:8</span>
              </div>
              <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4">
                <span className="text-on-surface-variant font-medium">Substrate pH</span>
                <span className="font-bold text-primary text-base md:text-lg">5.5 - 6.5</span>
              </div>
            </div>

            <button 
              onClick={handleRequestLabAnalysis}
              className="w-full mt-10 py-4.5 bg-white border-2 border-primary text-primary rounded-xl font-bold hover:bg-primary hover:text-white btn-polish focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer text-center text-sm tracking-wide"
              id="request-lab-analysis-btn"
            >
              Request Laboratory Analysis
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
