'use client';

import { useEffect, useState } from 'react';

export default function CyberGrid() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 opacity-10">
      <div className={`w-full h-full transition-all duration-2000 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}>
        {/* 主网格 */}
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="url(#gridGradient)" strokeWidth="0.1" opacity="0.3"/>
            </pattern>
            <linearGradient id="gridGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22c55e" stopOpacity="0.5"/>
              <stop offset="50%" stopColor="#581c87" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.5"/>
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#grid)"/>
        </svg>
        
        {/* 动态扫描线 */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-green to-transparent animate-pulse-glow"></div>
          <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-purple to-transparent animate-pulse-glow" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-gold to-transparent animate-pulse-glow" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-green to-transparent animate-pulse-glow" style={{animationDelay: '3s'}}></div>
        </div>
        
        {/* 角落装饰 */}
        <div className="absolute top-0 left-0 w-20 h-20 border-l-2 border-t-2 border-accent-green/30"></div>
        <div className="absolute top-0 right-0 w-20 h-20 border-r-2 border-t-2 border-accent-green/30"></div>
        <div className="absolute bottom-0 left-0 w-20 h-20 border-l-2 border-b-2 border-accent-green/30"></div>
        <div className="absolute bottom-0 right-0 w-20 h-20 border-r-2 border-b-2 border-accent-green/30"></div>
        
        {/* 中心十字线 */}
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-green/20 to-transparent"></div>
        <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-accent-green/20 to-transparent"></div>
      </div>
    </div>
  );
} 