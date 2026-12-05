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
      <div className="flex flex-col gap-20 sm:gap-28 pb-20 overflow-x-clip">
        {/* 1. HERO SECTION */}
        <section className="relative pt-12 sm:pt-20 lg:pt-24 pb-12 sm:pb-20 border-b border-border/70">
          {/* Subtle Architectural Grid & Atmosphere */}
          <div className="absolute inset-0 bg-grid-architectural pointer-events-none" aria-hidden="true" />
          <div className="absolute inset-0 bg-hero-glow pointer-events-none" aria-hidden="true" />

          <Container className="relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Copy Column */}
              <div className="lg:col-span-6 text-left flex flex-col items-start">
                <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-surface/95 border border-border text-text-muted mb-6 shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span>PinnacleStride Engineering</span>
                  <span className="text-border">|</span>
                  <span className="text-text-subtle">Build Beyond. Stride Ahead.</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-text leading-[1.08] mb-5">
                  Turning bold ideas into{' '}
                  <span className="text-primary">resilient software.</span>
                </h1>

                <p className="text-[15px] sm:text-lg text-text-muted max-w-xl leading-relaxed mb-8">
                  A product-building technology startup that delivers custom web applications, grounded RAG architectures, and reproducible cloud infrastructure.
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
                    <span>Explore Case Studies</span>
                  </TransitionLink>
                </div>

                {/* Compact Engineering Trust Strip */}
                <div className="mt-9 pt-6 border-t border-border/80 w-full grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div>
                    <div className="text-xs font-mono font-semibold text-text">100% Ownership</div>
                    <div className="text-xs text-text-subtle mt-0.5">Full source & IP transfer</div>
                  </div>
                  <div>
                    <div className="text-xs font-mono font-semibold text-text">Strict Type-Safety</div>
                    <div className="text-xs text-text-subtle mt-0.5">End-to-end Zod contracts</div>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <div className="text-xs font-mono font-semibold text-text">Zero Lock-In</div>
                    <div className="text-xs text-text-subtle mt-0.5">Open standards & self-hostable</div>
                  </div>
                </div>
              </div>

              {/* Right Interactive Architecture Blueprint */}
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
              eyebrow="Core Competencies"
              title="The Three Pillars of PinnacleStride"
              description="We combine the rigor of building our own independent software products with the discipline of engineering custom solutions for client partners."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              <TransitionLink href="/services" className="group block h-full">
                <Card className="h-full flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                        <Code2 className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono text-text-subtle">01</span>
                    </div>
                    <h3 className="text-lg font-bold mb-2.5 text-text group-hover:text-primary transition-colors">
                      Custom Digital Solutions
                    </h3>
                    <p className="text-[15px] text-text-muted leading-relaxed mb-6">
                      Full-stack web applications, accessible marketing engines, and internal backoffices engineered with Next.js, NestJS, and PostgreSQL.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-border/70 flex items-center justify-between text-sm font-medium text-text group-hover:text-primary transition-colors">
                    <span>Explore Services</span>
                    <ChevronRight className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Card>
              </TransitionLink>

              <TransitionLink href="/services/genai-agentic-ai" className="group block h-full">
                <Card className="h-full flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                        <Cpu className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono text-text-subtle">02</span>
                    </div>
                    <h3 className="text-lg font-bold mb-2.5 text-text group-hover:text-primary transition-colors">
                      AI & Intelligent Systems
                    </h3>
                    <p className="text-[15px] text-text-muted leading-relaxed mb-6">
                      Grounded RAG assistants, autonomous multi-step agents, and predictive machine learning models with verifiable citations and guardrails.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-border/70 flex items-center justify-between text-sm font-medium text-text group-hover:text-primary transition-colors">
                    <span>View AI Capabilities</span>
                    <ChevronRight className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Card>
              </TransitionLink>

              <TransitionLink href="/products" className="group block h-full">
                <Card className="h-full flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                        <Boxes className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono text-text-subtle">03</span>
                    </div>
                    <h3 className="text-lg font-bold mb-2.5 text-text group-hover:text-primary transition-colors">
                      Our Own Products
                    </h3>
                    <p className="text-[15px] text-text-muted leading-relaxed mb-6">
                      We dogfood our engineering by conceiving, building, and operating independent SaaS tools and open-source infrastructure packages.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-border/70 flex items-center justify-between text-sm font-medium text-text group-hover:text-primary transition-colors">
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
            <div className="relative rounded-2xl border border-border bg-surface/95 p-6 sm:p-10 shadow-[inset_0_1px_0_0_rgb(var(--text-rgb)/0.05),var(--shadow-md)] overflow-hidden">
              <div
                className="absolute top-0 right-0 w-72 h-72 bg-primary/10 blur-3xl rounded-full pointer-events-none -translate-y-1/2 translate-x-1/3"
                aria-hidden="true"
              />
              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
                      Flagship In-Development Product
                    </span>
                    <Badge variant="status-amber" size="sm">
                      In Development
                    </Badge>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-text">
                    {activeProduct.name}
                  </h2>
                  <p className="text-[15px] text-text-muted leading-relaxed">
                    {activeProduct.problem}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    {activeProduct.features.slice(0, 4).map((f) => (
                      <div key={f} className="flex items-start gap-2 text-sm text-text-muted">
                        <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hybrid Stack Preview Card */}
                <div className="lg:col-span-5 p-5 rounded-xl bg-bg-subtle/90 border border-border space-y-3.5 shadow-sm">
                  <div className="flex items-center justify-between pb-2.5 border-b border-border text-xs">
                    <span className="font-mono font-semibold text-text">StrideFlow Stack</span>
                    <span className="font-mono text-[11px] text-success">Active Sprint</span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface border border-border">
                      <span className="flex items-center gap-2 font-mono text-text">
                        <Database className="w-3.5 h-3.5 text-primary" />
                        Vector Store
                      </span>
                      <span className="font-mono text-text-subtle">PostgreSQL + pgvector</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface border border-border">
                      <span className="flex items-center gap-2 font-mono text-text">
                        <Search className="w-3.5 h-3.5 text-primary" />
                        Retrieval
                      </span>
                      <span className="font-mono text-text-subtle">Dense + BM25 Fusion</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface border border-border">
                      <span className="flex items-center gap-2 font-mono text-text">
                        <ShieldCheck className="w-3.5 h-3.5 text-success" />
                        Verification
                      </span>
                      <span className="font-mono text-text-subtle">Sentence Citations</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-surface border border-border">
                      <span className="flex items-center gap-2 font-mono text-text">
                        <Lock className="w-3.5 h-3.5 text-primary" />
                        Deployment
                      </span>
                      <span className="font-mono text-text-subtle">Local LLM / Private</span>
                    </div>
                  </div>
                  <TransitionLink
                    href="/products"
                    className={buttonVariants({ size: 'sm', variant: 'cosmic', className: 'w-full' })}
                  >
                    <span>Explore Product Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </TransitionLink>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* 4. FEATURED PROJECTS / PORTFOLIO */}
        <section className="relative bg-bg-subtle/70 py-16 sm:py-20 border-y border-border">
          <Container>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-mono uppercase tracking-wider text-primary font-semibold mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                  <span>Verified Case Studies</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-text">
                  Engineering Work
                </h2>
              </div>
              <TransitionLink
                href="/projects"
                className={buttonVariants({ size: 'sm', variant: 'secondary' })}
              >
                <span>Browse full portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </TransitionLink>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {featuredProjects.map((project) => (
                <Card key={project.slug} className="flex flex-col justify-between p-6 group">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/25 whitespace-nowrap">
                        {project.category.replace(/_/g, ' ')}
                      </span>
                      <span className="text-[11px] font-mono text-text-subtle whitespace-nowrap">
                        Engineering Spec
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-text mb-2.5 group-hover:text-primary transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed mb-5">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.technologies.slice(0, 4).map((tech) => (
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

        {/* 5. TECHNOLOGIES (6 CATEGORIES) */}
        <section className="relative">
          <Container>
            <SectionHeading
              eyebrow="Open Standards"
              title="Engineered With Modern Foundations"
              description="We select proven technologies that we master and use daily—no vaporware or unverified hype."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {technologyCategories.map((cat) => {
                const CatIcon = categoryIcons[cat.id] ?? Terminal;
                return (
                  <Card
                    key={cat.id}
                    hoverEffect={false}
                    className="p-6 space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/25 text-primary flex items-center justify-center">
                            <CatIcon className="w-4 h-4" />
                          </div>
                          <h3 className="font-bold text-base text-text">
                            {cat.name}
                          </h3>
                        </div>
                        <span className="text-[11px] font-mono text-text-subtle">
                          {cat.items.length} tools
                        </span>
                      </div>
                      <p className="text-sm text-text-muted leading-relaxed">
                        {cat.description}
                      </p>
                    </div>

                    <div className="space-y-2.5 pt-3 border-t border-border/70">
                      {cat.items.map((tech) => (
                        <div key={tech.name} className="space-y-0.5">
                          <div className="text-xs font-mono font-semibold text-text">
                            {tech.name}
                          </div>
                          <div className="text-xs text-text-subtle leading-snug">
                            {tech.description}
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                );
              })}
            </div>
          </Container>
        </section>

        {/* 6. HOW WE WORK TEASER (LINKS DIRECTLY TO 3D FLY-THROUGH) */}
        <section className="relative bg-bg-subtle/70 py-16 sm:py-24 border-y border-border">
          <Container>
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-mono uppercase tracking-wider text-primary font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                <span>Methodology</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-text">
                A 5-Stage Engineering Pipeline, Built in Real Time
              </h2>
              <p className="text-[15px] sm:text-base text-text-muted leading-relaxed max-w-2xl mx-auto">
                From Discovery and Architecture Planning to Testing and Production Cutover—explore our five delivery stations in an interactive 3D fly-through with transparent deliverables and 100% IP ownership.
              </p>

              {/* Visual 5-Stage Pipeline Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-3 text-left">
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

              <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                <TransitionLink
                  href="/how-we-work"
                  className={buttonVariants({ size: 'lg', variant: 'cosmic' })}
                >
                  <Compass className="w-4 h-4" />
                  <span>Launch 3D Process Fly-Through</span>
                  <ArrowRight className="w-4 h-4" />
                </TransitionLink>
              </div>
            </div>
          </Container>
        </section>

        {/* 7. FINAL CALL TO ACTION */}
        <section className="relative">
          <Container>
            <div className="relative rounded-2xl p-8 sm:p-14 bg-surface border border-border text-center flex flex-col items-center max-w-4xl mx-auto shadow-[inset_0_1px_0_0_rgb(var(--text-rgb)/0.05),var(--shadow-lg)] overflow-hidden">
              <div className="absolute inset-0 bg-grid-architectural opacity-60 pointer-events-none" aria-hidden="true" />
              <div
                className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-primary/15 blur-3xl rounded-full pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative flex flex-col items-center">
                <span className="text-xs font-mono uppercase tracking-wider text-primary font-semibold mb-3">
                  Start a Conversation
                </span>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-text mb-3.5">
                  Have an idea worth building?
                </h2>
                <p className="text-[15px] sm:text-base text-text-muted leading-relaxed max-w-xl mb-7">
                  Whether you need a high-conversion marketing platform, a modular SaaS backoffice, or a grounded RAG intelligence assistant, we’re ready to discuss requirements.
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
                    <span>Email hello@pinnaclestride.com</span>
                  </a>
                </div>
                <p className="text-xs font-mono text-text-subtle mt-5">
                  Response within 2 business days · Honest scoping · Mutual NDA available
                </p>
              </div>
            </div>
          </Container>
        </section>
      </div>
    </HomeScrollSync>
  );
}
