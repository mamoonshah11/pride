import React from 'react';

// Helper function to format seconds into mm:ss
const formatTime = (timeInSeconds) => {
  if (isNaN(timeInSeconds) || timeInSeconds === null) return "0:00";
  const minutes = Math.floor(timeInSeconds / 60);
  const seconds = Math.floor(timeInSeconds % 60);
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
};

export default function Player({
  audioRef,
  currentSong,
  isPlaying,
  currentTime,
  duration,
  volume,
  onTogglePlay,
  onNext,
  onPrev,
  onSeek,
  onVolumeChange,
  onTimeUpdate,
  onLoadedMetadata,
}) {
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <>
      <audio
        ref={audioRef}
        onTimeUpdate={(e) => onTimeUpdate && onTimeUpdate(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => onLoadedMetadata && onLoadedMetadata(e.currentTarget.duration)}
        onPlay={() => onTimeUpdate && onTimeUpdate(0)}
      />

      <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#07090e]/95 backdrop-blur-md border-t border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          
          {/* Left: Track Info */}
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-11 h-11 rounded-lg shrink-0 grid place-items-center bg-white/10 border border-white/10 overflow-hidden"
              style={{ background: currentSong?.cover }}
            >
              <span className="text-lg font-bold text-white/80">
                {currentSong?.title ? currentSong.title.charAt(0) : '🎵'}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate text-white">
                {currentSong?.title || 'No track selected'}
              </p>
              <p className="text-xs text-gray-400 truncate">
                {currentSong?.artist || 'Unknown Artist'}
              </p>
            </div>
            <button
              className="hidden md:grid place-items-center text-gray-400 hover:text-white transition-colors shrink-0 cursor-pointer"
              aria-label="Like"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </button>
          </div>

          {/* Center: Playback Controls & Seekbar */}
          <div className="flex flex-col items-center gap-1.5 min-w-50">
            <div className="flex items-center gap-3">
              <button
                onClick={onPrev}
                className="w-8 h-8 grid place-items-center text-gray-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Previous"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                  <path d="M6 6h2v12H6zm3.5 6 8.5 6V6l-8.5 6z" />
                </svg>
              </button>

              <button
                onClick={onTogglePlay}
                className="w-10 h-10 grid place-items-center rounded-full bg-white text-black hover:scale-105 transition-transform cursor-pointer"
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? (
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>

              <button
                onClick={onNext}
                className="w-8 h-8 grid place-items-center text-gray-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Next"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                  <path d="M16 6h2v12h-2zM6 18l8.5-6L6 6v12z" />
                </svg>
              </button>
            </div>

            <div className="flex items-center gap-2 w-full">
              <span className="text-[11px] text-gray-400 tabular-nums">
                {formatTime(currentTime)}
              </span>
              <input
                type="range"
                className="seek flex-1 accent-pink-500 cursor-pointer h-1 rounded-lg bg-white/20"
                min={0}
                max={duration || 0}
                step={0.1}
                value={currentTime || 0}
                onChange={(e) => onSeek && onSeek(Number(e.target.value))}
                style={{ '--progress': `${progress}%` }}
                aria-label="Seek"
              />
              <span className="text-[11px] text-gray-400 tabular-nums">
                {formatTime(duration)}
              </span>
            </div>
          </div>

          {/* Right: Volume Control */}
          <div className="hidden md:flex items-center justify-end gap-2 min-w-50">
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-gray-400" fill="currentColor">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
            </svg>
            <input
              type="range"
              className="volume w-24 accent-pink-500 cursor-pointer h-1 rounded-lg bg-white/20"
              min={0}
              max={1}
              step={0.01}
              value={volume || 0}
              onChange={(e) => onVolumeChange && onVolumeChange(Number(e.target.value))}
              style={{ '--progress': `${(volume || 0) * 100}%` }}
              aria-label="Volume"
            />
          </div>

        </div>
      </div>
    </>
  );
}