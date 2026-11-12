import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowLeftRight,
  BadgeCheck,
  Banknote,
  Calendar,
  Eye,
  Flag,
  Heart,
  IdCard,
  MapPin,
  MessageCircle,
  PackageSearch,
  Phone,
  Repeat,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  Target,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ConfidenceBadge, MoneyStat } from "@/components/site/ValueBits";
import { ListingCard } from "@/components/site/ListingCard";
import { EmptyState } from "@/components/site/EmptyState";
import { getListing, listings, myListingIds, PREFERENCE_LABEL, type Listing } from "@/data/listings";
import {
  cashDifference,
  describeCashDifference,
  formatNaira,
  formatRange,
  rangeMidpoint,
} from "@/lib/valuation";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/listing/$id")({
  loader: ({ params }) => {
    const listing = getListing(params.id);
    if (!listing) throw notFound();
    return { listing };
  },
  head: ({ loaderData }) => {
    const l = loaderData?.listing;
    if (!l) return { meta: [{ title: "Listing unavailable — Swappoint" }, { name: "robots", content: "noindex" }] };
    const desc = `${l.title} in ${l.location}. AI value ${formatRange(l.aiValue, true)}, asking ${formatNaira(l.askingPrice)}. ${PREFERENCE_LABEL[l.preference]}.`;
    return {
      meta: [
        { title: `${l.title} — ${formatNaira(l.askingPrice)} | Swappoint` },
        { name: "description", content: desc },
        { property: "og:title", content: `${l.title} | Swappoint` },
        { property: "og:description", content: desc },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="container-page py-20">
      <EmptyState
        icon={PackageSearch}
        title="This listing is no longer available"
        description="It may have been sold or swapped. Explore similar items in the marketplace."
        action={
          <Button asChild>
            <Link to="/marketplace"><ArrowLeft /> Back to marketplace</Link>
          </Button>
        }
      />
    </div>
  ),
  component: ListingDetail,
});

function ListingDetail() {
  const { listing: l } = Route.useLoaderData();
  const [saved, setSaved] = useState(false);
  const [dialog, setDialog] = useState<null | "cash" | "swap" | "message" | "report">(null);
  const [activePhoto, setActivePhoto] = useState(0);
  const related = listings.filter((x) => x.category === l.category && x.id !== l.id).slice(0, 4);
  const mid = rangeMidpoint(l.aiValue);
  const vsAi = l.askingPrice - mid;

  return (
    <div className="container-page py-8">
      <Link to="/marketplace" search={{ category: l.category }} className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-primary-deep">
        <ArrowLeft className="h-4 w-4" /> Back to {l.category}
      </Link>

      <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr]">
        {/* Photos */}
        <div className="space-y-3">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-surface">
            <img src={l.image} alt={l.title} width={1024} height={768} className={cn("aspect-[4/3] w-full object-cover transition-transform", activePhoto === 1 && "scale-125", activePhoto === 2 && "scale-150 object-left")} />
            <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-background/95 px-3 py-1.5 text-xs font-semibold text-primary-deep shadow-sm">
              <Repeat className="h-3.5 w-3.5 text-primary" /> {PREFERENCE_LABEL[l.preference]}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {[0, 1, 2, 3].map((i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActivePhoto(i)}
                aria-label={`Photo ${i + 1}`}
                className={cn("overflow-hidden rounded-xl border-2 bg-surface", activePhoto === i ? "border-primary" : "border-transparent")}
              >
                <img src={l.image} alt="" width={1024} height={768} loading="lazy" className={cn("aspect-[4/3] w-full object-cover", i === 1 && "scale-125", i === 2 && "scale-150 object-left", i === 3 && "scale-x-[-1]")} />
              </button>
            ))}
          </div>

          <div className="rounded-3xl border border-border bg-card p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
              <PackageSearch className="h-5 w-5 text-primary" /> Specifications
            </h2>
            <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
              <Spec k="Brand" v={l.brand} />
              <Spec k="Model" v={l.model} />
              <Spec k="Condition" v={l.condition} />
              {Object.entries(l.specs).map(([k, v]) => (
                <Spec key={k} k={k} v={v} />
              ))}
            </dl>
            <p className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">{l.description}</p>
          </div>
        </div>

        {/* Summary */}
        <div className="space-y-5">
          <div>
            <div className="flex items-start justify-between gap-3">
              <h1 className="text-2xl font-bold sm:text-3xl">{l.title}</h1>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" aria-label="Share" onClick={() => toast.success("Link copied")}><Share2 /></Button>
              </div>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><MapPin className="h-4 w-4 text-primary" /> {l.area}, {l.location}</span>
              <span className="flex items-center gap-1"><Calendar className="h-4 w-4 text-primary" /> {l.postedDaysAgo === 0 ? "Today" : `${l.postedDaysAgo}d ago`}</span>
              <span className="flex items-center gap-1"><Eye className="h-4 w-4 text-primary" /> {l.views.toLocaleString()} views</span>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-deep p-6 text-primary-foreground shadow-lift">
            <div className="flex items-center justify-between gap-2">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary-foreground/75">
                <Sparkles className="h-4 w-4 text-primary" /> AI Estimated Value Range
              </p>
              <ConfidenceBadge level={l.confidence} />
            </div>
            <p className="mt-2 font-display text-3xl font-bold">{formatRange(l.aiValue)}</p>
            <p className="mt-1 text-xs text-primary-foreground/70">Midpoint {formatNaira(mid)} · based on recent Nigerian sales</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <MoneyStat label="Asking Price" icon={Tag} value={formatNaira(l.askingPrice)} />
            <MoneyStat
              label="Vs AI value"
              icon={Target}
              tone="primary"
              value={vsAi === 0 ? "Exact" : `${vsAi > 0 ? "+" : "−"}${formatNaira(Math.abs(vsAi))}`}
              hint={vsAi <= 0 ? "At or below AI midpoint" : "Above AI midpoint"}
            />
          </div>

          {l.desiredItem && (
            <div className="flex items-center gap-3 rounded-2xl border border-primary/30 bg-primary-soft p-4">
              <ArrowLeftRight className="h-5 w-5 shrink-0 text-primary-deep" />
              <p className="text-sm"><span className="font-semibold text-primary-deep">Wants in swap:</span> {l.desiredItem}</p>
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            {l.preference !== "swap" && (
              <Button size="lg" onClick={() => setDialog("cash")}><Banknote /> Make Cash Offer</Button>
            )}
            {l.preference !== "sell" && (
              <Button size="lg" variant={l.preference === "swap" ? "default" : "outline"} onClick={() => setDialog("swap")}><ArrowLeftRight /> Propose a Swap</Button>
            )}
            <Button size="lg" variant="outline" onClick={() => setDialog("message")}><MessageCircle /> Message Seller</Button>
            <Button size="lg" variant="secondary" onClick={() => { setSaved((s) => !s); toast.success(saved ? "Removed from saved" : "Saved to your list"); }}>
              <Heart className={cn(saved && "fill-primary text-primary")} /> {saved ? "Saved" : "Save"}
            </Button>
          </div>

          <SellerCard listing={l} />

          <button type="button" onClick={() => setDialog("report")} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-destructive">
            <Flag className="h-4 w-4" /> Report this listing
          </button>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="mb-6 text-2xl font-bold">Similar {l.category}</h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((r, i) => <ListingCard key={r.id} listing={r} index={i} />)}
        </div>
      </section>

      <CashOfferDialog listing={l} open={dialog === "cash"} onClose={() => setDialog(null)} />
      <SwapDialog listing={l} open={dialog === "swap"} onClose={() => setDialog(null)} />
      <SimpleDialog
        open={dialog === "message"}
        onClose={() => setDialog(null)}
        icon={MessageCircle}
        title={`Message ${l.seller.name}`}
        description="Ask about condition, inspection or meetup. Keep payments on Swappoint."
        placeholder={`Hi, is the ${l.model} still available?`}
        cta="Send message"
        done="Message sent"
      />
      <SimpleDialog
        open={dialog === "report"}
        onClose={() => setDialog(null)}
        icon={Flag}
        title="Report listing"
        description="Tell us what's wrong. Our trust team reviews every report within 24 hours."
        placeholder="e.g. Photos don't match, suspected scam…"
        cta="Submit report"
        done="Report submitted — thank you"
        destructive
      />
    </div>
  );
}

function Spec({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{k}</dt>
      <dd className="mt-0.5 text-sm font-semibold">{v}</dd>
    </div>
  );
}

function SellerCard({ listing: l }: { listing: Listing }) {
  const s = l.seller;
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-primary font-display font-bold text-primary-foreground">{s.initials}</span>
        <div className="flex-1">
          <p className="flex items-center gap-1.5 font-semibold">
            {s.name} {s.verified && <BadgeCheck className="h-4 w-4 text-primary" />}
          </p>
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="h-3.5 w-3.5 fill-primary text-primary" /> {s.rating.toFixed(1)} · {s.trades} trades · since {s.joined}
          </p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
        <Check ok={s.phoneVerified} icon={Phone} label="Phone" />
        <Check ok={s.idVerified} icon={IdCard} label="ID" />
        <Check ok={s.verified} icon={ShieldCheck} label="Seller" />
      </div>
    </div>
  );
}

function Check({ ok, icon: Icon, label }: { ok: boolean; icon: React.ComponentType<{ className?: string }>; label: string }) {
  return (
    <span className={cn("flex items-center justify-center gap-1 rounded-lg py-2 font-semibold", ok ? "bg-primary-soft text-primary-deep" : "bg-surface text-muted-foreground")}>
      <Icon className="h-3.5 w-3.5" /> {label} {ok ? "verified" : "pending"}
    </span>
  );
}

function CashOfferDialog({ listing: l, open, onClose }: { listing: Listing; open: boolean; onClose: () => void }) {
  const [amount, setAmount] = useState(String(rangeMidpoint(l.aiValue)));
  const navigate = useNavigate();
  const value = Number(amount.replace(/\D/g, "")) || 0;
  const diff = value - l.askingPrice;
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="rounded-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2"><Banknote className="h-5 w-5 text-primary" /> Make a cash offer</DialogTitle>
          <DialogDescription>{l.title}</DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-3">
          <MoneyStat label="AI value" icon={Sparkles} value={formatRange(l.aiValue, true)} tone="primary" />
          <MoneyStat label="Asking" icon={Tag} value={formatNaira(l.askingPrice)} />
        </div>
        <label className="space-y-1.5">
          <span className="flex items-center gap-1.5 text-sm font-semibold"><Banknote className="h-4 w-4 text-primary" /> Your offer (₦)</span>
          <Input inputMode="numeric" value={value ? value.toLocaleString("en-NG") : ""} onChange={(e) => setAmount(e.target.value)} className="h-12 rounded-xl text-lg font-semibold" />
        </label>
        <p className="text-xs text-muted-foreground">
          {diff < 0 ? `${formatNaira(-diff)} below asking price` : diff > 0 ? `${formatNaira(diff)} above asking price` : "Matches asking price"}
        </p>
        <DialogFooter>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button disabled={!value} onClick={() => { onClose(); toast.success(`Offer of ${formatNaira(value)} sent`); navigate({ to: "/dashboard" }); }}>
            <Send /> Send offer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function SwapDialog({ listing: l, open, onClose }: { listing: Listing; open: boolean; onClose: () => void }) {
  const mine = myListingIds.map((id) => getListing(id)!).filter((x) => x.id !== l.id);
  const [pick, setPick] = useState(mine[0]?.id);
  const navigate = useNavigate();
  const chosen = mine.find((m) => m.id === pick);
  const offeredValue = chosen ? rangeMidpoint(chosen.aiValue) : 0;
  const requestedValue = rangeMidpoint(l.aiValue);
  const diff = cashDifference(offeredValue, requestedValue);
  const who = describeCashDifference(diff);
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg rounded-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2"><ArrowLeftRight className="h-5 w-5 text-primary" /> Propose a swap</DialogTitle>
          <DialogDescription>Choose one of your listings to offer for {l.title}.</DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          {mine.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setPick(m.id)}
              className={cn("flex w-full items-center gap-3 rounded-xl border-2 p-2.5 text-left", pick === m.id ? "border-primary bg-primary-soft" : "border-border")}
            >
              <img src={m.image} alt="" width={1024} height={768} className="h-12 w-16 rounded-lg object-cover" />
              <div className="flex-1">
                <p className="text-sm font-semibold">{m.title}</p>
                <p className="text-xs text-muted-foreground">AI value {formatRange(m.aiValue, true)}</p>
              </div>
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <MoneyStat label="Offered value" icon={Sparkles} value={formatNaira(offeredValue)} />
          <MoneyStat label="Requested value" icon={Target} value={formatNaira(requestedValue)} />
        </div>
        <MoneyStat
          label="Cash difference"
          icon={Banknote}
          tone="deep"
          value={formatNaira(diff)}
          hint={who.payer === "offerer" ? `You add ${formatNaira(who.amount)} cash to balance the swap` : who.payer === "receiver" ? `Seller adds ${formatNaira(who.amount)} cash to balance the swap` : "Perfectly balanced swap"}
        />
        <DialogFooter>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button disabled={!chosen} onClick={() => { onClose(); toast.success("Swap proposal sent"); navigate({ to: "/dashboard" }); }}>
            <Send /> Send proposal
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function SimpleDialog({
  open,
  onClose,
  icon: Icon,
  title,
  description,
  placeholder,
  cta,
  done,
  destructive,
}: {
  open: boolean;
  onClose: () => void;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  placeholder: string;
  cta: string;
  done: string;
  destructive?: boolean;
}) {
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="rounded-3xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2"><Icon className="h-5 w-5 text-primary" /> {title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <Textarea placeholder={placeholder} className="min-h-28 rounded-xl" />
        <DialogFooter>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant={destructive ? "destructive" : "default"} onClick={() => { onClose(); toast.success(done); }}>
            {destructive ? <Flag /> : <Send />} {cta}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
