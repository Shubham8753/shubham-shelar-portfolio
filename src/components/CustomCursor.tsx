import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  const [hover, setHover] = useState(false);
  const enabled = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  useEffect(() => {
    if (!enabled) return;
    document.body.classList.add('has-cursor');
    gsap.set([dot.current, ring.current], { xPercent: -50, yPercent: -50 });
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.05 });
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.05 });
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.35, ease: 'power3' });
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.35, ease: 'power3' });
    const move = (e: MouseEvent) => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const tagged = t.closest<HTMLElement>('[data-cursor]');
      setLabel(tagged?.dataset.cursor?.toUpperCase() ?? '');
      setHover(!!t.closest('a,button,input,select,textarea'));
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
      document.body.classList.remove('has-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;
  const size = label ? 'h-20 w-20 bg-stone-950 text-stone-50' : hover ? 'h-14 w-14 border border-stone-950' : 'h-8 w-8 border border-stone-950/50';
  return (
    <>
      <div ref={dot} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[101] h-1.5 w-1.5 rounded-full bg-stone-950" />
      <div ref={ring} aria-hidden="true" className={`pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full text-[10px] tracking-[0.2em] transition-[width,height,background] duration-300 ${size}`}>
        {label}
      </div>
    </>
  );
}
