'use client';

import { useEffect, useState } from 'react';

interface HolographicFrameProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export default function HolographicFrame({ children, className = '', style }: HolographicFrameProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className={`relative ${className}`} style={style}>
      {/* 全息边框 */}
      <div className={`absolute inset-0 border border-accent-green/30 rounded-lg transition-all duration-1000 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}>
        {/* 角落装饰 */}
        <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-accent-green rounded-tl-lg"></div>
        <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-accent-green rounded-tr-lg"></div>
        <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-accent-green rounded-bl-lg"></div>
        <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-accent-green rounded-br-lg"></div>
        
        {/* 扫描线效果 */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-green to-transparent animate-pulse-glow"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-purple to-transparent animate-pulse-glow" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-transparent via-accent-gold to-transparent animate-pulse-glow" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-accent-green to-transparent animate-pulse-glow" style={{animationDelay: '3s'}}></div>
        
        {/* 角落发光点 */}
        <div className="absolute top-1 left-1 w-1 h-1 bg-accent-green rounded-full animate-pulse-glow"></div>
        <div className="absolute top-1 right-1 w-1 h-1 bg-accent-green rounded-full animate-pulse-glow" style={{animationDelay: '0.5s'}}></div>
        <div className="absolute bottom-1 left-1 w-1 h-1 bg-accent-green rounded-full animate-pulse-glow" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-1 right-1 w-1 h-1 bg-accent-green rounded-full animate-pulse-glow" style={{animationDelay: '1.5s'}}></div>
      </div>
      
      {/* 内容 */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
} 