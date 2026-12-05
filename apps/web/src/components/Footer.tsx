import React from 'react';
import Link from 'next/link';
import { Logo } from '@ps/ui';
import { TransitionLink } from '@/features/experience/TransitionLink';
import { Github, Linkedin, Mail, MapPin, Lock, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 w-full bg-bg-subtle/90 border-t border-border pt-14 pb-[max(2.5rem,env(safe-area-inset-bottom))] transition-colors text-sm text-text-muted">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-border/80">
          {/* Brand & Systems Column */}
          <div className="lg:col-span-5 space-y-4">
            <TransitionLink href="/" aria-label="PinnacleStride" className="inline-block">
              <Logo size="sm" />
            </TransitionLink>
            <p className="text-sm text-text-muted max-w-sm leading-relaxed">
              A product-building technology startup delivering custom digital solutions. Engineered with strict type safety, open standards, and measurable real-world outcomes.
            </p>

            {/* Open-Source Commitment Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-xs font-mono text-text-subtle shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span>Open Standards · 100% Code Ownership</span>
            </div>

            <div className="space-y-1.5 pt-1 text-xs text-text-subtle">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 shrink-0 text-primary/80" />
                <span>Remote-First · Operating in IST (UTC+5:30)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 shrink-0 text-primary/80" />
                <a
                  href="mailto:hello@pinnaclestride.com"
                  className="hover:text-text transition-colors py-1 lg:py-0 inline-block"
                >
                  hello@pinnaclestride.com
                </a>
              </div>
            </div>

            {/* Social & GitHub links */}
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://github.com/pinnaclestride"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="min-w-[44px] min-h-[44px] lg:min-w-0 lg:min-h-0 flex items-center justify-center p-2 rounded-lg bg-surface hover:bg-surface-hover text-text-muted hover:text-text border border-border transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/company/pinnaclestride"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="min-w-[44px] min-h-[44px] lg:min-w-0 lg:min-h-0 flex items-center justify-center p-2 rounded-lg bg-surface hover:bg-surface-hover text-text-muted hover:text-text border border-border transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Company */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-text font-semibold">
              Company
            </h3>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <TransitionLink href="/about" className="hover:text-text transition-colors">
                  About Us & Story
                </TransitionLink>
              </li>
              <li>
                <TransitionLink href="/how-we-work" className="hover:text-text transition-colors">
                  Delivery Process
                </TransitionLink>
              </li>
              <li>
                <Link href="/about#team" className="hover:text-text transition-colors">
                  Engineering Team
                </Link>
              </li>
              <li>
                <TransitionLink
                  href="/contact"
                  className="text-primary hover:text-primary-hover font-medium inline-flex items-center gap-1 transition-colors"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </TransitionLink>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-text font-semibold">
              Services
            </h3>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <TransitionLink
                  href="/services/websites-business-solutions"
                  className="hover:text-text transition-colors"
                >
                  Websites & Solutions
                </TransitionLink>
              </li>
              <li>
                <TransitionLink
                  href="/services/full-stack-development"
                  className="hover:text-text transition-colors"
                >
                  Full-Stack Apps
                </TransitionLink>
              </li>
              <li>
                <TransitionLink
                  href="/services/ai-machine-learning"
                  className="hover:text-text transition-colors"
                >
                  AI & Machine Learning
                </TransitionLink>
              </li>
              <li>
                <TransitionLink
                  href="/services/genai-agentic-ai"
                  className="hover:text-text transition-colors"
                >
                  GenAI & Agentic AI
                </TransitionLink>
              </li>
              <li>
                <TransitionLink
                  href="/services/cloud-deployment-integrations"
                  className="hover:text-text transition-colors"
                >
                  Cloud & Infrastructure
                </TransitionLink>
              </li>
            </ul>
          </div>

          {/* Column 4: Products & Legal */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-text font-semibold">
              Products & Legal
            </h3>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <TransitionLink href="/products" className="hover:text-text transition-colors">
                  Software Products
                </TransitionLink>
              </li>
              <li>
                <TransitionLink href="/projects" className="hover:text-text transition-colors">
                  Case Studies
                </TransitionLink>
              </li>
              <li className="pt-2 border-t border-border/80">
                <TransitionLink href="/privacy" className="hover:text-text transition-colors">
                  Privacy Policy
                </TransitionLink>
              </li>
              <li>
                <TransitionLink href="/terms" className="hover:text-text transition-colors">
                  Terms of Service
                </TransitionLink>
              </li>
              <li>
                <TransitionLink href="/cookies" className="hover:text-text transition-colors">
                  Cookie Policy
                </TransitionLink>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-subtle">
          <div>
            © {new Date().getFullYear()} PinnacleStride. Built on open-source standards.
          </div>
          <div className="flex items-center gap-3.5">
            <span className="font-mono text-text-muted">Build Beyond. Stride Ahead.</span>
            <span aria-hidden="true">·</span>
            <Link
              href="/admin"
              className="hover:text-text transition-colors flex items-center gap-1.5 font-mono"
            >
              <Lock className="w-3 h-3 text-text-subtle" />
              <span>Staff / Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
