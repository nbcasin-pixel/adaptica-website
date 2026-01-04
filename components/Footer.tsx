
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (href: string) => {
    if (href.startsWith('/#')) {
      const id = href.substring(2);
      const element = document.getElementById(id);
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-[#0B1120] text-white pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid md:grid-cols-4 gap-12 mb-16 border-b border-slate-800/50 pb-16">
          <div className="col-span-2">
            <Link to="/" className="inline-block text-2xl font-bold mb-8">
              Adaptica <span className="text-cyan-400">Tech</span> Solutions
            </Link>
            <p className="text-slate-400 max-w-sm leading-relaxed mb-8 text-[15px]">
              Empowering Filipino manufacturers through practical, scalable technology solutions designed for the digital age.
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-slate-300">
                <Mail className="w-5 h-5 text-cyan-500" />
                <a href="mailto:adapticatechsolutions@gmail.com" className="hover:text-cyan-400 transition-colors text-[15px]">
                  adapticatechsolutions@gmail.com
                </a>
              </div>
              <div className="text-slate-500 text-[13px]">
                Serving manufacturers nationwide in the Philippines
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-[13px] font-bold uppercase tracking-[0.1em] text-slate-500 mb-8">Navigation</h4>
            <ul className="space-y-4">
              <li><a href="/" onClick={(e) => { e.preventDefault(); window.scrollTo({top: 0, behavior: 'smooth'}); }} className="text-slate-300 hover:text-white transition-colors text-[15px]">Home</a></li>
              <li><a href="/#about" onClick={(e) => { e.preventDefault(); handleNavClick('/#about'); }} className="text-slate-300 hover:text-white transition-colors text-[15px]">About Us</a></li>
              <li><a href="/#services" onClick={(e) => { e.preventDefault(); handleNavClick('/#services'); }} className="text-slate-300 hover:text-white transition-colors text-[15px]">Services</a></li>
              <li><a href="/#team" onClick={(e) => { e.preventDefault(); handleNavClick('/#team'); }} className="text-slate-300 hover:text-white transition-colors text-[15px]">Team</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-[13px] font-bold uppercase tracking-[0.1em] text-slate-500 mb-8">Support</h4>
            <ul className="space-y-4">
              <li><a href="/#why-us" onClick={(e) => { e.preventDefault(); handleNavClick('/#why-us'); }} className="text-slate-300 hover:text-white transition-colors text-[15px]">Why Choose Us</a></li>
              <li><a href="/#contact" onClick={(e) => { e.preventDefault(); handleNavClick('/#contact'); }} className="text-slate-300 hover:text-white transition-colors text-[15px]">Contact</a></li>
              <li><Link to="/privacy" className="text-slate-300 hover:text-white transition-colors text-[15px]">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[14px] text-slate-500">
          <p>© {currentYear} Adaptica Tech Solutions. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              Designed for Industrial Excellence 
              <ArrowUpRight className="w-3 h-3 text-cyan-500" />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
