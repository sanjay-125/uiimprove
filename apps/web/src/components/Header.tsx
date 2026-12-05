'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo, buttonVariants, cn } from '@ps/ui';
import { TransitionLink } from '@/features/experience/TransitionLink';
import { ThemeToggle } from '@/features/theme/ThemeToggle';
import { ChevronDown, Menu, X, ArrowRight, Layers, Cpu, Sparkles, Globe, Cloud, Lock } from 'lucide-react';

const serviceLinks = [
  {
    href: '/services/websites-business-solutions',
    title: 'Websites & Solutions',
    desc: 'High-conversion marketing engines & portals',
    icon: Globe,
  },
  {
    href: '/services/full-stack-development',
    title: 'Full-Stack Applications',
    desc: 'Type-safe modular web apps & operations backoffices',
    icon: Layers,
  },
  {
    href: '/services/ai-machine-learning',
    title: 'AI & Machine Learning',
    desc: 'Operational predictive models & inference pipelines',
    icon: Cpu,
  },
  {
    href: '/services/genai-agentic-ai',
    title: 'Generative AI & Agentic AI',
    desc: 'Grounded RAG assistants & autonomous agent workflows',
    icon: Sparkles,
  },
  {
    href: '/services/cloud-deployment-integrations',
    title: 'Cloud & Infrastructure',
    desc: 'Container topology, automatic TLS & telemetry',
    icon: Cloud,
  },
];

export const Header: React.FC = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
      if (
        (e.altKey && e.key.toLowerCase() === 'a') ||
        (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a')
      ) {
        e.preventDefault();
        window.location.href = '/admin';
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { href: '/products', label: 'Products' },
    { href: '/projects', label: 'Projects' },
    { href: '/about', label: 'About' },
    { href: '/how-we-work', label: 'Process' },
  ];

  const isServicesActive = pathname.startsWith('/services');

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full pt-[env(safe-area-inset-top)] backdrop-blur-md border-b transition-all duration-200',
        scrolled
          ? 'bg-bg/95 border-border shadow-sm'
          : 'bg-bg/85 border-border/75'
      )}
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <TransitionLink
          href="/"
          aria-label="PinnacleStride Home"
          className="focus-visible:ring-1 rounded-md shrink-0"
        >
          <Logo size="sm" />
        </TransitionLink>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main Navigation">
          {/* Services Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={cn(
                'relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors',
                isServicesActive
                  ? 'text-text bg-surface-hover/90 font-semibold'
                  : 'text-text-muted hover:text-text hover:bg-surface-hover/60'
              )}
            >
              <span>Services</span>
              <ChevronDown
                className={cn('w-3.5 h-3.5 transition-transform duration-150 opacity-65', servicesOpen && 'rotate-180')}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div className="absolute top-full left-0 pt-2 w-[320px]">
                <div className="p-2 bg-surface/95 backdrop-blur-xl rounded-2xl border border-border shadow-lg animate-panel-in">
                  <div className="flex items-center justify-between px-2.5 py-1.5 mb-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-text-subtle">
                      Engineering Capabilities
                    </span>
                    <span className="text-[10px] font-mono text-primary">5 Core</span>
                  </div>
                  <div className="space-y-0.5">
                    {serviceLinks.map((item) => {
                      const Icon = item.icon;
                      const itemActive = pathname === item.href;
                      return (
                        <TransitionLink
                          key={item.href}
                          href={item.href}
                          className={cn(
                            'flex items-start gap-3 p-2.5 rounded-xl transition-colors group',
                            itemActive ? 'bg-primary/10' : 'hover:bg-surface-hover'
                          )}
                        >
                          <div
                            className={cn(
                              'p-1.5 rounded-lg border shrink-0 mt-0.5 transition-colors',
                              itemActive
                                ? 'bg-primary/15 border-primary/30 text-primary'
                                : 'bg-bg-subtle border-border text-text-muted group-hover:text-primary group-hover:border-primary/35'
                            )}
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div
                              className={cn(
                                'text-[13px] font-medium transition-colors',
                                itemActive ? 'text-primary font-semibold' : 'text-text group-hover:text-primary'
                              )}
                            >
                              {item.title}
                            </div>
                            <div className="text-[11px] text-text-subtle line-clamp-1 mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </TransitionLink>
                      );
                    })}
                  </div>
                  <div className="mt-1.5 pt-2 border-t border-border/70 px-1.5 flex items-center justify-between gap-2">
                    <TransitionLink
                      href="/services"
                      className="text-xs font-medium text-text-muted hover:text-text flex items-center gap-1.5 py-1.5 px-2 rounded-lg hover:bg-surface-hover transition-colors w-full justify-between"
                    >
                      <span>View all services overview</span>
                      <ArrowRight className="w-3.5 h-3.5 text-primary" />
                    </TransitionLink>
                  </div>
                </div>
              </div>
            )}
          </div>

          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(`${link.href}/`));
            return (
              <TransitionLink
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'relative px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors',
                  isActive
                    ? 'text-text bg-surface-hover/90 font-semibold'
                    : 'text-text-muted hover:text-text hover:bg-surface-hover/60'
                )}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                )}
              </TransitionLink>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <ThemeToggle className="lg:min-w-0 lg:min-h-0 lg:h-9 lg:w-9 lg:px-0" />
          <Link
            href="/admin"
            title="Employee & Admin Portal (Alt+A)"
            aria-label="Staff and Admin Portal"
            className="min-w-[44px] min-h-[44px] lg:min-w-0 lg:min-h-0 lg:w-9 lg:h-9 rounded-md hover:bg-surface-hover text-text-subtle hover:text-text border border-border-control bg-surface/80 transition-colors flex items-center justify-center"
          >
            <Lock className="w-3.5 h-3.5" />
          </Link>
          <div className="h-4 w-px bg-border mx-0.5" />
          <TransitionLink
            href="/contact"
            className={buttonVariants({ size: 'sm', variant: 'cosmic' })}
          >
            <span>Start a Project</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </TransitionLink>
        </div>

        {/* Mobile Actions */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={mobileMenuOpen}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md text-text-muted hover:text-text hover:bg-surface-hover border border-border-control bg-surface/80 touch-manipulation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-border bg-surface/95 backdrop-blur-xl px-5 py-5 space-y-4 animate-panel-in max-h-[calc(100svh-4rem)] overflow-y-auto">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            <div className="text-[11px] font-mono uppercase tracking-wider text-text-subtle pb-1.5 px-2">
              Navigation
            </div>
            <TransitionLink
              href="/services"
              className={cn(
                'min-h-[44px] flex items-center justify-between px-2.5 rounded-lg text-sm font-medium transition-colors',
                pathname === '/services' ? 'bg-primary/10 text-primary' : 'text-text hover:bg-surface-hover'
              )}
            >
              <span>Services Overview</span>
              <ArrowRight className="w-3.5 h-3.5 opacity-60" />
            </TransitionLink>
            <div className="pl-3 flex flex-col gap-0.5 border-l border-border ml-2.5 my-1">
              {serviceLinks.map((s) => (
                <TransitionLink
                  key={s.href}
                  href={s.href}
                  className={cn(
                    'min-h-[44px] flex items-center px-2.5 rounded-lg text-sm transition-colors',
                    pathname === s.href ? 'text-primary font-medium' : 'text-text-muted hover:text-text'
                  )}
                >
                  {s.title}
                </TransitionLink>
              ))}
            </div>

            {navLinks.map((link) => (
              <TransitionLink
                key={link.href}
                href={link.href}
                className={cn(
                  'min-h-[44px] flex items-center px-2.5 rounded-lg text-sm font-medium transition-colors',
                  pathname === link.href ? 'bg-primary/10 text-primary' : 'text-text hover:bg-surface-hover'
                )}
              >
                {link.label}
              </TransitionLink>
            ))}
          </nav>

          <div className="pt-3 border-t border-border flex flex-col gap-3">
            <TransitionLink
              href="/contact"
              className={buttonVariants({ size: 'md', variant: 'cosmic', className: 'w-full' })}
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </TransitionLink>
            <div className="flex items-center justify-between text-xs text-text-subtle pt-1 font-mono px-1">
              <a href="mailto:hello@pinnaclestride.com" className="hover:text-text transition-colors">
                hello@pinnaclestride.com
              </a>
              <Link href="/admin" className="hover:text-text flex items-center gap-1.5 py-1 px-2 rounded-md border border-border bg-bg-subtle/60">
                <Lock className="w-3 h-3" />
                <span>Staff Portal</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
