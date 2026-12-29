'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { siteConfig } from '@/config/site';
import PixelIcon from '@/components/pixel/PixelIcon';

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#cases', label: 'Case studies' },
  { href: '#process', label: 'Process' },
  { href: '#about', label: 'About' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header
        id="siteNav"
        className={`fixed top-0 left-0 right-0 z-[100] border-b transition-colors duration-300 ${
          scrolled
            ? 'border-[var(--line)] bg-[var(--bg)]'
            : 'border-transparent'
        }`}
      >
        <div className="container-px flex items-center justify-between h-[72px]">
          <a href="#top" aria-label="Home" className="flex items-center gap-2.5 font-display font-semibold text-[1.05rem] tracking-tight">
            <div className="relative w-[30px] h-[30px] overflow-hidden border" style={{ borderColor: 'var(--line-2)' }}>
              <Image src="/avatar-original.jpeg" alt="Cheikh Diouf" fill className="object-cover" sizes="30px" />
            </div>
            <span>mounirou<span style={{ color: 'var(--accent)' }}>.</span>dev</span>
          </a>

          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6 lg:gap-8">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="text-[.95rem] transition-colors hover:text-[var(--text)]" style={{ color: 'var(--text-2)' }}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 md:gap-4">
            <a href="#contact" className="btn btn-ghost hidden lg:inline-flex">Contact</a>
            <a href="#contact" className="btn btn-primary hidden lg:inline-flex">Hire me <span className="arrow">→</span></a>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobileMenu"
              className="md:hidden w-[42px] h-[42px] border grid place-items-center"
              style={{ borderColor: 'var(--line-2)', color: 'var(--text)' }}
            >
              <PixelIcon name={open ? 'close' : 'menu'} size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobileMenu"
        className={`fixed inset-0 z-[99] flex flex-col justify-center gap-6 px-8 transition-[transform,visibility] duration-300 md:hidden ${open ? 'visible translate-y-0' : 'invisible -translate-y-full'}`}
        style={{ background: 'var(--bg)' }}
      >
        {LINKS.concat([{ href: '#contact', label: 'Contact' }]).map((l) => (
          <a key={l.href} href={l.href} onClick={closeMenu} className="font-display text-[1.8rem] font-semibold" style={{ color: 'var(--text)' }}>
            {l.label}
          </a>
        ))}
        <div className="font-mono text-[.8rem] mt-6" style={{ color: 'var(--text-3)' }}>
          {siteConfig.links.email}, available for new projects
        </div>
      </div>
    </>
  );
}
