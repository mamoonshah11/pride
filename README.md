# 🎵 PrideMusic — Music Player

A modern, responsive music player built with **React + TypeScript + Vite**.

## Features

- 🎧 Play/pause, next/previous track controls
- 📊 Seek/scrub progress bar with time display
- 🔊 Volume control
- 🎨 Animated vinyl cover art while playing
- 📃 Up-next playlist with equalizer animation on the active track
- 📱 Fully responsive layout

## Getting Started

```bash
# Install dependencies
npm install

# Run the dev server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── NowPlaying.tsx   # Current track display + primary controls
│   ├── Player.tsx       # Bottom player bar with audio element
│   └── SongList.tsx     # Playlist / up-next list
├── data/
│   └── songs.ts         # Song library + time formatting helper
├── hooks/
│   └── useAudio.ts      # Custom audio playback hook
├── App.tsx              # App composition
├── App.css              # Component styles
├── index.css            # Global styles & theme
└── main.tsx             # Entry point
```

## Customization

Songs are defined in `src/data/songs.ts`. Each song has metadata (title, artist, album, duration, cover gradient, and audio URL). Replace the sample audio URLs with your own tracks to build your personal library.

## Tech Stack

- React 19
- TypeScript
- Vite
- HTML5 `<audio>` API
