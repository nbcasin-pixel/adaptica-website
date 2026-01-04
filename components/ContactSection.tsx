
import React, { useState } from 'react';
import { Mail, Linkedin, Facebook, Instagram, ChevronDown } from 'lucide-react';

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    service: '',
    message: ''
  });

  const services = [
    "SCADA Systems",
    "IT Consultation",
    "Custom Web Applications",
    "System Integration",
    "Technical Support"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message. We will get back to you soon!');
  };

  return (
    <section id="contact" className="relative py-16 lg:py-20 bg-[#0F172A] dark:bg-[#020617] overflow-hidden transition-colors duration-500">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div 
          className="absolute inset-0" 
          style={{ 
            backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.9)), url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2000')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          <div className="lg:col-span-5 text-white pt-4">
            <span className="text-cyan-400 font-bold text-[13px] uppercase tracking-[0.2em] mb-4 block">
              CONTACT US
            </span>
            <h2 className="text-4xl lg:text-5xl font-extrabold leading-tight mb-6">
              Ready to transform <br className="hidden md:block" /> your business?
            </h2>
            <p className="text-slate-400 text-md mb-10 max-w-sm leading-relaxed">
              Let's work together. Send us a message and we will get back to you soon.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-5 group">
                <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center transition-all group-hover:bg-cyan-600/20 group-hover:border-cyan-500/30">
                  <Mail className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-0.5">Email Us</p>
                  <a href="mailto:adapticatechsolutions@gmail.com" className="text-white font-semibold hover:text-cyan-400 transition-colors text-sm md:text-base">
                    adapticatechsolutions@gmail.com
                  </a>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10">
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-4">Connect With Us</p>
                <div className="flex gap-3">
                  {[
                    { icon: <Linkedin className="w-4 h-4" />, label: 'LinkedIn' },
                    { icon: <Facebook className="w-4 h-4" />, label: 'Facebook' },
                    { icon: <Instagram className="w-4 h-4" />, label: 'Instagram' }
                  ].map((social, idx) => (
                    <a 
                      key={idx} 
                      href="#" 
                      className="w-9 h-9 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-cyan-500 hover:border-cyan-400 transition-all"
                      aria-label={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 lg:p-8 shadow-2xl shadow-black/20 transition-colors">
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-6 transition-colors">Get In Touch</h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-400 transition-colors">First Name *</label>
                    <input 
                      type="text" 
                      placeholder="Enter your first name"
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-900 dark:text-slate-100 text-sm"
                      required
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-400 transition-colors">Last Name *</label>
                    <input 
                      type="text" 
                      placeholder="Enter your last name"
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-900 dark:text-slate-100 text-sm"
                      required
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-400 transition-colors">Email Address *</label>
                  <input 
                    type="email" 
                    placeholder="email@company.com"
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-900 dark:text-slate-100 text-sm"
                    required
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-400 transition-colors">Service you're interested in: *</label>
                  <div className="relative">
                    <select 
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none cursor-pointer text-slate-700 dark:text-slate-300 text-sm"
                      required
                      defaultValue=""
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                    >
                      <option value="" disabled>Choose one</option>
                      {services.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-400 transition-colors">Message *</label>
                  <textarea 
                    placeholder="How can we help you?"
                    rows={3}
                    className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-900 dark:text-slate-100 resize-none text-sm"
                    required
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button 
                    type="submit"
                    className="w-full sm:w-auto px-10 py-3.5 bg-cyan-500 dark:bg-cyan-500 text-white font-bold rounded-lg hover:bg-cyan-400 dark:hover:bg-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20 transition-all transform active:scale-[0.98] text-sm uppercase tracking-widest"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
