'use client';

import { useEffect, useState } from 'react';
import HolographicFrame from './HolographicFrame';
// import UnicornCard from './UnicornCard';

interface Star {
  id: number;
  left: number;
  top: number;
  width: number;
  height: number;
  animationDelay: number;
  animationDuration: number;
}

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [stars, setStars] = useState<Star[]>([]);

  // Generate stars on client side only to avoid hydration mismatch
  // 仅在客户端生成星星以避免 hydration 不匹配
  useEffect(() => {
    const generateStars = () => {
      const newStars: Star[] = [];
      for (let i = 0; i < 20; i++) {
        newStars.push({
          id: i,
          left: Math.random() * 100,
          top: Math.random() * 100,
          width: Math.random() * 3 + 1,
          height: Math.random() * 3 + 1,
          animationDelay: Math.random() * 2,
          animationDuration: Math.random() * 2 + 1,
        });
      }
      setStars(newStars);
    };

    generateStars();
  }, []);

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
    <section id="about" className="py-20 relative overflow-hidden min-h-screen flex items-center">
      {/* Background Decor - Gundam Style */}
      {/* 背景装饰 - 高达风格 */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-[#0a0a2e] to-black"></div>
      
      {/* Tech Grid */}
      {/* 科技网格 */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(52, 211, 153, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(52, 211, 153, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          maskImage: 'linear-gradient(to bottom, transparent, black, transparent)'
        }}></div>
      </div>
      
      {/* Beam Rifle Silhouette Decoration - Using provided SVG, recolored */}
      {/* 光束步枪剪影装饰 - 基于提供的 SVG 并调整配色 */}
      <div className="absolute -right-16 top-4 opacity-25 pointer-events-none transform -rotate-4 scale-[1.05] z-0 mix-blend-screen">
        <svg
          viewBox="0 0 600 338"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[1200px] h-[700px] text-gray-500"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="beamGunFill" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#16a34a" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.35" />
            </linearGradient>
            <linearGradient id="beamGunStroke" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#9ca3af" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#6b7280" stopOpacity="0.35" />
            </linearGradient>
            <filter id="beamGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Base silhouette from provided SVG */}
          <g transform="translate(0,338) scale(0.1,-0.1)" fill="url(#beamGunFill)" stroke="url(#beamGunStroke)" strokeWidth="8" filter="url(#beamGlow)">
            <path d="M4527 3067 c-20 -11 -41 -33 -46 -49 -7 -18 -15 -26 -24 -22 -11 4 -20 -12 -35 -58 -11 -34 -18 -66 -16 -70 10 -17 24 -7 24 16 0 14 5 28 11 31 6 4 8 14 4 22 -5 14 -3 14 11 2 15 -12 17 -12 12 1 -6 19 43 59 70 57 20 -1 26 -9 23 -29 0 -5 4 -8 9 -8 6 0 10 6 10 14 0 11 20 26 35 26 9 0 -3 -33 -16 -41 -10 -7 -6 -9 16 -7 28 3 30 6 33 48 3 45 2 46 -41 67 l-44 21 -36 -21z m94 -29 c5 -7 0 -18 -12 -26 -16 -11 -24 -10 -59 11 -22 13 -37 26 -34 29 10 11 97 -1 105 -14z" />
            <path d="M4848 2990 c-2 -6 -54 -25 -115 -43 -62 -18 -111 -36 -110 -42 1 -5 7 -8 12 -6 6 2 22 4 38 5 15 1 27 3 27 6 0 3 8 6 18 7 9 1 37 8 62 17 51 18 72 20 50 6 -11 -7 -11 -10 -2 -10 10 0 13 -16 10 -64 -2 -36 -7 -64 -13 -63 -5 1 -9 -4 -7 -11 1 -8 -2 -11 -7 -8 -5 4 -16 -1 -24 -9 -9 -8 -21 -15 -27 -15 -13 0 -34 -19 -43 -40 -4 -8 -6 1 -4 21 3 35 2 36 -20 26 -16 -7 -20 -14 -13 -21 14 -14 13 -82 -2 -109 -6 -12 -18 -28 -27 -35 -13 -11 -13 -12 -1 -7 8 4 -1 -7 -20 -23 -19 -17 -39 -28 -43 -25 -5 3 -3 9 4 14 11 7 11 9 1 9 -7 0 -15 -7 -18 -15 -4 -8 -16 -15 -27 -15 -21 0 -20 1 6 25 50 47 30 122 -38 145 -20 7 -32 16 -29 22 9 14 5 12 -114 -56 -56 -32 -105 -63 -108 -68 -6 -9 17 3 121 62 40 24 75 34 75 22 0 -5 -16 -18 -36 -27 -21 -10 -63 -34 -96 -55 -32 -21 -72 -42 -88 -45 -17 -4 -32 -11 -35 -16 -10 -15 -25 -10 -25 9 0 14 -2 15 -10 2 -5 -8 -7 -23 -4 -33 3 -11 -1 -19 -13 -24 -10 -3 -31 -16 -48 -27 -16 -12 -31 -20 -32 -18 -2 1 -13 2 -25 2 -18 0 -16 -5 20 -38 28 -26 42 -47 42 -64 0 -33 10 -42 25 -21 6 8 18 14 25 11 14 -4 2 -20 -38 -47 -16 -11 -20 -23 -17 -52 2 -21 6 -43 10 -49 6 -9 -11 -14 -44 -13 -9 1 -10 -2 -3 -9 6 -6 26 -8 47 -4 28 6 35 11 31 24 -18 62 -18 68 8 80 19 8 27 22 32 50 5 35 12 41 92 87 48 28 98 53 112 56 14 3 43 17 65 31 37 23 43 24 78 12 36 -13 40 -12 98 22 47 28 59 39 54 54 -4 13 0 20 14 25 15 4 21 16 23 48 3 39 6 43 67 78 35 20 67 43 71 50 14 26 17 189 4 200 -8 7 -13 6 -16 -1z m-299 -320 c24 -13 22 -60 -4 -74 -11 -6 -23 -15 -26 -20 -4 -5 -11 -6 -17 -2 -6 3 -13 2 -17 -4 -10 -17 -146 -81 -157 -74 -7 4 -8 2 -4 -5 4 -6 0 -14 -11 -18 -10 -4 -53 -29 -97 -55 l-78 -48 -25 26 c-18 20 -21 29 -13 39 10 12 223 142 350 214 59 33 72 36 99 21z" />
            <path d="M4360 2941 c-24 -13 -39 -16 -50 -9 -11 7 -26 4 -52 -11 -28 -17 -38 -31 -47 -67 -9 -36 -18 -48 -46 -61 -19 -9 -35 -20 -35 -23 0 -7 23 -19 90 -47 31 -14 33 -14 21 1 -7 9 -22 16 -33 16 -30 0 -12 18 53 50 32 17 59 33 59 37 0 7 -32 32 -43 33 -5 0 -5 -4 -2 -10 3 -6 -1 -7 -10 -3 -13 4 -14 7 -3 14 10 6 10 11 0 21 -22 22 -13 28 41 28 28 1 63 7 77 15 14 8 21 15 15 15 -5 0 -3 5 5 10 26 17 -4 10 -40 -9z" />
            <path d="M4603 2835 c-12 -9 -26 -15 -30 -14 -4 1 -21 1 -36 0 -31 -1 -28 -21 4 -21 24 0 99 32 99 42 0 12 -13 9 -37 -7z" />
            <path d="M3782 2792 c-52 -29 -50 -37 4 -19 45 15 53 15 74 2 8 -5 27 -10 43 -12 57 -6 61 -17 16 -46 l-41 -27 -75 35 c-71 34 -97 37 -91 12 2 -7 -23 -37 -54 -68 -31 -31 -58 -67 -60 -80 -2 -13 -9 -23 -16 -21 -16 3 -82 -63 -82 -82 0 -8 -4 -18 -10 -21 -12 -7 -59 25 -60 41 0 6 27 21 61 33 33 13 59 24 57 26 -2 3 -34 -1 -71 -7 l-67 -11 0 -41 c-1 -38 -4 -42 -43 -62 -46 -22 -61 -60 -33 -84 28 -22 19 -54 -20 -77 l-36 -20 32 -17 c42 -20 56 -21 36 0 -23 23 -20 31 17 43 22 8 28 14 19 20 -10 6 -10 10 3 21 14 12 14 15 -1 31 -15 17 -15 18 10 25 14 3 26 10 26 16 0 5 15 15 32 23 25 10 35 10 41 2 6 -8 7 -6 4 4 -3 10 5 24 24 38 16 12 28 27 26 33 -1 7 13 20 32 29 26 14 37 15 52 6 10 -6 16 -13 14 -16 -3 -2 2 -12 11 -22 13 -14 20 -16 40 -7 28 13 68 -1 82 -29 14 -28 -5 -82 -33 -95 -14 -6 -27 -19 -30 -29 -3 -9 -26 -27 -51 -38 -30 -15 -48 -31 -55 -49 -12 -34 -142 -116 -172 -108 -11 3 -33 -2 -49 -10 -26 -13 -28 -13 -28 4 0 10 3 22 7 26 10 10 12 36 3 36 -13 0 -31 -65 -24 -83 8 -21 10 -21 45 3 23 17 32 18 47 9 15 -9 32 -3 103 35 84 45 119 56 119 36 0 -12 -41 -50 -54 -50 -5 0 -7 -2 -4 -5 3 -3 22 2 42 11 42 20 56 13 59 -32 1 -21 -3 -29 -18 -32 -11 -3 -31 -14 -45 -25 -19 -16 -21 -18 -5 -12 11 4 34 10 50 14 37 8 43 34 19 87 -9 22 -16 42 -16 46 1 4 -14 13 -33 19 -19 7 -35 19 -35 25 0 7 20 23 45 35 l44 22 70 -32 c63 -29 105 -42 137 -44 6 0 10 -11 8 -23 -1 -12 4 -25 12 -28 11 -4 14 5 14 40 l0 46 -35 -6 c-28 -6 -49 0 -115 34 -44 23 -80 44 -80 46 0 2 15 10 34 18 31 13 35 20 42 63 3 26 11 54 16 61 8 8 6 12 -6 12 -9 0 -27 7 -41 16 -30 20 -27 59 6 85 24 18 24 19 2 19 -30 0 -103 44 -81 48 9 2 35 -6 57 -17 51 -27 65 -27 26 -1 -27 18 -27 25 0 21 6 -1 -2 10 -17 24 -16 14 -28 30 -28 36 0 13 59 1 80 -16 8 -7 35 -23 59 -35 l43 -22 -25 -26 c-22 -24 -24 -29 -12 -45 7 -11 16 -14 19 -8 4 5 -2 14 -11 20 -10 6 -12 11 -6 11 7 0 18 -8 24 -19 19 -30 49 -15 49 25 0 26 -6 37 -30 51 -16 9 -30 20 -30 23 0 3 22 16 50 29 34 16 54 21 62 14 19 -14 48 -24 48 -15 0 10 -138 83 -153 80 -6 -1 -25 5 -42 13 -28 15 -33 14 -73 -9z m-69 -174 c24 -9 27 -15 22 -36 -3 -13 -16 -37 -27 -53 -21 -28 -22 -29 -40 -10 -10 11 -26 24 -35 30 -15 8 -16 13 -5 28 7 10 15 25 18 34 7 19 29 21 67 7z m-258 -168 c3 -6 -6 -15 -22 -21 -15 -6 -36 -17 -45 -26 -9 -8 -22 -12 -27 -8 -14 8 -14 25 0 25 6 0 22 9 36 20 28 22 48 25 58 10z" />
            <path d="M4574 2705 c11 -8 24 -15 29 -15 4 0 5 -4 2 -10 -3 -5 1 -10 9 -10 26 0 18 30 -10 40 -37 14 -52 12 -30 -5z" />
            <path d="M4055 2689 c-5 -6 -28 -21 -50 -34 -25 -16 -33 -24 -22 -25 10 0 30 8 44 18 20 12 48 17 103 17 70 1 111 -12 88 -26 -6 -4 -4 -8 4 -11 9 -4 14 4 15 27 l2 32 -61 7 c-82 8 -111 7 -123 -5z" />
            <path d="M3954 2468 c-8 -12 17 -21 28 -10 6 6 17 8 24 5 8 -3 14 0 14 6 0 11 -59 11 -66 -1z" />
            <path d="M3870 2440 c-26 -26 -27 -44 -1 -31 14 8 32 4 77 -19 68 -36 70 -36 77 -10 3 12 0 20 -8 20 -7 0 -18 7 -25 15 -11 13 -15 13 -22 3 -6 -11 -10 -10 -17 1 -5 7 -14 10 -21 6 -7 -4 -13 1 -17 14 -7 26 -17 27 -43 1z" />
            <path d="M3045 2434 c-44 -8 -87 -17 -95 -21 -8 -3 -21 -5 -28 -4 -13 2 -208 -130 -228 -156 -15 -18 48 -192 77 -212 18 -13 18 -14 -11 -30 -16 -9 -219 -151 -450 -316 l-421 -300 4 -41 c4 -43 -15 -74 -46 -74 -7 0 -77 -27 -155 -60 -96 -41 -168 -79 -224 -120 -102 -73 -169 -122 -523 -381 -522 -383 -505 -369 -505 -395 0 -13 5 -24 11 -24 7 0 65 35 130 78 85 55 117 81 114 93 -6 16 58 82 69 72 3 -4 6 -2 6 4 0 5 16 18 35 29 19 10 35 22 35 27 0 4 5 5 12 1 6 -4 8 -3 5 3 -3 5 24 30 61 54 37 24 69 47 70 51 2 5 8 8 14 8 6 0 18 8 27 18 9 11 48 40 86 67 39 26 72 50 75 54 3 3 28 22 55 40 28 19 54 41 58 48 4 7 12 13 18 13 5 0 31 15 58 34 27 19 52 32 57 28 4 -4 4 -2 1 5 -4 6 7 20 26 31 17 11 52 35 77 52 33 23 51 29 70 25 23 -6 24 -5 6 8 -18 13 -18 14 10 22 16 5 34 9 39 10 6 1 24 9 41 18 54 28 162 66 170 59 4 -4 4 -1 0 6 -6 10 0 12 25 10 25 -3 40 -13 56 -37 20 -30 30 -22 68 3 56 37 83 55 109 77 19 16 21 20 11 19 -7 0 0 15 15 34 28 38 33 61 13 70 -6 3 10 4 38 1 27 -4 59 -6 70 -6 19 -1 19 -1 -1 -11 -11 -5 -28 -22 -37 -38 -18 -30 -24 -95 -7 -85 5 3 7 12 3 20 -7 20 15 73 36 85 11 6 22 4 33 -7 10 -9 18 -11 18 -5 0 6 5 14 10 17 25 15 5 25 -52 27 -35 1 -55 3 -45 6 42 11 10 21 -75 22 -50 1 -95 4 -100 7 -4 3 -8 7 -8 10 0 8 5 8 10 0 6 -9 8 -7 6 8 -4 28 6 35 11 31 11 -4 7 -7 -4 -3 -10 5 -12 3 -7 -4 4 -6 0 -16 -8 -23 -8 -7 -15 -10 -15 -6 0 3 -16 -11 -36 -32 -20 -22 -33 -41 -30 -44 3 -3 -2 -13 -11 -23 -8 -9 -12 -12 -8 -5 4 7 -1 16 -10 22 -13 6 -15 11 -6 17 7 4 13 5 13 1 0 -10 14 3 42 37 18 21 20 22 10 3 -7 -13 -16 -23 -20 -23 -5 0 -7 -2 -5 -5 3 -3 22 2 42 11 42 20 56 13 59 -32 1 -21 -3 -29 -18 -32 -11 -3 -31 -14 -45 -25 -19 -16 -21 -18 -5 -12 11 4 34 10 50 14 37 8 43 34 19 87 -9 22 -16 42 -16 46 1 4 -14 13 -33 19 -19 7 -35 19 -35 25 0 7 20 23 45 35 l44 22 70 -32 c63 -29 105 -42 137 -44 6 0 10 -11 8 -23 -1 -12 4 -25 12 -28 11 -4 14 5 14 40 l0 46 -35 -6 c-28 -6 -49 0 -115 34 -44 23 -80 44 -80 46 0 2 15 10 34 18 31 13 35 20 42 63 3 26 11 54 16 61 8 8 6 12 -6 12 -9 0 -27 7 -41 16 -30 20 -27 59 6 85 24 18 24 19 2 19 -30 0 -103 44 -81 48 9 2 35 -6 57 -17 51 -27 65 -27 26 -1 -27 18 -27 25 0 21 6 -1 -2 10 -17 24 -16 14 -28 30 -28 36 0 13 59 1 80 -16 8 -7 35 -23 59 -35 l43 -22 -25 -26 c-22 -24 -24 -29 -12 -45 7 -11 16 -14 19 -8 4 5 -2 14 -11 20 -10 6 -12 11 -6 11 7 0 18 -8 24 -19 19 -30 49 -15 49 25 0 26 -6 37 -30 51 -16 9 -30 20 -30 23 0 3 22 16 50 29 34 16 54 21 62 14 19 -14 48 -24 48 -15 0 10 -138 83 -153 80 -6 -1 -25 5 -42 13 -28 15 -33 14 -73 -9z m-69 -174 c24 -9 27 -15 22 -36 -3 -13 -16 -37 -27 -53 -21 -28 -22 -29 -40 -10 -10 11 -26 24 -35 30 -15 8 -16 13 -5 28 7 10 15 25 18 34 7 19 29 21 67 7z m-258 -168 c3 -6 -6 -15 -22 -21 -15 -6 -36 -17 -45 -26 -9 -8 -22 -12 -27 -8 -14 8 -14 25 0 25 6 0 22 9 36 20 28 22 48 25 58 10z" />
            <path d="M4025 2348 c-2 -7 -6 -43 -9 -80 -4 -55 -2 -68 10 -68 20 0 29 27 14 45 -10 12 -10 21 -1 41 14 31 14 74 1 74 -6 0 -12 -6 -15 -12z" />
            <path d="M3215 2230 c-21 -16 -32 -30 -24 -30 17 1 89 59 73 60 -6 0 -28 -13 -49 -30z" />
            <path d="M3976 2189 c-8 -16 -13 -36 -10 -44 3 -7 0 -16 -7 -21 -8 -5 -11 -2 -7 7 4 11 -2 15 -25 14 -23 0 -33 -5 -35 -19 -4 -18 -10 -28 -40 -61 -7 -8 -13 -17 -12 -20 1 -19 -2 -26 -21 -44 -21 -19 -21 -23 -10 -109 14 -113 26 -146 56 -162 14 -7 25 -20 25 -29 0 -12 2 -13 9 -3 4 7 12 12 17 10 5 -1 38 10 74 25 85 37 91 52 73 208 -16 141 -15 140 -51 133 -35 -7 -51 19 -27 42 13 14 23 104 11 104 -3 0 -11 -14 -20 -31z m-40 -108 c29 -17 31 -23 41 -116 7 -54 17 -101 23 -105 7 -4 8 -18 5 -33 -5 -20 -24 -36 -70 -60 l-63 -34 -21 91 c-28 122 -27 145 9 184 19 21 30 44 30 63 0 34 5 35 46 10z m108 -154 c3 -32 7 -61 10 -65 3 -4 0 -14 -5 -22 -9 -13 -9 -13 -7 0 1 8 -4 25 -11 38 -7 13 -14 55 -17 95 -4 69 -3 71 10 41 8 -17 17 -56 20 -87z" />
            <path d="M3728 2170 c25 -24 32 -25 32 -6 0 8 -7 17 -16 20 -31 12 -38 6 -16 -14z" />
            <path d="M3123 2168 c-33 -16 -37 -38 -8 -38 14 0 25 5 25 10 0 6 4 10 10 10 5 0 7 -6 4 -14 -3 -7 2 -16 10 -19 9 -4 16 -13 16 -22 0 -9 11 -28 25 -43 l24 -26 -3 38 c-4 47 -39 96 -69 96 -18 0 -19 2 -7 10 20 13 1 11 -27 -2z" />
            <path d="M3005 2068 c-2 -7 -3 -28 -2 -46 2 -26 6 -32 19 -29 12 3 17 -1 16 -12 -3 -34 2 -51 16 -51 18 0 -1 77 -27 105 -9 10 -15 25 -13 32 3 7 3 13 0 13 -2 0 -6 -6 -9 -12z" />
            <path d="M3739 2034 c-1 -21 -1 -45 0 -52 2 -9 -4 -12 -18 -7 -16 5 -18 2 -14 -15 7 -25 15 -25 30 -2 13 22 20 20 98 -10 108 -4 4 -8 -10 -8 -32z" />
            <path d="M3240 1900 c0 -14 -7 -20 -22 -21 l-23 0 23 -11 c16 -8 22 -20 22 -45 0 -18 -4 -33 -10 -33 -5 0 -10 -4 -10 -10 0 -5 7 -10 15 -10 12 0 15 15 15 75 0 41 -2 75 -5 75 -3 0 -5 -9 -5 -20z" />
            <path d="M3158 1780 c-26 -3 -50 -8 -53 -11 -6 -7 97 1 104 7 9 8 -6 10 -51 4z" />
            <path d="M747 484 c-15 -8 -31 -12 -36 -9 -13 7 -1 -32 13 -44 17 -14 71 32 60 52 -8 13 -12 14 -37 1z" />
          </g>
        </svg>
      </div>

      {/* Beam Effect Lines */}
      {/* 光束特效线条 */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[20%] -left-[10%] w-[120%] h-[2px] bg-gradient-to-r from-transparent via-accent-green to-transparent opacity-30 transform rotate-12 animate-pulse" style={{ animationDuration: '3s' }}></div>
        <div className="absolute top-[60%] -right-[10%] w-[120%] h-[1px] bg-gradient-to-r from-transparent via-primary-purple to-transparent opacity-30 transform -rotate-6 animate-pulse" style={{ animationDuration: '5s' }}></div>
      </div>

      {/* Targeting Reticles (HUD) */}
      {/* 瞄准准星 (HUD) */}
      <div className="absolute top-20 left-10 w-32 h-32 pointer-events-none opacity-20 border border-accent-green/30 rounded-full border-dashed animate-spin-slow"></div>
      <div className="absolute bottom-20 right-10 w-48 h-48 pointer-events-none opacity-20 border border-primary-purple/30 rounded-full border-dashed animate-spin-reverse-slow">
         <div className="absolute inset-4 border border-accent-gold/20 rounded-full"></div>
         <div className="absolute top-1/2 left-0 w-full h-[1px] bg-primary-purple/30"></div>
         <div className="absolute left-1/2 top-0 h-full w-[1px] bg-primary-purple/30"></div>
      </div>
      
      {/* Stars Background */}
      {/* 星星背景效果 */}
      <div className="absolute inset-0">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute bg-white rounded-full animate-pulse"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.width}px`,
              height: `${star.height}px`,
              animationDelay: `${star.animationDelay}s`,
              animationDuration: `${star.animationDuration}s`
            }}
          ></div>
        ))}
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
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

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content - Mission Log Style */}
          {/* 左侧内容 - 任务日志风格 */}
          <div className={`space-y-8 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <div className="relative pl-8 border-l-2 border-accent-green/30 hover:border-accent-green transition-colors duration-300 group">
              {/* Node Decoration */}
              <div className="absolute -left-[9px] top-0 w-4 h-4 bg-gray-900 border-2 border-accent-green rounded-full group-hover:scale-110 transition-transform"></div>
              
              <div className="bg-gradient-to-r from-accent-green/5 to-transparent p-6 rounded-r-lg">
                <h3 className="text-accent-green font-cyber text-2xl mb-3 flex items-center gap-3">
                  <span className="text-lg opacity-60 font-mono">01</span>
                  MISSION: IDENTITY
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  I am a passionate full-stack developer focused on creating futuristic digital experiences.
                  By combining cutting-edge technology with innovative design concepts, I am committed to
                  building applications that are both beautiful and functional.
                </p>
              </div>
            </div>
            
            <div className="relative pl-8 border-l-2 border-primary-purple/30 hover:border-primary-purple transition-colors duration-300 group">
               {/* Node Decoration */}
               <div className="absolute -left-[9px] top-0 w-4 h-4 bg-gray-900 border-2 border-primary-purple rounded-full group-hover:scale-110 transition-transform"></div>

              <div className="bg-gradient-to-r from-primary-purple/5 to-transparent p-6 rounded-r-lg">
                <h3 className="text-primary-purple font-cyber text-2xl mb-3 flex items-center gap-3">
                  <span className="text-lg opacity-60 font-mono">02</span>
                  MISSION: EXPERIENCE
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Over the past few years, I have participated in the development of multiple projects,
                  from concept design to final deployment, accumulating rich experience. I believe in the
                  power of technology to change the world, and excellent user experience is the key to success.
                </p>
              </div>
            </div>
            
            <div className="relative pl-8 border-l-2 border-accent-gold/30 hover:border-accent-gold transition-colors duration-300 group">
               {/* Node Decoration */}
               <div className="absolute -left-[9px] top-0 w-4 h-4 bg-gray-900 border-2 border-accent-gold rounded-full group-hover:scale-110 transition-transform"></div>

              <div className="bg-gradient-to-r from-accent-gold/5 to-transparent p-6 rounded-r-lg">
                <h3 className="text-accent-gold font-cyber text-2xl mb-3 flex items-center gap-3">
                   <span className="text-lg opacity-60 font-mono">03</span>
                   MISSION: VISION
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  I continuously learn new technologies, maintain sensitivity to industry trends, and ensure
                  I can provide the highest quality solutions for clients. Whether it&apos;s frontend development,
                  backend architecture, or user experience design, I pursue excellence in everything.
                </p>
              </div>
            </div>

            {/* Statistics with HUD style */}
            {/* 统计数据 - HUD 风格 */}
            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-gray-800 mt-8">
              <div className="text-center py-4">
                <div className="text-4xl font-cyber font-bold text-accent-green mb-1 animate-pulse-slow">3+</div>
                <div className="text-xs uppercase tracking-widest text-gray-500">Exp. Years</div>
              </div>
              <div className="text-center py-4 border-l border-r border-gray-800">
                <div className="text-4xl font-cyber font-bold text-primary-purple mb-1 animate-pulse-slow" style={{animationDelay: '0.3s'}}>20+</div>
                <div className="text-xs uppercase tracking-widest text-gray-500">Projects</div>
              </div>
              <div className="text-center py-4">
                <div className="text-4xl font-cyber font-bold text-accent-gold mb-1 animate-pulse-slow" style={{animationDelay: '0.6s'}}>100%</div>
                <div className="text-xs uppercase tracking-widest text-gray-500">Success</div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          {/* 右侧装饰 */}
          <div className={`relative transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
             {/* Tech Crosshair Overlay */}
             {/* 科技准星覆盖 */}
             <div className="absolute -inset-4 border border-white/10 pointer-events-none z-0">
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-1 bg-white/30"></div>
               <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-1 bg-white/30"></div>
               <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-white/30"></div>
               <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-white/30"></div>
             </div>

            <HolographicFrame className="p-8 bg-black/20 backdrop-blur-sm">
              <div className="space-y-6 relative z-10">
                 {/* Decorative Header */}
                 <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-4">
                   <span className="text-xs font-mono text-accent-green tracking-widest">SYSTEM STATUS: ONLINE</span>
                   <div className="flex space-x-1">
                     <div className="w-2 h-2 bg-accent-green rounded-full animate-pulse"></div>
                     <div className="w-2 h-2 bg-accent-green/50 rounded-full"></div>
                     <div className="w-2 h-2 bg-accent-green/20 rounded-full"></div>
                   </div>
                 </div>

                <div className="flex items-start space-x-4 group">
                  <div className="mt-1 w-2 h-2 bg-accent-green rotate-45 group-hover:animate-spin"></div>
                  <div>
                    <span className="text-accent-green font-cyber text-sm tracking-wider block mb-1">CURRENT STATUS</span>
                    <p className="text-gray-300">Looking for new challenges and opportunities</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 group">
                  <div className="mt-1 w-2 h-2 bg-primary-purple rotate-45 group-hover:animate-spin"></div>
                  <div>
                    <span className="text-primary-purple font-cyber text-sm tracking-wider block mb-1">FOCUS AREAS</span>
                    <p className="text-gray-300">React, Next.js, TypeScript, UI/UX Design</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 group">
                  <div className="mt-1 w-2 h-2 bg-accent-gold rotate-45 group-hover:animate-spin"></div>
                  <div>
                    <span className="text-accent-gold font-cyber text-sm tracking-wider block mb-1">WORK STYLE</span>
                    <p className="text-gray-300">Remote work, flexible collaboration</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 relative min-h-[100px]">
                 {/* Weapon Highlight */}
                 <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-accent-green/10 blur-3xl rounded-full pointer-events-none"></div>
                {/* Empty slot for future data card */}
              </div>
            </HolographicFrame>
          </div>
        </div>
      </div>
    </section>
  );
} 