'use client';

import { useEffect, useState } from 'react';

export default function WeaponGlow() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="fixed top-1/2 left-10 w-24 h-2 z-10 pointer-events-none opacity-30">
      <div className={`relative w-full h-full transition-all duration-2000 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}>
        {/* 武器主体 */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 rounded-full border border-accent-green/30">
          {/* 能量核心 */}
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-accent-green rounded-full animate-pulse-glow"></div>
          
          {/* 能量线条 */}
          <div className="absolute left-1/4 top-1/2 transform -translate-y-1/2 w-0.5 h-full bg-gradient-to-b from-transparent via-accent-green to-transparent animate-pulse-glow"></div>
          <div className="absolute left-3/4 top-1/2 transform -translate-y-1/2 w-0.5 h-full bg-gradient-to-b from-transparent via-primary-purple to-transparent animate-pulse-glow" style={{animationDelay: '0.5s'}}></div>
          
          {/* 装饰性发光点 */}
          <div className="absolute left-1/6 top-1/2 transform -translate-y-1/2 w-0.5 h-0.5 bg-accent-gold rounded-full animate-pulse-glow" style={{animationDelay: '1s'}}></div>
          <div className="absolute left-5/6 top-1/2 transform -translate-y-1/2 w-0.5 h-0.5 bg-accent-gold rounded-full animate-pulse-glow" style={{animationDelay: '1.5s'}}></div>
        </div>
        
        {/* 能量光晕 */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-green/20 via-transparent to-primary-purple/20 animate-pulse-glow"></div>
        <div className="absolute -inset-1 rounded-full border border-accent-green/10 animate-pulse-glow" style={{animationDelay: '1s'}}></div>
        
        {/* 能量粒子效果 */}
        <div className="absolute -right-2 top-1/2 transform -translate-y-1/2 w-4 h-4">
          <div className="absolute inset-0 rounded-full bg-accent-green/30 animate-pulse-glow"></div>
          <div className="absolute inset-1 rounded-full bg-accent-green/20 animate-pulse-glow" style={{animationDelay: '0.5s'}}></div>
          <div className="absolute inset-2 rounded-full bg-accent-green/10 animate-pulse-glow" style={{animationDelay: '1s'}}></div>
        </div>
      </div>
    </div>
  );
} 