import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  BadgeCheck,
  CheckCircle2,
  Circle,
  Eye,
  Heart,
  IdCard,
  Inbox,
  LayoutGrid,
  Mail,
  PackageCheck,
  Phone,
  PlusCircle,
  Send,
  ShieldCheck,
  Store,
  Timer,
  TrendingUp,
  User,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ListingCard } from "@/components/site/ListingCard";
import { EmptyState } from "@/components/site/EmptyState";
import { OfferRow } from "@/components/site/OfferRow";
import { getListing, myListingIds, savedListingIds } from "@/data/listings";
import { offers } from "@/data/offers";
import { formatNairaCompact } from "@/lib/valuation";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Your Listings, Offers & Swaps | Swappoint" },
      { name: "description", content: "Manage your listings, offers, transactions, saved items and verification on Swappoint." },
      { property: "og:title", content: "Swappoint Dashboard" },
      { property: "og:description", content: "Manage your listings, offers and swaps." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Dashboard,
});

const TABS = [
  { id: "listings", label: "My Listings", icon: LayoutGrid },
  { id: "received", label: "Received Offers", icon: Inbox },
  { id: "sent", label: "Sent Offers", icon: Send },
  { id: "active", label: "Active Transactions", icon: Timer },
  { id: "completed", label: "Completed", icon: PackageCheck },
  { id: "saved", label: "Saved Items", icon: Heart },
  { id: "profile", label: "Profile & Verification", icon: User },
] as const;
type Tab = (typeof TABS)[number]["id"];

function Dashboard() {
  const [tab, setTab] = useState<Tab>("listings");
  const mine = myListingIds.map((id) => getListing(id)!);
  const saved = savedListingIds.map((id) => getListing(id)!);
  const received = offers.filter((o) => o.direction === "received" && o.status !== "completed");
  const sent = offers.filter((o) => o.direction === "sent" && (o.status === "pending" || o.status === "countered"));
  const active = offers.filter((o) => o.status === "accepted" || o.status === "in_progress");
  const completed = offers.filter((o) => o.status === "completed");
  const counts: Partial<Record<Tab, number>> = {
    listings: mine.length,
    received: received.length,
    sent: sent.length,
    active: active.length,
    completed: completed.length,
    saved: saved.length,
  };

  return (
    <div className="bg-surface">
      <div className="container-page py-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm text-muted-foreground">Welcome back,</p>
            <h1 className="flex items-center gap-2 text-3xl font-bold">Tolu Adebayo <BadgeCheck className="h-6 w-6 text-primary" /></h1>
          </div>
          <Button asChild size="lg">
            <Link to="/sell"><PlusCircle /> List an item</Link>
          </Button>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Stat icon={Store} label="Active listings" value={String(mine.length)} />
          <Stat icon={Inbox} label="New offers" value={String(received.length)} />
          <Stat icon={Wallet} label="Listing value" value={formatNairaCompact(mine.reduce((s, l) => s + l.askingPrice, 0))} />
          <Stat icon={Eye} label="Views this week" value={mine.reduce((s, l) => s + l.views, 0).toLocaleString()} />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[240px_1fr]">
          <nav className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={cn(
                  "flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-colors",
                  tab === t.id ? "bg-primary text-primary-foreground shadow-glow" : "bg-background text-foreground hover:bg-accent",
                )}
              >
                <t.icon className="h-4 w-4" />
                <span className="flex-1">{t.label}</span>
                {counts[t.id] !== undefined && (
                  <span className={cn("rounded-full px-2 text-xs", tab === t.id ? "bg-primary-foreground/20" : "bg-surface text-muted-foreground")}>{counts[t.id]}</span>
                )}
              </button>
            ))}
          </nav>

          <div className="min-w-0">
            {tab === "listings" && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {mine.map((l, i) => <ListingCard key={l.id} listing={l} index={i} />)}
              </div>
            )}
            {tab === "received" && <OfferList items={received} emptyIcon={Inbox} emptyTitle="No offers yet" />}
            {tab === "sent" && <OfferList items={sent} emptyIcon={Send} emptyTitle="You haven't sent any offers" />}
            {tab === "active" && <OfferList items={active} emptyIcon={Timer} emptyTitle="No active transactions" />}
            {tab === "completed" && <OfferList items={completed} emptyIcon={PackageCheck} emptyTitle="No completed deals yet" />}
            {tab === "saved" && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {saved.map((l, i) => <ListingCard key={l.id} listing={l} index={i} />)}
              </div>
            )}
            {tab === "profile" && <Profile />}
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <p className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"><Icon className="h-4 w-4 text-primary" /> {label}</p>
      <p className="mt-2 font-display text-2xl font-bold">{value}</p>
    </div>
  );
}

function OfferList({ items, emptyIcon, emptyTitle }: { items: typeof offers; emptyIcon: React.ComponentType<{ className?: string }>; emptyTitle: string }) {
  if (!items.length)
    return (
      <EmptyState
        icon={emptyIcon}
        title={emptyTitle}
        description="Browse the marketplace to find something worth swapping for."
        action={<Button asChild><Link to="/marketplace"><Store /> Explore marketplace</Link></Button>}
      />
    );
  return <div className="space-y-3">{items.map((o) => <OfferRow key={o.id} offer={o} />)}</div>;
}

function Profile() {
  const checks = [
    { icon: Mail, label: "Email verified", done: true },
    { icon: Phone, label: "Phone number verified", done: true },
    { icon: IdCard, label: "Government ID (NIN / Driver's licence)", done: true },
    { icon: ShieldCheck, label: "Bank account (BVN) for payouts", done: false },
  ];
  const pct = Math.round((checks.filter((c) => c.done).length / checks.length) * 100);
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="rounded-3xl border border-border bg-card p-6">
        <div className="flex items-center gap-4">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-primary font-display text-xl font-bold text-primary-foreground">TA</span>
          <div>
            <p className="flex items-center gap-1.5 font-display text-lg font-semibold">Tolu Adebayo <BadgeCheck className="h-5 w-5 text-primary" /></p>
            <p className="text-sm text-muted-foreground">Lekki, Lagos · Member since Mar 2024</p>
          </div>
        </div>
        <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl bg-surface p-3"><dt className="text-xs text-muted-foreground">Rating</dt><dd className="font-display font-bold">4.9</dd></div>
          <div className="rounded-xl bg-surface p-3"><dt className="text-xs text-muted-foreground">Trades</dt><dd className="font-display font-bold">32</dd></div>
          <div className="rounded-xl bg-surface p-3"><dt className="flex items-center justify-center gap-1 text-xs text-muted-foreground"><TrendingUp className="h-3 w-3" /> Reply</dt><dd className="font-display font-bold">~1h</dd></div>
        </dl>
      </div>
      <div className="rounded-3xl border border-border bg-card p-6">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-display font-semibold"><ShieldCheck className="h-5 w-5 text-primary" /> Verification</h3>
          <span className="text-sm font-bold text-primary-deep">{pct}%</span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-accent"><div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} /></div>
        <ul className="mt-5 space-y-3">
          {checks.map((c) => (
            <li key={c.label} className="flex items-center gap-3 text-sm">
              <c.icon className="h-4 w-4 text-muted-foreground" />
              <span className="flex-1">{c.label}</span>
              {c.done ? <CheckCircle2 className="h-5 w-5 text-primary" /> : <Circle className="h-5 w-5 text-muted-foreground" />}
            </li>
          ))}
        </ul>
        <Button variant="outline" className="mt-5 w-full"><IdCard /> Complete verification</Button>
      </div>
    </div>
  );
}
