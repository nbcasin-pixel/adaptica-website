
import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const WhatWeDo: React.FC = () => {
  const offerings = [
    "Custom web applications",
    "Technical support",
    "Integration of non-IoT industrial devices"
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-950 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-6 transition-colors">What We Can Do For You</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed transition-colors">
              We help manufacturing companies streamline operations, enhance data visibility, and modernize shop floor systems by providing:
            </p>
            <ul className="space-y-4 mb-8">
              {offerings.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-0.5 transition-colors" />
                  <span className="text-slate-700 dark:text-slate-300 font-medium transition-colors">{item}</span>
                </li>
              ))}
            </ul>
            <div className="bg-slate-50 dark:bg-slate-900 border-l-4 border-cyan-600 dark:border-cyan-400 p-6 rounded-r-lg transition-colors">
              <p className="text-slate-700 dark:text-slate-400 italic transition-colors">
                Note: All solutions are delivered without requiring a full IoT infrastructure.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div className="bg-slate-100 dark:bg-slate-900 rounded-2xl h-64 overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600&h=600" 
                  alt="Factory operations and manufacturing floor" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
             </div>
             <div className="bg-slate-200 dark:bg-slate-800 rounded-2xl h-64 mt-8 overflow-hidden border border-slate-200 dark:border-slate-800 transition-colors shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&q=80&w=600&h=600" 
                  alt="Industrial technology and circuit boards" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
