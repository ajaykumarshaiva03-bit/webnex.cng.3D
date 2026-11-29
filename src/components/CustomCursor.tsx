import { useEffect, useState } from 'react';

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reduced) return;

    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('a, button, input, select, textarea, [role="button"]')
      );
      setActive(isInteractive);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        transform: `translate3d(${pos.x - (active ? 18 : 10)}px, ${
          pos.y - (active ? 18 : 10)
        }px, 0)`,
        width: active ? 36 : 20,
        height: active ? 36 : 20,
      }}
      className={`pointer-events-none fixed left-0 top-0 z-50 hidden rounded-full border transition-[width,height,background-color,border-color] duration-150 lg:block ${
        active
          ? 'border-[#2563EB] bg-[#DBEAFE]/60'
          : 'border-[#172554]/25 bg-transparent'
      }`}
    />
  );
}
