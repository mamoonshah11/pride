import React from 'react';

export const Logo = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-[2px] text-3xl font-extrabold tracking-tight text-white select-none ${className}`}>
      {/* "pr" */}
      <span className="font-sans">pr</span>

      {/* Custom "i" Icon */}
      <div className="relative inline-flex items-center justify-center w-[18px] h-[34px] mx-[1px]">
        {/* Outer pill border */}
        <div className="w-full h-full rounded-full border-2 border-white/90 flex items-start justify-center pt-[3px] bg-transparent">
          {/* Inner pink/red dot */}
          <div className="w-[8px] h-[8px] rounded-full bg-[#be123c]" />
        </div>
      </div>

      {/* "de" */}
      <span className="font-sans">de</span>
    </div>
  );
};

export default Logo;