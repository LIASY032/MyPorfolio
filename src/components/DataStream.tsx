'use client';

import { useEffect, useState } from 'react';

interface DataParticle {
  id: number;
  x: number;
  y: number;
  speed: number;
  size: number;
  color: string;
}

export default function DataStream() {
  const [particles, setParticles] = useState<DataParticle[]>([]);

  useEffect(() => {
    const generateParticles = () => {
      const newParticles: DataParticle[] = [];
      const colors = ['accent-green', 'primary-purple', 'accent-gold'];
      
      for (let i = 0; i < 15; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          speed: Math.random() * 2 + 1,
          size: Math.random() * 3 + 1,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 opacity-30">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={`absolute rounded-full bg-${particle.color} animate-pulse-glow`}
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animationDuration: `${particle.speed}s`,
            animationDelay: `${Math.random() * 2}s`
          }}
        >
          {/* 粒子轨迹 */}
          <div 
            className={`absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-${particle.color} to-transparent`}
            style={{ transform: 'translateY(-100%)' }}
          ></div>
        </div>
      ))}
      
      {/* 数据流线条 */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-accent-green/20 to-transparent animate-pulse-glow"></div>
      <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-primary-purple/20 to-transparent animate-pulse-glow" style={{animationDelay: '1s'}}></div>
      <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-accent-gold/20 to-transparent animate-pulse-glow" style={{animationDelay: '2s'}}></div>
      
      {/* 水平数据流 */}
      <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-green/20 to-transparent animate-pulse-glow"></div>
      <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-purple/20 to-transparent animate-pulse-glow" style={{animationDelay: '1.5s'}}></div>
    </div>
  );
} 