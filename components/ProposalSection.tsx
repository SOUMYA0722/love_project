'use client';

import { useState } from 'react';

interface ProposalSectionProps {
  onYesClick: () => void;
}

export default function ProposalSection({
  onYesClick,
}: ProposalSectionProps) {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [clickCount, setClickCount] = useState(0);

  const handleNoHover = () => {
    const randomX = Math.random() * 200 - 100;
    const randomY = Math.random() * 200 - 100;
    setNoPosition({ x: randomX, y: randomY });
  };

  const handleNoClick = () => {
    setClickCount((prev) => prev + 1);
    handleNoHover();
  };

  const funnyResponses = [
    "Are you sure? 🥺",
    "Think about it again... 💭",
    "I'll wait... ⏳",
    "You know the answer 😉",
    "Come on... 💕",
    "I believe in you! 🌟",
  ];

  return (
    <section className="py-20 px-4 md:px-8 bg-gradient-to-b from-transparent via-purple-50/30 to-pink-50">
      <div className="max-w-2xl mx-auto text-center">
        {/* Main question */}
        <h2 className="text-4xl md:text-6xl font-bold text-purple-700 mb-4 leading-tight">
          Will you be my
        </h2>
        <h2 className="text-5xl md:text-7xl font-bold text-transparent bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text mb-12">
          Valentine? 💘
        </h2>

        <p className="text-lg text-purple-600 mb-12 font-light">
          Forever and always, let's keep building our beautiful story together
        </p>

        {/* Buttons container */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-8">
          {/* YES Button */}
          <button
            onClick={onYesClick}
            className="relative group px-12 py-6 bg-gradient-to-r from-pink-400 via-red-400 to-pink-500 hover:from-pink-500 hover:via-red-500 hover:to-pink-600 text-white text-xl font-bold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95"
          >
            <span className="relative z-10 flex items-center gap-2">
              YES 💖
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-red-400 rounded-full opacity-0 group-hover:opacity-50 blur-lg transition-opacity duration-300" />
          </button>

          {/* NO Button */}
          <div className="relative h-16 w-20">
            <button
              onClick={handleNoClick}
              onMouseEnter={handleNoHover}
              onTouchStart={handleNoHover}
              className="absolute px-8 py-3 bg-gradient-to-r from-slate-300 to-slate-400 hover:from-slate-400 hover:to-slate-500 text-slate-700 font-bold rounded-full shadow-lg transition-all duration-300 transform active:scale-95 whitespace-nowrap"
              style={{
                transform: `translate(${noPosition.x}px, ${noPosition.y}px)`,
                transition: 'transform 0.3s ease-out',
              }}
            >
              <span className="flex items-center gap-2">
                NO 🙈
              </span>
            </button>
          </div>
        </div>

        {/* Fun message */}
        {clickCount > 0 && (
          <p className="text-lg text-pink-600 font-medium animate-pulse">
            {funnyResponses[Math.min(clickCount - 1, funnyResponses.length - 1)]}
          </p>
        )}

        {/* Decorative elements */}
        <div className="mt-16 flex justify-center gap-4 text-3xl">
          {['💕', '✨', '🌹', '💕', '✨'].map((emoji, i) => (
            <span
              key={i}
              className="animate-bounce"
              style={{
                animationDelay: `${i * 0.1}s`,
              }}
            >
              {emoji}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
