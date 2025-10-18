import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  ArrowRight,
  Search,
  Puzzle,
  TrendingUp,
  Lightbulb,
  BarChartBig,
  Compass,
  Zap,
  FileText,
  ListChecks,
  AreaChart,
  UserCheck,
  Lock,
  Cpu,
  Scale,
  Briefcase,
  Shield,
} from 'lucide-react';
import Logo from '@/components/common/logo';
import RocketAnimation from '@/components/common/rocket-animation';

export default function Home() {
  return (
    <>
      <div className="flex min-h-screen w-full flex-col items-center justify-center p-4 relative overflow-hidden">
        <RocketAnimation />
        <div className="relative z-10 flex w-full max-w-4xl flex-col items-center p-8 md:p-12 text-center">
          <Logo />

          <h1 className="mt-8 text-5xl font-extrabold tracking-tight md:text-7xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent whitespace-nowrap font-headline">
            Build Trust in AI
          </h1>

          <p className="mt-6 text-lg md:text-xl bg-gradient-to-r from-primary/90 to-accent/90 bg-clip-text text-transparent whitespace-nowrap">
            Measure, visualize, and strengthen the trust in your AI systems.
          </p>

          <p className="mt-4 max-w-2xl text-base text-foreground/70">
            An AI Governance and Maturity Assessment tool that helps
            organizations evaluate, improve, and report on the trustworthiness,
            ethics, and compliance of their AI systems — aligned with NIST AI
            RMF, ISO 42001, and the EU AI Act.
          </p>

          <Button
            asChild
            size="lg"
            className="mt-12 bg-gradient-to-r from-primary/80 to-accent/80 text-lg font-bold text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-lg hover:from-primary hover:to-accent"
          >
            <Link href="/assessment">
              Start Assessment <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
      <section className="bg-background py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl bg-gradient-to-r from-primary/90 to-accent/90 bg-clip-text text-transparent">
              What is TrustLens AI?
            </h2>
            <div className="mt-8 space-y-6 text-left text-lg text-foreground/80">
              <p>
                TrustLens AI is a no-code AI Governance and Maturity Assessment platform designed to help organizations measure, visualize, and continuously improve the trust in their AI systems.
              </p>
              <p>
                Using outcome-based assessments and industry frameworks like the NIST AI Risk Management Framework (RMF), ISO 42001, and the EU AI Act, TrustLens AI provides:
              </p>
              <ul className="list-disc list-inside space-y-2 pl-4 text-primary">
                <li><span className="text-foreground/80">Real-time maturity scoring</span></li>
                <li><span className="text-foreground/80">Actionable, AI-powered recommendations</span></li>
                <li><span className="text-foreground/80">Beautiful dashboards and one-click PDF reports</span></li>
              </ul>
              <p>
                Our goal is to make AI governance simple, visual, and accessible — enabling every organization to build ethical, transparent, and compliant AI systems.
              </p>
            </div>
            <div className="mt-12">
              <Button asChild size="lg" variant="outline" className="text-lg">
                <Link href="/assessment">
                  <Search className="mr-2 h-5 w-5" /> Explore the Platform
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 md:py-24 bg-background/50">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl bg-gradient-to-r from-primary/90 to-accent/90 bg-clip-text text-transparent">
              How It Works
            </h2>
            <p className="mt-4 text-lg text-foreground/70">
              A simple, four-step process to AI governance maturity.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-4">
              {/* Step 1 */}
              <div className="flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Puzzle className="h-8 w-8" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  Take a Guided Assessment
                </h3>
                <p className="mt-2 text-sm text-foreground/70">
                  Answer short, outcome-based questions about your organization’s AI practices.
                </p>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <TrendingUp className="h-8 w-8" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  Get Your Real-Time Maturity Score
                </h3>
                <p className="mt-2 text-sm text-foreground/70">
                  Instantly see how your AI systems perform across trust, ethics, security, and governance dimensions.
                </p>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Lightbulb className="h-8 w-8" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  Receive Actionable Insights
                </h3>
                <p className="mt-2 text-sm text-foreground/70">
                  Get tailored recommendations mapped to frameworks like NIST, ISO, and the EU AI Act.
                </p>
              </div>

              {/* Step 4 */}
              <div className="flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <BarChartBig className="h-8 w-8" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  Visualize & Share Results
                </h3>
                <p className="mt-2 text-sm text-foreground/70">
                  Generate interactive radar charts and one-page reports for leadership, audit, and compliance teams.
                </p>
              </div>
            </div>
            <div className="mt-16">
              <Button asChild size="lg" className="bg-gradient-to-r from-primary/80 to-accent/80 text-lg font-bold text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-lg hover:from-primary hover:to-accent">
                <Link href="/assessment">
                  <Compass className="mr-2 h-5 w-5" /> Start My Assessment
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Key Features Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl bg-gradient-to-r from-primary/90 to-accent/90 bg-clip-text text-transparent">
              What Makes TrustLens AI Unique
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: <Zap className="h-8 w-8" />,
                  title: 'Quick AI Maturity Assessment',
                  description: 'Evaluate your organization’s AI governance in minutes — no technical setup required.',
                },
                {
                  icon: <FileText className="h-8 w-8" />,
                  title: 'Framework-Aligned',
                  description: 'Built on NIST AI RMF, ISO 42001, and EU AI Act — ensuring global compliance.',
                },
                {
                  icon: <ListChecks className="h-8 w-8" />,
                  title: 'Actionable Recommendations',
                  description: 'Get personalized, step-by-step improvements to enhance AI trustworthiness.',
                },
                {
                  icon: <AreaChart className="h-8 w-8" />,
                  title: 'Interactive Dashboards & Reports',
                  description: 'Visualize trust maturity with dynamic radar and trend charts.',
                },
                {
                  icon: <UserCheck className="h-8 w-8" />,
                  title: 'No-Code Experience',
                  description: 'Designed for executives, risk officers, and AI teams — simple, intuitive, and secure.',
                },
                {
                  icon: <Lock className="h-8 w-8" />,
                  title: 'Secure Cloud Platform',
                  description: 'Built with enterprise-grade privacy and security controls.',
                },
              ].map((feature, index) => (
                <div key={index} className="flex flex-col items-center text-center p-6 rounded-lg bg-card/50">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    {feature.icon}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-foreground/70">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

       {/* Who It's For Section */}
       <section className="py-16 md:py-24 bg-background/50">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl bg-gradient-to-r from-primary/90 to-accent/90 bg-clip-text text-transparent">
              Designed for Every Role in Responsible AI
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: <Briefcase className="h-8 w-8" />,
                  title: 'Executives & Leadership',
                  description: 'Get clear visibility into AI governance maturity.',
                },
                {
                  icon: <Scale className="h-8 w-8" />,
                  title: 'Compliance & Legal Teams',
                  description: 'Map your AI systems to ISO 42001 and EU AI Act controls.',
                },
                {
                  icon: <Cpu className="h-8 w-8" />,
                  title: 'AI & Data Teams',
                  description: 'Identify governance gaps and strengthen trust in your models.',
                },
                {
                  icon: <Shield className="h-8 w-8" />,
                  title: 'Risk & Security Officers',
                  description: 'Ensure your AI aligns with regulatory and ethical standards.',
                },
              ].map((role, index) => (
                <div key={index} className="flex flex-col items-center text-center p-6 rounded-lg bg-card/50">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    {role.icon}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-sm text-foreground/70">
                    {role.description}
                  </p>
                </div>
              ))}
            </div>
             <p className="mt-12 text-lg text-foreground/80">
              Whether you’re a startup or an enterprise — TrustLens AI helps you govern AI responsibly.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
