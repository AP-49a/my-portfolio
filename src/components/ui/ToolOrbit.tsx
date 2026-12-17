import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';
import { orbitTools } from './ToolLogos';

interface ToolOrbitProps {
  children: ReactNode;
}

const SVG_W = 400;
const SVG_H = 360;
const CX = 200;
const CY = 185;
const RX = 184;
const RY = 60;
const TILT_DEG = -15;
const TILT_RAD = (TILT_DEG * Math.PI) / 180;
const COS_TILT = Math.cos(TILT_RAD);
const SIN_TILT = Math.sin(TILT_RAD);

export function ToolOrbit({ children }: ToolOrbitProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const frontGradientId = useId();
  const [angleOffset, setAngleOffset] = useState(0.4);
  const hoveredRef = useRef(false);
  const focusedRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      if (!hoveredRef.current && !focusedRef.current) {
        setAngleOffset((prev) => (prev + dt * 0.34) % (Math.PI * 2));
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReducedMotion]);

  const nodes = orbitTools.map((tool, index) => {
    const theta = (Math.PI * 2 * index) / orbitTools.length + angleOffset;
    const ex = RX * Math.cos(theta);
    const depth = Math.sin(theta);
    const ey = RY * depth;
    const x = CX + ex * COS_TILT - ey * SIN_TILT;
    const y = CY + ex * SIN_TILT + ey * COS_TILT;

    return {
      tool,
      depth,
      left: `${(x / SVG_W) * 100}%`,
      top: `${(y / SVG_H) * 100}%`,
      scale: 0.88 + depth * 0.16,
    };
  });

  // Fade both tracks out at each badge, including where the two halves meet.
  const trackMask = nodes.map(({ left, top, scale }) => {
    const radius = `calc(var(--orbit-badge-radius) * ${scale})`;
    return `radial-gradient(circle at ${left} ${top}, transparent ${radius}, black calc(${radius} + 4px))`;
  }).join(', ');
  const trackStyle = { maskImage: trackMask, maskComposite: 'intersect' };

  return (
    <div
      className="relative mx-auto flex aspect-[10/9] w-[min(92vw,360px)] items-center justify-center [--orbit-badge-radius:18px] sm:w-[430px] sm:[--orbit-badge-radius:22px] lg:w-[clamp(400px,36vw,520px)]"
    >
      {/* Subtle architectural crosshair markers */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-2 h-2.5 w-px -translate-x-1/2 bg-accent/55"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-1/2 h-2.5 w-px -translate-x-1/2 bg-fg/20"
      />

      {/* BACK HALF of tilted 3D orbital track (passes behind portrait) */}
      <svg
        viewBox="0 0 400 360"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        style={trackStyle}
      >
        <g transform={`translate(200 185) rotate(${TILT_DEG})`}>
          {/* Back upper arc: from left (-184, 0) over top to right (184, 0) */}
          <path
            d="M -184 0 A 184 60 0 0 1 184 0"
            stroke="#F0EFF5"
            strokeOpacity="0.16"
            strokeWidth="1.15"
          />
          <path
            d="M -156 0 A 156 48 0 0 1 156 0"
            stroke="#F0EFF5"
            strokeOpacity="0.09"
            strokeWidth="1"
            strokeDasharray="3 5"
          />
        </g>
      </svg>

      {/* Static portrait centerpiece layered between back and front orbital arcs */}
      <div className="relative z-20 flex items-center justify-center">
        {children}
      </div>

      {/* FRONT HALF of tilted 3D orbital track (passes in front of portrait) */}
      <svg
        viewBox="0 0 400 360"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 h-full w-full"
        style={trackStyle}
      >
        <defs>
          <linearGradient id={frontGradientId} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2={RY}>
            <stop offset="0%" stopColor="#F0EFF5" stopOpacity="0.16" />
            <stop offset="70%" stopColor="#A78BFA" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <g transform={`translate(200 185) rotate(${TILT_DEG})`}>
          {/* Front lower arc: from right (184, 0) across front to left (-184, 0) */}
          <path
            d="M 184 0 A 184 60 0 0 1 -184 0"
            stroke={`url(#${frontGradientId})`}
            strokeWidth="1.15"
          />
        </g>
      </svg>

      {/* Orbit badges use scale and layering for depth while keeping the logo colors intact. */}
      <div
        role="group"
        aria-label="Core engineering and design tools"
        onFocus={() => {
          focusedRef.current = true;
        }}
        onBlur={(event) => {
          focusedRef.current = event.currentTarget.contains(event.relatedTarget);
        }}
        className="pointer-events-none absolute inset-0"
      >
        {nodes.map(({ tool, depth, left, top, scale }) => {
          const isFront = depth >= 0;

          return (
            <div
              key={tool.id}
              style={{
                left,
                top,
                zIndex: isFront ? 35 : 12,
                transform: `translate(-50%, -50%) scale(${scale})`,
              }}
              className="pointer-events-auto absolute will-change-transform hover:!z-[36] focus-within:!z-[36]"
            >
              <a
                href={tool.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${tool.name} (opens in a new tab)`}
                onMouseEnter={() => {
                  hoveredRef.current = true;
                }}
                onMouseLeave={() => {
                  hoveredRef.current = false;
                }}
                className="group relative flex size-[calc(var(--orbit-badge-radius)*2)] items-center justify-center rounded-full border border-fg/25 bg-bg transition-colors duration-200 hover:border-accent focus-visible:border-accent"
              >
                <img
                  src={`/images/tools/${tool.icon}`}
                  alt=""
                  width={28}
                  height={28}
                  draggable={false}
                  className="size-6 object-contain sm:size-7 motion-safe:transition-transform motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:scale-110"
                />
                <span aria-hidden="true" className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[3px] border border-fg/20 bg-bg px-2 py-0.5 font-mono text-[10px] text-fg opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {tool.name}
                </span>
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}
