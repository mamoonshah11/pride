import React from 'react';

const artists = [
  { id: '1', name: 'Luna Blaze', songsCount: 16 },
  { id: '2', name: 'Aria Van Rose', songsCount: 32, offsetY: 'mt-6 sm:mt-8' },
  { id: '3', name: 'Scarlet Rose', songsCount: 26 },
  { id: '4', name: 'Noah West', songsCount: 23, offsetY: 'mt-6 sm:mt-8' },
  { id: '5', name: 'Nova Star', songsCount: 11 },
];

const latestSongs = [
  { id: '1', title: 'Echoes Of Yesterday', artist: 'Aria Van Rose', duration: '2:56', color: 'from-amber-500 to-orange-600' },
  { id: '2', title: 'Chasing Dreams', artist: 'Aria Van Rose', duration: '3:49', color: 'from-blue-400 to-indigo-600' },
  { id: '3', title: 'The Sound Of Silence', artist: 'Aria Van Rose', duration: '4:02', color: 'from-emerald-300 to-teal-600' },
  { id: '4', title: 'Love In The Dark', artist: 'Aria Van Rose', duration: '3:54', color: 'from-purple-500 to-pink-600' },
  { id: '5', title: 'Shadows Of The Past', artist: 'Aria Van Rose', duration: '3:56', color: 'from-teal-400 to-emerald-700' },
  { id: '6', title: 'Broken Promises', artist: 'Aria Van Rose', duration: '3:33', color: 'from-yellow-400 to-amber-600' },
];

export const TrendingArtists = () => {
  return (
    <section className="w-full bg-[#07090e] text-white py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-28 font-['Inter',sans-serif]">
      
      {/* ================= TRENDING ARTISTS GRID ================= */}
      <div className="space-y-12 text-center">
        <div className="space-y-3">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">Trending Artists</h2>
          <p className="text-xs text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Discover the hottest and most popular artists in the industry today. Keep your music library fresh and up-to-date with our curated selection of trending musicians, bands, and singers. From emerging talents to established stars, we've got you covered.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 items-start pt-4">
          {artists.map((artist) => (
            <div
              key={artist.id}
              className={`bg-[#12151c]/60 border border-white/10 rounded-3xl p-6 flex flex-col items-center justify-between aspect-3/4 backdrop-blur-md hover:border-white/20 transition group ${artist.offsetY || ''}`}
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-linear-to-b from-white/10 to-white/2 border border-white/10 flex items-center justify-center shadow-inner">
                <svg className="w-8 h-8 text-gray-400/80 stroke-[1.2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
              </div>

              <div className="space-y-1 text-center">
                <h3 className="text-base font-bold text-white tracking-wide">{artist.name}</h3>
                <p className="text-[11px] text-gray-400 font-medium">{artist.songsCount} songs</p>
              </div>

              <button className="flex items-center gap-1.5 text-xs text-gray-300 font-medium hover:text-white transition group-hover:translate-x-0.5 cursor-pointer">
                <span>Explore</span>
                <span className="text-sm">→</span>
              </button>
            </div>
          ))}
        </div>

        <div className="pt-4">
          <button className="px-8 py-3.5 rounded-2xl bg-[#a31545] hover:bg-[#b8184e] text-white text-xs font-semibold tracking-wide transition shadow-lg shadow-pink-950/40 active:scale-95 cursor-pointer">
            See All (382)
          </button>
        </div>
      </div>

      {/* ================= ARTIST SPOTLIGHT (FULL OVERLAP DESIGN) ================= */}
      <div className="relative w-full rounded-3xl bg-[#000000] p-6 lg:p-12 overflow-hidden border border-white/5">
        
        <div className="absolute left-[-5%] top-[20%] w-[500px] h-[500px] bg-[#892066]/30 rounded-full blur-[150px] pointer-events-none z-0" />
        <div className="absolute right-[-5%] bottom-[10%] w-[450px] h-[450px] bg-[#18457C]/20 rounded-full blur-[140px] pointer-events-none z-0" />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between min-h-[720px] max-w-[1150px] mx-auto py-8">
          
          <div className="w-full lg:w-[420px] space-y-5 relative z-30 mb-8 lg:mb-0 lg:-mr-36">
            <span className="text-xs uppercase tracking-widest text-[#B9B9B9] font-medium">
              Only on Pride
            </span>
            
            <h1 
              className="text-6xl sm:text-7xl lg:text-[84px] font-extrabold tracking-tight leading-[0.98] text-transparent bg-clip-text drop-shadow-lg"
              style={{
                backgroundImage: 'linear-gradient(179.6deg, #FFFFFF 0.35%, rgba(255, 255, 255, 0.45) 122.8%)'
              }}
            >
              Aria Van <br />
              Rose
            </h1>

            <p className="text-xs sm:text-sm text-[#B9B9B9] max-w-[340px] leading-relaxed pt-1">
              Aria Van Rose is a rising star in the music industry captivating audiences with her powerful vocals and emotive performances.
            </p>
          </div>

          <div className="w-full lg:w-[500px] h-[580px] lg:h-[720px] rounded-[24px] bg-[#FFFFFF08] border border-white/10 backdrop-blur-xl relative flex items-center justify-center overflow-hidden z-10 shadow-2xl my-6 lg:my-0">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#892066]/20 via-transparent to-[#18457C]/20 pointer-events-none" />
            
            <svg className="w-24 h-24 text-white/35 stroke-[1.2] relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <rect x="3" y="3" width="18" height="18" rx="3" ry="3" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </div>

          <div 
            className="w-full lg:w-[380px] rounded-[24px] p-6 lg:p-8 flex flex-col justify-between gap-6 backdrop-blur-2xl border border-white/10 shadow-2xl relative z-20 lg:-ml-28 lg:mt-24"
            style={{
              background: '#FFFFFF08',
            }}
          >
            <div className="flex items-center justify-between w-full">
              <h3 className="text-lg font-bold text-white tracking-tight">Latest Songs</h3>
              <button className="text-xs text-[#B9B9B9] hover:text-white transition cursor-pointer">
                View all
              </button>
            </div>

            <div className="space-y-2.5">
              {latestSongs.map((song) => (
                <div 
                  key={song.id}
                  className="flex items-center justify-between p-2 rounded-xl hover:bg-white/5 transition duration-200 group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${song.color} shadow-md flex-shrink-0 flex items-center justify-center`}>
                      <svg className="w-4 h-4 text-white/50" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                      </svg>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold text-white tracking-tight group-hover:text-pink-400 transition">
                        {song.title}
                      </h4>
                      <p className="text-[10px] text-[#B9B9B9] mt-0.5">{song.artist}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-[11px] text-[#B9B9B9] font-medium">{song.duration}</span>
                    <button className="w-7 h-7 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-110 transition duration-200 cursor-pointer shadow-md">
                      <svg className="w-3.5 h-3.5 fill-current translate-x-0.5" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};

export default TrendingArtists;