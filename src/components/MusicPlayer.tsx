import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'AUDIO_01: CORRUPTION', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'AUDIO_02: MEMORY_LEAK', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'AUDIO_03: FATAL_ERROR', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Audio play failed:", e));
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const playNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const playPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleEnded = () => {
    playNext();
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const currentTrack = TRACKS[currentTrackIndex];

  return (
    <div className="w-full max-w-[420px] mx-auto jarring-border bg-black p-4 flex flex-col gap-4 screen-tear">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onEnded={handleEnded}
        onTimeUpdate={handleTimeUpdate}
        preload="auto"
      />
      
      <div className="flex items-center justify-between border-b-4 border-[#ff00ff] pb-2">
        <div className="text-2xl font-bold text-[#00ffff] glitch" data-text={currentTrack.title}>
          {currentTrack.title}
        </div>
        <div className="text-[#ff00ff] text-xl animate-pulse bg-[#ff00ff]/20 px-2">
          {isPlaying ? 'STREAMING' : 'IDLE'}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={playPrev} className="p-2 bg-[#00ffff] text-black hover:bg-[#ff00ff] hover:text-white transition-none">
            <SkipBack className="w-6 h-6" />
          </button>
          <button onClick={togglePlay} className="p-2 bg-[#ff00ff] text-black hover:bg-[#00ffff] transition-none">
            {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
          </button>
          <button onClick={playNext} className="p-2 bg-[#00ffff] text-black hover:bg-[#ff00ff] hover:text-white transition-none">
            <SkipForward className="w-6 h-6" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => setIsMuted(!isMuted)} className="text-[#00ffff] hover:text-[#ff00ff]">
            {isMuted || volume === 0 ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              if (isMuted) setIsMuted(false);
            }}
            className="w-20 h-2 bg-[#ff00ff] appearance-none cursor-pointer"
            style={{ accentColor: '#00ffff' }}
          />
        </div>
      </div>
      
      <div className="w-full h-4 border-2 border-[#00ffff] relative bg-black">
        <div className="h-full bg-[#ff00ff]" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
