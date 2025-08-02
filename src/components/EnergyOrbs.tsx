'use client';

import { useEffect, useState } from 'react';

interface EnergyOrb {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  color: string;
}

export default function EnergyOrbs() {
  const [orbs, setOrbs] = useState<EnergyOrb[]>([]);

  useEffect(() => {
    const generateOrbs = () => {
      const newOrbs: EnergyOrb[] = [];
      const colors = ['accent-green', 'primary-purple', 'accent-gold'];
      
      for (let i = 0; i < 8; i++) {
        newOrbs.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 20 + 10,
          delay: Math.random() * 3,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
      setOrbs(newOrbs);
    };

    generateOrbs();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {orbs.map((orb) => (
        <div
          key={orb.id}
          className={`absolute rounded-full bg-gradient-to-r from-${orb.color} to-${orb.color}/70 animate-pulse-glow`}
          style={{
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            animationDelay: `${orb.delay}s`,
            animationDuration: '3s'
          }}
        >
          {/* 内层光晕 */}
          <div 
            className={`absolute inset-1 rounded-full bg-${orb.color}/40 animate-pulse-glow`}
            style={{ animationDelay: `${orb.delay + 0.5}s` }}
          ></div>
          {/* 外层光晕 */}
          <div 
            className={`absolute -inset-2 rounded-full border border-${orb.color}/30 animate-pulse-glow`}
            style={{ animationDelay: `${orb.delay + 1}s` }}
          ></div>
        </div>
      ))}
    </div>
  );
} 