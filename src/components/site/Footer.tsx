import { Link } from "@tanstack/react-router";
import {
  Car,
  HelpCircle,
  Mail,
  MapPin,
  Phone,
  PlusCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
} from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-ink-foreground">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="space-y-4 md:col-span-1">
          <Logo onDark />
          <p className="text-sm leading-relaxed text-ink-muted">
            Everything has value. Everything can be swapped. Nigeria's AI-valued marketplace for
            phones and cars.
          </p>
        </div>
        <FooterCol title="Marketplace">
          <FooterLink to="/marketplace" icon={Store}>Browse all</FooterLink>
          <FooterLink to="/marketplace" search={{ category: "phones" }} icon={Smartphone}>Phones</FooterLink>
          <FooterLink to="/marketplace" search={{ category: "cars" }} icon={Car}>Cars</FooterLink>
          <FooterLink to="/sell" icon={PlusCircle}>List an item</FooterLink>
        </FooterCol>
        <FooterCol title="Trust">
          <FooterLink to="/" icon={Sparkles}>AI valuation</FooterLink>
          <FooterLink to="/" icon={ShieldCheck}>Trust &amp; safety</FooterLink>
          <FooterLink to="/" icon={HelpCircle}>Help centre</FooterLink>
        </FooterCol>
        <FooterCol title="Contact">
          <li className="flex items-center gap-2 text-sm text-ink-muted"><Mail className="h-4 w-4 text-primary" /> hello@swappoint.ng</li>
          <li className="flex items-center gap-2 text-sm text-ink-muted"><Phone className="h-4 w-4 text-primary" /> +234 800 000 0000</li>
          <li className="flex items-center gap-2 text-sm text-ink-muted"><MapPin className="h-4 w-4 text-primary" /> Lagos, Nigeria</li>
        </FooterCol>
      </div>
      <div className="border-t border-ink-foreground/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-ink-muted sm:flex-row">
          <span>© {new Date().getFullYear()} Swappoint. All rights reserved.</span>
          <span>Prices shown in Naira (₦)</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-4 text-sm font-semibold text-ink-foreground">{title}</h4>
      <ul className="space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({
  to,
  search,
  icon: Icon,
  children,
}: {
  to: "/" | "/marketplace" | "/sell";
  search?: { category?: "phones" | "cars" };
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        to={to}
        search={search as never}
        className="flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-primary"
      >
        <Icon className="h-4 w-4" />
        {children}
      </Link>
    </li>
  );
}
