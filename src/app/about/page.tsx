"use client";

import { Link } from "@/lib/navigation";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronRight,
  HandHeart,
  Heart,
  Lock,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDemoState } from "@/lib/store";

const VALUES = [
  {
    num: "01",
    icon: ShieldCheck,
    tag: "Human Reviewed",
    title: "Trust & Safety",
    text: "Every profile is personally reviewed by our team before appearing in search, and members can report anything that feels out of place.",
  },
  {
    num: "02",
    icon: Users,
    tag: "Family-First",
    title: "Families Welcome",
    text: "Indian marriages bring two families together. Parents, siblings, and relatives can create, co-manage, and shortlist profiles with care.",
  },
  {
    num: "03",
    icon: HandHeart,
    tag: "Consent-First",
    title: "Respect for Choice",
    text: "Connections begin only when both sides accept an interest. Nobody's private contact details are exposed without explicit consent.",
  },
  {
    num: "04",
    icon: Sparkles,
    tag: "Pan-India",
    title: "Diversity of India",
    text: "Search across religions, communities, mother tongues, and cities — respecting every family's unique traditions and expectations.",
  },
];

const STORY_HIGHLIGHTS = [
  "Detailed family, education, career, and lifestyle biodata",
  "Private phone & email protection until mutual acceptance",
  "Built-in Kundali & compatibility insights for peace of mind",
];

export default function AboutPage() {
  const state = useDemoState();
  const members = state.accounts.filter((a) => a.role === "member").length;
  const verifiedProfiles = state.profiles.filter((p) => p.verified).length;
  const citiesCount = new Set(state.profiles.map((p) => p.city).filter(Boolean)).size;
  const stories = state.stories.filter((s) => s.published).length;

  const stats = [
    { icon: Users, label: "Registered Members", value: members },
    { icon: BadgeCheck, label: "Verified Profiles", value: verifiedProfiles },
    { icon: MapPin, label: "Cities Represented", value: citiesCount },
    { icon: Heart, label: "Success Stories", value: stories },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Split Editorial Hero Section */}
      <section className="relative overflow-hidden border-b border-border/80 bg-gradient-to-b from-secondary/60 via-secondary/25 to-background py-12 sm:py-16">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-primary/8 blur-3xl" />

        <div className="container-page relative z-10 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex items-center gap-1.5 text-xs text-muted-foreground"
            >
              <Link to="/" className="transition-colors hover:text-primary">
                Home
              </Link>
              <ChevronRight className="h-3 w-3" />
              <span className="font-medium text-foreground">About Us</span>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1 text-xs font-semibold text-gold-foreground">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span>जहाँ रिश्ते बनें खास · India-First Matrimony</span>
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              Bringing Families Together with{" "}
              <span className="text-primary">Warmth, Privacy & Respect</span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {state.settings.siteName} is crafted for modern Indian individuals and families seeking
              meaningful, lifelong partnerships rooted in shared values and mutual trust.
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
                className="rounded-xl border-border/80 bg-card/80 font-semibold hover:border-gold/60"
              >
                <Link to="/profiles">Browse Profiles</Link>
              </Button>
            </div>
          </div>

          {/* Framed Visual Card */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-gold/35 bg-card p-2 shadow-lg">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <img
                  src="/slides/slide-families.jpg"
                  alt="Smiling Indian family celebrating together at a wedding ceremony"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-950/15 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-white/20 bg-stone-950/55 px-4 py-3 text-white backdrop-blur-md">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold/20 text-gold">
                      <Lock className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-bold tracking-wide text-gold uppercase">
                        Privacy First
                      </p>
                      <p className="text-xs text-white/90">
                        Verified profiles & consent-only sharing
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="container-page -mt-6 relative z-20 sm:-mt-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 sm:gap-5">
          {stats.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="group rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15 transition-colors group-hover:bg-primary group-hover:text-gold">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="h-1.5 w-8 rounded-full bg-gold/40 transition-all group-hover:w-12 group-hover:bg-gold" />
              </div>
              <div className="mt-4 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                {value}
              </div>
              <div className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
                {label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story Section */}
      <section className="container-page py-14 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-card p-2 shadow-md">
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xl">
                <img
                  src="/slides/slide-mandap.jpg"
                  alt="Traditional Indian wedding ceremony under floral mandap"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-5 right-5 text-sm font-medium italic text-white/95 drop-shadow">
                  &ldquo;Finding a life partner in India is rarely a solo journey — it is a shared
                  blessing for two families.&rdquo;
                </p>
              </div>
            </div>
          </div>

          <div className="order-1 space-y-5 lg:order-2">
            <div>
              <span className="eyebrow">Our Story</span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Matchmaking, the way families actually do it
              </h2>
            </div>

            <p className="text-base leading-relaxed text-foreground/85">
              We started with a simple observation: finding a life partner in India involves both
              heart and family wisdom. Parents care about shared values, siblings look for genuine
              compatibility, and everyone wants a safe, dignified experience.
            </p>

            <p className="text-base leading-relaxed text-foreground/85">
              So we created a calm, clutter-free space where thorough profiles, transparent partner
              expectations, and consent-first connections come together — without exposing
              anyone&apos;s phone number or email prematurely.
            </p>

            <ul className="space-y-2.5 pt-1">
              {STORY_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-foreground/90">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="rounded-xl border border-border/70 bg-secondary/45 px-4 py-2.5 text-xs text-muted-foreground">
              Note: This is a demonstration platform. Sample member profiles and stories shown are
              for preview purposes.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="border-y border-border/80 bg-secondary/35 py-14 sm:py-18">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">What We Stand For</span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Our Core Values
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Every feature on {state.settings.siteName} is guided by four promises we make to every
              bride, groom, and family.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {VALUES.map(({ num, icon: Icon, tag, title, text }) => (
              <div
                key={title}
                className="group rounded-3xl border border-border/80 bg-card p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-md sm:p-7"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/15 bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-gold">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-full bg-gold/15 px-2.5 py-0.5 text-[11px] font-semibold text-gold-foreground">
                      {tag}
                    </span>
                    <span className="text-2xl font-bold text-gold/75">{num}</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Royal Call To Action Banner */}
      <section className="container-page py-14 sm:py-18">
        <div className="hero-panel relative overflow-hidden rounded-3xl border border-gold/40 p-8 text-center shadow-lg sm:p-12">
          <div className="relative z-10 mx-auto max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-4 py-1 text-xs font-semibold text-gold backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span>A Journey Towards Forever ❤️</span>
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
              Begin Your Family&apos;s Search with Confidence
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
              Create a free profile in minutes and connect with verified families who share your
              values and vision for the future.
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-3.5">
              <Button asChild variant="gold" size="xl" className="font-bold shadow-md">
                <Link to="/register">
                  Join for Free <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="xl"
                className="border-white/30 bg-white/10 font-semibold text-white hover:bg-white/20 hover:text-white"
              >
                <Link to="/how-it-works">See How It Works</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
