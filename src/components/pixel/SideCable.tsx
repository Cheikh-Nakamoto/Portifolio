'use client';

import React, { useEffect, useRef } from 'react';

const ROOMS = 7;

/** Decorative: on wide screens, the visitor's request runs down a cable from room to room. */
export default function SideCable() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cable = ref.current;
    if (!cable) return;
    let queued = 0;
    const update = () => {
      queued = 0;
      const middle = window.innerHeight / 2;
      const boxes = Array.from(document.querySelectorAll('.room'), (el) => el.getBoundingClientRect());
      if (!boxes.length) return;
      const current = boxes.findIndex((box) => box.bottom > middle);
      const room = current === -1 ? boxes.length - 1 : current;
      const inside = Math.min(1, Math.max(0, (middle - boxes[room].top) / boxes[room].height));
      cable.style.setProperty('--at', String((room + inside) / boxes.length));
      cable.toggleAttribute('data-on', boxes[0].top < window.innerHeight * 0.6);
      cable.querySelectorAll('i').forEach((node, i) => node.toggleAttribute('data-on', boxes[i]?.top < middle));
    };
    const queue = () => { queued = queued || window.requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      window.cancelAnimationFrame(queued);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);

  return (
    <div ref={ref} className="side-cable" aria-hidden="true">
      {Array.from({ length: ROOMS }, (_, i) => <i key={i} style={{ top: `${(i / ROOMS) * 100}%` }} />)}
      <b />
    </div>
  );
}
