'use client';

import { useEffect, useState } from 'react';

// 机械齿轮组件 (Mechanical Gear Component)
const MechanicalGear = ({ className, clockwise = true }: { className?: string; clockwise?: boolean }) => (
  <svg 
    viewBox="0 0 100 100" 
    className={`${className} ${clockwise ? 'animate-[spin_10s_linear_infinite]' : 'animate-[spin_10s_linear_infinite_reverse]'}`}
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2"
  >
    <circle cx="50" cy="50" r="20" className="opacity-50" />
    <path d="M50 10 L50 0 M50 90 L50 100 M10 50 L0 50 M90 50 L100 50 M21.7 21.7 L14.6 14.6 M78.3 78.3 L85.4 85.4 M21.7 78.3 L14.6 85.4 M78.3 21.7 L85.4 14.6" strokeWidth="8" strokeLinecap="round" />
    <circle cx="50" cy="50" r="35" strokeDasharray="5 5" className="opacity-30" />
    <path d="M50 25 L55 35 L45 35 Z" fill="currentColor" className="opacity-70" />
  </svg>
);

// 瞄准圈组件 (Targeting Reticle Component)
const TargetingReticle = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor">
    <circle cx="50" cy="50" r="45" strokeWidth="1" className="opacity-30 animate-[spin_20s_linear_infinite]" />
    <circle cx="50" cy="50" r="35" strokeWidth="1" strokeDasharray="20 10" className="opacity-50 animate-[spin_15s_linear_infinite_reverse]" />
    <line x1="50" y1="5" x2="50" y2="20" strokeWidth="2" />
    <line x1="50" y1="80" x2="50" y2="95" strokeWidth="2" />
    <line x1="5" y1="50" x2="20" y2="50" strokeWidth="2" />
    <line x1="80" y1="50" x2="95" y2="50" strokeWidth="2" />
    <circle cx="50" cy="50" r="2" fill="currentColor" className="animate-pulse" />
  </svg>
);

// 光束步枪形状装饰 (Beam Rifle Shape Decoration)
const BeamRifleDeco = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 60" className={className} fill="none" stroke="currentColor">
    <path d="M10 30 L40 30 L50 20 L150 20 L160 30 L190 30" strokeWidth="2" className="opacity-70" />
    <rect x="50" y="20" width="100" height="20" strokeWidth="1" className="opacity-30" />
    <line x1="60" y1="25" x2="140" y2="25" strokeWidth="1" className="opacity-50" />
    <line x1="60" y1="35" x2="140" y2="35" strokeWidth="1" className="opacity-50" />
    <circle cx="150" cy="30" r="5" className="animate-pulse text-accent-green" fill="currentColor" />
    {/* Energy Beam */}
    <path d="M190 30 L250 30" strokeWidth="4" className="stroke-accent-green blur-sm opacity-0 animate-[pulse_2s_infinite]" />
  </svg>
);

interface Experience {
  id: number;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
}

export default function ExperienceSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('experience');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const experiences: Experience[] = [
    {
      id: 1,
      role: 'Software Developer',
      company: 'Global Technology Group Pty Ltd (GTG)',
      location: 'Sydney, NSW',
      period: 'November 2022 - Present',
      description: [
        'Develop and maintain complex web applications using React, Vue, and Next.js, ensuring high availability, reliability, and scalability.',
        'Perform financial analyses using Python.',
        'Design and implement RESTful APIs in Java, facilitating seamless communication between software components.'
      ]
    },
    {
      id: 2,
      role: 'Software Engineer Intern',
      company: 'Nusunm Pty. Ltd',
      location: 'Adelaide, SA',
      period: 'August 2021 – November 2021',
      description: [
        'Gained valuable technical experience in the corporate environment.',
        'Improved personal efficiency.',
        'Understood the core business activities of the company.'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 relative overflow-hidden bg-space-dark">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-space-dark opacity-90"></div>
      
      {/* Decorative Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(34, 197, 94, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 197, 94, 0.1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* 机械动画背景层 (Mechanical Animation Background Layer) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Top Right Gears */}
        <div className="absolute -top-20 -right-20 opacity-20 text-accent-green">
          <MechanicalGear className="w-64 h-64 text-accent-green" clockwise={true} />
          <MechanicalGear className="absolute top-40 -left-20 w-40 h-40 text-primary-purple" clockwise={false} />
        </div>

        {/* Bottom Left Targeting */}
        <div className="absolute bottom-10 left-10 opacity-20">
          <TargetingReticle className="w-48 h-48 text-accent-green" />
        </div>
        
        {/* Floating Weapon Elements */}
        <div className="absolute top-1/3 left-0 opacity-10 w-full">
           <BeamRifleDeco className="w-96 h-32 absolute -left-20 animate-[float_5s_ease-in-out_infinite]" />
        </div>
        
        {/* Lever/Piston-like lines */}
        <div className="absolute right-10 top-1/2 h-64 w-2 bg-gradient-to-b from-transparent via-accent-green/30 to-transparent">
             <div className="w-4 h-8 bg-accent-green/50 absolute top-0 left-1/2 -translate-x-1/2 animate-[bounce_3s_infinite]"></div>
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 relative">
          <h2 className={`text-4xl md:text-5xl font-cyber font-bold mb-6 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <span className="bg-gradient-to-r from-accent-green to-primary-purple bg-clip-text text-transparent relative inline-block">
              Experience
              {/* Decorative brackets */}
              <span className="absolute -top-4 -left-6 text-2xl text-accent-green/40 font-thin">[</span>
              <span className="absolute -bottom-4 -right-6 text-2xl text-accent-green/40 font-thin">]</span>
            </span>
          </h2>
          <div className={`w-24 h-1 bg-gradient-to-r from-accent-green to-primary-purple mx-auto transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
          }`}></div>
        </div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div 
              key={exp.id} 
              className={`relative pl-8 md:pl-0 transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 200 + 500}ms` }}
            >
              {/* Timeline Line (Desktop) */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-accent-green/30 transform -translate-x-1/2"></div>
              
              <div className={`md:flex items-center justify-between gap-8 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}>
                {/* Timeline Dot (Desktop) - Mechanical Style */}
                <div className="hidden md:flex absolute left-1/2 top-0 w-8 h-8 transform -translate-x-1/2 translate-y-6 z-10 items-center justify-center">
                    <div className="absolute inset-0 bg-space-dark rounded-full border border-accent-green/50 animate-[spin_4s_linear_infinite]"></div>
                    <div className="w-3 h-3 bg-accent-green rounded-full shadow-[0_0_10px_rgba(34,197,94,0.8)] z-20"></div>
                </div>

                {/* Content Card */}
                <div className="md:w-[45%]">
                  <div className="bg-black/40 backdrop-blur-md border border-accent-green/20 rounded-xl p-6 hover:border-accent-green/50 transition-colors duration-300 group relative overflow-hidden">
                    {/* Corner Accents (Mechanical Look) */}
                    <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-accent-green/60"></div>
                    <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-accent-green/60"></div>
                    <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-accent-green/60"></div>
                    <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-accent-green/60"></div>

                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                      <h3 className="text-xl font-bold text-white group-hover:text-accent-green transition-colors">
                        {exp.role}
                      </h3>
                      <span className="text-sm text-accent-green font-mono py-1 px-2 bg-accent-green/10 rounded border border-accent-green/20">
                        {exp.period}
                      </span>
                    </div>
                    
                    <div className="mb-4">
                      <h4 className="text-lg text-gray-300 font-medium">{exp.company}</h4>
                      <p className="text-sm text-gray-400 mt-1 flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {exp.location}
                      </p>
                    </div>

                    <ul className="space-y-2">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-300 text-sm leading-relaxed">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-green/60 flex-shrink-0"></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    
                    {/* Hover Effect Scanline */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-green/5 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out pointer-events-none"></div>
                  </div>
                </div>
                
                {/* Empty space for alternating layout */}
                <div className="md:w-[45%]"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
