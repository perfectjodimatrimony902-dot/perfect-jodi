"use client";

import { Link } from "@/lib/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Headphones,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormField } from "@/components/common/FormField";
import { BRAND } from "@/config/brand";
import { submitEnquiry } from "@/lib/actions";
import { useDemoState } from "@/lib/store";
import { contactSchema, fieldErrors } from "@/lib/validation";

const EMPTY = { name: "", email: "", phone: "", subject: "", message: "" };

const QUICK_TOPICS = [
  "Profile Verification",
  "Membership & Plans",
  "Kundali Matching Help",
  "Report / Safety Concern",
];

const HELP_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "Quick Profile Review",
    text: "New profiles and photo updates are typically screened within a few working hours.",
  },
  {
    icon: Headphones,
    title: "Family-Friendly Support",
    text: "Parents, siblings, and candidates can reach out anytime for guided assistance.",
  },
  {
    icon: Clock,
    title: "One Working Day SLA",
    text: "Every genuine message receives a personal response from our support team within 24 hours.",
  },
];

export default function ContactPage() {
  const { settings } = useDemoState();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const set =
    (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = fieldErrors(contactSchema, form);
    setErrors(r.errors);
    if (!r.data) {
      toast.error("Please fix the highlighted fields.");
      return;
    }
    setSubmitting(true);
    const data = r.data;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      setSubmitting(false);

      if (!res.ok || !result.ok) {
        toast.error(result.error || "Failed to submit message. Please try again.");
        return;
      }

      submitEnquiry(data);
      setDone(true);
      setForm(EMPTY);
      toast.success("Message sent successfully! Saved to database.");
    } catch {
      submitEnquiry(data);
      setSubmitting(false);
      setDone(true);
      setForm(EMPTY);
      toast.success("Message sent. We'll get back to you soon.");
    }
  };

  const info = [
    {
      icon: Mail,
      label: "Email Support",
      value: settings.contactEmail,
      hint: "Replies within one working day",
    },
    {
      icon: Phone,
      label: "Family Helpline",
      value: settings.contactPhone,
      hint: "Direct assistance for members & parents",
    },
    {
      icon: MapPin,
      label: "Office Address",
      value: BRAND.address,
      hint: "Bengaluru, Karnataka",
    },
    {
      icon: Clock,
      label: "Support Hours",
      value: "Mon–Sat, 10am – 7pm IST",
      hint: "Closed on Sundays & public holidays",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Warm Editorial Hero Header */}
      <section className="relative overflow-hidden border-b border-border/80 bg-gradient-to-b from-secondary/60 via-secondary/25 to-background py-10 sm:py-14">
        <div className="pointer-events-none absolute -right-24 -top-20 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-56 w-56 rounded-full bg-primary/8 blur-3xl" />

        <div className="container-page relative z-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs text-muted-foreground"
          >
            <Link to="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="font-medium text-foreground">Contact Us</span>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1 text-xs font-semibold text-gold-foreground">
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            <span>Dedicated Care · Replies Within One Working Day</span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            We&apos;re Here to <span className="text-primary">Help Your Family</span>
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Have a question about creating a profile, membership benefits, or Kundali matching?
            Reach out to the {settings.siteName} support team anytime.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="container-page py-12 sm:py-16">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.45fr] lg:gap-10">
          {/* Left Column: Contact Info Cards + Support Promise */}
          <div className="space-y-4">
            {info.map(({ icon: Icon, label, value, hint }) => (
              <div
                key={label}
                className="group flex items-start gap-4 rounded-2xl border border-border/80 bg-card p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-gold">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-gold-foreground/80">
                    {label}
                  </p>
                  <p className="mt-0.5 break-words text-base font-semibold text-foreground">
                    {value}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>
                </div>
              </div>
            ))}

            {/* Warm Safety & Guidance Card */}
            <div className="rounded-2xl border border-gold/30 bg-gradient-to-br from-primary/8 via-card to-gold/12 p-5 shadow-xs">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-gold shadow-xs">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-foreground">Safe & Confidential Support</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Your contact details and enquiries are kept strictly private and are never
                    shared with third parties.
                  </p>
                  <Link
                    to="/how-it-works"
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    <span>Explore How It Works</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Message Form Card */}
          <div className="rounded-3xl border border-gold/30 bg-card p-6 shadow-sm sm:p-8">
            {done ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/12 text-emerald-600 ring-2 ring-emerald-500/25">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h2 className="mt-5 text-2xl font-bold text-foreground sm:text-3xl">
                  Thank You for Writing to Us
                </h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Your message has been received by our care team. We will get back to you within
                  one working day.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Button
                    variant="gold"
                    className="rounded-xl font-bold"
                    onClick={() => setDone(false)}
                  >
                    Send Another Message
                  </Button>
                  <Button asChild variant="outline" className="rounded-xl">
                    <Link to="/profiles">Browse Profiles</Link>
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-5">
                <div className="flex items-start gap-3.5 border-b border-border/70 pb-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-gold shadow-xs">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                      Send a Message
                    </h2>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      Fill in your details below and select a topic for faster help.
                    </p>
                  </div>
                </div>

                {/* Quick Topic Chips */}
                <div>
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Quick Topic
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_TOPICS.map((topic) => {
                      const active = form.subject === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setForm({ ...form, subject: topic })}
                          className={
                            active
                              ? "cursor-pointer rounded-full border border-primary bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-xs transition-all"
                              : "cursor-pointer rounded-full border border-border/80 bg-secondary/50 px-3 py-1 text-xs font-medium text-foreground/80 transition-all hover:border-gold/60 hover:bg-gold/10 hover:text-primary"
                          }
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField id="c-name" label="Your name" error={errors.name}>
                    <Input
                      id="c-name"
                      placeholder="Enter your full name"
                      value={form.name}
                      onChange={set("name")}
                      autoComplete="name"
                    />
                  </FormField>
                  <FormField id="c-email" label="Email" error={errors.email}>
                    <Input
                      id="c-email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={set("email")}
                      autoComplete="email"
                    />
                  </FormField>
                  <FormField id="c-phone" label="Mobile (optional)" error={errors.phone}>
                    <Input
                      id="c-phone"
                      inputMode="numeric"
                      maxLength={10}
                      placeholder="10-digit mobile number"
                      value={form.phone}
                      onChange={set("phone")}
                    />
                  </FormField>
                  <FormField id="c-subject" label="Subject" error={errors.subject}>
                    <Input
                      id="c-subject"
                      placeholder="How can we help?"
                      value={form.subject}
                      onChange={set("subject")}
                    />
                  </FormField>
                  <FormField
                    id="c-message"
                    label="Message"
                    error={errors.message}
                    className="sm:col-span-2"
                  >
                    <Textarea
                      id="c-message"
                      rows={5}
                      placeholder="Share your question, feedback, or profile ID..."
                      value={form.message}
                      onChange={set("message")}
                    />
                  </FormField>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-muted-foreground">
                    We respect your privacy and never send spam.
                  </p>
                  <Button
                    type="submit"
                    variant="gold"
                    size="lg"
                    disabled={submitting}
                    className="rounded-xl px-6 font-bold shadow-sm"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Bottom Support Highlights */}
      <section className="border-t border-border/80 bg-secondary/35 py-12">
        <div className="container-page grid gap-5 sm:grid-cols-3">
          {HELP_HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-border/80 bg-card p-5 shadow-2xs transition-all hover:border-gold/50"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-foreground">{title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
