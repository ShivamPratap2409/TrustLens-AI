
'use client';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  ArrowRight,
  Puzzle,
  TrendingUp,
  Lightbulb,
  BarChartBig,
  Compass,
  Star,
  Briefcase,
  Scale,
  Cpu,
  Shield,
  Linkedin,
  Github,
  Mail,
} from 'lucide-react';
import Logo from '@/components/common/logo';
import RocketAnimation from '@/components/common/rocket-animation';
import Lensflare from '@/components/common/lens-flare';
import Header from '@/components/common/header';
import { useInView } from '@/hooks/use-in-view';
import { cn } from '@/lib/utils';


const testimonials = [
    {
      quote: "TrustLense AI simplified our AI compliance readiness. In just one hour, we identified governance gaps we didn’t even know existed.",
      name: "Rajesh Nair",
      title: "AI Risk Officer, FinTech Company"
    },
    {
      quote: "Finally, a way to measure AI trust maturity without needing a team of consultants. The radar chart helped us present our AI governance standing to the board in minutes.",
      name: "Priya Sinha",
      title: "Chief Compliance Officer, Healthcare Startup"
    },
    {
      quote: "The dashboard visualization is brilliant. It gave our leadership a clear, data-backed view of where we stand on AI ethics and transparency.",
      name: "Arvind Kumar",
      title: "Chief Technology Officer (CTO), InfoTrust Systems Pvt. Ltd."
    },
    {
      quote: "We use TrustLense AI across our data science teams to ensure every model deployment aligns with NIST and ISO 42001 principles. It’s become a core part of our AI governance process.",
      name: "Shreya Mehta",
      title: "Head of AI Governance, CloudNova Analytics"
    },
    {
      quote: "The recommendations generated after assessment are very actionable. It guided our internal audit team in building AI-specific control checklists.",
      name: "Manish Deshmukh",
      title: "Senior Audit Officer (IT), AxisTech Global"
    },
    {
      quote: "The automated scoring and domain breakdown made our compliance reporting faster and far more defensible during ISO audits.",
      name: "Deepa Krishnan",
      title: "Information Security Manager, DataBridge Solutions"
    },
    {
      quote: "As a CISO, I appreciated how quickly TrustLense AI mapped our security controls to AI-specific risks. It’s like having an AI assurance officer on demand.",
      name: "Sanjay Patel",
      title: "CISO, CloudSecure India"
    },
    {
      quote: "TrustLense AI transformed how we assess AI model risks. It gave our ethics committee clear metrics to prioritize fairness and explainability improvements.",
      name: "Neha Sharma",
      title: "AI Ethics & Compliance Lead, NextGen AI Labs"
    },
     {
      quote: "Before TrustLense AI, we tracked AI compliance manually. Now, we can visualize AI risk posture in real time — it’s a massive efficiency gain.",
      name: "Ankit Reddy",
      title: "VP – Data & AI Strategy, Innovex Technologies"
    },
    {
      quote: "Our leadership was impressed by the clarity of the maturity scoring. The color-coded levels helped us communicate complex compliance topics in a simple way.",
      name: "Kavita Joshi",
      title: "Risk & Governance Director, FinAI Services Pvt. Ltd."
    },
    {
      quote: "We adopted TrustLense AI as part of our AI assurance pilot. The insights helped us build an internal maturity roadmap aligned with the EU AI Act.",
      name: "Arjun Rao",
      title: "Chief Data Officer, BlueChip Digital"
    },
    {
      quote: "It’s rare to find a tool that balances usability with such deep governance logic. TrustLense AI achieves that perfectly.",
      name: "Sneha Banerjee",
      title: "Compliance & Risk Head, Zenith Cloud Systems"
    },
];

const howItWorksSteps = [
  {
    icon: Puzzle,
    title: 'Take a Guided Assessment',
    description: 'Answer short, outcome-based questions about your organization’s AI practices.',
  },
  {
    icon: TrendingUp,
    title: 'Get Your Real-Time Maturity Score',
    description: 'Instantly see how your AI systems perform across trust, ethics, security, and governance dimensions.',
  },
  {
    icon: Lightbulb,
    title: 'Receive Actionable Insights',
    description: 'Get tailored recommendations mapped to frameworks like NIST, ISO, and the EU AI Act.',
  },
  {
    icon: BarChartBig,
    title: 'Visualize & Share Results',
    description: 'Generate interactive radar charts and one-page reports for leadership, audit, and compliance teams.',
  },
];


const Section = ({ id, children, className }: { id?: string; children: React.ReactNode; className?: string }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      ref={ref}
      id={id}
      className={cn(
        "py-16 md:py-24 bg-transparent transition-opacity duration-1000 ease-in",
        inView ? "opacity-100" : "opacity-0",
        className
      )}
    >
      {children}
    </section>
  );
};

export default function Home() {
  const { ref: timelineRef, inView: timelineInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <>
      <Header />
      <div id="home" className="flex min-h-screen w-full flex-col items-center justify-center p-4 relative overflow-hidden animated-gradient-bg">
        <RocketAnimation />
        <Lensflare />
        <div className="relative z-10 flex w-full max-w-4xl flex-col items-center p-8 md:p-12 text-center">
          <Logo />

          <h1 className="mt-8 text-4xl font-extrabold tracking-tight md:text-5xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent whitespace-nowrap font-headline">
            Strengthen your AI system
          </h1>

          <p className="mt-6 text-lg md:text-xl bg-gradient-to-r from-primary/90 to-accent/90 bg-clip-text text-transparent whitespace-nowrap">
            Measure, visualize, and strengthen the trust in your AI systems.
          </p>

          <p className="mt-4 max-w-2xl text-base text-foreground/70">
            An AI Governance and Maturity Assessment tool that helps organizations measure and improve the trust, ethics, and compliance of their AI systems—aligned with NIST AI RMF, ISO 42001, and the EU AI Act.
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
      <Section id="about" className="relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl bg-gradient-to-r from-primary/90 to-accent/90 bg-clip-text text-transparent">
              About TrustLens.ai
            </h2>
             <div className="about-content-wrapper mt-8 rounded-2xl p-8 text-left text-lg text-foreground/80 relative">
              <p>
               In today’s AI-driven world, businesses face growing pressure to ensure that their AI solutions are ethical, secure, transparent, and compliant with global standards. TrustLens.ai™ bridges the gap between technical performance and responsible governance giving decision-makers a clear, data-backed view of their AI maturity.
              </p>
              <p className='mt-4'>
               Our goal: to make AI governance visual, intelligent, and accessible empowering every organization to build ethical, transparent, and compliant AI systems.
              </p>
            </div>
          </div>
          
          <div className="mx-auto max-w-5xl text-center mt-16 md:mt-24">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl bg-gradient-to-r from-primary/90 to-accent/90 bg-clip-text text-transparent">
              Tool Designed For-
            </h2>
            <p className="mt-4 text-lg text-foreground/70">
              Designed for every stakeholder shaping responsible AI. Hover over a card to see more.
            </p>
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
                <div key={index} className="group h-48 [perspective:1000px]">
                  <div className="relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                    {/* Front Face */}
                    <div className="absolute inset-0 [backface-visibility:hidden]">
                      <div className="glass-card glow-border flex h-full flex-col items-center justify-center text-center p-6">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                          {role.icon}
                        </div>
                        <h3 className="text-lg font-semibold text-foreground">
                          {role.title}
                        </h3>
                      </div>
                    </div>
                    {/* Back Face */}
                    <div className="absolute inset-0 h-full w-full rounded-xl bg-card px-6 py-4 text-center text-card-foreground [transform:rotateY(180deg)] [backface-visibility:hidden]">
                       <div className="flex h-full flex-col items-center justify-center">
                        <p className="text-base text-foreground/80">
                          {role.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-12 text-lg text-foreground/80">
              Whether you’re a startup or an enterprise — TrustLens.ai™ helps you govern AI responsibly.
            </p>
          </div>
        </div>
      </Section>

      {/* How It Works Section */}
      <Section id="how-it-works">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl bg-gradient-to-r from-primary/90 to-accent/90 bg-clip-text text-transparent">
              How It Works
            </h2>
            <p className="mt-4 text-lg text-foreground/70">
              A simple, four-step process to AI governance maturity.
            </p>
          </div>

          <div ref={timelineRef} className={cn("relative mt-16", timelineInView ? 'timeline-active' : '')}>
            <div className="timeline-axis absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-primary/20" />
            <div className="space-y-4">
              {howItWorksSteps.map((step, index) => {
                const isEven = index % 2 === 0;
                const Icon = step.icon;
                return (
                  <div key={index} className="timeline-item group relative flex items-center min-h-[150px]">
                    <div className={`timeline-node absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-primary/20 bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:border-primary group-hover:shadow-[0_0_15px_theme(colors.primary/0.5)]`}>
                      <Icon className="h-7 w-7" />
                    </div>
                    <div className={cn(
                      "timeline-content glass-card glow-border w-full md:w-[calc(45%)] p-6",
                       isEven ? 'md:mr-auto md:ml-0' : 'md:ml-auto md:mr-0'
                    )}>
                      <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                      <p className="mt-2 text-sm text-foreground/70">{step.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-16 text-center">
            <Button asChild size="lg" className="bg-gradient-to-r from-primary/80 to-accent/80 text-lg font-bold text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-lg hover:from-primary hover:to-accent">
              <Link href="/assessment">
                <Compass className="mr-2 h-5 w-5" /> Start My Assessment
              </Link>
            </Button>
          </div>
        </div>
      </Section>

      {/* Testimonials Section */}
      <Section id="testimonials">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl bg-gradient-to-r from-primary/90 to-accent/90 bg-clip-text text-transparent">
              What People Say
            </h2>
            <p className="mt-4 text-lg text-foreground/70">
              Feedback from colleagues and clients I've worked with.
            </p>
          </div>

          <div className="mt-16 [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
            <div className="testimonial-scroller">
              <div className="testimonial-scroller-inner">
                {[...testimonials, ...testimonials].map((testimonial, index) => (
                  <div key={index} className="w-[350px] flex-shrink-0 p-4">
                     <div className="glass-card glow-border h-full p-6 flex flex-col justify-between">
                        <div className="flex items-center gap-2 text-yellow-400 mb-4">
                          <Star className="w-5 h-5 fill-current" />
                          <Star className="w-5 h-5 fill-current" />
                          <Star className="w-5 h-5 fill-current" />
                          <Star className="w-5 h-5 fill-current" />
                          <Star className="w-5 h-5 fill-current" />
                        </div>
                        <p className="text-foreground/90 text-left italic">"{testimonial.quote}"</p>
                        <div className="mt-6 text-left">
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-foreground/70">{testimonial.title}</p>
                        </div>
                      </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Let's Connect Section */}
      <Section id="connect">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
              Let's Connect
            </h2>
            <p className="mt-6 text-lg text-foreground/70">
             let's build something great together!
            </p>
            <div className="mt-8 flex justify-center gap-6">
              <Link href="#" className="text-foreground/70 hover:text-primary transition-colors">
                <Linkedin className="h-7 w-7" />
              </Link>
              <Link href="#" className="text-foreground/70 hover:text-primary transition-colors">
                <Github className="h-7 w-7" />
              </Link>
              <Link href="#" className="text-foreground/70 hover:text-primary transition-colors">
                <Mail className="h-7 w-7" />
              </Link>
              <Link href="#" className="text-foreground/70 hover:text-primary transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
