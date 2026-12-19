import { useEffect, useRef } from 'react';
import type { Theme } from '../hooks/useTheme';

interface ShaderBackdropProps {
  /** Use 'dark' for always-dark atmospheric CTA bands, 'section' to follow theme */
  variant?: 'dark' | 'section';
  theme?: Theme;
  className?: string;
}

interface Orb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

/**
 * Lightweight 60fps canvas morphing gradient backdrop inspired by
 * FireCMS Neat & Grainient Supply. Automatically pauses when offscreen
 * or when prefers-reduced-motion is enabled.
 */
export function ShaderBackdrop({
  variant = 'dark',
  theme = 'light',
  className = '',
}: ShaderBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isDarkPalette = variant === 'dark' || theme === 'dark';

    const width = 420;
    const height = 260;
    canvas.width = width;
    canvas.height = height;

    const orbs: Orb[] = isDarkPalette
      ? [
          {
            x: 0.22 * width,
            y: 0.3 * height,
            vx: 0.24,
            vy: 0.16,
            radius: 0.62 * width,
            color: 'rgba(54, 118, 79, 0.42)',
          },
          {
            x: 0.78 * width,
            y: 0.65 * height,
            vx: -0.2,
            vy: -0.14,
            radius: 0.56 * width,
            color: 'rgba(30, 74, 120, 0.34)',
          },
          {
            x: 0.52 * width,
            y: 0.15 * height,
            vx: 0.15,
            vy: 0.21,
            radius: 0.48 * width,
            color: 'rgba(130, 196, 147, 0.18)',
          },
          {
            x: 0.35 * width,
            y: 0.85 * height,
            vx: 0.18,
            vy: -0.17,
            radius: 0.42 * width,
            color: 'rgba(42, 62, 52, 0.35)',
          },
        ]
      : [
          {
            x: 0.18 * width,
            y: 0.28 * height,
            vx: 0.18,
            vy: 0.12,
            radius: 0.6 * width,
            color: 'rgba(182, 208, 190, 0.55)',
          },
          {
            x: 0.84 * width,
            y: 0.68 * height,
            vx: -0.15,
            vy: -0.1,
            radius: 0.52 * width,
            color: 'rgba(196, 212, 224, 0.48)',
          },
          {
            x: 0.54 * width,
            y: 0.2 * height,
            vx: 0.11,
            vy: 0.16,
            radius: 0.44 * width,
            color: 'rgba(225, 232, 220, 0.6)',
          },
        ];

    const bgFill = isDarkPalette ? '#060a08' : '#f2f5f0';

    const drawFrame = (t: number) => {
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = bgFill;
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = isDarkPalette ? 'screen' : 'multiply';

      for (let i = 0; i < orbs.length; i += 1) {
        const orb = orbs[i];
        const ox =
          orb.x + Math.sin(t * 0.00045 * (i + 1) + i * 1.4) * (width * 0.12);
        const oy =
          orb.y + Math.cos(t * 0.00038 * (i + 1) + i * 2.1) * (height * 0.18);
        const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, orb.radius);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }
    };

    if (prefersReduced) {
      drawFrame(1200);
      return;
    }

    let rafId = 0;
    let visible = true;

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    const loop = (now: number) => {
      if (visible) {
        drawFrame(now);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, [variant, theme]);

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover scale-110 opacity-95"
      />
      <div className="grain-overlay absolute inset-0" />
    </div>
  );
}
