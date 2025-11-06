import React, { useEffect } from 'react';

const CongratulationsPopup = ({ onContinue }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/30 px-4">
      <div className="bg-white rounded-[36px] shadow-xl w-full max-w-md px-6 py-12 md:py-16 flex flex-col items-center text-center relative">
        
        {/* Animated Star Badge */}
        <div className="mb-8">
          <span className="inline-block animate-spin-slow">
            <svg
              width="72"
              height="72"
              viewBox="0 0 72 72"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-xl"
            >
              <circle cx="36" cy="36" r="36" fill="#FDE68A" />
              <polygon
                points="36,15 41,31 58,31 44,41 48,57 36,48 24,57 28,41 14,31 31,31"
                fill="#F59E1B"
                stroke="#FBBF24"
                strokeWidth="2"
              />
            </svg>
          </span>
        </div>

        <h2 className="text-2xl md:text-4xl font-extrabold text-[#1750A3] mb-6">
          Congratulations!
        </h2>
        <p className="text-black text-lg md:text-2xl font-medium mb-10 leading-relaxed">
          Your account has been created<br />Successfully
        </p>
        <button
          onClick={onContinue}
          className="bg-[#1750A3] text-white text-base font-medium rounded-xl px-8 py-3 w-full max-w-xs hover:bg-blue-700 cursor-pointer transition"
        >
          Continue
        </button>
      </div>
      {/* Tailwind custom animation */}
      <style>{`
        @keyframes spin-slow {
          0% { transform: rotate(0deg);}
          100% { transform: rotate(360deg);}
        }
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default CongratulationsPopup;