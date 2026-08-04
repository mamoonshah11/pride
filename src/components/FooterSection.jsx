import React, { useState } from 'react';
import NavbarLogo from './logo';
export const FooterSection = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log('Subscribed:', email);
  };

  return (
    <footer className="w-full bg-[#07090e] text-white pt-12 pb-10 px-4 sm:px-8 font-['Inter',sans-serif]">
      <div className="max-w-[1520px] mx-auto space-y-16">
        
       
        <div 
          className="w-full rounded-[32px] px-6 sm:px-12 md:px-20 lg:px-[138px] py-12 lg:py-[80px] border border-white/10 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-10 shadow-2xl opacity-100"
          style={{
            background: 'linear-gradient(180deg, #892066 0%, rgba(137, 32, 102, 0) 100%)'
          }}
        >
          
          <div className="w-full lg:max-w-[500px] space-y-6 z-10">
            <h2 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.1] text-white">
              Don’t Miss A <br />
              Beat!
            </h2>

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-[460px]">
              Don’t miss out on the latest music news, exclusive offers and promotions, and new releases by signing up for our newsletter. Stay in the loop with the freshest music and be the first to know about upcoming events, artist spotlights, and more. Sign up now and never miss a beat!
            </p>

           
            <form onSubmit={handleSubscribe} className="pt-4 flex items-center gap-4 max-w-[420px]">
              <div className="relative flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  required
                  className="w-full bg-transparent border-b border-white/40 pb-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-white transition"
                />
              </div>

              <button
                type="submit"
                className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/30 flex items-center justify-center transition backdrop-blur-md cursor-pointer group shadow-lg flex-shrink-0"
              >
                <svg className="w-5 h-5 text-white group-hover:scale-110 transition -rotate-45 translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </form>
          </div>

         
          <div className="w-full lg:w-[480px] h-[280px] sm:h-[340px] rounded-[24px] bg-black/20 border border-white/10 backdrop-blur-md flex items-center justify-center relative overflow-hidden z-10 shadow-inner">
            <svg className="w-20 h-20 text-white/30 stroke-[1.2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <rect x="3" y="3" width="18" height="18" rx="3" ry="3" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
        </div>

       
        <div className="pt-6 flex flex-col lg:flex-row items-start justify-between gap-10">
          
        
          <div className="flex items-center">
            <NavbarLogo />
          </div>

        
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 sm:gap-16 text-xs text-gray-400">
          
            <div className="space-y-3">
              <h4 className="text-white font-semibold text-xs mb-4">Get started</h4>
              <p><a href="#download" className="hover:text-white transition">Download app</a></p>
              <p><a href="#releases" className="hover:text-white transition">New releases</a></p>
              <p><a href="#originals" className="hover:text-white transition">Originals</a></p>
              <p><a href="#plans" className="hover:text-white transition">Plans</a></p>
            </div>

           
            <div className="space-y-3">
              <h4 className="text-white font-semibold text-xs mb-4">Account</h4>
              <p><a href="#signin" className="hover:text-white transition">Sign in</a></p>
              <p><a href="#platform" className="hover:text-white transition">Platform</a></p>
              <p><a href="#support" className="hover:text-white transition">Support</a></p>
            </div>

           
            <div className="space-y-3">
              <h4 className="text-white font-semibold text-xs mb-4">Pride</h4>
              <p><a href="#partners" className="hover:text-white transition">Partners</a></p>
              <p><a href="#careers" className="hover:text-white transition">Careers</a></p>
              <p><a href="#press" className="hover:text-white transition">Press</a></p>
            </div>
          </div>

          
          <div>
            <button className="px-8 py-3.5 rounded-2xl bg-[#a31545] hover:bg-[#b8184e] text-white text-xs font-semibold tracking-wide transition shadow-lg shadow-pink-950/40 active:scale-95 cursor-pointer">
              Sign Up
            </button>
          </div>

        </div>

       
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 text-xs text-gray-400">
          <p>Say goodbye to interruptions and enjoy uninterrupted music streaming.</p>

          
          <div className="flex items-center gap-4 text-gray-400">
            <a href="#youtube" className="hover:text-white transition cursor-pointer">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
            <a href="#twitter" className="hover:text-white transition cursor-pointer">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a href="#tiktok" className="hover:text-white transition cursor-pointer">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02.77-.04 1.54-.04 2.31-.01 1.05-.02 2.1-.03 3.16-.94-.28-1.99-.2-2.86.27-.8.42-1.41 1.18-1.6 2.07-.3.12-.22 2.09.28 2.82.52.75 1.39 1.25 2.29 1.33.88.08 1.78-.17 2.47-.73.71-.57 1.13-1.42 1.18-2.33.03-4.32.01-8.65.02-12.97z"/>
              </svg>
            </a>
            <a href="#facebook" className="hover:text-white transition cursor-pointer">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
          </div>
        </div>

      
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500">
          <p>©2022 Pride</p>

          <div className="flex flex-wrap items-center gap-6 sm:gap-10">
            <a href="#cookies" className="hover:text-gray-300 transition">Cookie settings</a>
            <a href="#terms" className="hover:text-gray-300 transition">Terms and conditions</a>
            <a href="#privacy" className="hover:text-gray-300 transition">Privacy policy</a>
            <a href="#slavery" className="hover:text-gray-300 transition">Modern slavery statement</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default FooterSection;