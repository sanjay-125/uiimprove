import React from 'react';
import type { Metadata } from 'next';
import { Container, Card, SectionHeading, buttonVariants } from '@ps/ui';
import { companyOverview, teamMembersData } from '@ps/content';
import { TransitionLink } from '@/features/experience/TransitionLink';
import {
  Target,
  Compass,
  ShieldCheck,
  HeartHandshake,
  Zap,
  Lock,
  Sparkles,
  Code2,
  ArrowRight,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'About PinnacleStride — Purpose, Vision & Engineering Values',
  description:
    'Learn about PinnacleStride: our mission, core engineering values, remote-first model, and founding team.',
};

export default function AboutPage() {
  const valueIcons = [HeartHandshake, Target, Compass, Zap, Lock];

  return (
    <div className="flex flex-col gap-16 sm:gap-20 py-10 sm:py-16 overflow-x-clip relative">
      {/* 1. HERO HEADER */}
      <section className="relative">
        <Container size="narrow">
          <div className="text-center space-y-3.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-primary/10 border border-primary/20 text-primary">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>About Us</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-text leading-[1.08]">
              Software Built With{' '}
              <span className="text-primary">Purpose &amp; Craft.</span>
            </h1>
            <p className="text-[15px] sm:text-lg text-text-muted max-w-lg mx-auto">
              A remote-first engineering startup building independent products and custom digital systems.
            </p>
          </div>
        </Container>
      </section>

      {/* 2. VISION & MISSION */}
      <section className="relative">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Card hoverEffect={false} className="p-6 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/25 text-primary flex items-center justify-center">
                <Code2 className="w-4 h-4" />
              </div>
              <h2 className="text-lg font-bold text-text">Who We Are</h2>
              <p className="text-sm text-text-muted leading-relaxed">
                Full-stack engineers focused on clean architecture, open standards, and zero lock-in.
              </p>
            </Card>

            <Card hoverEffect={false} className="p-6 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/25 text-primary flex items-center justify-center">
                <Compass className="w-4 h-4" />
              </div>
              <h2 className="text-lg font-bold text-text">Our Vision</h2>
              <p className="text-sm text-text-muted leading-relaxed line-clamp-3">
                {companyOverview.vision}
              </p>
            </Card>

            <Card hoverEffect={false} className="p-6 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-success/10 border border-success/25 text-success flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h2 className="text-lg font-bold text-text">Our Approach</h2>
              <p className="text-sm text-text-muted leading-relaxed">
                Honest scoping, clear milestones, and reliable software with zero hype.
              </p>
            </Card>
          </div>
        </Container>
      </section>

      {/* 3. CORE VALUES */}
      <section className="bg-bg-subtle/70 py-14 sm:py-16 border-y border-border relative">
        <Container>
          <SectionHeading
            eyebrow="Principles"
            title="Core Values"
            description="How we scope, build, and deliver every project."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {companyOverview.values.map((v, i) => {
              const Icon = valueIcons[i % valueIcons.length]!;
              return (
                <Card key={v.title} hoverEffect={false} className="p-5 sm:p-6 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/25 text-primary flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-mono text-text-subtle">0{i + 1}</span>
                  </div>
                  <h3 className="font-bold text-base text-text">{v.title}</h3>
                  <p className="text-sm text-text-muted leading-relaxed line-clamp-3">
                    {v.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 4. TEAM SECTION */}
      <section id="team" className="scroll-mt-24">
        <Container>
          <SectionHeading
            eyebrow="Team"
            title="Meet the Core Team"
            description="Four builders with direct ownership and shared accountability."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {teamMembersData.map((member) => (
              <Card key={member.fullName} className="flex flex-col justify-between p-5 sm:p-6">
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/30 text-primary flex items-center justify-center font-mono font-bold text-sm">
                    {member.fullName
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>

                  <div>
                    <h3 className="font-bold text-base text-text">{member.fullName}</h3>
                    <div className="text-xs font-mono text-primary mt-0.5">{member.roleTitle}</div>
                  </div>

                  <p className="text-sm text-text-muted leading-relaxed line-clamp-3">
                    {member.bio}
                  </p>
                </div>

                <div className="pt-3.5 mt-3.5 border-t border-border flex flex-wrap gap-1.5">
                  {member.interests.slice(0, 2).map((item) => (
                    <span
                      key={item}
                      className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-bg-subtle border border-border text-text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          <Card hoverEffect={false} className="mt-10 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-text">Ready to build together?</h3>
              <p className="text-sm text-text-muted">Explore our 5-stage process or send a project brief.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <TransitionLink
                href="/how-we-work"
                className={buttonVariants({ size: 'sm', variant: 'secondary' })}
              >
                <span>Our Process</span>
              </TransitionLink>
              <TransitionLink
                href="/contact"
                className={buttonVariants({ size: 'sm', variant: 'cosmic' })}
              >
                <span>Start a Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </TransitionLink>
            </div>
          </Card>
        </Container>
      </section>
    </div>
  );
}
