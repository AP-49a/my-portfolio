import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';
import { orbitTools } from './ToolLogos';

const TURN = Math.PI * 2;
const TILT = -16;
const COS_TILT = Math.cos(TILT * Math.PI / 180);
const SIN_TILT = Math.sin(TILT * Math.PI / 180);
const RX = 174;
const RY = 44;
const START_ANGLE = 0.4;

function OrbitTrack({ front }: { front: boolean }) {
  const gradientId = useId();

  return (
    <svg className={`hero-orbit-track hero-orbit-${front ? 'front' : 'back'}`} viewBox="0 0 400 180" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2={front ? RY : -RY}>
          <stop offset="0" stopColor="#A78BFA" stopOpacity=".35" />
          <stop offset=".3" stopColor="#A78BFA" stopOpacity={front ? .43 : .32} />
          <stop offset=".72" stopColor="#A78BFA" stopOpacity={front ? .62 : .25} />
          <stop offset="1" stopColor="#A78BFA" stopOpacity={front ? .68 : .23} />
        </linearGradient>
      </defs>
      <path
        d={`M -${RX} 0 A ${RX} ${RY} 0 0 ${front ? 0 : 1} ${RX} 0`}
        transform={`translate(200 90) rotate(${TILT})`}
        stroke={`url(#${gradientId})`}
        strokeWidth="1.25"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function badgePose(index: number, offset: number) {
  const angle = TURN * index / orbitTools.length + offset;
  const depth = Math.sin(angle);
  const x = RX * Math.cos(angle);
  const y = RY * depth;
  const left = (200 + x * COS_TILT - y * SIN_TILT) / 400;
  const top = (90 + x * SIN_TILT + y * COS_TILT) / 400;

  return {
    left,
    behind: depth < 0,
    transform: `translate3d(calc(var(--hero-orbit-width) * ${left}), calc(var(--hero-orbit-width) * ${top}), 0) translate(-50%, -50%) scale(${0.92 + depth * 0.08})`,
  };
}

export function ToolOrbit({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion();
  const orbit = useRef<HTMLDivElement>(null);
  const angle = useRef(START_ANGLE);
  const labelTimer = useRef<number | undefined>(undefined);
  const [selectedTool, setSelectedTool] = useState('');

  useEffect(() => () => window.clearTimeout(labelTimer.current), []);

  const showTool = (name: string) => {
    setSelectedTool(name);
    window.clearTimeout(labelTimer.current);
    labelTimer.current = window.setTimeout(() => setSelectedTool(''), 2500);
  };

  useEffect(() => {
    const element = orbit.current;
    if (!element || !element.parentElement) return;

    const scene = element.parentElement;
    const badges = Array.from(element.querySelectorAll<HTMLElement>('.hero-orbit-badge'));
    let frame = 0;
    let previousTime = 0;
    let visible = false;
    let coveredHalfWidth = 0;
    let activatedBadge: HTMLButtonElement | null = null;

    const paint = () => {
      badges.forEach((badge, index) => {
        const { left, behind, transform } = badgePose(index, angle.current);
        badge.style.transform = transform;
        badge.toggleAttribute('data-behind', behind);
        badge.toggleAttribute('data-covered', behind && Math.abs(left - 0.5) < coveredHalfWidth);
      });
    };
    const measure = () => {
      // Leave a rear badge clickable at the shoulders, but avoid invisible hits through the torso.
      coveredHalfWidth = 0.3 * scene.clientWidth / Math.max(element.clientWidth, 1);
      paint();
    };
    const resize = new ResizeObserver(measure);
    resize.observe(scene);
    resize.observe(element);
    measure();
    if (reduced) return () => resize.disconnect();

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
    };
    const tick = (time: number) => {
      if (previousTime) {
        const step = Math.min(time - previousTime, 50);
        angle.current = (angle.current + step * 0.0003) % TURN;
        paint();
      }
      previousTime = time;
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      const keyboardFocus = element.querySelector('button:focus-visible');
      if (!visible || (keyboardFocus && keyboardFocus !== activatedBadge)) {
        stop();
      } else if (!frame) {
        frame = requestAnimationFrame(tick);
      }
    };
    const activate = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      activatedBadge = event.target.closest('button');
      update();
    };
    const leaveBadge = () => {
      activatedBadge = null;
      update();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    element.addEventListener('click', activate);
    element.addEventListener('focusin', update);
    element.addEventListener('focusout', leaveBadge);

    return () => {
      stop();
      observer.disconnect();
      resize.disconnect();
      element.removeEventListener('click', activate);
      element.removeEventListener('focusin', update);
      element.removeEventListener('focusout', leaveBadge);
    };
  }, [reduced]);

  return (
    <>
      <OrbitTrack front={false} />
      {children}
      <OrbitTrack front />
      <div className="hero-orbit-track hero-orbit-tools" ref={orbit} role="group" aria-label="Tools in orbit">
        {orbitTools.map((tool, index) => {
          const pose = badgePose(index, START_ANGLE);
          return (
            <div key={tool.id} className="hero-orbit-badge" data-behind={pose.behind ? '' : undefined} style={{ transform: pose.transform }}>
              <button type="button" aria-label={tool.name} onClick={() => showTool(tool.name)}>
                <img src={`/images/tools/${tool.icon}`} alt="" width={28} height={28} draggable={false} />
                <span className="hero-orbit-tooltip" aria-hidden="true">{tool.name}</span>
              </button>
            </div>
          );
        })}
      </div>
      <div className="hero-orbit-selection" role="status">{selectedTool}</div>
    </>
  );
}
