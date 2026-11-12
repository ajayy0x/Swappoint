import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowLeftRight,
  BadgeCheck,
  Banknote,
  Check,
  CheckCircle2,
  Handshake,
  MessageCircle,
  PackageSearch,
  Repeat2,
  Scale,
  Sparkles,
  Tag,
  Target,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/site/EmptyState";
import { MoneyStat, ConfidenceBadge } from "@/components/site/ValueBits";
import { StatusPill } from "@/components/site/OfferRow";
import { getOffer, offerValues, TRANSACTION_STEPS, type Offer } from "@/data/offers";
import type { Listing } from "@/data/listings";
import { cashDifference, describeCashDifference, formatNaira, formatRange } from "@/lib/valuation";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/offers/$id")({
  loader: ({ params }) => {
    const offer = getOffer(params.id);
    if (!offer) throw notFound();
    return { offer };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `Offer ${loaderData.offer.id.toUpperCase()} — Swappoint` : "Offer unavailable — Swappoint" },
      { name: "description", content: "Review AI values, the cash difference and the progress of your swap or cash offer." },
      { property: "og:title", content: "Swap offer — Swappoint" },
      { property: "og:description", content: "Review AI values, the cash difference and transaction progress." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  notFoundComponent: () => (
    <div className="container-page py-20">
      <EmptyState icon={PackageSearch} title="Offer not found" description="This offer may have been withdrawn." action={<Button asChild><Link to="/dashboard"><ArrowLeft /> Back to dashboard</Link></Button>} />
    </div>
  ),
  component: OfferPage,
});

function OfferPage() {
  const { offer: initial } = Route.useLoaderData();
  const [offer, setOffer] = useState<Offer>(initial);
  const [counter, setCounter] = useState("");
  const [showCounter, setShowCounter] = useState(false);
  const { requested, offered, requestedValue, offeredValue } = offerValues(offer);
  const diff = cashDifference(offeredValue, requestedValue);
  const who = describeCashDifference(diff);
  const canRespond = offer.direction === "received" && (offer.status === "pending" || offer.status === "countered");

  const accept = () => {
    setOffer((o) => ({ ...o, status: "accepted", step: 1, agreedValue: o.type === "swap" ? requestedValue : offeredValue }));
    toast.success("Offer accepted — arrange inspection next");
  };
  const reject = () => {
    setOffer((o) => ({ ...o, status: "rejected" }));
    toast("Offer rejected");
  };
  const sendCounter = () => {
    const v = Number(counter.replace(/\D/g, ""));
    if (!v) return;
    setOffer((o) => ({ ...o, status: "countered" }));
    setShowCounter(false);
    toast.success(`Counteroffer of ${formatNaira(v)} sent`);
  };
  const advance = () => setOffer((o) => ({ ...o, step: Math.min(4, o.step + 1), status: o.step + 1 >= 4 ? "completed" : "in_progress" }));

  return (
    <div className="bg-surface">
      <div className="container-page py-10">
        <Link to="/dashboard" className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-primary-deep">
          <ArrowLeft className="h-4 w-4" /> Back to dashboard
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              {offer.type === "swap" ? <ArrowLeftRight className="h-4 w-4" /> : <Banknote className="h-4 w-4" />}
              {offer.type === "swap" ? "Swap proposal" : "Cash offer"} · {offer.direction === "received" ? "Received" : "Sent"}
            </p>
            <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{requested.title}</h1>
          </div>
          <StatusPill status={offer.status} />
        </div>

        {/* Progress tracker */}
        <div className="mt-8 rounded-3xl border border-border bg-card p-6">
          <ol className="grid grid-cols-5 gap-2">
            {TRANSACTION_STEPS.map((s, i) => {
              const done = i <= offer.step && offer.status !== "rejected";
              return (
                <li key={s} className="relative flex flex-col items-center text-center">
                  {i > 0 && <span className={cn("absolute right-1/2 top-4 -z-0 h-0.5 w-full", i <= offer.step && offer.status !== "rejected" ? "bg-primary" : "bg-border")} />}
                  <span className={cn("relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2", done ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-muted-foreground")}>
                    {done ? <Check className="h-4 w-4" /> : <span className="text-xs font-bold">{i + 1}</span>}
                  </span>
                  <span className={cn("mt-2 text-[11px] font-semibold leading-tight sm:text-xs", done ? "text-primary-deep" : "text-muted-foreground")}>{s}</span>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_380px]">
          <div className="space-y-6">
            <div className="grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
              <ItemPanel title="Requested item" listing={requested} />
              <div className="flex items-center justify-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow">
                  <Repeat2 className="h-5 w-5" />
                </span>
              </div>
              {offered ? (
                <ItemPanel title="Offered item" listing={offered} />
              ) : (
                <div className="flex flex-col justify-center rounded-3xl border border-border bg-card p-6">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground"><Banknote className="h-4 w-4 text-primary" /> Cash offered</p>
                  <p className="mt-2 font-display text-3xl font-bold">{formatNaira(offeredValue)}</p>
                  <p className="mt-1 text-xs text-muted-foreground">Asking price {formatNaira(requested.askingPrice)}</p>
                </div>
              )}
            </div>
            <div className="rounded-3xl border border-border bg-card p-6">
              <p className="flex items-center gap-2 text-sm font-semibold"><MessageCircle className="h-4 w-4 text-primary" /> Message from {offer.counterparty.name} {offer.counterparty.verified && <BadgeCheck className="h-4 w-4 text-primary" />}</p>
              <p className="mt-2 text-sm text-muted-foreground">"{offer.message}"</p>
            </div>
          </div>

          <aside className="space-y-4">
            <div className="rounded-3xl border border-border bg-card p-6">
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold"><Scale className="h-5 w-5 text-primary" /> Deal breakdown</h2>
              <div className="mt-4 space-y-3">
                <MoneyStat label={offer.type === "swap" ? "Offered value (AI)" : "Offer"} icon={offer.type === "swap" ? Sparkles : Banknote} value={formatNaira(offeredValue)} />
                <MoneyStat label="Requested value (AI)" icon={Target} value={formatNaira(requestedValue)} />
                <MoneyStat
                  label="Cash difference"
                  icon={Banknote}
                  tone="deep"
                  value={formatNaira(diff)}
                  hint={`Offered − Requested. ${who.payer === "offerer" ? `${offer.direction === "sent" ? "You add" : `${offer.counterparty.name.split(" ")[0]} adds`} ${formatNaira(who.amount)}` : who.payer === "receiver" ? `${offer.direction === "received" ? "You add" : `${offer.counterparty.name.split(" ")[0]} adds`} ${formatNaira(who.amount)}` : "Balanced deal"}`}
                />
                {offer.agreedValue && <MoneyStat label="Agreed value" icon={Handshake} tone="primary" value={formatNaira(offer.agreedValue)} />}
              </div>
            </div>

            {canRespond && (
              <div className="space-y-2 rounded-3xl border border-border bg-card p-6">
                <Button size="lg" className="w-full" onClick={accept}><CheckCircle2 /> Accept</Button>
                <Button size="lg" variant="outline" className="w-full" onClick={() => setShowCounter((s) => !s)}><ArrowLeftRight /> Counteroffer</Button>
                {showCounter && (
                  <div className="flex gap-2 pt-1">
                    <div className="relative flex-1">
                      <Banknote className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
                      <Input inputMode="numeric" placeholder="Amount (₦)" value={counter} onChange={(e) => setCounter(e.target.value)} className="h-10 rounded-xl pl-9" />
                    </div>
                    <Button onClick={sendCounter}><Check /> Send</Button>
                  </div>
                )}
                <Button size="lg" variant="ghost" className="w-full text-destructive" onClick={reject}><X /> Reject</Button>
              </div>
            )}

            {(offer.status === "accepted" || offer.status === "in_progress") && (
              <div className="rounded-3xl border border-primary/30 bg-primary-soft p-6">
                <p className="text-sm font-semibold text-primary-deep">Next step: {TRANSACTION_STEPS[Math.min(4, offer.step + 1)]}</p>
                <Button className="mt-3 w-full" onClick={advance}><CheckCircle2 /> Mark as done</Button>
              </div>
            )}
            {offer.status === "completed" && (
              <div className="flex items-center gap-3 rounded-3xl bg-gradient-deep p-6 text-primary-foreground">
                <Handshake className="h-6 w-6 text-primary" /> <p className="font-semibold">Deal completed. Enjoy your new item!</p>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}

function ItemPanel({ title, listing }: { title: string; listing: Listing }) {
  return (
    <Link to="/listing/$id" params={{ id: listing.id }} className="overflow-hidden rounded-3xl border border-border bg-card transition-shadow hover:shadow-card">
      <img src={listing.image} alt={listing.title} width={1024} height={768} className="aspect-[16/10] w-full object-cover" />
      <div className="space-y-2 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{title}</p>
        <p className="font-semibold">{listing.title}</p>
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1 text-sm font-semibold text-primary-deep"><Sparkles className="h-3.5 w-3.5 text-primary" /> {formatRange(listing.aiValue, true)}</span>
          <ConfidenceBadge level={listing.confidence} compact />
        </div>
        <p className="flex items-center gap-1 text-xs text-muted-foreground"><Tag className="h-3.5 w-3.5" /> Asking {formatNaira(listing.askingPrice)}</p>
      </div>
    </Link>
  );
}
