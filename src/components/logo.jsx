import React from 'react';

export const Logo = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-0.5 text-3xl font-extrabold tracking-tight text-white select-none ${className}`}>
     
      <span className="font-sans">pr</span>

   
      <div className="relative inline-flex items-center justify-center w-4.5 h-8.5 mx-px">

        <div className="w-full h-full rounded-full border-2 border-white/90 flex items-start justify-center pt-0.75 bg-transparent">
          
          <div className="w-2 h-2 rounded-full bg-[#be123c]" />
        </div>
      </div>

      
      <span className="font-sans">de</span>
    </div>
  );
};

export default Logo;