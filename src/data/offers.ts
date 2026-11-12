import { getListing, type Listing } from "./listings";
import { rangeMidpoint } from "@/lib/valuation";

export type OfferType = "cash" | "swap";
export type OfferStatus = "pending" | "countered" | "accepted" | "rejected" | "in_progress" | "completed";
export type Direction = "received" | "sent";

export interface Offer {
  id: string;
  type: OfferType;
  direction: Direction;
  status: OfferStatus;
  requestedListingId: string;
  offeredListingId?: string;
  cashOffer?: number;
  counterparty: { name: string; initials: string; verified: boolean };
  createdAt: string;
  message: string;
  agreedValue?: number;
  step: number; // 0..4 progress
}

export const TRANSACTION_STEPS = [
  "Offer sent",
  "Offer accepted",
  "Inspection & meetup",
  "Payment / handover",
  "Completed",
] as const;

export const offers: Offer[] = [
  {
    id: "of-1001",
    type: "swap",
    direction: "received",
    status: "pending",
    requestedListingId: "iphone-14-pro-lekki",
    offeredListingId: "samsung-s23-ultra-ikeja",
    counterparty: { name: "Chidi Okafor", initials: "CO", verified: true },
    createdAt: "2 hours ago",
    message: "My S23 Ultra for your 14 Pro straight. Phone is flawless.",
    step: 0,
  },
  {
    id: "of-1002",
    type: "cash",
    direction: "received",
    status: "countered",
    requestedListingId: "toyota-camry-2019-lekki",
    cashOffer: 17_600_000,
    counterparty: { name: "Ibrahim Musa", initials: "IM", verified: true },
    createdAt: "Yesterday",
    message: "Can pay ₦17.6M today if you can do it.",
    step: 0,
  },
  {
    id: "of-1003",
    type: "swap",
    direction: "sent",
    status: "accepted",
    requestedListingId: "mercedes-c300-2019-vi",
    offeredListingId: "lexus-rx350-2018-ikoyi",
    counterparty: { name: "Amina Bello", initials: "AB", verified: true },
    createdAt: "3 days ago",
    message: "My RX 350 for your C300 — happy to settle the difference.",
    agreedValue: 30_000_000,
    step: 2,
  },
  {
    id: "of-1004",
    type: "cash",
    direction: "sent",
    status: "pending",
    requestedListingId: "pixel-8-pro-yaba",
    cashOffer: 740_000,
    counterparty: { name: "Amina Bello", initials: "AB", verified: true },
    createdAt: "5 hours ago",
    message: "Would you take ₦740K? Can pick up in Yaba tomorrow.",
    step: 0,
  },
  {
    id: "of-0990",
    type: "cash",
    direction: "sent",
    status: "completed",
    requestedListingId: "tecno-camon-30-ph",
    cashOffer: 350_000,
    counterparty: { name: "Emeka Nwosu", initials: "EN", verified: true },
    createdAt: "2 weeks ago",
    message: "Deal at ₦350K.",
    agreedValue: 350_000,
    step: 4,
  },
];

export function getOffer(id: string) {
  return offers.find((o) => o.id === id);
}

/** Values used for the cash-difference calculation of an offer. */
export function offerValues(offer: Offer): {
  requested: Listing;
  offered?: Listing;
  requestedValue: number;
  offeredValue: number;
} {
  const requested = getListing(offer.requestedListingId)!;
  const offered = offer.offeredListingId ? getListing(offer.offeredListingId) : undefined;
  const requestedValue = rangeMidpoint(requested.aiValue);
  const offeredValue = offered ? rangeMidpoint(offered.aiValue) : (offer.cashOffer ?? 0);
  return { requested, offered, requestedValue, offeredValue };
}
