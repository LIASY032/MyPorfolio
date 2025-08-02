'use client';

import { useEffect, useState } from 'react';
import HolographicFrame from './HolographicFrame';

export default function AboutSection() {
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

    const element = document.getElementById('about');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-cyber font-bold mb-6 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <span className="bg-gradient-to-r from-accent-green to-primary-purple bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className={`w-24 h-1 bg-gradient-to-r from-accent-green to-primary-purple mx-auto transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
          }`}></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 左侧内容 */}
          <div className={`space-y-6 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <p className="text-lg text-gray-300 leading-relaxed">
              I am a passionate full-stack developer focused on creating futuristic digital experiences.
              By combining cutting-edge technology with innovative design concepts, I am committed to
              building applications that are both beautiful and functional.
            </p>
            
            <p className="text-lg text-gray-300 leading-relaxed">
              Over the past few years, I have participated in the development of multiple projects,
              from concept design to final deployment, accumulating rich experience. I believe in the
              power of technology to change the world, and excellent user experience is the key to success.
            </p>
            
            <p className="text-lg text-gray-300 leading-relaxed">
              I continuously learn new technologies, maintain sensitivity to industry trends, and ensure
              I can provide the highest quality solutions for clients. Whether it&apos;s frontend development,
              backend architecture, or user experience design, I pursue excellence in everything.
            </p>

            {/* 统计数据 */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-3xl font-cyber font-bold text-accent-green mb-2">3+</div>
                <div className="text-gray-400">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-cyber font-bold text-primary-purple mb-2">20+</div>
                <div className="text-gray-400">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-cyber font-bold text-accent-gold mb-2">100%</div>
                <div className="text-gray-400">Satisfaction</div>
              </div>
            </div>
          </div>

          {/* 右侧装饰 */}
          <div className={`relative transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <HolographicFrame className="p-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-accent-green rounded-full animate-pulse-glow"></div>
                  <span className="text-accent-green font-semibold">Current Status</span>
                </div>
                <p className="text-gray-300">Looking for new challenges and opportunities</p>
                
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-primary-purple rounded-full animate-pulse-glow" style={{animationDelay: '0.5s'}}></div>
                  <span className="text-primary-purple font-semibold">Focus Areas</span>
                </div>
                <p className="text-gray-300">React, Next.js, TypeScript, UI/UX Design</p>
                
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-accent-gold rounded-full animate-pulse-glow" style={{animationDelay: '1s'}}></div>
                  <span className="text-accent-gold font-semibold">Work Style</span>
                </div>
                <p className="text-gray-300">Remote work, flexible collaboration</p>
              </div>
            </HolographicFrame>
          </div>
        </div>
      </div>
    </section>
  );
} 