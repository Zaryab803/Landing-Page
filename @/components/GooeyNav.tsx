import React, { useRef, useEffect, useState, useLayoutEffect, useCallback } from 'react';

interface GooeyNavItem {
  label: string;
  href: string;
}

export interface GooeyNavProps {
  items: GooeyNavItem[];
  animationTime?: number;
  particleCount?: number;
  particleDistances?: [number, number];
  particleR?: number;
  timeVariance?: number;
  colors?: string[];
  initialActiveIndex?: number;
}

const defaultColors = [
  '#3b82f6',
  '#6366f1',
  '#8b5cf6',
  '#06b6d4',
  '#ec4899',
  '#3b82f6',
];

const noise = (n = 1) => n / 2 - Math.random() * n;

const getXY = (distance: number, pointIndex: number, totalPoints: number): [number, number] => {
  const angle = ((360 + noise(10)) / totalPoints) * pointIndex * (Math.PI / 180);
  return [distance * Math.cos(angle), distance * Math.sin(angle)];
};

const createParticle = (
  i: number,
  t: number,
  d: [number, number],
  r: number,
  particleCount: number,
  colors: string[]
) => {
  const rotate = noise(r / 10);
  return {
    start: getXY(d[0], particleCount - i, particleCount),
    end: getXY(d[1] + noise(12), particleCount - i, particleCount),
    time: t,
    scale: 0.8 + Math.random() * 0.5,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotate: rotate > 0 ? (rotate + r / 20) * 10 : (rotate - r / 20) * 10
  };
};

const GooeyNav: React.FC<GooeyNavProps> = ({
  items,
  animationTime = 500,
  particleCount = 14,
  particleDistances = [35, 65],
  particleR = 80,
  timeVariance = 200,
  colors = defaultColors,
  initialActiveIndex = 0
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLUListElement>(null);
  const particleLayerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(initialActiveIndex);
  const [pillStyle, setPillStyle] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    opacity: number;
  }>({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    opacity: 0
  });

  const updatePillPosition = useCallback((targetIndex = activeIndex) => {
    if (!navRef.current) return;
    const lis = navRef.current.querySelectorAll<HTMLLIElement>('li');
    const targetLi = lis[targetIndex];
    if (targetLi) {
      setPillStyle({
        left: targetLi.offsetLeft,
        top: targetLi.offsetTop,
        width: targetLi.offsetWidth,
        height: targetLi.offsetHeight,
        opacity: 1
      });
    }
  }, [activeIndex]);

  useLayoutEffect(() => {
    updatePillPosition();
  }, [updatePillPosition]);

  useEffect(() => {
    updatePillPosition();
    const timer = setTimeout(updatePillPosition, 50);
    const timer2 = setTimeout(updatePillPosition, 250);

    const handleResize = () => {
      updatePillPosition();
    };

    window.addEventListener('resize', handleResize);

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => updatePillPosition());
    }

    return () => {
      clearTimeout(timer);
      clearTimeout(timer2);
      window.removeEventListener('resize', handleResize);
    };
  }, [updatePillPosition]);

  const makeParticles = (element: HTMLElement) => {
    if (!particleLayerRef.current) return;
    const layer = particleLayerRef.current;
    const centerX = element.offsetLeft + element.offsetWidth / 2;
    const centerY = element.offsetTop + element.offsetHeight / 2;

    for (let i = 0; i < particleCount; i++) {
      const t = animationTime + noise(timeVariance);
      const p = createParticle(i, t, particleDistances, particleR, particleCount, colors);

      const particle = document.createElement('span');
      particle.className = 'gooey-particle';
      particle.style.setProperty('--center-x', `${centerX}px`);
      particle.style.setProperty('--center-y', `${centerY}px`);
      particle.style.setProperty('--start-x', `${p.start[0]}px`);
      particle.style.setProperty('--start-y', `${p.start[1]}px`);
      particle.style.setProperty('--end-x', `${p.end[0]}px`);
      particle.style.setProperty('--end-y', `${p.end[1]}px`);
      particle.style.setProperty('--time', `${p.time}ms`);
      particle.style.setProperty('--scale', `${p.scale}`);
      particle.style.setProperty('--color', p.color);
      particle.style.setProperty('--rotate', `${p.rotate}deg`);

      layer.appendChild(particle);

      setTimeout(() => {
        try {
          if (particle.parentNode === layer) {
            layer.removeChild(particle);
          }
        } catch {
          // ignore
        }
      }, t);
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, index: number) => {
    const liEl = e.currentTarget.parentElement;
    if (activeIndex === index) return;
    setActiveIndex(index);
    if (liEl) {
      updatePillPosition(index);
      makeParticles(liEl);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLAnchorElement>, index: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const liEl = e.currentTarget.parentElement;
      if (liEl) {
        handleClick({ currentTarget: e.currentTarget } as React.MouseEvent<HTMLAnchorElement>, index);
      }
    }
  };

  return (
    <>
      <style>
        {`
          .gooey-nav-pill {
            position: absolute;
            border-radius: 9999px;
            background: var(--color-nav-active-bg);
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08), 0 4px 16px -2px rgba(37, 99, 235, 0.2);
            pointer-events: none;
            z-index: 1;
            transition: left 0.35s cubic-bezier(0.25, 1, 0.5, 1), 
                        width 0.35s cubic-bezier(0.25, 1, 0.5, 1),
                        top 0.35s cubic-bezier(0.25, 1, 0.5, 1),
                        height 0.35s cubic-bezier(0.25, 1, 0.5, 1),
                        opacity 0.2s ease,
                        transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
          }
          :root[data-theme="dark"] .gooey-nav-pill {
            box-shadow: 0 0 20px -2px rgba(255, 255, 255, 0.3), 0 2px 10px rgba(0, 0, 0, 0.4);
          }
          .gooey-particle-layer {
            position: absolute;
            inset: 0;
            pointer-events: none;
            z-index: 2;
            overflow: visible;
          }
          .gooey-particle {
            position: absolute;
            top: var(--center-y);
            left: var(--center-x);
            width: 8px;
            height: 8px;
            border-radius: 9999px;
            background-color: var(--color);
            opacity: 0;
            pointer-events: none;
            animation: gooeyParticleAnim var(--time) cubic-bezier(0.25, 1, 0.5, 1) forwards;
          }
          @keyframes gooeyParticleAnim {
            0% {
              transform: translate(-50%, -50%) translate(var(--start-x), var(--start-y)) scale(calc(var(--scale) * 0.4));
              opacity: 0.9;
            }
            40% {
              opacity: 1;
              transform: translate(-50%, -50%) translate(var(--end-x), var(--end-y)) scale(var(--scale));
            }
            100% {
              transform: translate(-50%, -50%) translate(calc(var(--end-x) * 1.3), calc(var(--end-y) * 1.3)) scale(0);
              opacity: 0;
            }
          }
        `}
      </style>
      <div className="relative py-1" ref={containerRef}>
        <nav className="relative">
          {/* Active Sliding Pill */}
          <span
            className="gooey-nav-pill"
            style={{
              left: `${pillStyle.left}px`,
              top: `${pillStyle.top}px`,
              width: `${pillStyle.width}px`,
              height: `${pillStyle.height}px`,
              opacity: pillStyle.opacity
            }}
          />

          {/* Particles Burst Layer */}
          <div ref={particleLayerRef} className="gooey-particle-layer" />

          {/* Nav Items List */}
          <ul
            ref={navRef}
            className="flex items-center gap-1 list-none p-1 m-0 relative z-[3]"
          >
            {items.map((item, index) => {
              const isActive = activeIndex === index;
              return (
                <li
                  key={index}
                  className="relative rounded-full transition-colors duration-300 whitespace-nowrap"
                >
                  <a
                    href={item.href}
                    onClick={e => handleClick(e, index)}
                    onKeyDown={e => handleKeyDown(e, index)}
                    className={`
                      relative z-[3] outline-none py-2 px-4 inline-block rounded-full text-sm font-medium transition-colors duration-200 cursor-target select-none
                      ${
                        isActive
                          ? 'text-[var(--color-nav-active-text)] font-semibold'
                          : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
                      }
                    `}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </>
  );
};

export default GooeyNav;