"use client";

import { useState } from 'react';
import { Play } from 'lucide-react';

export function ThumbedVideo({ iframeSrc, thumbSrc }: { iframeSrc: string; thumbSrc?: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="story-video">
      {playing ? (
        <iframe src={iframeSrc} title="Rabbi Keller with the Rebbe — Yud Zayin Av, 5751" allow="autoplay; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label="Play the Rebbe’s message" className="video-preview">
          <img src={thumbSrc || '/images/rebbe-giving-dollar.png'} alt="Rabbi Keller meeting the Rebbe" />
          <span className="video-play"><Play size={23} fill="currentColor" /></span>
          <span className="video-label">Watch the moment</span>
        </button>
      )}
    </div>
  );
}
