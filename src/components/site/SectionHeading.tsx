import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function SectionHeading({
  icon: Icon,
  eyebrow,
  title,
  link,
}: {
  icon: React.ComponentType<{ className?: string }>;
  eyebrow?: string;
  title: string;
  link?: { label: string; category?: "phones" | "cars" };
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            <Icon className="h-4 w-4" /> {eyebrow}
          </p>
        )}
        <h2 className="text-2xl font-bold text-foreground sm:text-3xl">{title}</h2>
      </div>
      {link && (
        <Link
          to="/marketplace"
          search={{ category: link.category }}
          className="flex shrink-0 items-center gap-1 text-sm font-semibold text-primary-deep hover:text-primary"
        >
          {link.label} <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
