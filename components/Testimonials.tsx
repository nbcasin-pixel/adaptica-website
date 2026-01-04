
import React, { useState, useEffect, useCallback } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  id: number;
  content: string;
  name: string;
  role: string;
  bgImage: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    content: "At Adaptica, we're committed to helping Filipino manufacturers modernize with tailored, cost-effective technology",
    name: "Christian",
    role: "CEO and founder",
    bgImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1600"
  },
  {
    id: 2,
    content: "We recognize the challenges businesses face—limited resources, complex legacy systems, and cost constraints—and commit to creating cost-effective, user-friendly solutions that simplify modernization and improve operational efficiency.",
    name: "Paulo",
    role: "COO and Co-founder",
    bgImage: "https://images.unsplash.com/photo-1565373676930-672e391f435b?auto=format&fit=crop&q=80&w=1600"
  },
  {
    id: 3,
    content: "We strive to build long-term partnerships with our clients by continuously innovating, adapting to industry trends, and supporting their growth with reliable, customized technology.",
    name: "Joshua",
    role: "CFO and Co-founder",
    bgImage: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1600"
  }
];

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
    setIsAutoPlaying(false);
  };

  useEffect(() => {
    let interval: number | undefined;
    if (isAutoPlaying) {
      interval = window.setInterval(nextSlide, 6000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  return (
    <section className="py-12 lg:py-16 bg-white dark:bg-slate-950 overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-8 lg:mb-12">
          <span className="text-cyan-500 dark:text-cyan-400 font-bold text-[11px] uppercase tracking-[0.2em] mb-2 block transition-colors">
            CLIENT SUCCESS
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 transition-colors">What Our Partners Say</h2>
        </div>

        <div className="relative max-w-5xl mx-auto rounded-[24px] overflow-hidden shadow-2xl shadow-blue-900/10 h-[380px] sm:h-[440px] bg-slate-800" 
             onMouseEnter={() => setIsAutoPlaying(false)} 
             onMouseLeave={() => setIsAutoPlaying(true)}>
          
          {/* Background Images Layer */}
          {testimonials.map((t, index) => (
            <div
              key={`bg-${t.id}`}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === activeIndex ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ zIndex: 1 }}
            >
              <img 
                src={t.bgImage} 
                alt="Industrial manufacturing background" 
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 via-slate-900/50 to-slate-900/70"></div>
            </div>
          ))}

          <div className="relative h-full flex items-center justify-center px-6 sm:px-10" style={{ zIndex: 10 }}>
            <div className="relative w-full max-w-2xl">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 ease-in-out transform ${
                    index === activeIndex 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-6 pointer-events-none'
                  }`}
                >
                  <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl shadow-2xl px-6 sm:px-12 py-8 sm:py-12 relative w-full text-center transition-colors">
                    <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center shadow-lg">
                      <Quote className="w-5 h-5 text-white fill-current" />
                    </div>

                    <p className="text-lg sm:text-xl lg:text-2xl text-slate-800 dark:text-slate-100 font-medium leading-relaxed mb-6 transition-colors">
                      {testimonial.content}
                    </p>
                    
                    <div className="space-y-1">
                      <cite className="not-italic text-base font-bold text-slate-900 dark:text-slate-100 block transition-colors">
                        {testimonial.name}
                      </cite>
                      <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest transition-colors">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-2 sm:px-6 pointer-events-none" style={{ zIndex: 20 }}>
            <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full bg-white/10 dark:bg-slate-900/20 backdrop-blur-md border border-white/20 dark:border-white/10 text-white flex items-center justify-center hover:bg-white hover:text-cyan-500 transition-all pointer-events-auto shadow-lg"
              aria-label="Previous slide"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full bg-white/10 dark:bg-slate-900/20 backdrop-blur-md border border-white/20 dark:border-white/10 text-white flex items-center justify-center hover:bg-white hover:text-cyan-500 transition-all pointer-events-auto shadow-lg"
              aria-label="Next slide"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2" style={{ zIndex: 20 }}>
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setActiveIndex(index);
                  setIsAutoPlaying(false);
                }}
                className={`transition-all duration-300 rounded-full h-1 ${
                  index === activeIndex ? 'bg-cyan-500 w-6' : 'bg-white/40 w-1'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
