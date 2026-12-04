import { useEffect, useRef, useState } from 'react';

const REVEAL_KEY = 'as-reveal-2027-v1';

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
  { x: 0.3, y: 0.3, start: 400, hue: 45, count: 70 },
  { x: 0.7, y: 0.25, start: 900, hue: 40, count: 80 },
  { x: 0.5, y: 0.45, start: 1500, hue: 50, count: 110 },
  { x: 0.2, y: 0.55, start: 2100, hue: 35, count: 60 },
  { x: 0.8, y: 0.5, start: 2500, hue: 48, count: 70 },
  { x: 0.5, y: 0.3, start: 3100, hue: 45, count: 90 },
];

export const TITLE_TIMELINE = [
  { text: 'AFRICA SPECTACLE', show: 2200, cls: 'text-gold-300 text-lg sm:text-xl tracking-[0.3em] font-sans' },
  { text: 'THE GREAT KENYA EXPERIENCE', show: 2900, cls: 'font-serif text-4xl sm:text-6xl font-semibold text-sand-50' },
  { text: 'INAUGURAL 2027', show: 3600, cls: 'text-gold-200 text-base sm:text-lg tracking-[0.4em] font-sans' },
];

export { REVEAL_KEY };

export function FireworksReveal({ onComplete }: { onComplete: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(3);
      const t = setTimeout(onComplete, 2500);
      return () => clearTimeout(t);
    }

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    let raf = 0;
    const start = performance.now();
    const particles: Particle[] = [];
    const fired = new Set<number>();

    const spawnBurst = (b: Burst, idx: number) => {
      fired.add(idx);
      const cx = b.x * canvas.width;
      const cy = b.y * canvas.height;
      for (let i = 0; i < b.count; i++) {
        const angle = (Math.PI * 2 * i) / b.count + Math.random() * 0.3;
        const speed = 2 + Math.random() * 4;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          hue: b.hue + Math.random() * 20 - 10,
          life: 1,
          decay: 0.012 + Math.random() * 0.015,
          size: 1.5 + Math.random() * 2,
        });
      }
    };

    const animate = (now: number) => {
      const elapsed = now - start;
      ctx.fillStyle = 'rgba(18, 18, 16, 0.25)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      BURSTS.forEach((b, idx) => {
        if (elapsed >= b.start && !fired.has(idx)) spawnBurst(b, idx);
      });

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05;
        p.vx *= 0.985;
        p.vy *= 0.99;
        p.life -= p.decay;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 90%, ${55 + p.life * 25}%, ${p.life})`;
        ctx.fill();
      }

      TITLE_TIMELINE.forEach((_, i) => {
        if (elapsed >= TITLE_TIMELINE[i].show) setStep((s) => Math.max(s, i + 1));
      });

      if (elapsed < 5600) {
        raf = requestAnimationFrame(animate);
      } else {
        onComplete();
      }
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-[#121210] flex items-center justify-center overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0" aria-hidden="true" />
      <div className="relative text-center px-6">
        {TITLE_TIMELINE.map((t, i) => (
          <p
            key={t.text}
            className={`${t.cls} transition-all duration-1000 ${
              step > i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            } ${i === 1 ? 'my-4' : ''}`}
          >
            {t.text}
            {i === 1 && (
              <span className="block font-sans text-sm tracking-[0.5em] text-sand-100/70 mt-3">
                KENYA
              </span>
            )}
          </p>
        ))}
        <button
          onClick={onComplete}
          className="mt-10 text-xs uppercase tracking-[0.25em] text-sand-100/50 hover:text-sand-100 transition-colors"
        >
          Skip intro
        </button>
      </div>
    </div>
  );
}
