'use client';

import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-20 px-4 overflow-hidden">
      {/* Background heart animation */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute text-6xl animate-float"
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${4 + (i % 2) * 2}s`,
            }}
          >
            💕
          </div>
        ))}
      </div>

      <div
        className="relative z-10 text-center max-w-2xl mx-auto"
        style={{
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      >
        <div className="mb-8 inline-block">
          <div className="text-7xl md:text-8xl animate-pulse-glow">
            ❤️
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 bg-clip-text mb-6 leading-tight">
          Happy 20 Months Together priyanshu
        </h1>

        <p className="text-xl md:text-2xl text-purple-600 font-light leading-relaxed mb-8">
          Every day with you feels like home and here's to many more trips and memories!
        </p>

        <div className="flex justify-center gap-3 flex-wrap">
          {['💑', '🌹', '✨', '💖', '🎀'].map((emoji, i) => (
            <span
              key={i}
              className="text-3xl animate-bounce"
              style={{
                animationDelay: `${i * 0.1}s`,
              }}
            >
              {emoji}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-purple-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
