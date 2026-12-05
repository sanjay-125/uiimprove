import React from 'react';
import Link from 'next/link';
import { Logo } from '@ps/ui';
import { TransitionLink } from '@/features/experience/TransitionLink';
import { Github, Linkedin, Mail, MapPin, Lock, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 w-full bg-bg-subtle border-t border-border pt-12 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-sm text-text-muted">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-border/80">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-3.5">
            <TransitionLink href="/" aria-label="PinnacleStride" className="inline-block">
              <Logo size="sm" />
            </TransitionLink>
            <p className="text-sm text-text-muted max-w-xs leading-relaxed">
              Product studio &amp; custom software engineering. Open standards, 100% ownership.
            </p>

            <div className="space-y-1 text-xs text-text-subtle">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 shrink-0 text-primary/80" />
                <span>Remote-First · IST (UTC+5:30)</span>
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
          <div className="lg:col-span-2 space-y-2.5">
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-text font-semibold">
              Company
            </h3>
            <ul className="space-y-2 text-[13px]">
              <li>
                <TransitionLink href="/about" className="hover:text-text transition-colors">
                  About
                </TransitionLink>
              </li>
              <li>
                <TransitionLink href="/how-we-work" className="hover:text-text transition-colors">
                  Process
                </TransitionLink>
              </li>
              <li>
                <Link href="/about#team" className="hover:text-text transition-colors">
                  Team
                </Link>
              </li>
              <li>
                <TransitionLink
                  href="/contact"
                  className="text-primary hover:text-primary-hover font-medium inline-flex items-center gap-1 transition-colors"
                >
                  <span>Contact</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </TransitionLink>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3 space-y-2.5">
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-text font-semibold">
              Services
            </h3>
            <ul className="space-y-2 text-[13px]">
              <li>
                <TransitionLink href="/services/websites-business-solutions" className="hover:text-text transition-colors">
                  Websites &amp; Solutions
                </TransitionLink>
              </li>
              <li>
                <TransitionLink href="/services/full-stack-development" className="hover:text-text transition-colors">
                  Full-Stack Apps
                </TransitionLink>
              </li>
              <li>
                <TransitionLink href="/services/ai-machine-learning" className="hover:text-text transition-colors">
                  AI &amp; Machine Learning
                </TransitionLink>
              </li>
              <li>
                <TransitionLink href="/services/genai-agentic-ai" className="hover:text-text transition-colors">
                  GenAI &amp; Agentic AI
                </TransitionLink>
              </li>
              <li>
                <TransitionLink href="/services/cloud-deployment-integrations" className="hover:text-text transition-colors">
                  Cloud &amp; Infrastructure
                </TransitionLink>
              </li>
            </ul>
          </div>

          {/* Column 4: Products & Legal */}
          <div className="lg:col-span-2 space-y-2.5">
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-text font-semibold">
              Work &amp; Legal
            </h3>
            <ul className="space-y-2 text-[13px]">
              <li>
                <TransitionLink href="/products" className="hover:text-text transition-colors">
                  Products
                </TransitionLink>
              </li>
              <li>
                <TransitionLink href="/projects" className="hover:text-text transition-colors">
                  Projects
                </TransitionLink>
              </li>
              <li className="pt-2 border-t border-border/80">
                <TransitionLink href="/privacy" className="hover:text-text transition-colors">
                  Privacy
                </TransitionLink>
              </li>
              <li>
                <TransitionLink href="/terms" className="hover:text-text transition-colors">
                  Terms
                </TransitionLink>
              </li>
              <li>
                <TransitionLink href="/cookies" className="hover:text-text transition-colors">
                  Cookies
                </TransitionLink>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-subtle">
          <div>© {new Date().getFullYear()} PinnacleStride.</div>
          <Link
            href="/admin"
            className="hover:text-text transition-colors flex items-center gap-1.5 font-mono"
          >
            <Lock className="w-3 h-3 text-text-subtle" />
            <span>Staff / Admin</span>
          </Link>
        </div>
      </div>
    </footer>
  );
};
