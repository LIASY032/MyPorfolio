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
    <section id="about" className="py-20 relative overflow-hidden">
      {/* 背景装饰 - 类似 GUNDAM CARD GAME 风格 */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900 to-black"></div>
      
      {/* 科技网格背景 */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(34, 197, 94, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34, 197, 94, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>
      
      {/* 发光圆环装饰 */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 border-accent-green/20 rounded-full animate-pulse-glow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 border-primary-purple/20 rounded-full animate-pulse-glow" style={{animationDelay: '1s'}}></div>
      
      {/* 星星背景效果 */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${Math.random() * 2 + 1}s`
            }}
          ></div>
        ))}
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-cyber font-bold mb-6 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <span className="bg-gradient-to-r from-accent-green to-primary-purple bg-clip-text">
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
            <div className="bg-black/30 backdrop-blur-sm border border-accent-green/20 rounded-lg p-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I am a passionate full-stack developer focused on creating futuristic digital experiences.
                By combining cutting-edge technology with innovative design concepts, I am committed to
                building applications that are both beautiful and functional.
              </p>
            </div>
            
            <div className="bg-black/30 backdrop-blur-sm border border-primary-purple/20 rounded-lg p-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                Over the past few years, I have participated in the development of multiple projects,
                from concept design to final deployment, accumulating rich experience. I believe in the
                power of technology to change the world, and excellent user experience is the key to success.
              </p>
            </div>
            
            <div className="bg-black/30 backdrop-blur-sm border border-accent-gold/20 rounded-lg p-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I continuously learn new technologies, maintain sensitivity to industry trends, and ensure
                I can provide the highest quality solutions for clients. Whether it&apos;s frontend development,
                backend architecture, or user experience design, I pursue excellence in everything.
              </p>
            </div>

            {/* 统计数据 */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center bg-black/30 backdrop-blur-sm border border-accent-green/20 rounded-lg p-4">
                <div className="text-3xl font-cyber font-bold text-accent-green mb-2">3+</div>
                <div className="text-gray-400">Years Experience</div>
              </div>
              <div className="text-center bg-black/30 backdrop-blur-sm border border-primary-purple/20 rounded-lg p-4">
                <div className="text-3xl font-cyber font-bold text-primary-purple mb-2">20+</div>
                <div className="text-gray-400">Projects</div>
              </div>
              <div className="text-center bg-black/30 backdrop-blur-sm border border-accent-gold/20 rounded-lg p-4">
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