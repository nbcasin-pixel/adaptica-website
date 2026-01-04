
import React from 'react';
import { ArrowRight } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  const challenges = [
    {
      title: "Outdated and Disconnected Infrastructure",
      description: "Legacy machines that lack digital connectivity and real-time monitoring. We bridge the gap between old hardware and new digital possibilities."
    },
    {
      title: "Talent and Skills Gap",
      description: "Shortage of professionals with combined industrial and digital expertise. Our team provides the specialized knowledge your factory needs."
    },
    {
      title: "High Cost and Complexity of Modern Solutions",
      description: "Expensive, overly complex systems unsuitable for small to mid-sized manufacturers. We deliver practical, high-ROI solutions."
    }
  ];

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      const offset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="why-us" className="py-20 lg:py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Challenge Cards - Simplified Design */}
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {challenges.map((item, index) => (
            <div 
              key={index} 
              className="group p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl hover:border-cyan-300 dark:hover:border-cyan-700 hover:shadow-lg transition-all duration-300"
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-3 leading-snug">
                {item.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-[15px] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mission Banner - Clean Professional Design with Animated Background */}
        <div className="relative overflow-hidden rounded-2xl bg-slate-900 dark:bg-slate-800 px-8 py-10 lg:px-12 lg:py-12 border border-slate-800 dark:border-slate-700">
          {/* Animated Background Effects */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Animated Gradient Blobs */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-br from-cyan-500/15 via-blue-500/8 to-transparent rounded-full blur-[80px] animate-blob"></div>
            <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-gradient-to-tr from-cyan-400/10 to-transparent rounded-full blur-[70px] animate-blob [animation-delay:2s]"></div>
            
            {/* Floating Particles */}
            {[...Array(10)].map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full bg-cyan-400/20"
                style={{
                  width: `${Math.random() * 2 + 1}px`,
                  height: `${Math.random() * 2 + 1}px`,
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animation: `float ${12 + Math.random() * 10}s linear infinite`,
                  animationDelay: `${Math.random() * 4}s`
                }}
              />
            ))}

            {/* Subtle Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.02]">
              <div 
                style={{ 
                  backgroundImage: `
                    linear-gradient(to right, #06b6d4 1px, transparent 1px),
                    linear-gradient(to bottom, #06b6d4 1px, transparent 1px)
                  `,
                  backgroundSize: '50px 50px',
                  width: '100%',
                  height: '100%'
                }}
              ></div>
            </div>

            {/* Radial Glow */}
            <div 
              className="absolute inset-0"
              style={{
                background: 'radial-gradient(circle at 70% 50%, rgba(6, 182, 212, 0.1) 0%, transparent 60%)'
              }}
            ></div>
          </div>

          {/* Inline Animation Keyframes */}
          <style dangerouslySetInnerHTML={{ __html: `
            @keyframes float {
              0%, 100% { transform: translateY(0) translateX(0); opacity: 0; }
              10%, 90% { opacity: 1; }
              50% { transform: translateY(-60px) translateX(${Math.random() * 40 - 20}px); }
            }
          `}} />

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative z-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
                Our Mission & Promise
              </div>
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4 leading-tight">
                Committed to Empowering Filipino Manufacturers
              </h3>
              <p className="text-slate-300 text-base leading-relaxed">
                Adaptica Tech Solutions is committed to helping Filipino manufacturers modernize through cost-effective, user-friendly, and scalable technology solutions.
              </p>
            </div>
            
            <button 
              onClick={scrollToContact}
              className="group flex items-center gap-2 px-6 py-3 bg-cyan-500 text-white font-semibold rounded-lg hover:bg-cyan-400 transition-all shadow-lg hover:shadow-xl whitespace-nowrap"
            >
              <span className="text-sm">Get Started Today</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
