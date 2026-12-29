'use client';

import React from 'react';
import { Reveal } from '@/components/ui/Reveal';
import PixelIcon from '@/components/pixel/PixelIcon';

const ITEMS = [
  {
    icon: 'tenants' as const,
    title: 'Isolation by design',
    desc: 'The tenant is resolved once per request, from the JWT and never from a URL parameter the user can change, and every query is scoped to it. One customer can’t read another’s data, even by accident.',
    tags: ['Tenant middleware', 'tenant_id on every table', 'Scoped repositories'],
  },
  {
    icon: 'roles' as const,
    title: 'Roles inside each tenant',
    desc: 'Real SaaS customers have admins, managers and members. I model roles and hierarchies explicitly so permissions stay correct as organisations grow.',
    tags: ['RBAC', 'Hierarchical tenants', 'JWT & 2FA', 'Audit trail'],
  },
  {
    icon: 'growth' as const,
    title: 'Fast as you grow',
    desc: 'Indexes that include the tenant, Redis for hot reads, and automated tests in CI so new features don’t break existing customers.',
    tags: ['PostgreSQL', 'Redis', 'Automated tests', 'Docker & CI/CD'],
  },
];

export function Expertise() {
  return (
    <section id="approach" className="py-20 md:py-24">
      <div className="container-px">
        <Reveal className="max-w-[760px] mb-16">
          <span className="eyebrow">How I keep tenants isolated</span>
          <h2 className="headline text-[clamp(1.8rem,3.4vw,2.7rem)] mt-4">
            Multi-tenancy is easy to start and hard to get right.
          </h2>
          <p className="text-[clamp(1.05rem,1.7vw,1.32rem)] mt-4" style={{ color: 'var(--text-2)' }}>
            Most data leaks in SaaS come from one forgotten filter. Here is how I make that mistake impossible.
          </p>
        </Reveal>
        <Reveal>
          {ITEMS.map((item, i) => (
            <div
              key={item.title}
              className={`px-hover grid grid-cols-1 md:grid-cols-[48px_1fr] lg:grid-cols-[64px_1fr_1.1fr] gap-5 lg:gap-8 items-start py-8 border-t ${i === ITEMS.length - 1 ? 'border-b' : ''}`}
              style={{ borderColor: 'var(--line)' }}
            >
              <PixelIcon name={item.icon} size={48} />
              <div className="md:col-start-2 lg:col-start-2">
                <h3 className="font-semibold text-[1.32rem] tracking-tight">{item.title}</h3>
              </div>
              <div className="md:col-span-2 md:col-start-2 lg:col-span-1 lg:col-start-3">
                <p className="mb-4" style={{ color: 'var(--text-2)' }}>{item.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
