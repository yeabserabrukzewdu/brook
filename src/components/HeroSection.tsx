import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Film, Image as ImageIcon } from 'lucide-react';
import { SITE } from '../data/portfolioData';

interface HeroSectionProps {
  reducedMotion: boolean;
}

interface RibbonConfig {
  color: string;
  width: number;
  freqA: number;
  freqB: number;
  phase: number;
  pts: { x: number; y: number }[];
}

interface BeatEvent {
  t: number;
  n: number;
}

const HERO_LINES = ['BROOK', 'BK'] as const;
const COUNTS = [1, 2, 3, 4, 5, 6, 7, 8] as const;

export function HeroSection({ reducedMotion }: HeroSectionProps) {
  const [isPlayingBeat, setIsPlayingBeat] = useState(false);
  const [activeCount, setActiveCount] = useState<number | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);

  const heroRef = useRef<HTMLElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([null, null]);
  const letterRefs = useRef<(HTMLSpanElement | null)[][]>([[], []]);

  const pointerPosRef = useRef<{ x: number; y: number }>({ x: -999, y: -999 });
  const pointerTrailRef = useRef<{ x: number; y: number }[]>([]);
  const kickRef = useRef(0);

  // Web Audio state refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const nextTimeRef = useRef(0);
  const stepRef = useRef(0);
  const noiseBufferRef = useRef<AudioBuffer | null>(null);
  const queueRef = useRef<BeatEvent[]>([]);
  const isPlayingRef = useRef(false);

  // Scroll-linked parallax for Hero depth
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroTextY = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [0, 72]
  );
  const heroOpacity = useTransform(
    scrollYProgress,
    [0, 0.85],
    reducedMotion ? [1, 1] : [1, 0.25]
  );

  const stopBeat = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    queueRef.current = [];
    isPlayingRef.current = false;
    setIsPlayingBeat(false);
    setActiveCount(null);
  }, []);

  const triggerTone = (
    ac: AudioContext,
    t: number,
    f0: number,
    f1: number,
    dur: number,
    vol: number
  ) => {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.frequency.setValueAtTime(f0, t);
    osc.frequency.exponentialRampToValueAtTime(f1, t + dur);
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain).connect(ac.destination);
    osc.start(t);
    osc.stop(t + dur);
  };

  const triggerHiss = (
    ac: AudioContext,
    noise: AudioBuffer,
    t: number,
    freq: number,
    dur: number,
    vol: number
  ) => {
    const src = ac.createBufferSource();
    const filter = ac.createBiquadFilter();
    const gain = ac.createGain();
    src.buffer = noise;
    filter.type = 'highpass';
    filter.frequency.value = freq;
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(filter).connect(gain).connect(ac.destination);
    src.start(t);
    src.stop(t + dur);
  };

  const startBeatAtStep = useCallback(async (startStep = 0) => {
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContextCtor();
    }
    const ac = audioCtxRef.current;
    await ac.resume();

    if (!noiseBufferRef.current) {
      const buf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      noiseBufferRef.current = buf;
    }

    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      queueRef.current = [];
    }

    stepRef.current = startStep;
    nextTimeRef.current = ac.currentTime + 0.05;
    isPlayingRef.current = true;
    setIsPlayingBeat(true);

    const schedule = () => {
      const noise = noiseBufferRef.current;
      if (!noise) return;

      while (nextTimeRef.current < ac.currentTime + 0.12) {
        const e = stepRef.current % 16;
        const t = nextTimeRef.current;
        if (e === 0 || e === 3 || e === 8 || e === 10 || e === 11) {
          triggerTone(ac, t, 150, 42, 0.22, 0.8);
        }
        if (e === 4 || e === 12) {
          triggerHiss(ac, noise, t, 1400, 0.16, 0.4);
        }
        triggerHiss(ac, noise, t, 8000, 0.04, 0.14);
        if (e === 6 || e === 14) {
          triggerTone(ac, t, 98, 98, 0.2, 0.25);
        }
        if (e % 2 === 0) {
          queueRef.current.push({ t, n: e / 2 });
        }
        nextTimeRef.current += 60 / 104 / 2;
        stepRef.current += 1;
      }
    };

    schedule();
    timerRef.current = window.setInterval(schedule, 30);
  }, []);

  const handleToggleBeat = useCallback(() => {
    if (isPlayingRef.current) {
      stopBeat();
    } else {
      void startBeatAtStep(0);
    }
  }, [startBeatAtStep, stopBeat]);

  const handleCountClick = useCallback(
    (countIndex: number) => {
      if (reducedMotion) return;
      void startBeatAtStep(countIndex * 2);
    },
    [reducedMotion, startBeatAtStep]
  );

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  // Fit headline size dynamically to container width
  useEffect(() => {
    const fit = () => {
      const wrap = wrapRef.current;
      const firstLine = lineRefs.current[0];
      const firstLetters = letterRefs.current[0];
      if (!wrap || !firstLine || firstLetters.length === 0) return;

      const cs = getComputedStyle(wrap);
      const avail =
        wrap.clientWidth -
        parseFloat(cs.paddingLeft) -
        parseFloat(cs.paddingRight);

      for (const group of letterRefs.current) {
        for (const span of group) {
          if (span) span.style.fontVariationSettings = '"wdth" 100';
        }
      }
      firstLine.style.fontSize = '100px';

      const width = firstLetters.reduce(
        (acc, span) => acc + (span ? span.offsetWidth : 0),
        0
      );
      if (width <= 0) return;

      const size = Math.min(
        (100 * avail * 0.95) / width,
        330,
        Math.max(120, window.innerHeight * 0.27)
      );

      for (const line of lineRefs.current) {
        if (line) line.style.fontSize = `${size}px`;
      }
    };

    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  // Canvas light trails + kinetic headline animation loop
  useEffect(() => {
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    if (!hero || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Gold, warm champagne, and ivory light trails matching the PDF palette
    const ribbons: RibbonConfig[] = [
      { color: '#b89552', width: 9, freqA: 0.9, freqB: 1.3, phase: 0, pts: [] },
      { color: '#d4b06a', width: 4, freqA: 1.2, freqB: 0.8, phase: 2, pts: [] },
      { color: '#f3f0ea', width: 1.5, freqA: 0.7, freqB: 1.7, phase: 4, pts: [] },
    ];

    const resizeCanvas = () => {
      const rect = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawRibbonStroke = (
      pts: { x: number; y: number }[],
      color: string,
      width: number
    ) => {
      ctx.strokeStyle = color;
      ctx.lineCap = 'round';
      for (let i = 1; i < pts.length; i++) {
        const k = i / pts.length;
        ctx.globalAlpha = k * 0.72;
        ctx.lineWidth = width * k;
        ctx.beginPath();
        ctx.moveTo(pts[i - 1].x, pts[i - 1].y);
        ctx.lineTo(pts[i].x, pts[i].y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const drawCanvas = (ms: number) => {
      const W = hero.clientWidth;
      const H = hero.clientHeight;
      const t = ms / 1000;
      ctx.clearRect(0, 0, W, H);

      for (const r of ribbons) {
        r.pts = [];
        for (let i = 0; i < 70; i++) {
          const u = t * 0.8 - (70 - i) * 0.022;
          r.pts.push({
            x:
              W *
              (0.5 + 0.46 * Math.sin(u * r.freqA + r.phase) * Math.cos(u * 0.23)),
            y: H * (0.45 + 0.36 * Math.sin(u * r.freqB + r.phase * 2)),
          });
        }
        drawRibbonStroke(r.pts, r.color, r.width * (1 + kickRef.current * 2));
      }

      const trail = pointerTrailRef.current;
      drawRibbonStroke(trail, '#d4b06a', 14);
      if (trail.length > 0) trail.shift();
    };

    const observer = new ResizeObserver(() => {
      resizeCanvas();
      if (reducedMotion) drawCanvas(4000);
    });
    observer.observe(hero);
    resizeCanvas();

    if (reducedMotion) {
      drawCanvas(4000);
      return () => observer.disconnect();
    }

    let rafId = 0;
    const frame = (ms: number) => {
      const ac = audioCtxRef.current;
      if (ac && isPlayingRef.current) {
        while (
          queueRef.current.length > 0 &&
          queueRef.current[0].t <= ac.currentTime
        ) {
          const q = queueRef.current.shift();
          if (q) {
            setActiveCount(q.n);
            kickRef.current = 1;
          }
        }
      }

      kickRef.current *= 0.9;

      if (hero.getBoundingClientRect().bottom > 0) {
        drawCanvas(ms);
        const { x: px, y: py } = pointerPosRef.current;

        letterRefs.current.forEach((line) => {
          const deltas = line.map((span, i) => {
            if (!span) return 0;
            const r = span.getBoundingClientRect();
            const dist = Math.hypot(
              px - (r.left + r.width / 2),
              py - (r.top + r.height / 2)
            );
            const near = Math.max(0, 1 - dist / 260);
            return (
              Math.sin(ms / 600 + (i * 2 * Math.PI) / line.length) * 22 +
              near * 40
            );
          });

          const mean =
            deltas.reduce((a, b) => a + b, 0) / (deltas.length || 1);

          line.forEach((span, i) => {
            if (!span) return;
            span.style.fontVariationSettings = `"wdth" ${(
              100 +
              deltas[i] -
              mean
            ).toFixed(1)}`;
            span.style.translate = `0 ${(
              -kickRef.current * (i % 2 ? 14 : 4)
            ).toFixed(1)}px`;
          });
        });
      }

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const hero = heroRef.current;
    if (!hero) return;
    pointerPosRef.current = { x: e.clientX, y: e.clientY };
    const rect = hero.getBoundingClientRect();
    pointerTrailRef.current.push({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    if (pointerTrailRef.current.length > 28) {
      pointerTrailRef.current.shift();
    }
  };

  const handlePointerLeave = () => {
    pointerPosRef.current = { x: -999, y: -999 };
  };

  const hasHeroVideo = Boolean(SITE.hero.videoUrl) && !videoFailed && !reducedMotion;
  const hasHeroPoster = Boolean(SITE.hero.posterUrl) && !posterFailed;

  return (
    <header
      ref={heroRef}
      id="top"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative bg-obsidian text-ivory overflow-hidden"
    >
      {/* Landing Page Background: Picture Placeholder + Video Layer + Scrim */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {hasHeroPoster ? (
          <img
            src={SITE.hero.posterUrl}
            alt="Brook BK performing on a studio dance floor"
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setPosterFailed(true)}
            className="w-full h-full object-cover object-center scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full bg-[radial-gradient(circle_at_72%_32%,rgba(184,149,82,0.22),transparent_52%),radial-gradient(circle_at_22%_75%,rgba(212,176,106,0.12),transparent_48%),linear-gradient(135deg,#19191e_0%,#111114_100%)] relative">
            {/* Subtle architectural grid lines indicating video/poster background slot */}
            <div className="absolute inset-10 sm:inset-14 border border-dashed border-gold/20" />
            <div className="hidden sm:flex items-center gap-2.5 absolute top-8 right-10 px-3.5 py-2 border border-gold/30 bg-obsidian/70 text-gold-bright/90 text-[11px] font-semibold uppercase tracking-widest">
              <Film className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Hero Video</span>
              <span className="text-gold/50">·</span>
              <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Picture Placeholder</span>
            </div>
          </div>
        )}

        {hasHeroVideo && (
          <video
            src={SITE.hero.videoUrl}
            poster={hasHeroPoster ? SITE.hero.posterUrl : undefined}
            autoPlay
            loop
            muted
            playsInline
            onError={() => setVideoFailed(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Measured contrast scrim so typography stays crisp over video or photo */}
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/65 via-obsidian/45 to-obsidian/90" />
      </div>

      {/* Subtle gold architectural inner border inspired by the PDF cover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-6 border border-gold/30 z-[1]"
      />

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-80 z-[1]"
      />

      <motion.div
        ref={wrapRef}
        style={{ y: heroTextY, opacity: heroOpacity }}
        className="relative z-[2] max-w-[1180px] mx-auto px-7 sm:px-9 pt-[clamp(44px,7vw,78px)] pb-14"
      >
        <p className="font-semibold text-gold-bright tracking-wide uppercase text-[clamp(0.8rem,1.6vw,0.95rem)]">
          Dancer • Choreographer • Performer • Entertainer • Content Creator
        </p>

        <h1 className="font-display font-black uppercase leading-[0.82] mt-[18px] mb-[28px] select-none">
          <span className="sr-only">
            Brook BK — Ethiopian Dancer, Choreographer, Performer and Content Creator
          </span>
          {HERO_LINES.map((word, lineIdx) => (
            <span
              key={word}
              ref={(el) => {
                lineRefs.current[lineIdx] = el;
              }}
              aria-hidden="true"
              className={`block whitespace-nowrap text-[22vw] ${
                lineIdx === HERO_LINES.length - 1
                  ? 'text-gold-bright'
                  : 'text-ivory'
              }`}
            >
              {[...word].map((char, charIdx) => (
                <span
                  key={`${word}-${charIdx}`}
                  ref={(el) => {
                    if (!letterRefs.current[lineIdx]) {
                      letterRefs.current[lineIdx] = [];
                    }
                    letterRefs.current[lineIdx][charIdx] = el;
                  }}
                  className="inline-block animate-letter-drop"
                  style={{
                    fontVariationSettings: '"wdth" 100',
                    animationDelay: `${charIdx * 0.08}s`,
                  }}
                >
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div className="flex flex-wrap gap-7 justify-between items-end">
          <div className="min-w-0">
            <div className="w-28 h-px bg-gold mb-4" aria-hidden="true" />
            <p className="font-display font-bold uppercase text-ivory text-[clamp(1.25rem,2.8vw,2rem)] leading-[1.15] max-w-[24ch]">
              Movement with identity. Performance with feeling.
            </p>
            <p className="max-w-[48ch] mt-3 text-sand">
              Ethiopian artist available for performances, choreography, workshops, creative campaigns and collaborations.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {!reducedMotion && (
              <button
                type="button"
                aria-pressed={isPlayingBeat}
                onClick={handleToggleBeat}
                className="inline-flex items-center gap-2.5 font-body font-semibold text-[0.95rem] px-6 py-3.5 rounded-full border-2 border-gold bg-gold text-obsidian cursor-pointer transition-all duration-200 hover:-translate-y-[3px] hover:-rotate-[1.5deg] hover:bg-gold-bright hover:border-gold-bright whitespace-nowrap shrink-0"
              >
                {isPlayingBeat ? '■ Stop the beat' : '▶ Play the beat'}
              </button>
            )}
            <a
              href="#videos"
              className="inline-flex items-center gap-2.5 font-body font-semibold text-[0.95rem] px-6 py-3.5 rounded-full border-2 border-ivory/70 text-ivory no-underline transition-all duration-200 hover:-translate-y-[3px] hover:-rotate-[1.5deg] hover:bg-ivory hover:text-obsidian whitespace-nowrap shrink-0"
            >
              Watch him move
            </a>
          </div>
        </div>

        <div
          className="grid grid-cols-8 gap-1.5 mt-[42px]"
          aria-label="Eight-count beat rhythm"
        >
          {COUNTS.map((num, idx) => {
            const isOn = activeCount === idx;
            return (
              <button
                key={num}
                type="button"
                onClick={() => handleCountClick(idx)}
                aria-label={`Play beat from count ${num}`}
                className={`font-display font-extrabold text-[clamp(1rem,3vw,1.8rem)] text-center border-t-[6px] pt-1.5 bg-transparent cursor-pointer transition-all duration-120 ${
                  isOn
                    ? 'border-gold-bright text-gold-bright -translate-y-2'
                    : 'border-gold/30 text-sand hover:border-gold/70 hover:text-ivory'
                }`}
              >
                {num}
              </button>
            );
          })}
        </div>
      </motion.div>
    </header>
  );
}
