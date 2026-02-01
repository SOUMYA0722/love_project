'use client';

import { useEffect } from 'react';

interface SuccessModalProps {
  onClose: () => void;
}

export default function SuccessModal({ onClose }: SuccessModalProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-gradient-to-br from-white via-pink-50 to-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-md w-full text-center border border-pink-200/50 animate-in fade-in scale-in duration-300">
          {/* Heart animation */}
          <div className="text-7xl mb-6 animate-bounce">
            ❤️
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text mb-4">
            YES! 💖
          </h2>

          <p className="text-xl text-purple-700 font-light mb-6 leading-relaxed">
            I love you so much! You've made me the happiest person in the world.
          </p>

          <p className="text-lg text-pink-600 font-medium mb-8">
            Here's to forever with you 🌹
          </p>

          {/* Decorative hearts */}
          <div className="flex justify-center gap-3 mb-8">
            {['💕', '💖', '✨', '💕', '💖'].map((emoji, i) => (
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

          <button
            onClick={onClose}
            className="w-full px-6 py-3 bg-gradient-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500 text-white font-bold rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            Close
          </button>
        </div>
      </div>
    </>
  );
}
