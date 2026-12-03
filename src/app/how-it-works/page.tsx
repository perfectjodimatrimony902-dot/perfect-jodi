"use client";

import { Link } from "@/lib/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Eye,
  Heart,
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
  UserPlus,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDemoState } from "@/lib/store";

const STEPS = [
  {
    num: "01",
    icon: UserPlus,
    title: "Register for Free",
    description:
      "Create an account for yourself, your son, daughter, or sibling in under two minutes with secure mobile verification.",
    points: [
      "Select profile ownership — self, parent, or sibling.",
      "Quick mobile OTP verification ensures verified authenticity.",
      "100% free account creation with zero spam calls.",
    ],
    tag: "2 Mins Setup",
  },
  {
    num: "02",
    icon: ShieldCheck,
    title: "Build Your Biodata",
    description:
      "Share your education, career achievements, family background, lifestyle values, and partner preferences.",
    points: [
      "Structured sections for personal, education, career, and family background.",
      "Discreet photo privacy: keep photos public or reveal upon mutual interest.",
      "Every profile is manually reviewed by our team before appearing in search.",
    ],
    tag: "Hand-Screened",
  },
  {
    num: "03",
    icon: Search,
    title: "Discover Compatible Matches",
    description:
      "Search with detailed community filters or review curated matches based on your family's preferences.",
    points: [
      "Filter by religion, community, mother tongue, city, education, and diet.",
      "See compatibility estimates based on your stated partner preferences.",
      "Shortlist favorite profiles to review together with your family.",
    ],
    tag: "Smart Filters",
  },
  {
    num: "04",
    icon: Heart,
    title: "Connect with Families",
    description:
      "Express interest with one click, exchange messages securely, and take the conversation forward with confidence.",
    points: [
      "Consent-first model: contact details are never exposed to strangers.",
      "Once mutual interest is accepted, message directly on the platform.",
      "Arrange dignified family phone calls or meetings at your own pace.",
    ],
    tag: "Consent-First",
  },
];

const SAFETY_TIPS = [
  {
    icon: ShieldCheck,
    title: "100% Manually Screened",
    text: "Every profile and photo is reviewed by our verification team before appearing in search.",
  },
  {
    icon: Lock,
    title: "Strict Contact Privacy",
    text: "Phone numbers and emails are never visible on public profiles. Shared only when both families agree.",
  },
  {
    icon: Users,
    title: "Family-First Search",
    text: "Parents, siblings, and individuals can search together and shortlist prospective matches collaboratively.",
  },
  {
    icon: Eye,
    title: "Safe First Meetings",
    text: "Always meet prospective matches for the first time in a comfortable public place, ideally with family.",
  },
];

export default function HowItWorksPage() {
  const { settings } = useDemoState();

  return (
    <div className="min-h-screen bg-background">
      {/* Split Editorial Page Header */}
      <section className="relative overflow-hidden border-b border-border/80 bg-gradient-to-b from-secondary/70 via-secondary/30 to-background py-12 sm:py-16">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-60 w-60 rounded-full bg-primary/8 blur-3xl" />

        <div className="container-page relative z-10 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex items-center gap-1.5 text-xs text-muted-foreground"
            >
              <Link to="/" className="transition-colors hover:text-primary">
                Home
              </Link>
              <ChevronRight className="h-3 w-3" />
              <span className="font-medium text-foreground">How It Works</span>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1 text-xs font-semibold text-gold-foreground">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span>Simple, Dignified &amp; Safe Matrimony</span>
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              How <span className="text-primary">{settings.siteName}</span> Works
            </h1>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Four calm, thoughtful steps designed to make finding your life partner effortless,
              transparent, and respected by both candidate and family.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Button asChild variant="gold" size="lg" className="rounded-xl font-bold shadow-sm">
                <Link to="/register">
                  Register Free <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-xl border-border/80 bg-card/85 font-semibold hover:border-gold/60"
              >
                <Link to="/profiles">Browse Profiles</Link>
              </Button>
            </div>
          </div>

          {/* Framed Visual Card */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-gold/35 bg-card p-2 shadow-lg">
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xl">
                <img
                  src="/slides/slide-hands.jpg"
                  alt="Sacred Indian wedding ring ceremony with mehndi and bridal bangles"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-950/15 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl border border-white/20 bg-stone-950/55 px-4 py-3 text-white backdrop-blur-md">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold/20 text-gold">
                    <Heart className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-wide text-gold uppercase">
                      Consent-First Journey
                    </p>
                    <p className="text-xs text-white/90">
                      From free biodata to verified family introductions in 4 calm steps
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Connected Desktop Milestone Track + 4-Step Cards */}
      <section className="container-page py-12 sm:py-16">
        <div className="relative mx-auto mb-10 hidden max-w-4xl items-center justify-between px-6 md:flex">
          <div className="pointer-events-none absolute left-12 right-12 top-5 h-0.5 bg-gradient-to-r from-gold/35 via-primary/40 to-gold/35" />
          {STEPS.map((s) => (
            <div key={s.num} className="group relative z-10 flex flex-col items-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-gold bg-card text-sm font-bold text-primary shadow-sm transition-transform group-hover:scale-110">
                {s.num}
              </div>
              <span className="mt-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                {s.tag}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="group flex flex-col justify-between rounded-3xl border border-border/80 bg-card p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-lg sm:p-8"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-gold">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="rounded-full bg-gold/15 px-3 py-0.5 text-[11px] font-semibold text-gold-foreground">
                        {step.tag}
                      </span>
                      <span className="text-3xl font-bold text-gold/80 transition-colors group-hover:text-gold">
                        {step.num}
                      </span>
                    </div>
                  </div>

                  <h2 className="text-2xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
                    {step.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {step.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm text-foreground/85">
                    {step.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-4 text-xs font-semibold text-muted-foreground">
                  <span>Step {step.num} of 04</span>
                  <span className="font-bold text-primary">{step.tag}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Safety & Family-First Guarantee */}
      <section className="border-y border-border/80 bg-secondary/35 py-12 sm:py-16">
        <div className="container-page">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              Trust &amp; Family Safety
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Built on Dignity, Protected with Care
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Every interaction on {settings.siteName} is designed with safety, consent, and family
              peace of mind.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SAFETY_TIPS.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="group flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-md"
              >
                <div>
                  <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-gold">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-foreground">{title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Royal Call To Action */}
      <section className="container-page py-14 sm:py-18">
        <div className="hero-panel relative overflow-hidden rounded-3xl border border-gold/40 p-8 text-center text-white shadow-lg sm:p-12">
          <div className="relative z-10 mx-auto max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-4 py-1 text-xs font-semibold text-gold backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span>जहाँ रिश्ते बनें खास · A Journey Towards Forever ❤️</span>
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
              Ready to Find Your Life Partner?
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
              Join verified brides, grooms, and families discovering meaningful connections with
              trust and respect.
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-3.5">
              <Button
                asChild
                variant="gold"
                size="xl"
                className="cursor-pointer font-bold shadow-md"
              >
                <Link to="/register">
                  Register Free <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="xl"
                className="cursor-pointer border-white/30 bg-white/10 font-semibold text-white hover:bg-white/20 hover:text-white"
              >
                <Link to="/profiles">Browse Profiles</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
