
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import PrivacyPolicy from './pages/PrivacyPolicy';

const AnimatedBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none transition-colors duration-1000">
      {/* Primary Gradient Mesh Blobs - Multiple layers for depth */}
      <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-gradient-to-br from-cyan-500/20 via-cyan-400/15 to-transparent dark:from-cyan-600/10 dark:via-cyan-500/8 rounded-full blur-[140px] animate-blob"></div>
      <div className="absolute top-1/4 right-0 w-[700px] h-[700px] bg-gradient-to-bl from-cyan-400/15 via-cyan-500/10 to-transparent dark:from-cyan-500/8 dark:via-cyan-600/5 rounded-full blur-[130px] animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-1/3 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-500/18 via-cyan-400/12 to-transparent dark:from-cyan-600/9 dark:via-cyan-500/6 rounded-full blur-[120px] animate-blob animation-delay-4000"></div>
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-gradient-to-r from-cyan-400/12 via-cyan-500/8 to-transparent dark:from-cyan-500/6 dark:via-cyan-600/4 rounded-full blur-[110px] animate-blob animation-delay-6000"></div>
      
      {/* Animated Particle System */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => {
          const size = Math.random() * 4 + 2;
          const top = Math.random() * 100;
          const left = Math.random() * 100;
          const duration = Math.random() * 20 + 15;
          const delay = Math.random() * 5;
          
          return (
            <div
              key={i}
              className="absolute rounded-full bg-cyan-400/20 dark:bg-cyan-500/15"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                top: `${top}%`,
                left: `${left}%`,
                animation: `particleFloat ${duration}s ease-in-out infinite`,
                animationDelay: `${delay}s`,
              }}
            />
          );
        })}
      </div>

      {/* Animated Grid Pattern with Perspective */}
      <div 
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.08]" 
        style={{ 
          backgroundImage: `
            linear-gradient(to bottom, #06b6d4 1px, transparent 1px),
            linear-gradient(to right, #06b6d4 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          animation: 'moveGrid 100s linear infinite',
          transform: 'perspective(1000px) rotateX(60deg) scale(1.5)',
          transformOrigin: 'center center',
        }}
      ></div>

      {/* Subtle Wave Animation */}
      <div className="absolute bottom-0 left-0 right-0 h-[200px] opacity-[0.05] dark:opacity-[0.1]">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 200" preserveAspectRatio="none">
          <path
            d="M0,100 Q300,50 600,100 T1200,100 L1200,200 L0,200 Z"
            fill="url(#waveGradient)"
            className="animate-wave"
          />
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Animated Scanline Effect */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent absolute top-0 animate-[scan_12s_linear_infinite]"></div>
      </div>

      {/* Radial Gradient Overlay for Depth */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at center, transparent 0%, rgba(6, 182, 212, 0.05) 100%)',
        }}
      ></div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scan {
          0% { transform: translateY(-100vh); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(200vh); opacity: 0; }
        }
        @keyframes moveGrid {
          0% { background-position: 0 0; }
          100% { background-position: 80px 80px; }
        }
        @keyframes particleFloat {
          0%, 100% { 
            transform: translate(0, 0) scale(1);
            opacity: 0.3;
          }
          25% { 
            transform: translate(20px, -30px) scale(1.2);
            opacity: 0.6;
          }
          50% { 
            transform: translate(-15px, 25px) scale(0.8);
            opacity: 0.4;
          }
          75% { 
            transform: translate(30px, 15px) scale(1.1);
            opacity: 0.5;
          }
        }
        @keyframes wave {
          0% { transform: translateX(0) translateY(0); }
          50% { transform: translateX(-25px) translateY(10px); }
          100% { transform: translateX(0) translateY(0); }
        }
        .animate-wave {
          animation: wave 8s ease-in-out infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animation-delay-6000 {
          animation-delay: 6s;
        }
      `}} />
    </div>
  );
};

const App: React.FC = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen transition-colors duration-500 bg-white dark:bg-[#020617]">
        <AnimatedBackground />
        <Navbar isDark={isDark} toggleTheme={toggleTheme} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
