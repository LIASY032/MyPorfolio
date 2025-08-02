'use client';

import { useEffect, useState } from 'react';

export default function EarthBackground() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="fixed bottom-0 left-0 w-96 h-96 z-0 pointer-events-none opacity-10">
      <div className={`relative w-full h-full transition-all duration-3000 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}>
        {/* 地球主体 */}
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700">
          {/* 云层 */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/20 via-white/10 to-transparent"></div>
          
          {/* 大陆轮廓 */}
          <div className="absolute top-1/4 left-1/4 w-16 h-8 bg-green-600/30 rounded-full transform rotate-12"></div>
          <div className="absolute top-1/3 right-1/3 w-12 h-6 bg-green-600/30 rounded-full transform -rotate-6"></div>
          <div className="absolute bottom-1/3 left-1/3 w-10 h-5 bg-green-600/30 rounded-full transform rotate-45"></div>
          
          {/* 城市灯光 */}
          <div className="absolute top-1/4 left-1/4 w-16 h-8">
            <div className="absolute top-1 left-1 w-1 h-1 bg-yellow-300 rounded-full animate-pulse-glow"></div>
            <div className="absolute top-2 left-3 w-0.5 h-0.5 bg-yellow-300 rounded-full animate-pulse-glow" style={{animationDelay: '0.5s'}}></div>
            <div className="absolute top-3 left-2 w-0.5 h-0.5 bg-yellow-300 rounded-full animate-pulse-glow" style={{animationDelay: '1s'}}></div>
            <div className="absolute top-4 left-4 w-1 h-1 bg-yellow-300 rounded-full animate-pulse-glow" style={{animationDelay: '1.5s'}}></div>
          </div>
          
          <div className="absolute top-1/3 right-1/3 w-12 h-6">
            <div className="absolute top-1 left-1 w-0.5 h-0.5 bg-yellow-300 rounded-full animate-pulse-glow"></div>
            <div className="absolute top-2 left-2 w-1 h-1 bg-yellow-300 rounded-full animate-pulse-glow" style={{animationDelay: '0.7s'}}></div>
            <div className="absolute top-3 left-1 w-0.5 h-0.5 bg-yellow-300 rounded-full animate-pulse-glow" style={{animationDelay: '1.2s'}}></div>
          </div>
        </div>
        
        {/* 大气层光晕 */}
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full border-2 border-blue-400/20 animate-pulse-glow"></div>
        <div className="absolute bottom-2 left-2 w-76 h-76 rounded-full border border-blue-300/10 animate-pulse-glow" style={{animationDelay: '1s'}}></div>
        
        {/* 轨道线 */}
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full border border-accent-green/10 transform rotate-12"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full border border-primary-purple/10 transform -rotate-6"></div>
        
        {/* 装饰性卫星 */}
        <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-gray-400 rounded-full animate-pulse-glow">
          <div className="absolute -top-1 -left-1 w-4 h-4 border border-gray-400/30 rounded-full"></div>
        </div>
      </div>
    </div>
  );
} 