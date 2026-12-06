import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export interface BurstEvent {
  id: number;
  /** Viewport normalized 0..1 */
  x: number;
  y: number;
  color?: string;
  count?: number;
  gentleDrift?: boolean;
}

interface ParticleSystemProps {
  starDensity?: number;
  fireflyCount?: number;
  petalCount?: number;
  risingFireflies?: boolean;
  pausePetals?: boolean;
  elevated?: boolean;
  dimmed?: boolean;
  burst?: BurstEvent | null;
}

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  gold: boolean;
}

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  speed: number;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  swayPhase: number;
  alpha: number;
  hue: string;
}

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  color: string;
}

export const ParticleSystem: React.FC<ParticleSystemProps> = ({
  starDensity = 65,
  fireflyCount = 16,
  petalCount = 10,
  risingFireflies = false,
  pausePetals = false,
  elevated = false,
  dimmed = false,
  burst = null,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();
  const dustRef = useRef<DustParticle[]>([]);
  const lastBurstIdRef = useRef<number>(0);

  const configRef = useRef({
    starDensity,
    fireflyCount,
    petalCount,
    risingFireflies,
    pausePetals,
    dimmed,
  });

  useEffect(() => {
    configRef.current = {
      starDensity,
      fireflyCount,
      petalCount,
      risingFireflies,
      pausePetals,
      dimmed,
    };
  }, [starDensity, fireflyCount, petalCount, risingFireflies, pausePetals, dimmed]);

  useEffect(() => {
    if (!burst || burst.id === lastBurstIdRef.current || reducedMotion) return;
    lastBurstIdRef.current = burst.id;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const originX = burst.x * rect.width;
    const originY = burst.y * rect.height;
    const color = burst.color ?? '#D7B778';
    const count = burst.count ?? 36;
    const gentle = Boolean(burst.gentleDrift);

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / Math.max(1, count) + (Math.random() - 0.5) * 0.6;
      const speed = gentle ? 0.15 + Math.random() * 0.75 : 0.6 + Math.random() * 2.3;
      dustRef.current.push({
        x: originX + (Math.random() - 0.5) * (gentle ? 10 : 14),
        y: originY + (Math.random() - 0.5) * (gentle ? 8 : 14),
        vx: gentle && count === 1 ? (Math.random() - 0.5) * 0.25 : Math.cos(angle) * speed,
        vy: gentle ? -0.35 - Math.random() * 0.55 : Math.sin(angle) * speed - 0.85,
        r: count === 1 ? 1.5 : 1.2 + Math.random() * 2.4,
        life: 0,
        maxLife: gentle ? 85 + Math.random() * 55 : 55 + Math.random() * 45,
        color,
      });
    }
  }, [burst, reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const isMobile = width < 768;
    const scale = isMobile ? 0.55 : 1;

    const maxStars = Math.round(95 * scale);
    const stars: Star[] = Array.from({ length: maxStars }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.82,
      r: 0.5 + Math.random() * 1.4,
      alpha: 0.25 + Math.random() * 0.65,
      twinkleSpeed: 0.008 + Math.random() * 0.02,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() > 0.65,
    }));

    const maxFireflies = Math.round(40 * scale);
    const fireflies: Firefly[] = Array.from({ length: maxFireflies }, () => ({
      x: Math.random() * width,
      y: height * 0.25 + Math.random() * height * 0.72,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1.4 + Math.random() * 2.2,
      phase: Math.random() * Math.PI * 2,
      speed: 0.02 + Math.random() * 0.03,
    }));

    const petalColors = [
      'rgba(148, 22, 48, 0.78)',
      'rgba(118, 17, 38, 0.72)',
      'rgba(182, 49, 76, 0.65)',
    ];
    const maxPetals = Math.round(20 * scale);
    const petals: Petal[] = Array.from({ length: maxPetals }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 4.5 + Math.random() * 6,
      vx: -0.25 + Math.random() * 0.65,
      vy: 0.4 + Math.random() * 0.7,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.028,
      swayPhase: Math.random() * Math.PI * 2,
      alpha: 0.45 + Math.random() * 0.4,
      hue: petalColors[Math.floor(Math.random() * petalColors.length)],
    }));

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      const { starDensity: sd, dimmed: isDim } = configRef.current;
      const activeStars = Math.min(stars.length, Math.round(sd * scale));
      const dimMult = isDim ? 0.25 : 1;
      for (let i = 0; i < activeStars; i++) {
        const s = stars[i];
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? `rgba(215, 183, 120, ${s.alpha * dimMult})`
          : `rgba(233, 221, 224, ${s.alpha * dimMult})`;
        ctx.fill();
      }
    };

    if (reducedMotion) {
      drawStatic();
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    let t = 0;
    const render = () => {
      t += 1;
      ctx.clearRect(0, 0, width, height);

      const {
        starDensity: sd,
        fireflyCount: fc,
        petalCount: pc,
        risingFireflies: rising,
        pausePetals: petalsPaused,
        dimmed: isDim,
      } = configRef.current;

      const dimMult = isDim ? 0.22 : 1;

      // 1. Stars
      const activeStars = Math.min(stars.length, Math.round(sd * scale));
      for (let i = 0; i < activeStars; i++) {
        const s = stars[i];
        const twinkle = 0.45 + 0.55 * Math.sin(t * s.twinkleSpeed + s.phase);
        const alpha = s.alpha * twinkle * dimMult;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? `rgba(215, 183, 120, ${alpha})`
          : `rgba(233, 221, 224, ${alpha})`;
        ctx.fill();
      }

      // 2. Fireflies
      const activeFireflies = Math.min(fireflies.length, Math.round(fc * scale));
      for (let i = 0; i < activeFireflies; i++) {
        const f = fireflies[i];
        if (rising) {
          f.y -= 0.55 + Math.sin(f.phase) * 0.2;
          f.x += Math.sin(t * 0.015 + f.phase) * 0.45;
          if (f.y < -20) {
            f.y = height + 10;
            f.x = Math.random() * width;
          }
        } else {
          f.x += f.vx + Math.sin(t * 0.012 + f.phase) * 0.22;
          f.y += f.vy + Math.cos(t * 0.01 + f.phase) * 0.18;
          if (f.x < -10) f.x = width + 10;
          if (f.x > width + 10) f.x = -10;
          if (f.y < height * 0.15) f.y = height * 0.92;
          if (f.y > height + 10) f.y = height * 0.25;
        }

        const glow = (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * f.speed + f.phase))) * dimMult;
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 5.2);
        grad.addColorStop(0, `rgba(255, 229, 163, ${glow})`);
        grad.addColorStop(0.4, `rgba(215, 183, 120, ${glow * 0.45})`);
        grad.addColorStop(1, 'rgba(215, 183, 120, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 5.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Falling Rose Petals
      if (!petalsPaused) {
        const activePetals = Math.min(petals.length, Math.round(pc * scale));
        const wind = Math.sin(t * 0.008) * 0.35 + 0.15;
        for (let i = 0; i < activePetals; i++) {
          const p = petals[i];
          p.x += p.vx + wind + Math.sin(t * 0.02 + p.swayPhase) * 0.35;
          p.y += p.vy;
          p.angle += p.spin;

          if (p.y > height + 20 || p.x > width + 40) {
            p.y = -20;
            p.x = Math.random() * width;
          }
          if (p.x < -30) {
            p.x = width + 20;
          }

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.globalAlpha = p.alpha * dimMult;
          ctx.fillStyle = p.hue;
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.6, p.size * 0.8, p.size * 0.7, 0, p.size);
          ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.7, -p.size * 0.9, -p.size * 0.6, 0, -p.size);
          ctx.fill();
          ctx.restore();
        }
      }

      // 4. Golden Bloom Dust Bursts
      for (let i = dustRef.current.length - 1; i >= 0; i--) {
        const d = dustRef.current[i];
        d.life += 1;
        d.x += d.vx;
        d.y += d.vy;
        d.vy -= 0.012; // gently floats upward
        d.vx *= 0.985;

        const progress = d.life / d.maxLife;
        const alpha = (1 - progress) * 0.92;
        if (progress >= 1) {
          dustRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = d.color;
        ctx.shadowColor = d.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r * (1 - progress * 0.4), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 h-full w-full ${
        elevated ? 'z-30' : 'z-10'
      }`}
    />
  );
};
