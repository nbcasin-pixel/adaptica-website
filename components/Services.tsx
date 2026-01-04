
import React from 'react';
import { Activity, Server, Layout, Cpu } from 'lucide-react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description }) => (
  <div className="p-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl hover:shadow-lg dark:hover:shadow-cyan-900/10 hover:-translate-y-1 transition-all duration-300">
    <div className="w-12 h-12 bg-cyan-50 dark:bg-cyan-900/20 text-cyan-500 dark:text-cyan-400 rounded-lg flex items-center justify-center mb-6 transition-colors">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-3 transition-colors">{title}</h3>
    <p className="text-slate-600 dark:text-slate-400 leading-relaxed transition-colors">
      {description}
    </p>
  </div>
);

const Services: React.FC = () => {
  const services = [
    {
      icon: <Activity className="w-6 h-6" />,
      title: "SCADA Systems",
      description: "Supervisory Control and Data Acquisition solutions for industrial monitoring and control."
    },
    {
      icon: <Server className="w-6 h-6" />,
      title: "IT Consultation",
      description: "Professional IT advisory and support services tailored to manufacturing environments."
    },
    {
      icon: <Layout className="w-6 h-6" />,
      title: "Custom Web Applications",
      description: "Business-specific web applications designed to improve efficiency and decision-making."
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      title: "System Integration",
      description: "Seamless integration of industrial systems, machines, and digital platforms."
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-50 dark:bg-slate-950/40 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left max-w-3xl mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-4 transition-colors">Our Core Services</h2>
          <p className="text-slate-600 dark:text-slate-400 transition-colors">
            Comprehensive technical solutions designed specifically for modern industrial needs.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
