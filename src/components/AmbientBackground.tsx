import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = Math.min(window.innerHeight * 1.15, 980));

    const particleCount = width < 768 ? 22 : 44;
    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.24,
      r: Math.random() * 1.6 + 0.7,
      alpha: Math.random() * 0.35 + 0.12,
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = Math.min(window.innerHeight * 1.15, 980);
    };

    window.addEventListener('resize', handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(167, 139, 250, ${p.alpha})`;
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(54, 191, 250, ${(1 - dist / 130) * 0.08})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animId = window.requestAnimationFrame(draw);
    };

    animId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Architectural Grid */}
      <div
        className="bg-grid-pattern absolute inset-0 opacity-60"
        style={{
          maskImage: 'radial-gradient(ellipse 85% 65% at 50% 15%, #000 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 65% at 50% 15%, #000 35%, transparent 100%)',
        }}
      />

      {/* Ambient Gradient Orbs */}
      <div className="animate-pulse-soft absolute -top-44 left-[8%] h-[460px] w-[460px] rounded-full bg-[#7C5CFC]/16 blur-[130px]" />
      <div
        className="animate-pulse-soft absolute top-32 right-[4%] h-[420px] w-[420px] rounded-full bg-[#36BFFA]/12 blur-[130px]"
        style={{ animationDelay: '3s' }}
      />
      <div className="absolute bottom-[-12rem] left-[30%] h-[360px] w-[480px] rounded-full bg-[#7C5CFC]/10 blur-[140px]" />

      {/* Subtle Hero Particle Field */}
      <canvas ref={canvasRef} className="absolute inset-x-0 top-0 h-[980px] w-full opacity-75" />
    </div>
  );
}
