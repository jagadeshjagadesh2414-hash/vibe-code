/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <div className="static-noise"></div>
      
      <header className="w-full py-6 text-center z-10 screen-tear">
        <h1 className="text-2xl md:text-4xl font-pixel text-[#ff00ff] glitch" data-text="SYS.SNAKE_PROTOCOL">
          SYS.SNAKE_PROTOCOL
        </h1>
        <div className="mt-4 bg-[#00ffff] text-black inline-block px-4 py-1 text-xl font-bold">
          STATUS: ACTIVE // GLITCH_MODE_ENGAGED
        </div>
      </header>

      {/* Main Game Area */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 z-10 gap-8">
        <MusicPlayer />
        <SnakeGame />
      </main>
    </div>
  );
}
