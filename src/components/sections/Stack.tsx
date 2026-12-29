'use client';

import React from 'react';
import { Reveal } from '@/components/ui/Reveal';
import PixelIcon from '@/components/pixel/PixelIcon';
import type { StackIcon } from '@/components/pixel/icons';
import { siteConfig } from '@/config/site';

const CATEGORIES = [
  { title: 'Core backend', sub: 'what I’m hired for', names: ['Java 17', 'Spring Boot 3', 'Spring Cloud', 'Go', 'Gin', 'REST API', 'Microservices'] },
  { title: 'SaaS concerns', sub: 'isolation & security', names: ['Multi-tenancy', 'JWT & RBAC', 'Clean Architecture'] },
  { title: 'Data', sub: 'storage & caching', names: ['PostgreSQL', 'Redis'] },
  { title: 'Delivery', sub: 'ship & monitor', names: ['Docker', 'Jenkins', 'GitHub Actions', 'Linux', 'Prometheus', 'Grafana'] },
  { title: 'Front-end (when needed)', sub: 'to integrate your API', names: ['TypeScript', 'React', 'Next.js'] },
];

const ICONS: Record<string, StackIcon> = {
  'Java 17': 'java',
  'Spring Boot 3': 'leaf',
  'Spring Cloud': 'cloudLeaf',
  Go: 'gopher',
  Gin: 'glass',
  'REST API': 'arrows',
  Microservices: 'blocks',
  'Multi-tenancy': 'building',
  'JWT & RBAC': 'key',
  'Clean Architecture': 'rings',
  PostgreSQL: 'database',
  Redis: 'bolt',
  Docker: 'containers',
  Jenkins: 'bowtie',
  'GitHub Actions': 'play',
  Linux: 'penguin',
  Prometheus: 'flame',
  Grafana: 'chart',
  TypeScript: 'typescript',
  React: 'atom',
  'Next.js': 'page',
};

export function Stack() {
  const allNames = new Set(siteConfig.skills.map((s) => s.name));

  return (
    <section id="stack" className="py-20 md:py-24">
      <div className="container-px">
        <Reveal className="max-w-[760px] mb-16">
          <span className="eyebrow">Tech stack</span>
          <h2 className="display text-[clamp(2rem,4vw,3.1rem)] mt-4">Tools I use every week</h2>
        </Reveal>
        <Reveal>
          {CATEGORIES.map((cat) => (
            <div key={cat.title} className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4 md:gap-8 py-8 border-t" style={{ borderColor: 'var(--line)' }}>
              <div>
                <h3 className="font-display font-semibold text-[1.05rem]">{cat.title}</h3>
                <div className="font-mono text-[.78rem] mt-1" style={{ color: 'var(--text-3)' }}>{cat.sub}</div>
              </div>
              <div className="flex flex-wrap content-start gap-2.5">
                {cat.names.filter((n) => allNames.has(n)).map((n) => (
                  <span key={n} className="chip"><PixelIcon name={ICONS[n]} size={20} />{n}</span>
                ))}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
