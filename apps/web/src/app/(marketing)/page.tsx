import React from 'react';
import { Container, Card, Badge, SectionHeading, buttonVariants } from '@ps/ui';
import {
  technologyCategories,
  projectsData,
  productsData,
  processStages,
} from '@ps/content';
import { HomeScrollSync } from '@/features/experience/HomeScrollSync';
import { TransitionLink } from '@/features/experience/TransitionLink';
import { HeroArchitecturePanel } from '@/components/HeroArchitecturePanel';
import {
  ArrowRight,
  Code2,
  Cpu,
  Boxes,
  CheckCircle2,
  ChevronRight,
  Terminal,
  Compass,
  Database,
  Search,
  ShieldCheck,
  Lock,
  Layers,
  Sparkles,
  Cloud,
} from 'lucide-react';

export default function HomePage() {
  const featuredProjects = projectsData
    .filter((p) => p.slug !== 'internal-knowledge-rag-assistant')
    .slice(0, 3);
  const activeProduct =
    productsData.find((pr) => pr.slug === 'stride-flow-rag' || pr.productStatus === 'IN_DEVELOPMENT') ||
    productsData[0]!;

  const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    frontend: Layers,
    backend: Code2,
    'ai-ml': Cpu,
    'genai-agentic': Sparkles,
    databases: Database,
    'cloud-devops': Cloud,
  };

  return (
    <HomeScrollSync>
      <div className="flex flex-col gap-16 sm:gap-24 pb-16 overflow-x-clip">
        {/* 1. HERO SECTION */}
        <section className="relative pt-10 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 border-b border-border/80">
          <div className="absolute inset-0 bg-grid-architectural pointer-events-none" aria-hidden="true" />
          <div className="absolute inset-0 bg-hero-glow pointer-events-none" aria-hidden="true" />

          <Container className="relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Copy Column */}
              <div className="lg:col-span-6 text-left flex flex-col items-start">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-surface border border-border text-text-muted mb-5 shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span>PinnacleStride</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-text leading-[1.08] mb-4">
                  Turning bold ideas into{' '}
                  <span className="text-primary">resilient software.</span>
                </h1>

                <p className="text-[15px] sm:text-lg text-text-muted max-w-lg leading-relaxed mb-7">
                  Custom web apps, private AI systems, and reliable cloud setups—built clean and owned by you.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                  <TransitionLink
                    href="/contact"
                    className={buttonVariants({ size: 'lg', variant: 'cosmic' })}
                  >
                    <span>Start a Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </TransitionLink>
                  <TransitionLink
                    href="/projects"
                    className={buttonVariants({ size: 'lg', variant: 'secondary' })}
                  >
                    <span>Case Studies</span>
                  </TransitionLink>
                </div>

                {/* Compact Highlights */}
                <div className="mt-8 pt-5 border-t border-border/80 w-full flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                    <span>100% Ownership</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                    <span>Type-Safe Stack</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                    <span>Zero Lock-In</span>
                  </span>
                </div>
              </div>

              {/* Right Interactive Blueprint */}
              <div className="lg:col-span-6">
                <HeroArchitecturePanel />
              </div>
            </div>
          </Container>
        </section>

        {/* 2. THE THREE PILLARS */}
        <section className="relative">
          <Container>
            <SectionHeading
              eyebrow="Capabilities"
              title="Three Pillars of PinnacleStride"
              description="Our own software products and custom client engineering."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              <TransitionLink href="/services" className="group block h-full">
                <Card className="h-full flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center">
                        <Code2 className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono text-text-subtle">01</span>
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-text group-hover:text-primary transition-colors">
                      Custom Web Apps
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed mb-5">
                      Fast websites, SaaS platforms, and internal dashboards.
                    </p>
                  </div>
                  <div className="pt-3.5 border-t border-border/70 flex items-center justify-between text-sm font-medium text-text group-hover:text-primary transition-colors">
                    <span>Explore Services</span>
                    <ChevronRight className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Card>
              </TransitionLink>

              <TransitionLink href="/services/genai-agentic-ai" className="group block h-full">
                <Card className="h-full flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center">
                        <Cpu className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono text-text-subtle">02</span>
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-text group-hover:text-primary transition-colors">
                      AI &amp; Agents
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed mb-5">
                      Private document search and automated AI workflows with citations.
                    </p>
                  </div>
                  <div className="pt-3.5 border-t border-border/70 flex items-center justify-between text-sm font-medium text-text group-hover:text-primary transition-colors">
                    <span>View AI Work</span>
                    <ChevronRight className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Card>
              </TransitionLink>

              <TransitionLink href="/products" className="group block h-full">
                <Card className="h-full flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center">
                        <Boxes className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono text-text-subtle">03</span>
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-text group-hover:text-primary transition-colors">
                      In-House Products
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed mb-5">
                      Independent developer tools and SaaS software built in public.
                    </p>
                  </div>
                  <div className="pt-3.5 border-t border-border/70 flex items-center justify-between text-sm font-medium text-text group-hover:text-primary transition-colors">
                    <span>Discover Products</span>
                    <ChevronRight className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Card>
              </TransitionLink>
            </div>
          </Container>
        </section>

        {/* 3. IN-DEVELOPMENT FLAGSHIP PRODUCT PREVIEW */}
        <section className="relative">
          <Container>
            <Card hoverEffect={false} className="p-6 sm:p-9 shadow-md">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
                      Flagship Product
                    </span>
                    <Badge variant="status-amber" size="sm">
                      In Development
                    </Badge>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-text">
                    {activeProduct.name}
                  </h2>
                  <p className="text-[15px] text-text-muted leading-relaxed">
                    Private AI search across your docs, code, and PDFs—with exact citations and zero external data leaks.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {activeProduct.features.slice(0, 3).map((f) => (
                      <div key={f} className="flex items-start gap-2 text-sm text-text-muted">
                        <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Compact Stack Card */}
                <div className="lg:col-span-5 p-5 rounded-xl bg-bg-subtle border border-border space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-border text-xs">
                    <span className="font-mono font-semibold text-text">StrideFlow Stack</span>
                    <span className="font-mono text-[11px] text-success">Active Sprint</span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface border border-border">
                      <span className="flex items-center gap-2 font-mono text-text">
                        <Database className="w-3.5 h-3.5 text-primary" />
                        Storage
                      </span>
                      <span className="font-mono text-text-subtle">PostgreSQL + pgvector</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface border border-border">
                      <span className="flex items-center gap-2 font-mono text-text">
                        <Search className="w-3.5 h-3.5 text-primary" />
                        Search
                      </span>
                      <span className="font-mono text-text-subtle">Dense + BM25</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface border border-border">
                      <span className="flex items-center gap-2 font-mono text-text">
                        <ShieldCheck className="w-3.5 h-3.5 text-success" />
                        Citations
                      </span>
                      <span className="font-mono text-text-subtle">Sentence-Level</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface border border-border">
                      <span className="flex items-center gap-2 font-mono text-text">
                        <Lock className="w-3.5 h-3.5 text-primary" />
                        Privacy
                      </span>
                      <span className="font-mono text-text-subtle">Local LLM Ready</span>
                    </div>
                  </div>
                  <TransitionLink
                    href="/products"
                    className={buttonVariants({ size: 'sm', variant: 'cosmic', className: 'w-full' })}
                  >
                    <span>Explore Product</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </TransitionLink>
                </div>
              </div>
            </Card>
          </Container>
        </section>

        {/* 4. FEATURED PROJECTS / PORTFOLIO */}
        <section className="relative bg-bg-subtle/70 py-14 sm:py-16 border-y border-border">
          <Container>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-mono uppercase tracking-wider text-primary font-semibold mb-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                  <span>Case Studies</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-text">
                  Engineering Work
                </h2>
              </div>
              <TransitionLink
                href="/projects"
                className={buttonVariants({ size: 'sm', variant: 'secondary' })}
              >
                <span>All Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </TransitionLink>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {featuredProjects.map((project) => (
                <Card key={project.slug} className="flex flex-col justify-between p-6 group">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/25 whitespace-nowrap">
                        {project.category.replace(/_/g, ' ')}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-text mb-2 group-hover:text-primary transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed line-clamp-2 mb-4">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-bg-subtle border border-border text-text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3.5 border-t border-border/80">
                    <TransitionLink
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center text-sm font-medium text-text group-hover:text-primary transition-colors"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-0.5" />
                    </TransitionLink>
                  </div>
                </Card>
              ))}
            </div>
          </Container>
        </section>

        {/* 5. TECHNOLOGIES (COMPACT PILLS) */}
        <section className="relative">
          <Container>
            <SectionHeading
              eyebrow="Tech Stack"
              title="Core Technologies"
              description="Proven open-source tools we build with every day."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {technologyCategories.map((cat) => {
                const CatIcon = categoryIcons[cat.id] ?? Terminal;
                return (
                  <Card
                    key={cat.id}
                    hoverEffect={false}
                    className="p-5 space-y-3.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/25 text-primary flex items-center justify-center shrink-0">
                        <CatIcon className="w-4 h-4" />
                      </div>
                      <h3 className="font-bold text-base text-text">
                        {cat.name}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {cat.items.map((tech) => (
                        <span
                          key={tech.name}
                          className="text-xs font-mono px-2.5 py-1 rounded-md bg-bg-subtle border border-border text-text"
                        >
                          {tech.name}
                        </span>
                      ))}
                    </div>
                  </Card>
                );
              })}
            </div>
          </Container>
        </section>

        {/* 6. HOW WE WORK TEASER */}
        <section className="relative bg-bg-subtle/70 py-14 sm:py-16 border-y border-border">
          <Container>
            <div className="max-w-4xl mx-auto text-center space-y-5">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-mono uppercase tracking-wider text-primary font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                <span>Process</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-text">
                5-Stage Engineering Pipeline
              </h2>
              <p className="text-[15px] text-text-muted max-w-xl mx-auto">
                From discovery to launch in five transparent stages.
              </p>

              {/* Visual 5-Stage Pipeline Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-2 text-left">
                {processStages.map((stage) => (
                  <div
                    key={stage.id}
                    className="p-3.5 rounded-xl bg-surface border border-border shadow-xs space-y-1"
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-primary font-semibold">0{stage.step}</span>
                      <span className="text-text-subtle">{stage.duration}</span>
                    </div>
                    <div className="text-sm font-semibold text-text">{stage.title}</div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <TransitionLink
                  href="/how-we-work"
                  className={buttonVariants({ size: 'lg', variant: 'cosmic' })}
                >
                  <Compass className="w-4 h-4" />
                  <span>Explore Process</span>
                  <ArrowRight className="w-4 h-4" />
                </TransitionLink>
              </div>
            </div>
          </Container>
        </section>

        {/* 7. FINAL CALL TO ACTION */}
        <section className="relative">
          <Container>
            <div className="relative rounded-2xl p-8 sm:p-12 bg-surface border border-border text-center flex flex-col items-center max-w-3xl mx-auto shadow-md overflow-hidden">
              <div className="absolute inset-0 bg-grid-architectural opacity-50 pointer-events-none" aria-hidden="true" />
              <div className="relative flex flex-col items-center">
                <span className="text-xs font-mono uppercase tracking-wider text-primary font-semibold mb-2">
                  Get Started
                </span>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-text mb-3">
                  Have an idea worth building?
                </h2>
                <p className="text-[15px] text-text-muted max-w-md mb-6">
                  Share your project goals and we&apos;ll reply within 2 business days.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
                  <TransitionLink
                    href="/contact"
                    className={buttonVariants({ size: 'lg', variant: 'cosmic', className: 'w-full sm:w-auto' })}
                  >
                    <span>Start a Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </TransitionLink>
                  <a
                    href="mailto:hello@pinnaclestride.com"
                    className={buttonVariants({ size: 'lg', variant: 'secondary', className: 'w-full sm:w-auto' })}
                  >
                    <span>hello@pinnaclestride.com</span>
                  </a>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </div>
    </HomeScrollSync>
  );
}
