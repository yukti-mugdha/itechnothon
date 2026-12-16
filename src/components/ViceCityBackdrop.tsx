"use client";

import React, { useEffect, useRef } from "react";

interface ViceCityBackdropProps {
  reducedMotion: boolean;
}

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  phase: number;
  speed: number;
}

interface TrafficStreak {
  x: number;
  y: number;
  len: number;
  speed: number;
  color: string;
  dir: 1 | -1;
}

export function ViceCityBackdrop({ reducedMotion }: ViceCityBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const starCount = Math.min(110, Math.max(45, Math.floor(width / 14)));
    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.56,
      r: Math.random() * 1.6 + 0.4,
      alpha: Math.random() * 0.65 + 0.2,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.015 + 0.004,
    }));

    const streaks: TrafficStreak[] = Array.from({ length: 14 }, (_, i) => {
      const dir: 1 | -1 = i % 2 === 0 ? 1 : -1;
      return {
        x: Math.random() * width,
        y: height * (0.76 + (i % 5) * 0.022),
        len: 28 + Math.random() * 64,
        speed: (1.2 + Math.random() * 2.2) * dir,
        color: dir === 1 ? "rgba(0, 229, 255, 0.55)" : "rgba(255, 46, 147, 0.55)",
        dir,
      };
    });

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle galaxy nebula bands
      const neb1 = ctx.createRadialGradient(
        width * 0.25,
        height * 0.22,
        10,
        width * 0.25,
        height * 0.22,
        width * 0.42
      );
      neb1.addColorStop(0, "rgba(157, 78, 221, 0.14)");
      neb1.addColorStop(1, "rgba(7, 8, 18, 0)");
      ctx.fillStyle = neb1;
      ctx.fillRect(0, 0, width, height * 0.7);

      const neb2 = ctx.createRadialGradient(
        width * 0.78,
        height * 0.18,
        10,
        width * 0.78,
        height * 0.18,
        width * 0.36
      );
      neb2.addColorStop(0, "rgba(0, 229, 255, 0.1)");
      neb2.addColorStop(1, "rgba(7, 8, 18, 0)");
      ctx.fillStyle = neb2;
      ctx.fillRect(0, 0, width, height * 0.7);

      // Stars
      for (const s of stars) {
        const twinkle = reducedMotion
          ? s.alpha
          : s.alpha * (0.6 + 0.4 * Math.sin(t * s.speed * 0.08 + s.phase));
        ctx.fillStyle = `rgba(244, 247, 255, ${twinkle.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle coastal highway traffic trails
      for (const tr of streaks) {
        if (!reducedMotion) {
          tr.x += tr.speed;
          if (tr.dir === 1 && tr.x - tr.len > width) tr.x = -tr.len;
          if (tr.dir === -1 && tr.x + tr.len < 0) tr.x = width + tr.len;
        }
        const grad = ctx.createLinearGradient(tr.x, tr.y, tr.x + tr.len * tr.dir, tr.y);
        grad.addColorStop(0, "rgba(0,0,0,0)");
        grad.addColorStop(1, tr.color);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tr.x, tr.y);
        ctx.lineTo(tr.x + tr.len * tr.dir, tr.y);
        ctx.stroke();
      }
    };

    if (reducedMotion) {
      drawFrame(0);
      return () => window.removeEventListener("resize", resize);
    }

    const loop = (time: number) => {
      drawFrame(time);
      animId = window.requestAnimationFrame(loop);
    };
    animId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [reducedMotion]);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#070812]"
      aria-hidden="true"
    >
      {/* Coastal sunset horizon glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 62%, rgba(255, 78, 136, 0.24) 0%, rgba(124, 30, 118, 0.18) 34%, rgba(7, 8, 18, 0.96) 76%)",
        }}
      />

      {/* Animated starfield & subtle moving highway trails */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Original Vice City Sunset Sun Disc & Distant Skyline */}
      <svg
        viewBox="0 0 1440 520"
        preserveAspectRatio="xMidYMax slice"
        className="absolute bottom-24 left-0 w-full h-[46vh] min-h-[260px] opacity-85"
      >
        <defs>
          <linearGradient id="viceSun" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffd166" />
            <stop offset="52%" stopColor="#ff7b54" />
            <stop offset="100%" stopColor="#ff2e93" />
          </linearGradient>
          <mask id="sunStripes">
            <rect width="1440" height="520" fill="white" />
            <rect x="520" y="255" width="400" height="6" fill="black" />
            <rect x="520" y="274" width="400" height="9" fill="black" />
            <rect x="520" y="297" width="400" height="12" fill="black" />
            <rect x="520" y="325" width="400" height="16" fill="black" />
          </mask>
        </defs>

        {/* Retro Sunset Sun */}
        <circle
          cx="720"
          cy="245"
          r="138"
          fill="url(#viceSun)"
          mask="url(#sunStripes)"
          opacity="0.72"
        />

        {/* Distant Skyline Silhouettes */}
        <g fill="#0c0f24" opacity="0.92">
          <rect x="30" y="310" width="58" height="210" />
          <rect x="96" y="265" width="48" height="255" />
          <rect x="155" y="295" width="76" height="225" />
          <rect x="242" y="230" width="64" height="290" />
          <rect x="316" y="285" width="52" height="235" />
          <rect x="380" y="250" width="70" height="270" />
          <rect x="462" y="305" width="58" height="215" />
          <rect x="915" y="295" width="60" height="225" />
          <rect x="986" y="242" width="74" height="278" />
          <rect x="1072" y="282" width="54" height="238" />
          <rect x="1136" y="218" width="68" height="302" />
          <rect x="1216" y="275" width="58" height="245" />
          <rect x="1285" y="248" width="78" height="272" />
          <rect x="1374" y="302" width="52" height="218" />
        </g>

        {/* Neon Rooftop Trim Accents */}
        <g strokeWidth="2" opacity="0.7">
          <line x1="242" y1="230" x2="306" y2="230" stroke="#00e5ff" />
          <line x1="380" y1="250" x2="450" y2="250" stroke="#ff2e93" />
          <line x1="986" y1="242" x2="1060" y2="242" stroke="#ff2e93" />
          <line x1="1136" y1="218" x2="1204" y2="218" stroke="#00e5ff" />
          <line x1="1285" y1="248" x2="1363" y2="248" stroke="#ffd166" />
        </g>

        {/* Left & Right Stylized Coastal Palm Silhouettes */}
        <g fill="#060813">
          <path d="M90 520 Q110 380 142 290 L152 293 Q125 385 110 520 Z" />
          <path d="M146 292 Q105 268 72 288 Q106 286 146 292 Z" />
          <path d="M146 292 Q115 245 86 244 Q118 262 146 292 Z" />
          <path d="M146 292 Q165 242 204 246 Q172 264 146 292 Z" />
          <path d="M146 292 Q192 272 222 295 Q186 288 146 292 Z" />

          <path d="M1345 520 Q1325 390 1296 300 L1286 304 Q1312 394 1326 520 Z" />
          <path d="M1292 302 Q1332 278 1365 298 Q1332 295 1292 302 Z" />
          <path d="M1292 302 Q1322 254 1352 252 Q1320 272 1292 302 Z" />
          <path d="M1292 302 Q1272 254 1234 258 Q1266 274 1292 302 Z" />
          <path d="M1292 302 Q1246 284 1218 308 Q1254 300 1292 302 Z" />
        </g>
      </svg>

      {/* Reflective Neon Perspective Road Grid */}
      <div className="vice-grid-floor absolute inset-x-[-20%] bottom-0 h-44 opacity-45" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#070812] via-[#070812]/65 to-transparent" />
      <div className="vice-scanlines absolute inset-0 opacity-35" />
    </div>
  );
}
