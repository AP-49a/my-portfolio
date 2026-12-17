import { motion, useDragControls } from 'framer-motion';
import { ArrowUpRight, Grid2X2, Grip, Layers2, RotateCcw } from 'lucide-react';
import { useRef, useState } from 'react';
import type { RefObject } from 'react';
import { designCategories, designWorks } from '../../data/designs';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion';
import type { DesignCategory, DesignWork } from '../../types';
import { Lightbox } from './Lightbox';

const arrangements = [
  { left: '5%', top: '16%', width: '27%', rotate: -5 },
  { left: '28%', top: '5%', width: '25%', rotate: 4 },
  { left: '51%', top: '24%', width: '26%', rotate: -4 },
  { left: '71%', top: '8%', width: '24%', rotate: 5 },
];
const compactArrangements = [
  { left: '4%', top: '5%', width: '53%', rotate: -4 },
  { left: '44%', top: '10%', width: '52%', rotate: 4 },
  { left: '6%', top: '47%', width: '54%', rotate: -3 },
  { left: '44%', top: '61%', width: '51%', rotate: 4 },
];
const categories = designCategories.filter((category) => category === 'All' || designWorks.some((work) => work.category === category));

function Artwork({ work, index, count, arranged, compact, dragFromHandle, wall, z, raise, open }: {
  work: DesignWork;
  index: number;
  count: number;
  arranged: boolean;
  compact: boolean;
  dragFromHandle: boolean;
  wall: RefObject<HTMLDivElement | null>;
  z: number;
  raise: () => void;
  open: () => void;
}) {
  const moved = useRef(false);
  const dragControls = useDragControls();
  const reduced = usePrefersReducedMotion();
  const wideLayout = count === 1
    ? { left: '36%', top: '7%', width: '28%', rotate: -3 }
    : count === 2
      ? { left: index === 0 ? '22%' : '48%', top: index === 0 ? '11%' : '8%', width: '30%', rotate: index === 0 ? -5 : 4 }
      : arrangements[index % arrangements.length];
  const compactLayout = count === 1
    ? { left: '18%', top: '7%', width: '64%', rotate: -3 }
    : compactArrangements[index % compactArrangements.length];
  const layout = compact ? compactLayout : wideLayout;

  return (
    <motion.figure
      className="studio-artwork"
      style={arranged ? { ...layout, zIndex: z } : undefined}
      drag={arranged}
      dragControls={dragControls}
      dragListener={!dragFromHandle}
      dragConstraints={wall}
      dragElastic={0.06}
      dragMomentum={!reduced && !dragFromHandle}
      dragTransition={{ power: 0.18, timeConstant: 220, bounceStiffness: 350, bounceDamping: 35 }}
      onPointerDown={() => { moved.current = false; }}
      onDragStart={() => { moved.current = true; raise(); }}
      onFocus={raise}
    >
      <button
        type="button"
        className="studio-artwork-open"
        data-cursor={arranged && !dragFromHandle ? 'DRAG' : 'OPEN'}
        aria-label={`Open ${work.title}`}
        onClick={(event) => { if (!moved.current || event.detail === 0) open(); }}
      >
        <img src={work.image} alt={work.alt} width={work.width} height={work.height} loading="lazy" decoding="async" draggable={false} />
        <span className="studio-artwork-expand" aria-hidden="true"><ArrowUpRight size={16} /></span>
      </button>
      {arranged && dragFromHandle && (
        <span className="studio-artwork-grip" aria-hidden="true" data-cursor="DRAG" onPointerDown={(event) => dragControls.start(event)}>
          <Grip size={20} />
        </span>
      )}
      <figcaption>
        <span>{work.title}</span>
        <small className="studio-mono">{work.category}</small>
      </figcaption>
    </motion.figure>
  );
}

export function DesignGallery() {
  const [category, setCategory] = useState<DesignCategory>('All');
  const [mode, setMode] = useState<'wall' | 'grid' | null>(null);
  const [version, setVersion] = useState(0);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [layers, setLayers] = useState<Record<string, number>>({});
  const wall = useRef<HTMLDivElement>(null);
  const pointerDesktop = useMediaQuery('(min-width: 960px) and (pointer: fine)');
  const compact = useMediaQuery('(max-width: 959px)');
  const reduced = usePrefersReducedMotion();
  const arranged = mode === 'wall' || (mode === null && pointerDesktop);
  const items = designWorks.filter((work) => category === 'All' || category === work.category);

  const reset = () => {
    setLayers({});
    setVersion((current) => current + 1);
  };

  return (
    <div>
      <div className="studio-gallery-toolbar studio-mono">
        <div aria-label="Design work categories" role="group" className="studio-gallery-filters">
          {categories.map((item) => (
            <button key={item} type="button" aria-pressed={category === item} onClick={() => {
              setCategory(item);
              reset();
            }}>{item}</button>
          ))}
        </div>
        <div className="studio-gallery-modes" role="group" aria-label="Gallery layout">
          <button type="button" aria-pressed={arranged} onClick={() => setMode('wall')}><Layers2 size={14} /> Freeform</button>
          <button type="button" aria-pressed={!arranged} onClick={() => setMode('grid')}><Grid2X2 size={14} /> Grid</button>
          {arranged && <button type="button" onClick={reset}><RotateCcw size={14} /> Reset layout</button>}
        </div>
      </div>
      {arranged && (
        <p className="studio-gallery-hint studio-mono">
          {pointerDesktop ? 'Drag to arrange · Click to open' : 'Drag the grips to arrange · Tap artwork to open'}
        </p>
      )}
      <motion.div
        ref={wall}
        key={`${version}-${arranged}-${compact}`}
        className={arranged ? 'studio-gallery-wall' : 'studio-gallery-grid'}
        data-compact={compact}
        data-grips={!pointerDesktop}
        data-filtered={items.length < 3}
        initial={reduced ? false : { opacity: 0.45 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduced ? 0 : 0.38 }}
      >
        {items.map((work, index) => (
          <Artwork key={work.id} work={work} index={index} count={items.length} wall={wall} arranged={arranged}
            compact={compact}
            dragFromHandle={!pointerDesktop}
            z={layers[work.id] ?? index + 1}
            raise={() => { if (arranged) setLayers((current) => ({
              ...current, [work.id]: Math.max(items.length, ...Object.values(current)) + 1,
            })); }}
            open={() => setActiveIndex(index)}
          />
        ))}
      </motion.div>
      <Lightbox
        items={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onPrev={() => setActiveIndex((index) => index === null ? null : (index - 1 + items.length) % items.length)}
        onNext={() => setActiveIndex((index) => index === null ? null : (index + 1) % items.length)}
      />
    </div>
  );
}
