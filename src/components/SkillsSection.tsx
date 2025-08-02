'use client';

import { useEffect, useState } from 'react';
import HolographicFrame from './HolographicFrame';

interface Skill {
  name: string;
  level: number;
  color: string;
  icon: string;
}

export default function SkillsSection() {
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

    const element = document.getElementById('skills');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const skills: Skill[] = [
    { name: 'React', level: 90, color: 'accent-green', icon: '⚛️' },
    { name: 'Next.js', level: 85, color: 'primary-purple', icon: '▲' },
    { name: 'TypeScript', level: 88, color: 'accent-green', icon: '📘' },
    { name: 'JavaScript', level: 92, color: 'accent-gold', icon: '💛' },
    { name: 'Node.js', level: 80, color: 'primary-purple', icon: '🟢' },
    { name: 'Tailwind CSS', level: 95, color: 'accent-green', icon: '🎨' },
    { name: 'UI/UX Design', level: 85, color: 'primary-purple', icon: '🎯' },
    { name: 'Git', level: 88, color: 'accent-gold', icon: '📝' },
  ];

  const categories = [
    {
      title: 'Frontend Development',
      skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
      color: 'accent-green'
    },
    {
      title: 'Backend Development',
      skills: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'REST APIs'],
      color: 'primary-purple'
    },
    {
      title: 'Design Tools',
      skills: ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'Sketch'],
      color: 'accent-gold'
    },
    {
      title: 'Other Skills',
      skills: ['Git', 'Docker', 'AWS', 'CI/CD', 'Agile'],
      color: 'primary-purple'
    }
  ];

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-cyber font-bold mb-6 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <span className="bg-gradient-to-r from-accent-green to-primary-purple bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h2>
          <div className={`w-24 h-1 bg-gradient-to-r from-accent-green to-primary-purple mx-auto transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
          }`}></div>
        </div>

        {/* 技能进度条 */}
        <div className={`grid md:grid-cols-2 gap-8 mb-16 transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {skills.map((skill, index) => (
            <div key={skill.name} className="space-y-2">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{skill.icon}</span>
                  <span className="text-gray-300 font-medium">{skill.name}</span>
                </div>
                <span className={`text-${skill.color} font-cyber font-bold`}>{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className={`bg-gradient-to-r from-${skill.color} to-${skill.color}/70 h-2 rounded-full transition-all duration-1000 ease-out`}
                  style={{ 
                    width: isVisible ? `${skill.level}%` : '0%',
                    transitionDelay: `${index * 100}ms`
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* 技能分类 */}
        <div className={`grid md:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {categories.map((category, index) => (
            <HolographicFrame 
              key={category.title}
              className="p-6 hover:scale-105 transition-all duration-300"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <h3 className={`text-xl font-cyber font-bold mb-4 text-${category.color}`}>
                {category.title}
              </h3>
              <div className="space-y-2">
                {category.skills.map((skill) => (
                  <div key={skill} className="flex items-center space-x-2">
                    <div className={`w-2 h-2 bg-${category.color} rounded-full`}></div>
                    <span className="text-gray-300 text-sm">{skill}</span>
                  </div>
                ))}
              </div>
            </HolographicFrame>
          ))}
        </div>

        {/* 额外信息 */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <p className="text-gray-400 text-lg mb-6">
            Continuously learning new technologies and staying updated with industry trends
          </p>
          <div className="flex justify-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent-green rounded-full animate-pulse-glow"></div>
              <span className="text-accent-green text-sm">Frontend Expert</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary-purple rounded-full animate-pulse-glow" style={{animationDelay: '0.5s'}}></div>
              <span className="text-primary-purple text-sm">Full Stack</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent-gold rounded-full animate-pulse-glow" style={{animationDelay: '1s'}}></div>
              <span className="text-accent-gold text-sm">UI/UX Design</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 