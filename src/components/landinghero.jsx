import React from 'react';
import Logo from './Logo';

const featuredTracks = [
  { id: '1', title: 'Sense', artist: 'Mark Band', listens: '136K Listens' },
  { id: '2', title: 'Feel The Beats', artist: 'Aurora Diane', listens: '321K Listens' },
  { id: '3', title: 'The Trance', artist: 'Rita Mam Tina', listens: '144K Listens' },
];

const libraryCategories = [
  { id: '1', title: 'Hip Hop', count: '312 songs' },
  { id: '2', title: 'Soul', count: '814 songs' },
  { id: '3', title: 'Summer Hits', count: '375 songs' },
  { id: '4', title: 'R&B', count: '731 songs' },
];

export const LandingHero = () => {
  return (
    <div className="w-full bg-[#000000] text-white min-h-screen relative overflow-hidden font-['Inter',sans-serif]">

     
      <div className="absolute top-[200px] left-[150px] w-[500px] h-[500px] bg-[#892066]/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-[100px] right-[100px] w-[600px] h-[600px] bg-[#18457C]/20 rounded-full blur-[160px] pointer-events-none" />

   
      <header className="pt-6 px-4 sm:px-8 max-w-[1696px] mx-auto relative z-50">
        <nav className="w-full h-[100px] bg-[#424345]/20 border border-white/10 rounded-[24px] py-4 px-6 md:px-[88px] flex items-center justify-between backdrop-blur-md">
          <div className="flex items-center">
            <Logo />
          </div>

          <div className="hidden md:flex items-center gap-8 text-xs font-medium text-[#B9B9B9]">
            <a href="#home" className="text-white font-semibold hover:text-white transition">Home</a>
            <a href="#new" className="hover:text-white transition">New arrivals</a>
            <a href="#download" className="hover:text-white transition">Download</a>
            <a href="#pricing" className="hover:text-white transition">Pricing</a>
          </div>

          <div className="flex items-center gap-6">
            <button className="text-xs font-medium text-[#B9B9B9] hover:text-white transition cursor-pointer">
              Log in
            </button>
            <button className="bg-white/10 hover:bg-white/20 border border-white/10 text-white text-xs font-semibold px-6 py-2.5 rounded-xl backdrop-blur-sm transition cursor-pointer">
              Sign Up
            </button>
          </div>
        </nav>
      </header>


      <section className="max-w-[1696px] mx-auto px-6 md:px-[112px] pt-[100px] pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        <div className="lg:col-span-7 space-y-8 max-w-[888px]">
          <h1 className="text-6xl sm:text-7xl lg:text-[84px] font-extrabold tracking-tight leading-[1.05]">
            Music Without <br />
            Limits
          </h1>

          <p className="text-[#B9B9B9] text-sm md:text-base max-w-[520px] leading-relaxed font-normal">
            Say goodbye to interruptions and enjoy uninterrupted music streaming. With
            our ad-free platform, you'll have access to millions of songs
          </p>

          <div>
            <button className="bg-[#892066] hover:bg-[#892066]/90 text-white text-sm font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-[#892066]/30 transition cursor-pointer">
              Sign Up
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="w-full max-w-[628px] h-[550px] lg:h-[700px] bg-[#424345]/20 border border-white/10 rounded-[24px] backdrop-blur-md flex items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#892066]/30 via-purple-900/10 to-[#18457C]/20 opacity-80" />
            <div className="relative z-10 text-white/30 group-hover:text-white/50 transition duration-300">
              <svg className="w-24 h-24 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="1">
                <rect x="3" y="3" width="18" height="18" rx="3" ry="3" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </div>
          </div>
        </div>
      </section>


      <section className="max-w-[1520px] mx-auto px-6 pt-12 pb-20 text-center relative z-10 space-y-16">
        <div className="space-y-4 max-w-5xl mx-auto">
          <h2 
            className="text-4xl sm:text-6xl lg:text-[80px] font-extrabold tracking-tight leading-[1.1] text-transparent bg-clip-text"
            style={{
              backgroundImage: 'linear-gradient(179.6deg, #FFFFFF 0.35%, rgba(255, 255, 255, 0.38) 122.8%)'
            }}
          >
            The Hottest Tracks Of The <br />
            Week: Only On Pride
          </h2>

          <p className="text-[#B9B9B9] text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Say goodbye to interruptions and enjoy uninterrupted music streaming. With <br className="hidden sm:block" />
            our ad-free platform, you'll have access to millions of songs
          </p>
        </div>

        <div className="relative w-full max-w-[1520px] mx-auto min-h-[840px] flex items-center justify-between">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[240px] bg-[#892066]/40 rounded-full blur-[120px] pointer-events-none z-0" />

          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center relative z-10">
            {featuredTracks.map((track) => (
              <div
                key={track.id}
                className="w-full max-w-[440px] h-[760px] rounded-[24px] p-[60px_70px] flex flex-col justify-between items-start text-left gap-[40px] backdrop-blur-md transition-all duration-300 group cursor-pointer"
                style={{
                  background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.094) 0%, rgba(255, 255, 255, 0.03) 100%)',
                  border: '1px solid #FFFFFF21',
                }}
              >
                <div className="w-full aspect-[4/5] rounded-[16px] bg-[#000000]/40 border border-white/5 flex items-center justify-center relative overflow-hidden">
                  <button className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center shadow-2xl group-hover:scale-110 transition duration-300 cursor-pointer">
                    <svg className="w-6 h-6 fill-current translate-x-0.5" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>
                </div>

                <div className="w-full space-y-2">
                  <h3 className="text-2xl font-bold tracking-tight text-white">{track.title}</h3>
                  <p className="text-sm text-[#B9B9B9] font-medium">{track.artist}</p>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#B9B9B9]">
                  <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-gray-300">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 100-6 3 3 0 000 6z" />
                    </svg>
                  </div>
                  <span className="font-medium tracking-wide">{track.listens}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="max-w-[1520px] mx-auto px-6 pt-16 pb-32 relative z-10 flex flex-col justify-between gap-[80px]">
        
        <div className="w-full h-auto min-h-[180px] md:h-[268px] flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <h2 
              className="text-4xl sm:text-6xl lg:text-[72px] font-extrabold tracking-tight leading-[1.05] text-transparent bg-clip-text"
              style={{
                backgroundImage: 'linear-gradient(179.6deg, #FFFFFF 0.35%, rgba(255, 255, 255, 0.38) 122.8%)'
              }}
            >
              Explore Endless <br />
              Music Libraries
            </h2>
            <p className="text-[#B9B9B9] text-xs sm:text-sm max-w-lg leading-relaxed">
              Say goodbye to interruptions and enjoy uninterrupted music streaming. With
              our ad-free platform, you'll have access to millions of songs
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-white transition cursor-pointer">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-white transition cursor-pointer">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-between items-center min-h-[581px]">
          {libraryCategories.map((item) => (
            <div
              key={item.id}
              className="w-full max-w-[358px] h-[581px] rounded-[24px] p-8 flex flex-col justify-between items-center text-center gap-[42px] backdrop-blur-md transition-all duration-300 group cursor-pointer mx-auto"
              style={{
                background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)',
                border: '1px solid #FFFFFF1A',
              }}
            >
              <div className="w-full h-full flex items-center justify-center">
                <button className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center shadow-2xl group-hover:scale-110 transition duration-300 cursor-pointer">
                  <svg className="w-7 h-7 fill-current translate-x-0.5" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-bold tracking-tight text-white">{item.title}</h3>
                <div className="flex items-center justify-center gap-1.5 text-xs text-[#B9B9B9]">
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                  </svg>
                  <span>{item.count}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </section>

    </div>
  );
};

export default LandingHero;