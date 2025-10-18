import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Logo from '@/components/common/logo';
import RocketAnimation from '@/components/common/rocket-animation';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center p-4 relative overflow-hidden">
      <RocketAnimation />
      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center p-8 md:p-12 text-center">
        <Logo />

        <h1 className="mt-8 text-4xl font-extrabold tracking-tight md:text-6xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent whitespace-nowrap">
          Strengthen AI Systems
        </h1>

        <p className="mt-4 text-lg md:text-xl whitespace-nowrap bg-gradient-to-r from-primary/90 to-accent/90 bg-clip-text text-transparent">
          Measure, visualize, and strengthen the trust in your AI systems.
        </p>

        <p className="mt-6 max-w-2xl text-base text-foreground/70">
          AI Governance and Maturity Assessment tool that helps organizations evaluate, improve, and report the trustworthiness, ethics, and compliance of their AI systems — aligned with NIST AI RMF, ISO 42001, and the EU AI Act.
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
  );
}
