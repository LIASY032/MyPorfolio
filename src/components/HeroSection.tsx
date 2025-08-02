'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden mx-auto">
      {/* 背景装饰 */}
      <div className="absolute inset-0 bg-space-gradient opacity-50"></div>
      
      {/* 发光圆环 */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border-accent-green/30 rounded-full animate-pulse-glow"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-primary-purple/30 rounded-full animate-pulse-glow" style={{animationDelay: '1s'}}></div>
      
      <div className="max-w-6xl relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between min-h-screen gap-8 lg:gap-12">
        {/* 左侧内容 */}
        <div className="flex-1 text-left max-w-lg lg:max-w-xl">
          {/* 主标题 */}
          <h1 className={`text-5xl md:text-7xl font-cyber font-bold mb-6 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <span className="bg-gradient-to-r from-white via-accent-green to-accent-gold bg-clip-text text-transparent">
              Hello I&apos;m Shiwei Liang
            </span>
          </h1>
          
          {/* 副标题 */}
          <p className={`text-2xl md:text-3xl text-gray-300 mb-4 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <span className="text-accent-green font-semibold">Full Stack Developer</span>
          </p>
          
          {/* 位置信息 */}
          <p className={`text-xl text-gray-400 mb-8 transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Based In China
          </p>
          
          {/* 描述 */}
          <p className={`text-lg text-gray-400 mb-12 max-w-lg leading-relaxed transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Passionate about creating futuristic digital experiences, seamlessly blending technology and art
            to craft impressive user interfaces and interactive experiences.
          </p>
          
          {/* 社交链接 */}
          <div className={`flex gap-4 mb-8 transition-all duration-1000 delay-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <a href="#" className="w-12 h-12 bg-accent-green/20 border border-accent-green/30 rounded-lg flex items-center justify-center hover:bg-accent-green/30 transition-all duration-300">
              <svg className="w-6 h-6 text-accent-green" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
              </svg>
            </a>
            <a href="#" className="w-12 h-12 bg-primary-purple/20 border border-primary-purple/30 rounded-lg flex items-center justify-center hover:bg-primary-purple/30 transition-all duration-300">
              <svg className="w-6 h-6 text-primary-purple" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
              </svg>
            </a>
            <a href="#" className="w-12 h-12 bg-accent-gold/20 border border-accent-gold/30 rounded-lg flex items-center justify-center hover:bg-accent-gold/30 transition-all duration-300">
              <svg className="w-6 h-6 text-accent-gold" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="#" className="w-12 h-12 bg-accent-green/20 border border-accent-green/30 rounded-lg flex items-center justify-center hover:bg-accent-green/30 transition-all duration-300">
              <svg className="w-6 h-6 text-accent-green" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
            </a>
          </div>
          
          {/* 行动按钮 */}
          <div className={`transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <a
              href="#projects"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-accent-green to-primary-purple text-white font-semibold rounded-lg hover:glow transition-all duration-300 transform hover:scale-105"
            >
              View Projects
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
        
        {/* 右侧图片 */}
        <div className="flex-1 flex justify-end items-center w-full lg:w-auto">
          <div className={`relative transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <Image 
              src="/assets/hero.png" 
              alt="Shiwei Liang" 
              width={384}
              height={384}
              className="w-80 h-80 md:w-96 md:h-96 object-cover rounded-2xl shadow-2xl"
            />
            {/* 图片装饰效果 */}
            <div className="absolute -inset-4 bg-gradient-to-r from-accent-green/20 to-primary-purple/20 rounded-2xl blur-xl -z-10"></div>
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