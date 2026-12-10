import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { TripMemory } from '../types/memory';
import { usePrefersReducedMotion } from '../hooks/useMotion';
import { HeroWorld3D } from './HeroWorld3D';

interface HeroSectionProps {
  trips: TripMemory[];
  onEnterWorld: () => void;
  onSelectTrip: (trip: TripMemory) => void;
}

export function HeroSection({ trips, onEnterWorld, onSelectTrip }: HeroSectionProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isEntering, setIsEntering] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 18;
      const ny = (e.clientY / window.innerHeight - 0.5) * 12;
      setMouseOffset({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [prefersReducedMotion]);

  const handleEnter = () => {
    if (isEntering) return;
    setIsEntering(true);
    window.setTimeout(() => {
      onEnterWorld();
    }, 680);
  };

  const heroFrames = useMemo(() => {
    const seen = new Set<string>();
    const frames: { id: string; imageUrl: string; title: string }[] = [];
    const isCanvasSupported = (url: string) => !/\.(heic|heif)(\?.*)?$/i.test(url);

    for (const t of trips) {
      if (t.coverImage && isCanvasSupported(t.coverImage) && !seen.has(t.coverImage)) {
        seen.add(t.coverImage);
        frames.push({ id: t.id, imageUrl: t.coverImage, title: t.destinationName });
      }
      for (const m of t.media) {
        if (m.type === 'photo' && m.url && isCanvasSupported(m.url) && !seen.has(m.url)) {
          seen.add(m.url);
          frames.push({ id: m.id, imageUrl: m.url, title: m.caption || t.destinationName });
        }
      }
    }
    return frames.slice(0, 6);
  }, [trips]);

  const featuredMemory = trips[0];

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-obsidian flex items-center">
      {/* User's mountain expedition photograph framed in the center-middle with subtle parallax */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 transition-all duration-700 ease-out"
        style={{
          transform: isEntering
            ? 'scale(1.14)'
            : `scale(1.04) translate3d(${-mouseOffset.x * 0.65}px, ${-mouseOffset.y * 0.65}px, 0)`,
          opacity: isEntering ? 0.18 : 0.78,
        }}
      >
        <img
          src="/hero-bg.jpg"
          alt="Mountain journey backdrop"
          className="h-full w-full object-cover object-[50%_76%] filter contrast-105 saturate-105"
        />
      </div>

      {/* Balanced editorial vignette keeping left copy crisp and middle subject vivid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-gradient-to-r from-obsidian/85 via-obsidian/35 to-obsidian/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-gradient-to-t from-obsidian/80 via-transparent to-obsidian/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-[520px] w-[520px] rounded-full bg-amberGlow/10 blur-[130px]"
      />

      {/* Interactive 3D Globe, Orbiting Photo Planes & Golden Particles */}
      <HeroWorld3D
        frames={heroFrames}
        isEntering={isEntering}
        reducedMotion={prefersReducedMotion}
      />

      {/* Foreground Editorial Content */}
      <div
        className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14 pt-28 pb-32 transition-all duration-700 ease-out"
        style={{
          opacity: isEntering ? 0 : 1,
          transform: isEntering ? 'translateY(-18px) scale(1.03)' : 'translateY(0) scale(1)',
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7 space-y-8">
            <div
              className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-parchment/15 bg-midnight/60 px-4 py-1.5 backdrop-blur-md"
              style={{ animationDelay: '0.08s' }}
            >
              <Sparkles className="h-3.5 w-3.5 text-amberGlow" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-sand">
                Personal Travel Archive · My World
              </span>
            </div>

            <h1
              className="animate-fade-up font-serif text-5xl sm:text-6xl lg:text-[5.2rem] font-light leading-[1.03] tracking-tight text-parchment"
              style={{ animationDelay: '0.2s' }}
            >
              Every Journey
              <span className="block italic font-light text-goldSoft/95">Has a Story.</span>
            </h1>

            <p
              className="animate-fade-up max-w-xl text-base sm:text-lg font-light leading-relaxed text-sand/90"
              style={{ animationDelay: '0.34s' }}
            >
              A little world filled with places I&apos;ve been, moments I&apos;ve lived, and
              memories I&apos;ll keep forever.
            </p>

            <div
              className="animate-fade-up flex flex-wrap items-center gap-5 pt-2"
              style={{ animationDelay: '0.48s' }}
            >
              <button
                type="button"
                onClick={handleEnter}
                className="group relative inline-flex items-center gap-3.5 overflow-hidden rounded-full border border-amberGlow/45 bg-gradient-to-r from-amberGlow/20 via-amberGlow/10 to-midnight/80 px-8 py-4 text-xs sm:text-sm font-medium uppercase tracking-[0.24em] text-parchment shadow-glow backdrop-blur-xl transition-all duration-500 hover:border-amberGlow hover:bg-amberGlow/25 hover:scale-[1.02] active:scale-[0.99]"
              >
                <span>ENTER MY WORLD</span>
                <ArrowRight className="h-4 w-4 text-amberGlow transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              {featuredMemory && (
                <button
                  type="button"
                  onClick={() => onSelectTrip(featuredMemory)}
                  className="text-xs uppercase tracking-[0.2em] text-sand/75 transition-colors hover:text-amberGlow"
                >
                  Latest: {featuredMemory.destinationName}
                </button>
              )}
            </div>
          </div>

          <div
            className="animate-fade-up lg:col-span-5 flex flex-col items-start lg:items-end gap-5"
            style={{ animationDelay: '0.54s' }}
          >
            <div className="glass-surface max-w-sm rounded-2xl p-6 sm:p-7">
              <p className="font-serif text-xl sm:text-2xl italic font-light leading-snug text-parchment/95">
                &ldquo;Not all those who wander are lost—some are simply collecting light to
                remember.&rdquo;
              </p>
              <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-amberGlow/85">
                <span>Private Memory Sanctuary</span>
                <span className="h-px w-10 bg-amberGlow/40" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
