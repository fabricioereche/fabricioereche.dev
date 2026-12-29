'use client';

import { useCallback, useId, useRef, useState } from 'react';

const SPEEDS = [1, 1.25, 1.5] as const;

function AudioIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M11 5L6 9H3v6h3l5 4V5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 8.5a5 5 0 010 7M18 6a8 8 0 010 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function ConceptAudioPlayer({
  src,
  listenLabel,
  pauseLabel,
  speedLabel,
  progressLabel,
}: {
  src: string;
  listenLabel: string;
  pauseLabel: string;
  speedLabel: string;
  progressLabel: string;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speedIdx, setSpeedIdx] = useState(0);
  const sliderId = useId();
  const speed = SPEEDS[speedIdx];

  const togglePlay = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
    } else {
      el.pause();
    }
  }, []);

  const cycleSpeed = useCallback(() => {
    const el = audioRef.current;
    setSpeedIdx((i) => {
      const next = (i + 1) % SPEEDS.length;
      if (el) el.playbackRate = SPEEDS[next];
      return next;
    });
  }, []);

  return (
    <div className="mt-8 min-h-[4.5rem] border border-rule bg-sky-2 px-4 py-3 md:px-5">
      <audio
        ref={audioRef}
        src={src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime)}
      />
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <button
          type="button"
          className="btn btn-quiet min-h-11 shrink-0 gap-2 px-4 normal-case tracking-normal"
          onClick={togglePlay}
          aria-pressed={playing}
        >
          <AudioIcon className="text-gold" />
          <span className="text-[15px] text-star">{playing ? pauseLabel : listenLabel}</span>
        </button>

        <div className="flex min-w-[12rem] flex-1 items-center gap-3">
          <label className="sr-only" htmlFor={sliderId}>
            {progressLabel}
          </label>
          <input
            id={sliderId}
            type="range"
            min={0}
            max={duration || 1}
            step={0.1}
            value={Math.min(progress, duration || 0)}
            className="h-1.5 w-full min-w-0 flex-1 cursor-pointer appearance-none bg-graticule accent-gold"
            onChange={(e) => {
              const t = Number(e.target.value);
              setProgress(t);
              const el = audioRef.current;
              if (el) el.currentTime = t;
            }}
          />
          <span className="tnum shrink-0 text-[13px] text-hint" aria-live="off">
            {formatTime(progress)} / {formatTime(duration)}
          </span>
        </div>

        <button
          type="button"
          className="chart-label min-h-11 cursor-pointer border border-rule bg-transparent px-3 text-hint hover:border-gold hover:text-gold-hi"
          onClick={cycleSpeed}
          aria-label={`${speedLabel}: ${speed}x`}
        >
          {speed}x
        </button>
      </div>
    </div>
  );
}