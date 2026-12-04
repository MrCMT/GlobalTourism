import { useEffect, useRef, useState } from 'react';

const REVEAL_KEY = 'as-reveal-2027-v2';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  hue: number;
  life: number;
  decay: number;
  size: number;
}

interface Burst {
  x: number;
  y: number;
  start: number;
  hue: number;
  count: number;
}

const BURSTS: Burst[] = [
  { x: 0.22, y: 0.34, start: 550, hue: 43, count: 90 },
  { x: 0.76, y: 0.28, start: 1450, hue: 48, count: 100 },
  { x: 0.5, y: 0.42, start: 2500, hue: 38, count: 125 },
  { x: 0.12, y: 0.5, start: 3550, hue: 52, count: 75 },
  { x: 0.88, y: 0.48, start: 4300, hue: 42, count: 85 },
  { x: 0.34, y: 0.23, start: 5350, hue: 34, count: 100 },
  { x: 0.68, y: 0.2, start: 6350, hue: 50, count: 110 },
  { x: 0.5, y: 0.3, start: 7450, hue: 44, count: 150 },
  { x: 0.2, y: 0.38, start: 8500, hue: 38, count: 95 },
];

const INTRO_DURATION = 10000;

export const TITLE_TIMELINE = [
  { text: 'AFRICA SPECTACLE', show: 3000, cls: 'text-gold-300 text-lg sm:text-2xl tracking-[0.3em] font-sans' },
  { text: 'THE GREAT KENYA EXPERIENCE', show: 4550, cls: 'font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold text-sand-50' },
  { text: 'INAUGURAL 2027', show: 6100, cls: 'text-gold-200 text-sm sm:text-lg tracking-[0.4em] font-sans' },
];

export { REVEAL_KEY };

export function FireworksReveal({ onComplete }: { onComplete: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onCompleteRef = useRef(onComplete);
  const [step, setStep] = useState(0);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setStep(3);
      const timeout = window.setTimeout(() => onCompleteRef.current(), 1400);
      return () => window.clearTimeout(timeout);
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let raf = 0;
    let currentStep = 0;
    let completed = false;
    const start = performance.now();
    const particles: Particle[] = [];
    const fired = new Set<number>();

    const spawnBurst = (burst: Burst, index: number) => {
      fired.add(index);
      const cx = burst.x * width;
      const cy = burst.y * height;
      for (let i = 0; i < burst.count; i++) {
        const angle = (Math.PI * 2 * i) / burst.count + Math.random() * 0.22;
        const speed = 1.8 + Math.random() * 4.8;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          hue: burst.hue + Math.random() * 18 - 9,
          life: 1,
          decay: 0.009 + Math.random() * 0.012,
          size: 1 + Math.random() * 2.4,
        });
      }
    };

    const animate = (now: number) => {
      const elapsed = now - start;
      ctx.fillStyle = 'rgba(12, 13, 11, 0.22)';
      ctx.fillRect(0, 0, width, height);

      BURSTS.forEach((burst, index) => {
        if (elapsed >= burst.start && !fired.has(index)) spawnBurst(burst, index);
      });

      for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.035;
        particle.vx *= 0.987;
        particle.vy *= 0.992;
        particle.life -= particle.decay;
        if (particle.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * particle.life, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${particle.hue}, 92%, ${58 + particle.life * 22}%, ${particle.life})`;
        ctx.fill();
      }

      TITLE_TIMELINE.forEach((item, index) => {
        if (elapsed >= item.show && currentStep < index + 1) {
          currentStep = index + 1;
          setStep(currentStep);
        }
      });

      if (elapsed < INTRO_DURATION) {
        raf = requestAnimationFrame(animate);
      } else if (!completed) {
        completed = true;
        onCompleteRef.current();
      }
    };

    raf = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#0c0d0b]" role="dialog" aria-label="Africa Spectacle opening sequence">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(115,78,25,0.16),transparent_62%)]" />
      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <img
          src="/africa-spectacle-mark.svg"
          alt=""
          className={`mx-auto mb-7 h-20 w-20 sm:h-24 sm:w-24 transition-all duration-1000 ${step > 0 ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}
        />
        {TITLE_TIMELINE.map((item, index) => (
          <p
            key={item.text}
            className={`${item.cls} transition-all duration-1000 ${step > index ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'} ${index === 1 ? 'my-5' : ''}`}
          >
            {item.text}
            {index === 1 && (
              <span className="mt-3 block font-sans text-xs tracking-[0.55em] text-sand-100/65 sm:text-sm">
                KENYA
              </span>
            )}
          </p>
        ))}
        <button
          onClick={() => onCompleteRef.current()}
          className="pointer-events-auto mt-12 rounded-full border border-white/20 px-5 py-2.5 text-[10px] uppercase tracking-[0.28em] text-sand-100/65 transition-colors hover:border-gold-300/60 hover:text-gold-200 focus:outline-none focus:ring-2 focus:ring-gold-300"
        >
          Skip introduction
        </button>
      </div>
    </div>
  );
}
