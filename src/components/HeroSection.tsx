'use client';

import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 bg-space-gradient opacity-50"></div>
      
      {/* 发光圆环 */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border-accent-green/30 rounded-full animate-pulse-glow"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-primary-purple/30 rounded-full animate-pulse-glow" style={{animationDelay: '1s'}}></div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* 主标题 */}
        <h1 className={`text-5xl md:text-7xl font-cyber font-bold mb-6 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <span className="bg-gradient-to-r from-white via-accent-green to-accent-gold bg-clip-text text-transparent">
            Shiwei Liang
          </span>
        </h1>
        
        {/* 副标题 */}
        <p className={`text-xl md:text-2xl text-gray-300 mb-8 transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <span className="text-accent-green font-semibold">Full Stack Developer</span>
          <span className="mx-4">|</span>
          <span className="text-primary-purple font-semibold">UI/UX Designer</span>
          <span className="mx-4">|</span>
          <span className="text-accent-gold font-semibold">Innovator</span>
        </p>
        
        {/* 描述 */}
        <p className={`text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          Passionate about creating futuristic digital experiences, seamlessly blending technology and art
          to craft impressive user interfaces and interactive experiences.
        </p>
        
        {/* 行动按钮 */}
        <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <a
            href="#projects"
            className="px-8 py-4 bg-gradient-to-r from-accent-green to-primary-purple text-white font-semibold rounded-lg hover:glow transition-all duration-300 transform hover:scale-105"
          >
            View Projects
          </a>
        
        </div>
        
        {/* 滚动指示器 */}
        <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-1000 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="animate-bounce">
            <svg className="w-6 h-6 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
      
      {/* 装饰性元素 */}
      <div className="absolute top-20 left-20 w-2 h-2 bg-accent-green rounded-full animate-pulse-glow"></div>
      <div className="absolute top-40 right-32 w-1 h-1 bg-primary-purple rounded-full animate-pulse-glow" style={{animationDelay: '0.5s'}}></div>
      <div className="absolute bottom-32 left-32 w-1.5 h-1.5 bg-accent-gold rounded-full animate-pulse-glow" style={{animationDelay: '1s'}}></div>
      <div className="absolute bottom-20 right-20 w-1 h-1 bg-accent-green rounded-full animate-pulse-glow" style={{animationDelay: '1.5s'}}></div>
    </section>
  );
} 