import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [cursorMode, setCursorMode] = useState<'default' | 'interactive' | 'view'>('default');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-cursor="view"]')) {
        setCursorMode('view');
      } else if (target.closest('a, button, input, textarea, select')) {
        setCursorMode('interactive');
      } else {
        setCursorMode('default');
      }
    };

    const onLeave = () => setPos({ x: -100, y: -100 });

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] transition-[width,height,background-color,border-color] duration-150 ease-out"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
        width: cursorMode === 'view' ? '64px' : cursorMode === 'interactive' ? '36px' : '14px',
        height: cursorMode === 'view' ? '64px' : cursorMode === 'interactive' ? '36px' : '14px',
        borderRadius: '9999px',
        border:
          cursorMode === 'view'
            ? '1px solid #FF3B0A'
            : cursorMode === 'interactive'
            ? '1px solid rgba(255, 59, 10, 0.7)'
            : '1px solid rgba(244, 240, 237, 0.45)',
        backgroundColor:
          cursorMode === 'view'
            ? 'rgba(255, 59, 10, 0.92)'
            : cursorMode === 'interactive'
            ? 'rgba(255, 59, 10, 0.1)'
            : 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {cursorMode === 'view' && (
        <span className="text-[11px] font-semibold tracking-wide text-[#F4F0ED]">View</span>
      )}
    </div>
  );
};
