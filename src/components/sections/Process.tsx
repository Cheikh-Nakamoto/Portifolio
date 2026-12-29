'use client';

import React from 'react';
import { Reveal } from '@/components/ui/Reveal';
import PixelIcon from '@/components/pixel/PixelIcon';

const STEPS = [
  { n: '01', icon: 'chat' as const, title: 'You tell me what you’re building', text: 'A short message or a 30-minute call. Within 24 hours I tell you honestly whether I’m the right fit.' },
  { n: '02', icon: 'plan' as const, title: 'Tight scope', text: 'A written plan: tenant model, endpoints, milestones and a fixed or hourly estimate. No surprises later.' },
  { n: '03', icon: 'build' as const, title: 'Build in the open', text: 'Repository access from day one, short async updates, and a demo at every milestone.' },
  { n: '04', icon: 'handover' as const, title: 'Handover', text: 'Deployed, documented and tested, so your team (or the next developer) can take it from there.' },
];

export function Process() {
  return (
    <section id="process" className="py-20 md:py-24">
      <div className="container-px">
        <Reveal className="max-w-[760px] mb-16">
          <span className="eyebrow">Working with me</span>
          <h2 className="headline text-[clamp(1.8rem,3.4vw,2.7rem)] mt-4">Async-first, documented, no surprises</h2>
        </Reveal>
        <Reveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5">
          {STEPS.map((s) => (
            <div key={s.n} className="px-hover pt-6 border-t-2" style={{ borderColor: 'var(--line-2)' }}>
              <div className="flex items-center justify-between mb-5">
                <PixelIcon name={s.icon} size={48} />
                <span className="font-mono text-[.8rem]" style={{ color: 'var(--text-3)' }}>{s.n}</span>
              </div>
              <h3 className="font-semibold text-[1.12rem] mb-2">{s.title}</h3>
              <p className="text-[.92rem]" style={{ color: 'var(--text-2)' }}>{s.text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
