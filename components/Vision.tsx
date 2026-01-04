
import React from 'react';
import { Target } from 'lucide-react';

const Vision: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-slate-900 dark:bg-slate-950 text-white overflow-hidden relative transition-colors duration-500">
      {/* Animated Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Animated Gradient Mesh Blobs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-transparent rounded-full blur-[100px] animate-blob"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-cyan-400/8 via-transparent to-transparent rounded-full blur-[90px] animate-blob [animation-delay:2s]"></div>
        <div className="absolute top-1/2 left-1/3 w-[400px] h-[400px] bg-gradient-to-r from-blue-500/6 to-transparent rounded-full blur-[80px] animate-blob [animation-delay:4s]"></div>
        
        {/* Floating Particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-cyan-400/20"
            style={{
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float ${15 + Math.random() * 15}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}

        {/* Animated Grid Lines */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div 
            className="w-full h-full"
            style={{ 
              backgroundImage: `
                linear-gradient(to right, #06b6d4 1px, transparent 1px),
                linear-gradient(to bottom, #06b6d4 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px',
              animation: 'moveGrid 20s linear infinite'
            }}
          ></div>
        </div>

        {/* Subtle Scanning Line */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent absolute animate-[scan_15s_ease-in-out_infinite]"></div>
        </div>

        {/* Radial Gradient Overlay */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 30% 50%, rgba(6, 182, 212, 0.08) 0%, transparent 50%)'
          }}
        ></div>
      </div>

      {/* Inline Keyframes */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0; }
          10%, 90% { opacity: 1; }
          50% { transform: translateY(-80vh) translateX(${Math.random() * 100 - 50}px); }
        }
        @keyframes moveGrid {
          0% { transform: translateY(0); }
          100% { transform: translateY(60px); }
        }
        @keyframes scan {
          0%, 100% { transform: translateY(-100%); opacity: 0; }
          10%, 90% { opacity: 1; }
          50% { transform: translateY(100vh); }
        }
      `}} />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-6 backdrop-blur-sm border border-cyan-500/20">
            <Target className="w-4 h-4" />
            Our Vision
          </div>
          
          {/* Vision Statement */}
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight mb-0 drop-shadow-lg">
            To empower Filipino businesses — especially manufacturers — to modernize and thrive in the digital age through innovative, practical, and accessible technology solutions.
          </h2>
        </div>
      </div>
    </section>
  );
};

export default Vision;
