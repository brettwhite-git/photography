
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'Wedding', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-32 pb-20 px-8 md:px-12 bg-neutral-50">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-20">
        
        {/* Left Side: Info */}
        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-7xl md:text-8xl font-serif italic mb-8 leading-tight">
              Let's create <br /> together.
            </h1>
            <p className="text-neutral-500 font-light text-lg max-w-sm leading-relaxed">
              Available for worldwide travel, intimate weddings, and creative portraiture. Let's discuss your vision.
            </p>
          </motion.div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-400 mb-2">Direct Mail</p>
              <a href="mailto:hello@lumina.com" className="text-2xl font-light hover:opacity-50 transition-opacity">hello@lumina.com</a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-400 mb-2">Digital Presence</p>
              <div className="flex gap-8 text-lg font-light">
                {['Instagram', 'Behance', 'VSCO'].map(social => (
                  <a key={social} href="#" className="hover:opacity-50 transition-opacity lowercase">{social}</a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right Side: Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white p-8 md:p-12 border border-neutral-100 shadow-sm rounded-sm"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-neutral-400">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="Jane Doe"
                  className="w-full bg-transparent border-b border-neutral-200 py-3 focus:border-neutral-800 outline-none transition-colors font-light text-neutral-800 placeholder:text-neutral-200"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-neutral-400">Email Address</label>
                <input 
                  type="email" 
                  required
                  placeholder="jane@example.com"
                  className="w-full bg-transparent border-b border-neutral-200 py-3 focus:border-neutral-800 outline-none transition-colors font-light text-neutral-800 placeholder:text-neutral-200"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-neutral-400">Inquiry Type</label>
              <select 
                className="w-full bg-transparent border-b border-neutral-200 py-3 focus:border-neutral-800 outline-none transition-colors font-light text-neutral-800 cursor-pointer"
                value={formData.subject}
                onChange={e => setFormData({...formData, subject: e.target.value})}
              >
                <option value="Wedding">Wedding Photography</option>
                <option value="Portrait">Portrait Sessions</option>
                <option value="Travel">Travel / Commercial</option>
                <option value="Other">Other Inquiry</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-neutral-400">Your Story</label>
              <textarea 
                rows={4}
                required
                placeholder="Tell me about your project..."
                className="w-full bg-transparent border-b border-neutral-200 py-3 focus:border-neutral-800 outline-none transition-colors font-light text-neutral-800 placeholder:text-neutral-200 resize-none"
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-neutral-900 text-white text-[11px] uppercase tracking-[0.4em] font-medium py-5 transition-all hover:bg-neutral-800 relative overflow-hidden"
            >
              {submitted ? 'Message Sent' : 'Send Message'}
              {submitted && (
                <motion.div 
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  className="absolute inset-0 bg-white/20"
                />
              )}
            </motion.button>
          </form>
        </motion.div>

      </div>
    </div>
  );
};
