import { Link } from "@tanstack/react-router";
import { ArrowLeftRight, Banknote, BadgeCheck, ChevronRight } from "lucide-react";
import { offerValues, type Offer } from "@/data/offers";
import { cashDifference, formatNaira } from "@/lib/valuation";
import { cn } from "@/lib/utils";

export const STATUS_LABEL: Record<Offer["status"], string> = {
  pending: "Pending",
  countered: "Countered",
  accepted: "Accepted",
  rejected: "Rejected",
  in_progress: "In progress",
  completed: "Completed",
};

export function StatusPill({ status }: { status: Offer["status"] }) {
  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-1 text-xs font-semibold",
        status === "accepted" || status === "completed" ? "bg-primary text-primary-foreground" : "",
        status === "pending" || status === "in_progress" ? "bg-primary-soft text-primary-deep" : "",
        status === "countered" ? "border border-primary text-primary-deep" : "",
        status === "rejected" ? "bg-muted text-muted-foreground" : "",
      )}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}

export function OfferRow({ offer }: { offer: Offer }) {
  const { requested, offered, requestedValue, offeredValue } = offerValues(offer);
  const diff = cashDifference(offeredValue, requestedValue);
  return (
    <Link
      to="/offers/$id"
      params={{ id: offer.id }}
      className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 transition-shadow hover:shadow-card sm:flex-row sm:items-center"
    >
      <div className="flex items-center gap-3">
        <img src={requested.image} alt="" width={1024} height={768} className="h-14 w-20 rounded-xl object-cover" />
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-soft text-primary-deep">
          {offer.type === "swap" ? <ArrowLeftRight className="h-4 w-4" /> : <Banknote className="h-4 w-4" />}
        </span>
        {offered ? (
          <img src={offered.image} alt="" width={1024} height={768} className="h-14 w-20 rounded-xl object-cover" />
        ) : (
          <span className="flex h-14 w-20 flex-col items-center justify-center rounded-xl bg-surface text-xs font-bold text-primary-deep">
            <Banknote className="h-4 w-4 text-primary" /> Cash
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold">{requested.title}</p>
        <p className="flex items-center gap-1 text-xs text-muted-foreground">
          {offer.direction === "received" ? "From" : "To"} {offer.counterparty.name}
          {offer.counterparty.verified && <BadgeCheck className="h-3.5 w-3.5 text-primary" />} · {offer.createdAt}
        </p>
      </div>
      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <div className="text-right">
          <p className="text-xs text-muted-foreground">{offer.type === "swap" ? "Cash difference" : "Offer"}</p>
          <p className="font-display font-bold">{offer.type === "swap" ? formatNaira(diff) : formatNaira(offeredValue)}</p>
        </div>
        <StatusPill status={offer.status} />
        <ChevronRight className="h-5 w-5 text-muted-foreground" />
      </div>
    </Link>
  );
}
