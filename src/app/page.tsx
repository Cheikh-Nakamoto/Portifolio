'use client';

import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import Room from '@/components/pixel/Room';
import SideCable from '@/components/pixel/SideCable';
import { Hero } from '@/components/sections/Hero';
import { Proof } from '@/components/sections/Proof';
import { About } from '@/components/sections/About';
import { Expertise } from '@/components/sections/Expertise';
import { Services } from '@/components/sections/Services';
import { CaseStudies } from '@/components/sections/CaseStudies';
import { Projects } from '@/components/sections/Projects';
import { Achievements } from '@/components/sections/Achievements';
import { Process } from '@/components/sections/Process';
import { Stack } from '@/components/sections/Stack';
import { Pricing } from '@/components/sections/Pricing';
import { FAQ } from '@/components/sections/FAQ';
import { CTA } from '@/components/sections/CTA';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)', color: 'var(--text)' }}>
      <Nav />
      <SideCable />
      <main>
        <Hero />
        <Proof />
        <Room name="api" label="API gateway">
          <Services />
        </Room>
        <Room name="security" label="Security">
          <Expertise />
        </Room>
        <Room name="database" label="Database">
          <CaseStudies />
        </Room>
        <Room name="deploy" label="Deployment">
          <Process />
        </Room>
        <Room name="workshop" label="Workshop">
          <About />
          <Projects />
          <Achievements />
        </Room>
        <Room name="store" label="Store">
          <Stack />
          <Pricing />
          <FAQ />
        </Room>
        <Room name="exit" label="Response">
          <CTA />
          <Contact />
        </Room>
      </main>
      <Footer />
    </div>
  );
}
