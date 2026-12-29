'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Reveal } from '@/components/ui/Reveal';
import PixelCanvas from '@/components/pixel/PixelCanvas';
import { JOURNEY_STEPS, dissolve, drawJourney, type Ctx } from '@/components/pixel/scene';
import { siteConfig } from '@/config/site';

const STATS = [
  { num: '3+ yrs', lbl: 'building backends & APIs' },
  { num: '30+', lbl: 'projects shipped, mostly backend' },
  { num: 'GMT', lbl: 'full Europe overlap, US mornings' },
];

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

// Must match the media query in globals.css (.intro-pin / .intro-sticky / .intro-scene / .journey-strip).
const INTRO_QUERY = '(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)';

const k = { color: 'var(--accent)' };
const s = { color: 'var(--code-str)' };
const c = { color: 'var(--text-3)' };

const sceneScale = (width: number, height: number) => Math.max(3, Math.round(Math.min(width / 320, height / 170)));
const stripScale = (width: number) => (width >= 768 ? 3 : 2);

/** The same trip, playing by itself, for screens without the pinned intro. */
const drawLoop = (ctx: Ctx, width: number, height: number, t: number) => drawJourney(ctx, width, height, (t % 12) / 12, t);

// Share of the pinned scroll the trip takes; the picture then dissolves into the page.
const TRIP = 0.86;

const CAPTIONS = [
  'Your customer sends a request.',
  'The API reads the tenant from the token.',
  'It opens one database: theirs.',
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(INTRO_QUERY, () => {
      const nav = document.getElementById('siteNav');
      const follow = (self: ScrollTrigger) => {
        progress.current = self.progress;
        const trip = self.progress / TRIP;
        setStep(JOURNEY_STEPS.filter((start) => trip >= start).length - 1);
        root.current?.toggleAttribute('data-leaving', self.progress > TRIP);
        root.current?.toggleAttribute('data-arrived', self.progress > 0.93);
        if (nav) gsap.set(nav, { autoAlpha: gsap.utils.clamp(0, 1, (self.progress - TRIP) / 0.1) });
      };
      const trigger = ScrollTrigger.create({
        trigger: root.current, start: 'top top', end: 'bottom bottom', onUpdate: follow, onRefresh: follow,
      });
      follow(trigger);
      return () => {
        trigger.kill();
        if (nav) gsap.set(nav, { clearProps: 'opacity,visibility' });
      };
    });
    return () => mm.revert();
  }, []);

  const drawIntro = useCallback((ctx: Ctx, width: number, height: number, t: number) => {
    drawJourney(ctx, width, height, Math.min(1, progress.current / TRIP), t);
    dissolve(ctx, width, height, (progress.current - TRIP) / 0.1);
  }, []);

  const arrive = () => {
    const el = root.current;
    if (el) window.scrollTo({ top: el.offsetTop + el.offsetHeight - window.innerHeight, behavior: 'instant' });
  };
  // Tabbing into the page while the scene still covers it would focus something invisible.
  const onContentFocus = () => {
    if (window.matchMedia(INTRO_QUERY).matches && progress.current < 0.95) arrive();
  };

  return (
    <section id="top" ref={root} className="intro-pin relative">
      {/* No-JS fallback: no scene, no pin. */}
      <noscript>
        <style>{`.intro-scene,.journey-strip{display:none!important}.intro-pin{height:auto!important}.intro-sticky{position:static!important;height:auto!important;padding:148px 0 96px!important}`}</style>
      </noscript>
      <div className="intro-sticky">
      <div className="intro-scene">
        <div aria-hidden="true">
          <div className="absolute inset-0"><PixelCanvas draw={drawIntro} scale={sceneScale} frameMs={33} /></div>
          {CAPTIONS.map((line, i) => (
            <p key={line} className="intro-caption" data-on={i === step || undefined}>{line}</p>
          ))}
          <p className="intro-hint">Scroll to follow it</p>
        </div>
        <button type="button" onClick={arrive} className="btn btn-ghost intro-skip">Skip intro</button>
      </div>
      <div id="heroContent" onFocus={onContentFocus} className="container-px w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_.85fr] gap-12 lg:gap-20 items-center">
          <div>
            <span
              className="inline-flex items-center gap-2.5 font-mono text-[.8rem] rounded-full border px-3.5 py-[7px] mb-6"
              style={{ color: 'var(--text-2)', borderColor: 'var(--line-2)' }}
            >
              <span className="pulse-dot" /> Available for new projects, GMT
            </span>
            <h1 className="headline text-[clamp(2.1rem,4.8vw,3.7rem)] mb-6">
              Java &amp; Go Backend Developer{' '}
              <span style={{ color: 'var(--text-3)' }}>|</span>{' '}
              <em className="not-italic whitespace-nowrap" style={{ color: 'var(--accent)' }}>Multi-Tenant</em>{' '}<em className="not-italic" style={{ color: 'var(--accent)' }}>SaaS APIs</em>{' '}
              <span style={{ color: 'var(--text-3)' }}>|</span> Spring Boot
            </h1>
            <p className="text-[clamp(1.05rem,1.7vw,1.32rem)] hero-lead leading-relaxed max-w-[560px] mb-12" style={{ color: 'var(--text-2)' }}>
              Building a SaaS? Your backend must keep each customer&apos;s data isolated, secure and fast as you grow.
              I build multi-tenant backends and APIs in Java (Spring Boot) and Go that do exactly that.
            </p>
            <div className="flex flex-wrap gap-4 items-center">
              <a href="#contact" className="btn btn-primary">Hire me <span className="arrow">→</span></a>
              <a href="#cases" className="btn btn-ghost">See case studies</a>
              <a href={siteConfig.links.upwork} target="_blank" rel="noopener noreferrer" className="text-[.95rem] underline underline-offset-4" style={{ color: 'var(--text-2)' }}>View my Upwork profile ↗</a>
            </div>
            <div className="hero-stats grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-6 mt-12">
              {STATS.map((st) => (
                <div key={st.lbl}>
                  <div className="font-display font-semibold text-[2.1rem] tracking-tight leading-none">{st.num}</div>
                  <div className="text-[.88rem] mt-1.5" style={{ color: 'var(--text-2)' }}>{st.lbl}</div>
                </div>
              ))}
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="border overflow-hidden" style={{ background: 'var(--bg-2)', borderColor: 'var(--line)', boxShadow: 'var(--shadow)' }}>
              <div className="flex items-center gap-2 px-4 py-3.5 border-b" style={{ borderColor: 'var(--line)', background: 'var(--bg-3)' }}>
                <span className="w-[11px] h-[11px] rounded-full" style={{ background: 'var(--line-2)' }} />
                <span className="w-[11px] h-[11px] rounded-full" style={{ background: 'var(--line-2)' }} />
                <span className="w-[11px] h-[11px] rounded-full" style={{ background: 'var(--line-2)' }} />
                <span className="ml-2 font-mono text-[.78rem]" style={{ color: 'var(--text-3)' }}>middleware/tenant.go</span>
              </div>
              <div className="p-5 font-mono text-[.8rem] leading-[1.85] overflow-x-auto" style={{ color: 'var(--text-2)' }}>
                <div><span style={c}>{'// Every request is scoped to one tenant.'}</span></div>
                <div><span style={k}>func</span> TenantScope() gin.HandlerFunc {'{'}</div>
                <div>&nbsp;&nbsp;<span style={k}>return func</span>(c *gin.Context) {'{'}</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;claims := auth.FromJWT(c)</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;<span style={k}>if</span> claims.TenantID == <span style={s}>&quot;&quot;</span> {'{'}</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;c.AbortWithStatus(<span style={s}>403</span>)</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={k}>return</span></div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;{'}'}</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;c.Set(<span style={s}>&quot;tenant&quot;</span>, claims.TenantID)</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;c.Next()</div>
                <div>&nbsp;&nbsp;{'}'}</div>
                <div>{'}'}</div>
                <div>&nbsp;</div>
                <div><span style={c}>{'// → no query runs without a tenant_id'}</span></div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="journey-strip">
        <PixelCanvas draw={drawLoop} rows={120} scale={stripScale} />
      </div>
      </div>
    </section>
  );
}
