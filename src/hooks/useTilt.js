import { useRef, useCallback } from 'react';

export function useTilt() {
  const ref = useRef(null);
  const frameRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (!ref.current) return;
    if (frameRef.current) cancelAnimationFrame(frameRef.current);

    frameRef.current = requestAnimationFrame(() => {
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);

      ref.current.style.transform = `
        perspective(800px)
        rotateY(${dx * 10}deg)
        rotateX(${-dy * 10}deg)
        translateZ(8px)
      `;

      // Move inner glow layer
      const inner = ref.current.querySelector('.tilt-inner');
      if (inner) {
        inner.style.transform = `translate(${dx * 6}px, ${dy * 6}px)`;
      }
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) translateZ(0px)';
    const inner = ref.current.querySelector('.tilt-inner');
    if (inner) inner.style.transform = 'translate(0px, 0px)';
  }, []);

  return { ref, handleMouseMove, handleMouseLeave };
}
