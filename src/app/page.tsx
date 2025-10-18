import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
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
            Strengthen AI Systems
          </h1>

          <p className="mt-6 text-lg md:text-xl whitespace-nowrap bg-gradient-to-r from-primary/90 to-accent/90 bg-clip-text text-transparent">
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
                TrustLens AI™ is a no-code AI Governance and Maturity Assessment platform designed to help organizations measure, visualize, and continuously improve the trust in their AI systems.
              </p>
              <p>
                Using outcome-based assessments and industry frameworks like the NIST AI Risk Management Framework (RMF), ISO 42001, and the EU AI Act, TrustLens AI provides:
              </p>
              <ul className="list-disc list-inside space-y-2 pl-4 text-primary">
                <li><span className="text-foreground/80">Real-time maturity scoring</span></li>
                <li><span className="text-foreground/80">Actionable recommendations</span></li>
                <li><span className="text-foreground/80">Beautiful dashboards and one-click PDF reports</span></li>
              </ul>
              <p>
                Our goal is to make AI governance simple, visual, and accessible — enabling every organization to build ethical, transparent, and compliant AI systems without coding or technical complexity.
              </p>
            </div>
            <div className="mt-12">
              <Button size="lg" variant="outline" className="text-lg">
                <Search className="mr-2 h-5 w-5" /> Learn More About the Platform
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
