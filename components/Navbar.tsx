
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, Phone, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isDark, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/#about' },
    { name: 'Services', href: '/#services' },
    { name: 'Team', href: '/#team' },
    { name: 'Why Choose Us', href: '/#why-us' },
    { name: 'Contact', href: '/#contact' },
  ];

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    if (href.startsWith('/#')) {
      const id = href.substring(2);
      if (location.pathname !== '/') {
        window.location.href = '/' + href;
        return;
      }
      const element = document.getElementById(id);
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 dark:bg-slate-950/95 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="flex justify-between items-center">
          {/* Logo Section */}
          <Link to="/" className="flex flex-col items-center gap-0 flex-shrink-0 group">
             <div className="w-9 h-9 flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full h-full text-cyan-500 fill-current">
                   <path d="M50 10 C30 10 15 25 15 45 C15 65 30 80 50 80 C70 80 85 65 85 45 C85 25 70 10 50 10 Z M50 20 C65 20 75 30 75 45 C75 60 65 70 50 70 C35 70 25 60 25 45 C25 30 35 20 50 20 Z" />
                   <circle cx="50" cy="45" r="10" />
                </svg>
             </div>
             <span className="text-[9px] font-bold tracking-[0.2em] text-[#2A3E59] dark:text-slate-300 -mt-0.5 transition-colors">ADAPTICA</span>
          </Link>

          {/* Center Navigation Links */}
          <div className="hidden xl:flex items-center space-x-6">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => {
                    if (item.href.startsWith('/#')) {
                        e.preventDefault();
                        handleNavClick(item.href);
                    }
                }}
                className="text-[12px] font-bold text-slate-500 dark:text-slate-400 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors uppercase tracking-widest"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Right Action Bar */}
          <div className="hidden md:flex items-center gap-4">
            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="w-8 h-8 bg-slate-100/50 dark:bg-slate-800/50 rounded-full flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 transition-all group"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <Sun className="w-3.5 h-3.5 text-amber-400 transition-transform group-hover:rotate-12" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-slate-500 transition-transform group-hover:-rotate-12" />
              )}
            </button>

            <button className="w-8 h-8 bg-slate-100/50 dark:bg-slate-800/50 rounded-full flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors group">
              <Search className="w-3 h-3 text-slate-500 dark:text-slate-400" />
            </button>
            
            <div className="flex items-center gap-2 text-[12px] font-bold text-slate-700 dark:text-slate-300 mx-2 transition-colors">
              <Phone className="w-3.5 h-3.5 text-slate-900 dark:text-slate-100 fill-current transition-colors" />
              <span>+63 919 003 6230</span>
            </div>

            <button className="text-[12px] font-bold text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 px-4 py-1.5 rounded-full hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors uppercase tracking-tight">
              Sign in
            </button>

            <button 
              onClick={() => handleNavClick('/#contact')}
              className="bg-gradient-to-r from-cyan-400 to-cyan-500 text-white px-6 py-2 rounded-full text-[12px] font-bold shadow-lg shadow-cyan-100 hover:shadow-cyan-200 dark:shadow-cyan-900/20 transition-all transform hover:scale-105 active:scale-95 uppercase tracking-wider"
            >
              Contact Us
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="xl:hidden flex items-center gap-3">
            <button 
              onClick={toggleTheme}
              className="p-2 text-slate-600 dark:text-slate-400"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 dark:text-slate-400 p-2"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Sidebar */}
      <div className={`xl:hidden bg-white dark:bg-slate-950 border-t dark:border-slate-800 transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-screen' : 'max-h-0'}`}>
        <div className="px-6 py-8 space-y-4">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => {
                if (item.href.startsWith('/#')) {
                    e.preventDefault();
                    handleNavClick(item.href);
                }
              }}
              className="block text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-cyan-500 uppercase tracking-widest"
            >
              {item.name}
            </a>
          ))}
          <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-4">
             <div className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-200">
                <Phone className="w-4 h-4" />
                <span>+63 919 003 6230</span>
             </div>
             <button 
                onClick={() => handleNavClick('/#contact')}
                className="w-full bg-cyan-500 text-white py-3 rounded-full font-bold shadow-md shadow-cyan-100 dark:shadow-cyan-900/20 uppercase tracking-widest text-xs"
             >
                Contact Us
             </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
