
import React from 'react';

interface TeamMemberProps {
  name: string;
  role: string;
  image: string;
}

const TeamMember: React.FC<TeamMemberProps> = ({ name, role, image }) => (
  <div className="flex flex-col items-center text-center p-8 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm rounded-[32px] border border-slate-100 dark:border-slate-800 hover:border-cyan-200 dark:hover:border-cyan-700 hover:bg-white dark:hover:bg-slate-900 hover:shadow-2xl hover:shadow-cyan-500/5 transition-all duration-500 group relative">
    <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-50 dark:bg-cyan-900/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
    
    <div className="relative z-10 w-40 h-40 sm:w-44 sm:h-44 rounded-full overflow-hidden mb-8 border-8 border-white dark:border-slate-800 shadow-xl group-hover:scale-105 transition-transform duration-500 ring-1 ring-slate-100 dark:ring-slate-700">
      <img src={image} alt={name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
    </div>
    
    <div className="relative z-10 space-y-3">
      <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">{name}</h3>
      <div className="w-12 h-1 bg-cyan-500 mx-auto rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
      <p className="text-[13px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-[0.15em] leading-relaxed px-4 transition-colors">
        {role}
      </p>
    </div>
  </div>
);

const Team: React.FC = () => {
  const team = [
    {
      name: "Christian Casin",
      role: "Chief Executive Officer / Chief Technology Officer & Founder",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400"
    },
    {
      name: "Joshua Carandang",
      role: "Chief Financial Officer & Co-Founder",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400&h=400"
    },
    {
      name: "Paulo Carandang",
      role: "Chief Operating Officer & Co-Founder",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400&h=400"
    }
  ];

  return (
    <section id="team" className="py-24 bg-slate-50 dark:bg-slate-950/60 relative overflow-hidden transition-colors duration-500">
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-cyan-100/30 dark:bg-cyan-900/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-cyan-100/20 dark:bg-cyan-900/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-cyan-500 dark:text-cyan-400 font-bold text-[12px] uppercase tracking-[0.2em] mb-4 block transition-colors">
            THE LEADERSHIP
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-slate-100 mb-6 transition-colors">Our Team</h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg font-medium leading-relaxed transition-colors">
            The visionary leaders driving technical innovation and operational excellence at Adaptica.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {team.map((member, index) => (
            <TeamMember key={index} {...member} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
