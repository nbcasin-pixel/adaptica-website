
import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import BookingModal from './BookingModal';

// Declare window.VANTA for TypeScript
declare global {
  interface Window {
    VANTA: any;
    THREE: any;
  }
}

const HeroBackground: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const vantaRef = useRef<HTMLDivElement>(null);
  const vantaEffect = useRef<any>(null);

  useEffect(() => {
    if (!vantaEffect.current && vantaRef.current && window.VANTA) {
      vantaEffect.current = window.VANTA.NET({
        el: vantaRef.current,
        THREE: window.THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        scale: 1.00,
        scaleMobile: 1.00,
        // Using bright cyan color theme to match brand
        color: isDark ? 0x22d3ee : 0x06b6d4, // cyan-400 for dark, cyan-500 for light
        backgroundColor: isDark ? 0x020617 : 0xffffff,
        points: 12.00, // More connection points
        maxDistance: 23.00, // Closer connections
        spacing: 16.00, // Tighter spacing for more connections
        showDots: true,
        backgroundAlpha: 0 // Transparent background to blend with page
      });
    }
    
    return () => {
      if (vantaEffect.current) {
        vantaEffect.current.destroy();
        vantaEffect.current = null;
      }
    };
  }, []);

  // Update colors when theme changes
  useEffect(() => {
    if (vantaEffect.current) {
      vantaEffect.current.setOptions({
        color: isDark ? 0x22d3ee : 0x06b6d4, // cyan-400 for dark, cyan-500 for light
        backgroundColor: isDark ? 0x020617 : 0xffffff
      });
    }
  }, [isDark]);

  return (
    <>
      <div 
        ref={vantaRef} 
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none"
        style={{ opacity: 0.85 }}
      />
      {/* Subtle overlay for better text readability */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-white/20 to-white/70 dark:via-transparent dark:to-[#020617]/70 pointer-events-none"></div>
    </>
  );
};

const Hero: React.FC = () => {
  // Detect dark mode from document
  const [isDark, setIsDark] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    // Check initial dark mode
    setIsDark(document.documentElement.classList.contains('dark'));

    // Watch for dark mode changes
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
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
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden transition-colors duration-500 bg-transparent">
      <HeroBackground isDark={isDark} />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content Area */}
          <div className="lg:col-span-6 text-left order-2 lg:order-1">
            <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 dark:text-slate-100 leading-[1.05] tracking-tight mb-8">
              Empowering <br />
              Manufacturers <br />
              Through <br />
              <span className="text-cyan-500 dark:text-cyan-400">Smart, Practical Technology</span>
            </h1>

            <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-xl leading-relaxed transition-colors">
              We help manufacturing companies streamline operations, enhance data visibility, and modernize shop floor systems through custom web applications, system integration, and industrial technology solutions — without requiring full IoT infrastructure.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setIsBookingOpen(true)}
                className="px-8 py-4 bg-cyan-500 text-white font-bold rounded-lg hover:bg-cyan-400 transition-all duration-300 flex items-center justify-center gap-3 group text-sm uppercase tracking-widest shadow-xl shadow-cyan-500/20"
              >
                <Calendar className="w-4 h-4" />
                Book Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollTo('services')}
                className="px-8 py-4 bg-white dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 font-bold rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-300 text-sm uppercase tracking-widest shadow-sm backdrop-blur-sm"
              >
                Explore Solutions
              </button>
            </div>
          </div>

          {/* Image Area with Decorative Element */}
          <div className="lg:col-span-6 relative order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[540px]">
              {/* Animated decorative ring behind image */}
              <div className="absolute inset-0 -m-4 border border-cyan-500/10 dark:border-cyan-400/10 rounded-[40px] animate-pulse"></div>
              
              {/* Main Image Container */}
              <div className="relative z-10 rounded-[32px] overflow-hidden shadow-2xl shadow-cyan-900/10 border border-slate-100 dark:border-slate-800 bg-slate-200 dark:bg-slate-900">
                <img 
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200" 
                  alt="Industrial Engineer working on hardware" 
                  className="w-full h-auto aspect-square object-cover opacity-90 hover:opacity-100 transition-opacity"
                />
              </div>
              
              {/* Accent element */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-cyan-500/10 rounded-full border border-cyan-200/20 -z-10 blur-sm animate-bounce [animation-duration:10s]"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </section>
  );
};

export default Hero;
