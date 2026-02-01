'use client';

export default function LoveLetterSection() {
  return (
    <section className="py-20 px-4 md:px-8 bg-gradient-to-b from-transparent via-pink-50/30 to-transparent">
      <div className="max-w-3xl mx-auto">
        <div className="relative">
          {/* Decorative hearts */}
          <div className="absolute -left-8 -top-8 text-4xl opacity-50 animate-float">
            💌
          </div>
          <div className="absolute -right-8 -bottom-8 text-4xl opacity-50 animate-float">
            💌
          </div>

          {/* Main card */}
          <div className="bg-gradient-to-br from-white via-pink-50 to-white rounded-3xl shadow-2xl p-8 md:p-12 border border-pink-200/50 relative">
            {/* Decorative line */}
            <div className="absolute top-6 left-8 right-8 h-1 bg-gradient-to-r from-pink-200 via-purple-200 to-pink-200 rounded-full" />

            <div className="mt-8">
              <h2 className="text-3xl md:text-4xl font-dancing text-center text-purple-700 mb-8 leading-relaxed">
                A Love Letter to You
              </h2>

              <div className="space-y-6 text-purple-700 text-lg leading-relaxed font-light">
                <p>
                  My Man,
                </p>

                <p>
                  These past 20 months with you have been like a beautiful dream I never want to wake up from. Every moment, big or small, has been filled with warmth and love that I never knew existed.
                </p>

                <p>
                  You are my safe place, my favorite person, and my greatest adventure all at once.
            
                </p>
                <p>
                  while making this , i sat and thought about the day you were at college gate and i was so shy to even talk to you directly
                  that was the start and now we are here today ,  The way you make me laugh, the comfort of your presence, and the way you see me , truly see me ,has transformed my life in the most beautiful ways

                </p>

                <p>
                  Thank you for choosing me every single day. Thank you for the cuddles, for waking up next to me everyday and giving me the most beautiful view of all time , and for believing in us even when I doubted myself.
                </p>

                <p>
                  I love you more than words could ever express. You are my home, my happy place, and my forever.
                </p>

                <p className="text-right mt-8">
                  Forever your chotu ,
                  <br />
                  <span className="text-2xl font-dancing text-pink-500 block mt-2">
                    ❤️
                  </span>
                </p>
              </div>
            </div>

            {/* Decorative bottom line */}
            <div className="absolute bottom-6 left-8 right-8 h-1 bg-gradient-to-r from-pink-200 via-purple-200 to-pink-200 rounded-full" />
          </div>

          {/* Bottom hearts */}
          <div className="flex justify-center gap-4 mt-8">
            {['💕', '🌹', '✨', '💖', '🌹'].map((emoji, i) => (
              <span
                key={i}
                className="text-2xl animate-bounce"
                style={{
                  animationDelay: `${i * 0.15}s`,
                }}
              >
                {emoji}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
