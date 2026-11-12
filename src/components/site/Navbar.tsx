import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeftRight,
  LayoutDashboard,
  LogIn,
  Menu,
  PlusCircle,
  Store,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";

const links = [
  { to: "/marketplace", label: "Marketplace", icon: Store },
  { to: "/sell", label: "List an Item", icon: PlusCircle },
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/offers/$id", params: { id: "of-1003" }, label: "My Swaps", icon: ArrowLeftRight },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-lg">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              params={"params" in l ? l.params : undefined}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              activeProps={{ className: "bg-accent text-primary-deep" }}
            >
              <l.icon className="h-4 w-4" />
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Button asChild variant="ghost">
            <Link to="/auth">
              <LogIn /> Log in
            </Link>
          </Button>
          <Button asChild>
            <Link to="/auth">
              <ArrowLeftRight /> Start swapping
            </Link>
          </Button>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="container-page flex flex-col gap-1 py-3">
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                params={"params" in l ? l.params : undefined}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-foreground hover:bg-accent"
              >
                <l.icon className="h-4 w-4 text-primary" />
                {l.label}
              </Link>
            ))}
            <Button asChild className="mt-2">
              <Link to="/auth" onClick={() => setOpen(false)}>
                <LogIn /> Log in / Sign up
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
