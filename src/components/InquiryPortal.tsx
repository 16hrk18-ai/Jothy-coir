import { useState, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Mail, MessageSquare, ArrowRight, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import { InquiryFormData } from '../types';

export default function InquiryPortal() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [referenceId, setReferenceId] = useState('');

  const [formData, setFormData] = useState<InquiryFormData>({
    companyName: '',
    importRegion: '',
    contactPerson: '',
    businessPhone: '',
    productCategory: '5kg Cocopeat Blocks',
    estimatedTonnage: '',
    shippingPreference: '40ft HC',
    corporateEmail: '',
    technicalNeeds: ''
  });

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear errors when typing
    setErrors([]);
  };

  const validateStep = (currentStep: number) => {
    const stepErrors: string[] = [];
    if (currentStep === 1) {
      if (!formData.companyName.trim()) stepErrors.push('Company Name is required.');
      if (!formData.importRegion.trim()) stepErrors.push('Import Region/Country is required.');
      if (!formData.contactPerson.trim()) stepErrors.push('Contact Person Name is required.');
      if (!formData.businessPhone.trim()) stepErrors.push('Contact Phone is required.');
    } else if (currentStep === 3) {
      if (!formData.corporateEmail.trim()) {
        stepErrors.push('Corporate Email is required.');
      } else if (!/\S+@\S+\.\S+/.test(formData.corporateEmail)) {
        stepErrors.push('Please enter a valid corporate email address.');
      }
    }
    setErrors(stepErrors);
    return stepErrors.length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(step)) {
      setStep((prev) => (prev + 1) as any);
    }
  };

  const handlePrevStep = () => {
    setErrors([]);
    setStep((prev) => (prev - 1) as any);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!validateStep(3)) return;

    setIsSubmitting(true);
    
    // Simulate real database & email submission loading state
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Generate a realistic B2B reference ID
      const randomId = Math.floor(1000 + Math.random() * 9000);
      setReferenceId(`JC-2026-${randomId}`);
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 xl:px-20 max-w-7xl mx-auto">
      <div className="bg-primary rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 shadow-2xl border border-primary-container">
        
        {/* Left Side: Interactive 3-Step Inquiry Portal Form */}
        <div className="p-8 sm:p-12 md:p-16 bg-white flex flex-col justify-between min-h-[580px] relative">
          
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.div
                key="form-container"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col h-full justify-between"
              >
                <div>
                  {/* Step Header */}
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-on-background">
                      Inquiry Portal
                    </h2>
                    <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary-fixed/20 px-3 py-1 rounded-full">
                      Step {step} of 3
                    </span>
                  </div>

                  {/* Progress Line */}
                  <div className="h-1.5 bg-surface-container w-full rounded-full overflow-hidden mb-10">
                    <div 
                      className="h-full bg-primary transition-all duration-300 rounded-full" 
                      style={{ width: `${step * 33.33}%` }}
                    />
                  </div>

                  {/* Errors block */}
                  {errors.length > 0 && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded text-red-700 text-xs flex items-start gap-2.5"
                    >
                      <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold uppercase tracking-wider mb-0.5 text-[10px]">Verification Needed</div>
                        <ul className="list-disc pl-3 space-y-0.5">
                          {errors.map((err, i) => <li key={i}>{err}</li>)}
                        </ul>
                      </div>
                    </motion.div>
                  )}

                  {/* Form Container */}
                  <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                    
                    {/* STEP 1: Company Profile Info */}
                    {step === 1 && (
                      <motion.div
                        initial={{ opacity: 0, x: 15 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -15 }}
                        className="space-y-6"
                        key="step-1"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">
                              Company Name *
                            </label>
                            <input 
                              type="text"
                              name="companyName"
                              value={formData.companyName}
                              onChange={handleInputChange}
                              placeholder="Legal Entity"
                              className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg p-4 text-sm text-on-surface focus:outline-none focus:border-primary transition-colors"
                              required
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">
                              Import Region *
                            </label>
                            <input 
                              type="text"
                              name="importRegion"
                              value={formData.importRegion}
                              onChange={handleInputChange}
                              placeholder="Destination Country"
                              className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg p-4 text-sm text-on-surface focus:outline-none focus:border-primary transition-colors"
                              required
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">
                              Contact Person *
                            </label>
                            <input 
                              type="text"
                              name="contactPerson"
                              value={formData.contactPerson}
                              onChange={handleInputChange}
                              placeholder="Full Name"
                              className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg p-4 text-sm text-on-surface focus:outline-none focus:border-primary transition-colors"
                              required
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">
                              Business Phone *
                            </label>
                            <input 
                              type="tel"
                              name="businessPhone"
                              value={formData.businessPhone}
                              onChange={handleInputChange}
                              placeholder="+Country Code"
                              className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg p-4 text-sm text-on-surface focus:outline-none focus:border-primary transition-colors"
                              required
                            />
                          </div>
                        </div>

                        <button 
                          type="button"
                          onClick={handleNextStep}
                          className="w-full bg-primary text-on-primary py-4 rounded-lg font-bold btn-polish flex items-center justify-center gap-2 cursor-pointer text-sm tracking-wide mt-8"
                          id="step1-next-btn"
                        >
                          Next: Requirements <ArrowRight size={16} />
                        </button>
                      </motion.div>
                    )}

                    {/* STEP 2: Product Specs & Tonnage */}
                    {step === 2 && (
                      <motion.div
                        initial={{ opacity: 0, x: 15 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -15 }}
                        className="space-y-6"
                        key="step-2"
                      >
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">
                            Product Category
                          </label>
                          <select 
                            name="productCategory"
                            id="product-select-field"
                            value={formData.productCategory}
                            onChange={handleInputChange}
                            className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg p-4 text-sm text-on-surface focus:outline-none focus:border-primary transition-colors cursor-pointer"
                          >
                            <option value="5kg Cocopeat Blocks">5kg Cocopeat Blocks</option>
                            <option value="Industrial Coir Fibre">Industrial Coir Fibre</option>
                            <option value="Hydroponic Grow Bags">Hydroponic Grow Bags</option>
                            <option value="Custom Mix Substrate">Custom Mix Substrate</option>
                          </select>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">
                              Estimated Tonnage (Metric Tons)
                            </label>
                            <input 
                              type="number"
                              name="estimatedTonnage"
                              value={formData.estimatedTonnage}
                              onChange={handleInputChange}
                              placeholder="Min. 20 MT"
                              min="20"
                              className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg p-4 text-sm text-on-surface focus:outline-none focus:border-primary transition-colors"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">
                              Shipping Preference
                            </label>
                            <select 
                              name="shippingPreference"
                              value={formData.shippingPreference}
                              onChange={handleInputChange}
                              className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg p-4 text-sm text-on-surface focus:outline-none focus:border-primary transition-colors cursor-pointer"
                            >
                              <option value="20ft FCL">20ft FCL (Full Container)</option>
                              <option value="40ft HC">40ft HC (High Cube Container)</option>
                              <option value="Long-term Contract">Long-term Supply Contract</option>
                            </select>
                          </div>
                        </div>

                        <div className="flex gap-4 pt-4">
                          <button 
                            type="button"
                            onClick={handlePrevStep}
                            className="w-1/3 border border-outline text-on-surface-variant py-4 rounded-lg font-bold hover:bg-surface-container-low transition-colors flex items-center justify-center gap-1.5 cursor-pointer text-sm"
                            id="step2-back-btn"
                          >
                            <ArrowLeft size={16} /> Back
                          </button>
                          <button 
                            type="button"
                            onClick={handleNextStep}
                            className="w-2/3 bg-primary text-on-primary py-4 rounded-lg font-bold btn-polish flex items-center justify-center gap-2 cursor-pointer text-sm tracking-wide"
                            id="step2-next-btn"
                          >
                            Next: Final Details <ArrowRight size={16} />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 3: Corporate Contact & Tech Needs */}
                    {step === 3 && (
                      <motion.div
                        initial={{ opacity: 0, x: 15 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -15 }}
                        className="space-y-6"
                        key="step-3"
                      >
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">
                            Corporate Email *
                          </label>
                          <input 
                            type="email"
                            name="corporateEmail"
                            value={formData.corporateEmail}
                            onChange={handleInputChange}
                            placeholder="name@company.com"
                            className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg p-4 text-sm text-on-surface focus:outline-none focus:border-primary transition-colors"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-2">
                            Specific Technical Needs / Packing Specs
                          </label>
                          <textarea 
                            name="technicalNeeds"
                            id="technical-needs-field"
                            value={formData.technicalNeeds}
                            onChange={handleInputChange}
                            placeholder="pH/EC levels, port of discharge details, custom substrate ratio, or palletized packaging requirements..."
                            rows={4}
                            className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg p-4 text-sm text-on-surface focus:outline-none focus:border-primary transition-colors"
                          />
                        </div>

                        <div className="flex gap-4 pt-2">
                          <button 
                            type="button"
                            onClick={handlePrevStep}
                            className="w-1/3 border border-outline text-on-surface-variant py-4 rounded-lg font-bold hover:bg-surface-container-low transition-colors flex items-center justify-center gap-1.5 cursor-pointer text-sm"
                            id="step3-back-btn"
                          >
                            <ArrowLeft size={16} /> Back
                          </button>
                          <button 
                            type="button"
                            onClick={handleSubmit}
                            disabled={isSubmitting}
                            className="w-2/3 bg-primary text-on-primary py-4 rounded-lg font-bold btn-polish shadow-xl flex items-center justify-center gap-2 cursor-pointer text-sm tracking-wide disabled:opacity-50"
                            id="submit-inquiry-btn"
                          >
                            {isSubmitting ? 'Processing Inquiry...' : 'Submit Inquiry'}
                          </button>
                        </div>
                      </motion.div>
                    )}

                  </form>
                </div>

                <div className="text-[10px] text-on-surface-variant text-center pt-4 border-t border-outline-variant/10">
                  By submitting, you agree to connect with Jothy Coir global trade desk.
                </div>
              </motion.div>
            ) : (
              // Success Screen View
              <motion.div
                key="success-container"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-12 px-4 h-full"
              >
                <div className="w-16 h-16 bg-primary-fixed/20 text-primary rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-on-surface mb-3">
                  Inquiry Sent Successfully
                </h3>
                
                <p className="text-on-surface-variant text-sm sm:text-base max-w-md leading-relaxed mb-6">
                  Thank you, <strong className="text-primary">{formData.contactPerson}</strong>. Your bulk coir procurement request has been lodged in our system. An export officer will contact you within 1 business day.
                </p>

                <div className="bg-surface-container-low border border-outline-variant/30 p-5 rounded-xl w-full max-w-sm text-left mb-8 space-y-2 text-xs">
                  <div className="flex justify-between border-b border-outline-variant/20 pb-2">
                    <span className="text-on-surface-variant uppercase font-bold tracking-wider text-[10px]">Reference ID</span>
                    <strong className="text-primary font-mono">{referenceId}</strong>
                  </div>
                  <div className="flex justify-between border-b border-outline-variant/20 py-2">
                    <span className="text-on-surface-variant uppercase font-bold tracking-wider text-[10px]">Company</span>
                    <span className="font-semibold text-on-surface">{formData.companyName}</span>
                  </div>
                  <div className="flex justify-between border-b border-outline-variant/20 py-2">
                    <span className="text-on-surface-variant uppercase font-bold tracking-wider text-[10px]">Product Category</span>
                    <span className="font-semibold text-on-surface">{formData.productCategory}</span>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span className="text-on-surface-variant uppercase font-bold tracking-wider text-[10px]">Corporate Contact</span>
                    <span className="font-semibold text-on-surface">{formData.corporateEmail}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setFormData({
                      companyName: '',
                      importRegion: '',
                      contactPerson: '',
                      businessPhone: '',
                      productCategory: '5kg Cocopeat Blocks',
                      estimatedTonnage: '',
                      shippingPreference: '40ft HC',
                      corporateEmail: '',
                      technicalNeeds: ''
                    });
                    setStep(1);
                    setIsSuccess(false);
                  }}
                  className="bg-primary text-white text-xs font-bold px-6 py-3 rounded-lg btn-polish cursor-pointer"
                  id="reset-form-btn"
                >
                  Create New Inquiry
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* Right Side: Static Export Desk Contact block */}
        <div className="bg-primary p-12 sm:p-16 lg:p-20 text-white flex flex-col justify-between relative overflow-hidden">
          
          <div className="relative z-10">
            <h3 className="font-display font-extrabold text-3xl sm:text-4xl mb-12">
              Export Desk
            </h3>
            
            <div className="space-y-10">
              {/* Location */}
              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center border border-white/10 group-hover:bg-white/20 transition-all duration-300">
                  <MapPin className="text-primary-fixed w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Manufacturing Hub</h4>
                  <p className="text-white/70 text-sm leading-relaxed">
                    Udumalpet Road, Pollachi,<br />
                    Tamil Nadu - 642001, India
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-6 group">
                <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center border border-white/10 group-hover:bg-white/20 transition-all duration-300">
                  <Mail className="text-primary-fixed w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Global Sales</h4>
                  <p className="text-white/70 text-sm leading-relaxed">
                    export@jothycoir.com<br />
                    sales@jothycoir.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* WhatsApp Direct Trade Desk */}
          <div className="mt-16 lg:mt-24 relative z-10">
            <a 
              href="https://wa.me/91XXXXXXXXXX" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-3.5 bg-[#25D366] text-white px-8 py-4 rounded-xl font-bold btn-polish shadow-xl focus:outline-none focus:ring-2 focus:ring-white cursor-pointer hover:shadow-[#25D366]/30 text-sm"
              id="whatsapp-trade-desk"
            >
              <MessageSquare className="w-5 h-5 fill-current" /> 
              Trade Desk via WhatsApp
            </a>
          </div>

          {/* Natural decorative background circle to suggest fronds */}
          <div className="absolute right-[-100px] bottom-[-100px] w-64 h-64 rounded-full bg-white/5 pointer-events-none" />
          <div className="absolute right-[-40px] bottom-[-40px] w-48 h-48 rounded-full bg-white/5 pointer-events-none" />
        </div>

      </div>
    </section>
  );
}
