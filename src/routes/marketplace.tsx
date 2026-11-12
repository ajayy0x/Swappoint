import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowDownUp,
  BadgeCheck,
  Car,
  Layers,
  MapPin,
  PlusCircle,
  Repeat,
  RotateCcw,
  Search,
  SearchX,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Tag,
  Wallet,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ListingCard } from "@/components/site/ListingCard";
import { EmptyState } from "@/components/site/EmptyState";
import {
  CAR_BRANDS,
  CONDITIONS,
  LOCATIONS,
  PHONE_BRANDS,
  PREFERENCE_LABEL,
  listings,
  type Category,
  type Preference,
} from "@/data/listings";
import { cn } from "@/lib/utils";

type MarketSearch = { category?: Category; q?: string };

export const Route = createFileRoute("/marketplace")({
  validateSearch: (s: Record<string, unknown>): MarketSearch => ({
    category: s.category === "phones" || s.category === "cars" ? s.category : undefined,
    q: typeof s.q === "string" && s.q ? s.q : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Marketplace — Phones & Cars to Swap or Buy | Swappoint" },
      { name: "description", content: "Browse AI-valued phones and cars for sale or swap across Nigeria. Filter by brand, price, location and condition." },
      { property: "og:title", content: "Swappoint Marketplace" },
      { property: "og:description", content: "AI-valued phones and cars for sale or swap across Nigeria." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Marketplace,
});

const ALL = "all";
const PRICE_BANDS = [
  { id: ALL, label: "Any price", min: 0, max: Infinity },
  { id: "u500k", label: "Under ₦500K", min: 0, max: 500_000 },
  { id: "500k-2m", label: "₦500K – ₦2M", min: 500_000, max: 2_000_000 },
  { id: "2m-20m", label: "₦2M – ₦20M", min: 2_000_000, max: 20_000_000 },
  { id: "20m+", label: "Above ₦20M", min: 20_000_000, max: Infinity },
];
const SORTS = [
  { id: "new", label: "Newest first" },
  { id: "low", label: "Price: low to high" },
  { id: "high", label: "Price: high to low" },
  { id: "deal", label: "Best deal vs AI value" },
];

function Marketplace() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const category = search.category;
  const [q, setQ] = useState(search.q ?? "");
  const [brand, setBrand] = useState(ALL);
  const [model, setModel] = useState(ALL);
  const [price, setPrice] = useState(ALL);
  const [location, setLocation] = useState(ALL);
  const [condition, setCondition] = useState(ALL);
  const [pref, setPref] = useState<Preference | typeof ALL>(ALL);
  const [sort, setSort] = useState("new");
  const [showFilters, setShowFilters] = useState(false);

  const brands = category === "phones" ? PHONE_BRANDS : category === "cars" ? CAR_BRANDS : [...PHONE_BRANDS, ...CAR_BRANDS];
  const models = useMemo(
    () => [...new Set(listings.filter((l) => (brand === ALL ? true : l.brand === brand) && (!category || l.category === category)).map((l) => l.model))],
    [brand, category],
  );

  const results = useMemo(() => {
    const band = PRICE_BANDS.find((b) => b.id === price)!;
    const term = q.trim().toLowerCase();
    const out = listings.filter(
      (l) =>
        (!category || l.category === category) &&
        (brand === ALL || l.brand === brand) &&
        (model === ALL || l.model === model) &&
        l.askingPrice >= band.min &&
        l.askingPrice < band.max &&
        (location === ALL || l.location === location) &&
        (condition === ALL || l.condition === condition) &&
        (pref === ALL || l.preference === pref || (pref !== "both" && l.preference === "both")) &&
        (!term || `${l.title} ${l.brand} ${l.model} ${l.location}`.toLowerCase().includes(term)),
    );
    return out.sort((a, b) => {
      if (sort === "low") return a.askingPrice - b.askingPrice;
      if (sort === "high") return b.askingPrice - a.askingPrice;
      if (sort === "deal") return a.askingPrice / a.aiValue.high - b.askingPrice / b.aiValue.high;
      return a.postedDaysAgo - b.postedDaysAgo;
    });
  }, [category, brand, model, price, location, condition, pref, q, sort]);

  const setCategory = (c?: Category) => {
    setBrand(ALL);
    setModel(ALL);
    navigate({ search: (prev) => ({ ...prev, category: c }) });
  };

  const reset = () => {
    setQ("");
    setBrand(ALL);
    setModel(ALL);
    setPrice(ALL);
    setLocation(ALL);
    setCondition(ALL);
    setPref(ALL);
    navigate({ search: {} });
  };

  return (
    <div>
      <section className="border-b border-border bg-surface">
        <div className="container-page py-10">
          <h1 className="text-3xl font-bold sm:text-4xl">Marketplace</h1>
          <p className="mt-1 text-muted-foreground">Every item here has an AI valuation. Swap, sell, or buy with confidence.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-primary" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search iPhone 14, Camry 2019, Lexus…"
                className="h-12 rounded-xl bg-background pl-12 text-base"
                aria-label="Search listings"
              />
            </div>
            <Button size="lg" variant="outline" className="md:hidden" onClick={() => setShowFilters((s) => !s)}>
              <SlidersHorizontal /> Filters
            </Button>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <CategoryChip active={!category} onClick={() => setCategory(undefined)} icon={Layers} label="All" />
            <CategoryChip active={category === "phones"} onClick={() => setCategory("phones")} icon={Smartphone} label="Phones" />
            <CategoryChip active={category === "cars"} onClick={() => setCategory("cars")} icon={Car} label="Cars" />
          </div>
        </div>
      </section>

      <div className="container-page grid gap-8 py-10 md:grid-cols-[260px_1fr]">
        <aside className={cn("space-y-5 md:block", showFilters ? "block" : "hidden")}>
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-base font-semibold">
              <SlidersHorizontal className="h-4 w-4 text-primary" /> Filters
            </h2>
            <Button variant="ghost" size="sm" onClick={reset}>
              <RotateCcw /> Reset
            </Button>
          </div>
          <FilterSelect label="Brand" icon={BadgeCheck} value={brand} onChange={(v) => { setBrand(v); setModel(ALL); }} options={[{ v: ALL, l: "All brands" }, ...brands.map((b) => ({ v: b, l: b }))]} />
          <FilterSelect label="Model" icon={Tag} value={model} onChange={setModel} options={[{ v: ALL, l: "All models" }, ...models.map((m) => ({ v: m, l: m }))]} />
          <FilterSelect label="Price Range (₦)" icon={Wallet} value={price} onChange={setPrice} options={PRICE_BANDS.map((b) => ({ v: b.id, l: b.label }))} />
          <FilterSelect label="Location" icon={MapPin} value={location} onChange={setLocation} options={[{ v: ALL, l: "All Nigeria" }, ...LOCATIONS.map((x) => ({ v: x, l: x }))]} />
          <FilterSelect label="Condition" icon={Sparkles} value={condition} onChange={setCondition} options={[{ v: ALL, l: "Any condition" }, ...CONDITIONS.map((x) => ({ v: x, l: x }))]} />
          <div className="space-y-2">
            <p className="flex items-center gap-1.5 text-sm font-semibold">
              <Repeat className="h-4 w-4 text-primary" /> Transaction Preference
            </p>
            <div className="grid gap-1.5">
              {([ALL, "sell", "swap", "both"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPref(p)}
                  className={cn(
                    "flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm transition-colors",
                    pref === p ? "border-primary bg-primary-soft font-semibold text-primary-deep" : "border-border hover:bg-surface",
                  )}
                >
                  {p === ALL ? <Layers className="h-4 w-4" /> : p === "sell" ? <Wallet className="h-4 w-4" /> : p === "swap" ? <Repeat className="h-4 w-4" /> : <ArrowDownUp className="h-4 w-4" />}
                  {p === ALL ? "Any" : PREFERENCE_LABEL[p]}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{results.length}</span> item{results.length === 1 ? "" : "s"} found
            </p>
            <div className="flex items-center gap-2">
              <ArrowDownUp className="h-4 w-4 text-primary" />
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="h-9 w-52 rounded-lg" aria-label="Sort">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SORTS.map((s) => (
                    <SelectItem key={s.id} value={s.id}>{s.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          {results.length ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((l, i) => (
                <ListingCard key={l.id} listing={l} index={i} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={SearchX}
              title="No items match your filters"
              description="Try another brand or price range — or be the first to list one."
              action={
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button variant="outline" onClick={reset}>
                    <X /> Clear filters
                  </Button>
                  <Button asChild>
                    <Link to="/sell">
                      <PlusCircle /> List an item
                    </Link>
                  </Button>
                </div>
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}

function CategoryChip({ active, onClick, icon: Icon, label }: { active: boolean; onClick: () => void; icon: React.ComponentType<{ className?: string }>; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
        active ? "border-primary bg-primary text-primary-foreground shadow-glow" : "border-border bg-background text-foreground hover:border-primary",
      )}
    >
      <Icon className="h-4 w-4" /> {label}
    </button>
  );
}

function FilterSelect({
  label,
  icon: Icon,
  value,
  onChange,
  options,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  onChange: (v: string) => void;
  options: { v: string; l: string }[];
}) {
  return (
    <div className="space-y-2">
      <p className="flex items-center gap-1.5 text-sm font-semibold">
        <Icon className="h-4 w-4 text-primary" /> {label}
      </p>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="h-10 w-full rounded-lg bg-background" aria-label={label}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((o) => (
            <SelectItem key={o.v} value={o.v}>{o.l}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
