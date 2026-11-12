import { Link } from "@tanstack/react-router";
import { Heart, MapPin, Repeat, Sparkles, Tag } from "lucide-react";
import type { Listing } from "@/data/listings";
import { PREFERENCE_LABEL } from "@/data/listings";
import { formatNaira, formatRange } from "@/lib/valuation";
import { ConfidenceBadge } from "./ValueBits";

export function ListingCard({ listing, index = 0 }: { listing: Listing; index?: number }) {
  return (
    <Link
      to="/listing/$id"
      params={{ id: listing.id }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all hover:-translate-y-1 hover:shadow-lift animate-fade-up"
      style={{ animationDelay: `${Math.min(index, 8) * 50}ms` }}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface">
        <img
          src={listing.image}
          alt={listing.title}
          loading="lazy"
          width={1024}
          height={768}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-background/95 px-2.5 py-1 text-xs font-semibold text-primary-deep shadow-sm">
          <Repeat className="h-3 w-3 text-primary" />
          {PREFERENCE_LABEL[listing.preference]}
        </span>
        <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-background/95 text-muted-foreground shadow-sm">
          <Heart className="h-4 w-4" />
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="line-clamp-1 font-display text-base font-semibold text-foreground">
            {listing.title}
          </h3>
          <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" /> {listing.area}, {listing.location}
          </p>
        </div>
        <div className="mt-auto space-y-2 rounded-xl bg-surface p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-primary" /> AI value
            </span>
            <ConfidenceBadge level={listing.confidence} compact />
          </div>
          <p className="text-sm font-semibold text-primary-deep">{formatRange(listing.aiValue, true)}</p>
          <div className="flex items-center justify-between border-t border-border pt-2">
            <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
              <Tag className="h-3.5 w-3.5" /> Asking
            </span>
            <span className="font-display text-base font-bold text-foreground">
              {formatNaira(listing.askingPrice)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
