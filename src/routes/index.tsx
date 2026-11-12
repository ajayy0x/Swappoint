import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeftRight,
  BadgeCheck,
  Camera,
  Car,
  Clock,
  Cpu,
  Flame,
  Handshake,
  Lock,
  MessageSquareWarning,
  PlusCircle,
  ScanSearch,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Store,
  TrendingUp,
  UserCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/site/Logo";
import { ListingCard } from "@/components/site/ListingCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ConfidenceBadge } from "@/components/site/ValueBits";
import { listings } from "@/data/listings";
import { formatNairaCompact, formatRange } from "@/lib/valuation";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Swappoint — Everything Has Value. Everything Can Be Swapped." },
      {
        name: "description",
        content:
          "Swap or sell phones and cars across Nigeria. Every listing gets an AI valuation so you always know what your item is worth.",
      },
      { property: "og:title", content: "Swappoint — Everything Has Value" },
      {
        property: "og:description",
        content: "Swap or sell phones and cars across Nigeria with AI-powered valuations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const featured = listings.filter((l) => l.featured);
const recent = [...listings].sort((a, b) => a.postedDaysAgo - b.postedDaysAgo).slice(0, 4);
const phones = listings.filter((l) => l.category === "phones").slice(0, 4);
const cars = listings.filter((l) => l.category === "cars").slice(0, 4);

function Index() {
  return (
    <>
      <Hero />
      <div className="container-page space-y-20 py-16">
        <section>
          <SectionHeading icon={Star} eyebrow="Hand-picked" title="Featured Listings" link={{ label: "View all" }} />
          <Grid items={featured} />
        </section>
        <section>
          <SectionHeading icon={Clock} eyebrow="Just in" title="Recently Added" link={{ label: "See more" }} />
          <Grid items={recent} />
        </section>
        <section>
          <SectionHeading icon={Smartphone} eyebrow="Trending" title="Popular Phones" link={{ label: "All phones", category: "phones" }} />
          <Grid items={phones} />
        </section>
        <section>
          <SectionHeading icon={Car} eyebrow="On the road" title="Available Cars" link={{ label: "All cars", category: "cars" }} />
          <Grid items={cars} />
        </section>
      </div>
      <HowItWorks />
      <AiExplainer />
      <TrustSafety />
      <FinalCta />
    </>
  );
}

function Grid({ items }: { items: typeof listings }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((l, i) => (
        <ListingCard key={l.id} listing={l} index={i} />
      ))}
    </div>
  );
}

function Hero() {
  const a = listings[0];
  const b = listings[8];
  return (
    <section className="relative overflow-hidden bg-hero">
      <div className="pointer-events-none absolute inset-0 grid-dots opacity-60 [mask-image:radial-gradient(70%_60%_at_50%_40%,black,transparent)]" />
      <div className="container-page relative grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_1fr] lg:py-24">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary-deep">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> AI-valued phones &amp; cars across Nigeria
          </span>
          <h1 className="mt-6 text-4xl font-extrabold uppercase leading-[1.05] text-primary-deep sm:text-5xl lg:text-6xl">
            Everything has <span className="text-gradient-primary">value.</span>
            <br />
            Everything can be <span className="text-gradient-primary">swapped.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            List your phone or car, get an instant AI valuation, then sell for cash or swap for what
            you really want — with the difference calculated for you.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="xl">
              <Link to="/marketplace">
                <Store /> Explore Marketplace
              </Link>
            </Button>
            <Button asChild size="xl" variant="outline">
              <Link to="/sell">
                <PlusCircle /> List an Item
              </Link>
            </Button>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4">
            {[
              { icon: TrendingUp, k: "₦2.4B", v: "Value swapped" },
              { icon: UserCheck, k: "18K+", v: "Verified users" },
              { icon: Cpu, k: "<10s", v: "AI valuation" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="flex items-center gap-1 text-xs text-muted-foreground">
                  <s.icon className="h-3.5 w-3.5 text-primary" /> {s.v}
                </dt>
                <dd className="mt-1 font-display text-2xl font-bold text-foreground">{s.k}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto h-[420px] w-full max-w-md">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="absolute inset-0 -m-10 rounded-full bg-primary/20 blur-3xl" />
            <LogoMark className="relative h-40 w-40 animate-float drop-shadow-xl" />
          </div>
          <HeroCard className="left-0 top-2" listing={a} />
          <HeroCard className="bottom-2 right-0" listing={b} />
        </div>
      </div>
    </section>
  );
}

function HeroCard({ listing, className }: { listing: (typeof listings)[number]; className: string }) {
  return (
    <Link
      to="/listing/$id"
      params={{ id: listing.id }}
      className={`absolute w-52 overflow-hidden rounded-2xl border border-border bg-card shadow-lift transition-transform hover:-translate-y-1 ${className}`}
    >
      <img src={listing.image} alt={listing.title} width={1024} height={768} className="aspect-[4/3] w-full object-cover" />
      <div className="space-y-1 p-3">
        <p className="line-clamp-1 text-sm font-semibold">{listing.title}</p>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 text-xs font-semibold text-primary-deep">
            <Sparkles className="h-3 w-3 text-primary" /> {formatNairaCompact(listing.aiValue.low)}–{formatNairaCompact(listing.aiValue.high)}
          </span>
          <ConfidenceBadge level={listing.confidence} compact />
        </div>
      </div>
    </Link>
  );
}

function HowItWorks() {
  const steps = [
    { icon: Camera, title: "List your item", text: "Snap a few photos. Our AI identifies the exact model and specs for you." },
    { icon: Sparkles, title: "Get an AI valuation", text: "See a fair value range with a confidence score, based on live Nigerian market data." },
    { icon: Handshake, title: "Sell or swap", text: "Accept cash or swap. We calculate the cash difference so every deal is fair." },
  ];
  return (
    <section className="bg-surface py-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            <ArrowLeftRight className="h-4 w-4" /> Simple as 1-2-3
          </p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">How Swappoint Works</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="relative rounded-3xl border border-border bg-card p-7 shadow-card">
              <span className="absolute right-6 top-5 font-display text-5xl font-extrabold text-primary/15">
                0{i + 1}
              </span>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AiExplainer() {
  const l = listings[10];
  return (
    <section className="py-20">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            <Cpu className="h-4 w-4" /> AI Valuation
          </p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Know what it's worth before you deal</h2>
          <p className="mt-4 text-muted-foreground">
            Every listing must pass an AI valuation before it goes live. We compare model, year,
            condition, location and recent sales to give you an honest value range.
          </p>
          <ul className="mt-8 space-y-4">
            {[
              { icon: ScanSearch, t: "Identifies the exact model from your photos" },
              { icon: TrendingUp, t: "Uses current Nigerian market prices in Naira" },
              { icon: ShieldCheck, t: "Shows a High, Medium or Low confidence score" },
              { icon: ArrowLeftRight, t: "Calculates the cash difference on every swap" },
            ].map((x) => (
              <li key={x.t} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary-deep">
                  <x.icon className="h-4 w-4" />
                </span>
                <span className="pt-1 text-sm font-medium">{x.t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-gradient-deep p-6 text-primary-foreground shadow-lift sm:p-8">
          <div className="flex items-center gap-4">
            <img src={l.image} alt={l.title} width={1024} height={768} loading="lazy" className="h-20 w-28 rounded-xl object-cover" />
            <div>
              <p className="text-xs text-primary-foreground/70">Valuation report</p>
              <p className="font-display text-lg font-semibold">{l.title}</p>
            </div>
          </div>
          <div className="mt-6 rounded-2xl bg-primary-foreground/10 p-5">
            <p className="flex items-center gap-1.5 text-xs uppercase tracking-wide text-primary-foreground/70">
              <Sparkles className="h-4 w-4 text-primary" /> AI estimated value range
            </p>
            <p className="mt-2 font-display text-3xl font-bold">{formatRange(l.aiValue, true)}</p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-primary-foreground/15">
              <div className="h-full w-[88%] rounded-full bg-primary" />
            </div>
            <p className="mt-2 flex items-center gap-1 text-xs text-primary-foreground/80">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" /> High confidence · 88% match with 214 recent sales
            </p>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs">
            {Object.entries(l.specs).slice(0, 3).map(([k, v]) => (
              <div key={k} className="rounded-xl bg-primary-foreground/10 p-3">
                <p className="text-primary-foreground/60">{k}</p>
                <p className="mt-1 font-semibold">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustSafety() {
  const items = [
    { icon: BadgeCheck, t: "Verified sellers", d: "Phone, email and ID checks so you know who you're dealing with." },
    { icon: Lock, t: "Safe meetups", d: "Suggested public meetup points and inspection checklists." },
    { icon: MessageSquareWarning, t: "Report & block", d: "Flag suspicious listings in one tap. Our team reviews every report." },
    { icon: Flame, t: "No fake prices", d: "AI valuation keeps every listing honest — no listing goes live without it." },
  ];
  return (
    <section className="bg-surface py-20">
      <div className="container-page">
        <SectionHeading icon={ShieldCheck} eyebrow="Trust & Safety" title="Swap with confidence" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((x) => (
            <div key={x.t} className="rounded-2xl border border-border bg-card p-6">
              <x.icon className="h-7 w-7 text-primary" />
              <h3 className="mt-4 font-semibold">{x.t}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{x.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="container-page pt-20">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-deep px-6 py-14 text-center text-primary-foreground sm:px-12">
        <LogoMark className="pointer-events-none absolute -left-12 -top-12 h-56 w-56 opacity-10" />
        <LogoMark className="pointer-events-none absolute -bottom-12 -right-12 h-56 w-56 opacity-10" />
        <h2 className="relative text-3xl font-bold sm:text-4xl">What's your item worth today?</h2>
        <p className="relative mx-auto mt-3 max-w-lg text-primary-foreground/80">
          Get a free AI valuation in seconds. No commitment — list it only when you're ready.
        </p>
        <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild size="xl">
            <Link to="/sell">
              <Sparkles /> Get my free valuation
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
