import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode, Ref } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';
import { orbitTools } from './ToolLogos';

const TURN = Math.PI * 2;
const TILT = -16;
const COS_TILT = Math.cos(TILT * Math.PI / 180);
const SIN_TILT = Math.sin(TILT * Math.PI / 180);
const RX = 174;
const RY = 44;
const START_ANGLE = 0.4;
const HALF_STEPS = 256;
const STEP_ANGLE = Math.PI / HALF_STEPS;
const SAMPLE_MARGIN = RX * STEP_ANGLE;

function trackPoint(angle: number) {
  return { x: RX * Math.cos(angle), y: RY * Math.sin(angle) };
}

const trackSamples = Array.from({ length: 2 * HALF_STEPS + 1 }, (_, index) => trackPoint(index * STEP_ANGLE));

function trackArc(start: number, end: number) {
  if (end <= start) return '';
  const from = trackPoint(start);
  const to = trackPoint(end);
  return `M ${from.x.toFixed(3)} ${from.y.toFixed(3)} A ${RX} ${RY} 0 0 1 ${to.x.toFixed(3)} ${to.y.toFixed(3)} `;
}

function visibleTrack(clearances: number[], first: number) {
  const last = first + HALF_STEPS;
  let start = clearances[first] >= 0 ? first * STEP_ANGLE : null;
  let path = '';

  for (let index = first + 1; index <= last; index++) {
    const before = clearances[index - 1];
    const after = clearances[index];
    if ((before >= 0) === (after >= 0)) continue;

    // Interpolate the gap edge so it moves smoothly between samples.
    const edge = (index - 1 + before / (before - after)) * STEP_ANGLE;
    if (start === null) {
      start = edge;
    } else {
      path += trackArc(start, edge);
      start = null;
    }
  }

  return start === null ? path : path + trackArc(start, last * STEP_ANGLE);
}

function OrbitTrack({ front, pathRef }: { front: boolean; pathRef: Ref<SVGPathElement> }) {
  const gradientId = useId();

  return (
    <svg className={`hero-orbit-track hero-orbit-${front ? 'front' : 'back'}`} viewBox="0 0 400 180" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2={front ? RY : -RY}>
          <stop offset="0" stopColor="var(--accent-on-dark)" stopOpacity=".35" />
          <stop offset=".3" stopColor="var(--accent-on-dark)" stopOpacity={front ? .43 : .32} />
          <stop offset=".72" stopColor="var(--accent-on-dark)" stopOpacity={front ? .62 : .25} />
          <stop offset="1" stopColor="var(--accent-on-dark)" stopOpacity={front ? .68 : .23} />
        </linearGradient>
      </defs>
      <path
        ref={pathRef}
        transform={`translate(200 90) rotate(${TILT})`}
        stroke={`url(#${gradientId})`}
        strokeWidth="1.25"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function badgePose(index: number, offset: number) {
  const angle = TURN * index / orbitTools.length + offset;
  const { x, y } = trackPoint(angle);
  const depth = y / RY;
  const centerX = 200 + x * COS_TILT - y * SIN_TILT;
  const centerY = 90 + x * SIN_TILT + y * COS_TILT;
  const left = centerX / 400;
  const top = centerY / 400;
  const scale = 0.92 + depth * 0.08;

  return {
    x,
    y,
    scale,
    left,
    behind: depth < 0,
    transform: `translate3d(calc(var(--hero-orbit-width) * ${left}), calc(var(--hero-orbit-width) * ${top}), 0) translate(-50%, -50%) scale(${scale})`,
  };
}

export function ToolOrbit({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion();
  const orbit = useRef<HTMLDivElement>(null);
  const frontPath = useRef<SVGPathElement>(null);
  const backPath = useRef<SVGPathElement>(null);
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
    const front = frontPath.current;
    const back = backPath.current;
    if (!element || !element.parentElement || !front || !back) return;

    const scene = element.parentElement;
    const badges = Array.from(element.querySelectorAll<HTMLElement>('.hero-orbit-badge'));
    let frame = 0;
    let previousTime = 0;
    let visible = false;
    let coveredHalfWidth = 0;
    let badgeRadius = 0;
    let lineClearance = 0;
    let activatedBadge: HTMLButtonElement | null = null;

    const paint = () => {
      const gaps = badges.map((badge, index) => {
        const { x, y, scale, left, behind, transform } = badgePose(index, angle.current);
        badge.style.transform = transform;
        badge.toggleAttribute('data-behind', behind);
        badge.toggleAttribute('data-covered', behind && Math.abs(left - 0.5) < coveredHalfWidth);
        const radius = badgeRadius * scale + lineClearance;
        return { x, y, radiusSquared: radius * radius };
      });
      const clearances = trackSamples.map((point) => {
        let clearance = Infinity;
        for (const gap of gaps) {
          const dx = point.x - gap.x;
          const dy = point.y - gap.y;
          clearance = Math.min(clearance, dx * dx + dy * dy - gap.radiusSquared);
        }
        return clearance;
      });
      front.setAttribute('d', visibleTrack(clearances, 0));
      back.setAttribute('d', visibleTrack(clearances, HALF_STEPS));
    };
    const measure = () => {
      // Leave a rear badge clickable at the shoulders, but avoid invisible hits through the torso.
      const orbitWidth = Math.max(element.getBoundingClientRect().width, 1);
      const badgeWidth = badges[0]?.querySelector('button')?.offsetWidth ?? 0;
      badgeRadius = 200 * badgeWidth / orbitWidth;
      // Leave room for the rounded stroke cap and the distance between samples.
      lineClearance = 400 * 4 / orbitWidth + SAMPLE_MARGIN;
      coveredHalfWidth = 0.3 * scene.clientWidth / orbitWidth;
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
      <OrbitTrack front={false} pathRef={backPath} />
      {children}
      <OrbitTrack front pathRef={frontPath} />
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
