import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  Banknote,
  Calendar,
  Camera,
  Car,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  ImagePlus,
  Layers,
  ListChecks,
  MapPin,
  PackageSearch,
  Repeat,
  Rocket,
  ScanSearch,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Tag,
  Target,
  Trash2,
  Wallet,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LoadingScreen } from "@/components/site/LoadingScreen";
import { ConfidenceBadge, MoneyStat } from "@/components/site/ValueBits";
import {
  CAR_BRANDS,
  CONDITIONS,
  LOCATIONS,
  PHONE_BRANDS,
  PREFERENCE_LABEL,
  listings,
  type Category,
  type Condition,
  type Preference,
} from "@/data/listings";
import iphoneImg from "@/assets/phone-iphone.jpg";
import toyotaImg from "@/assets/car-toyota.jpg";
import { canPublish, formatNaira, formatRange, rangeMidpoint, type Confidence, type ValueRange } from "@/lib/valuation";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/sell")({
  head: () => ({
    meta: [
      { title: "List an Item — Get a Free AI Valuation | Swappoint" },
      { name: "description", content: "List your phone or car in 9 simple steps. Our AI identifies your item and values it in Naira before it goes live." },
      { property: "og:title", content: "List your phone or car on Swappoint" },
      { property: "og:description", content: "Get a free AI valuation and sell or swap in minutes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SellWizard,
});

const STEPS = [
  { label: "Category", icon: Layers },
  { label: "Item Info", icon: PackageSearch },
  { label: "Photos", icon: Camera },
  { label: "AI Identifies", icon: ScanSearch },
  { label: "Confirm Specs", icon: ListChecks },
  { label: "AI Valuation", icon: Sparkles },
  { label: "Preference", icon: Repeat },
  { label: "Desired Item", icon: Target },
  { label: "Preview & Publish", icon: Rocket },
] as const;

interface Draft {
  category?: Category;
  brand: string;
  model: string;
  year: string;
  condition: Condition;
  location: string;
  photos: string[];
  specs: Record<string, string>;
  identified: boolean;
  aiValue: ValueRange | null;
  confidence: Confidence;
  askingPrice: string;
  preference: Preference;
  desiredItem: string;
  description: string;
}

const initial: Draft = {
  brand: "",
  model: "",
  year: "",
  condition: "Foreign Used",
  location: "Lagos",
  photos: [],
  specs: {},
  identified: false,
  aiValue: null,
  confidence: "High",
  askingPrice: "",
  preference: "both",
  desiredItem: "",
  description: "",
};

function SellWizard() {
  const [step, setStep] = useState(0);
  const [d, setD] = useState<Draft>(initial);
  const navigate = useNavigate();
  const set = (patch: Partial<Draft>) => setD((p) => ({ ...p, ...patch }));

  const canNext = [
    !!d.category,
    !!d.brand && !!d.model.trim() && !!d.year.trim(),
    d.photos.length > 0,
    d.identified,
    Object.values(d.specs).every((v) => v.trim()),
    !!d.aiValue && Number(d.askingPrice) > 0,
    true,
    d.preference === "sell" || !!d.desiredItem.trim(),
    canPublish(d),
  ][step];

  const publish = () => {
    if (!canPublish(d)) {
      toast.error("Your item needs an AI valuation before it can go live.");
      setStep(5);
      return;
    }
    toast.success("Your listing is live!");
    navigate({ to: "/dashboard" });
  };

  return (
    <div className="bg-surface pb-10">
      <div className="container-page py-10">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold">List an item</h1>
          <p className="mt-1 text-muted-foreground">Step {step + 1} of 9 · {STEPS[step].label}</p>

          {/* Stepper */}
          <div className="mt-6 h-2 overflow-hidden rounded-full bg-accent">
            <div className="h-full rounded-full bg-gradient-primary transition-all duration-500" style={{ width: `${((step + 1) / 9) * 100}%` }} />
          </div>
          <ol className="mt-4 hidden grid-cols-9 gap-1 md:grid">
            {STEPS.map((s, i) => (
              <li key={s.label} className="flex flex-col items-center gap-1.5 text-center">
                <span
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full border-2 transition-colors",
                    i < step && "border-primary bg-primary text-primary-foreground",
                    i === step && "border-primary bg-background text-primary-deep shadow-glow",
                    i > step && "border-border bg-background text-muted-foreground",
                  )}
                >
                  {i < step ? <CheckCircle2 className="h-4 w-4" /> : <s.icon className="h-4 w-4" />}
                </span>
                <span className={cn("text-[10px] font-semibold leading-tight", i === step ? "text-primary-deep" : "text-muted-foreground")}>{s.label}</span>
              </li>
            ))}
          </ol>

          <div className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
            {step === 0 && <StepCategory d={d} set={set} />}
            {step === 1 && <StepInfo d={d} set={set} />}
            {step === 2 && <StepPhotos d={d} set={set} />}
            {step === 3 && <StepIdentify d={d} set={set} />}
            {step === 4 && <StepSpecs d={d} set={set} />}
            {step === 5 && <StepValuation d={d} set={set} />}
            {step === 6 && <StepPreference d={d} set={set} />}
            {step === 7 && <StepDesired d={d} set={set} />}
            {step === 8 && <StepPreview d={d} />}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <Button variant="outline" size="lg" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
              <ArrowLeft /> Back
            </Button>
            {step < 8 ? (
              <Button size="lg" disabled={!canNext} onClick={() => setStep((s) => s + 1)}>
                Continue <ArrowRight />
              </Button>
            ) : (
              <Button size="lg" disabled={!canNext} onClick={publish}>
                <Rocket /> Publish listing
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

type StepProps = { d: Draft; set: (p: Partial<Draft>) => void };

function StepTitle({ icon: Icon, title, text }: { icon: React.ComponentType<{ className?: string }>; title: string; text: string }) {
  return (
    <div className="mb-6">
      <h2 className="flex items-center gap-2 text-xl font-bold"><Icon className="h-5 w-5 text-primary" /> {title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{text}</p>
    </div>
  );
}

function StepCategory({ d, set }: StepProps) {
  const opts = [
    { id: "phones" as const, icon: Smartphone, title: "Phone", text: "iPhone, Samsung, Pixel, Tecno, Infinix, Xiaomi" },
    { id: "cars" as const, icon: Car, title: "Car", text: "Toyota, Lexus, Mercedes, BMW, Honda and more" },
  ];
  return (
    <>
      <StepTitle icon={Layers} title="What are you listing?" text="Choose a category to get started." />
      <div className="grid gap-4 sm:grid-cols-2">
        {opts.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => set({ category: o.id, brand: "", model: "", specs: {}, identified: false, aiValue: null })}
            className={cn(
              "flex flex-col items-start gap-3 rounded-2xl border-2 p-6 text-left transition-all",
              d.category === o.id ? "border-primary bg-primary-soft shadow-glow" : "border-border hover:border-primary/50",
            )}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground"><o.icon className="h-6 w-6" /></span>
            <span className="font-display text-lg font-semibold">{o.title}</span>
            <span className="text-sm text-muted-foreground">{o.text}</span>
          </button>
        ))}
      </div>
    </>
  );
}

function StepInfo({ d, set }: StepProps) {
  const brands = d.category === "cars" ? CAR_BRANDS : PHONE_BRANDS;
  const isCar = d.category === "cars";
  return (
    <>
      <StepTitle icon={PackageSearch} title="Tell us about it" text="Basic details help our AI find the right match." />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Brand" icon={Tag}>
          <Select value={d.brand} onValueChange={(v) => set({ brand: v })}>
            <SelectTrigger className="h-11 rounded-xl" aria-label="Brand"><SelectValue placeholder="Choose brand" /></SelectTrigger>
            <SelectContent>{brands.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}</SelectContent>
          </Select>
        </Field>
        <Field label="Model" icon={PackageSearch}>
          <Input value={d.model} onChange={(e) => set({ model: e.target.value })} placeholder={isCar ? "e.g. Camry LE" : "e.g. iPhone 14 Pro"} className="h-11 rounded-xl" />
        </Field>
        <Field label={isCar ? "Year" : "Storage"} icon={Calendar}>
          <Input value={d.year} onChange={(e) => set({ year: e.target.value })} placeholder={isCar ? "e.g. 2019" : "e.g. 256GB"} className="h-11 rounded-xl" />
        </Field>
        <Field label="Condition" icon={ClipboardCheck}>
          <Select value={d.condition} onValueChange={(v) => set({ condition: v as Condition })}>
            <SelectTrigger className="h-11 rounded-xl" aria-label="Condition"><SelectValue /></SelectTrigger>
            <SelectContent>{CONDITIONS.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
          </Select>
        </Field>
        <Field label="Location" icon={MapPin}>
          <Select value={d.location} onValueChange={(v) => set({ location: v })}>
            <SelectTrigger className="h-11 rounded-xl" aria-label="Location"><SelectValue /></SelectTrigger>
            <SelectContent>{LOCATIONS.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
          </Select>
        </Field>
        <div className="sm:col-span-2">
          <Field label="Description (optional)" icon={ListChecks}>
            <Textarea value={d.description} onChange={(e) => set({ description: e.target.value })} placeholder="Anything buyers should know?" className="rounded-xl" />
          </Field>
        </div>
      </div>
    </>
  );
}

function StepPhotos({ d, set }: StepProps) {
  const sample = d.category === "cars" ? toyotaImg : iphoneImg;
  const onFiles = (files: FileList | null) => {
    if (!files) return;
    const urls = Array.from(files).slice(0, 8 - d.photos.length).map((f) => URL.createObjectURL(f));
    set({ photos: [...d.photos, ...urls], identified: false });
  };
  return (
    <>
      <StepTitle icon={Camera} title="Add photos" text="Clear photos from different angles get better valuations. Up to 8." />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {d.photos.map((p, i) => (
          <div key={p + i} className="group relative overflow-hidden rounded-xl border border-border">
            <img src={p} alt={`Photo ${i + 1}`} className="aspect-square w-full object-cover" />
            <button
              type="button"
              aria-label="Remove photo"
              onClick={() => set({ photos: d.photos.filter((_, j) => j !== i) })}
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-background/95 text-destructive shadow"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
        {d.photos.length < 8 && (
          <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-primary/40 bg-primary-soft text-primary-deep transition-colors hover:border-primary">
            <ImagePlus className="h-6 w-6" />
            <span className="text-xs font-semibold">Upload</span>
            <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => onFiles(e.target.files)} />
          </label>
        )}
      </div>
      {d.photos.length === 0 && (
        <Button variant="outline" className="mt-4" onClick={() => set({ photos: [sample] })}>
          <Camera /> Use a sample photo
        </Button>
      )}
    </>
  );
}

function useFakeAi(done: boolean, run: () => void, ms = 1800) {
  useEffect(() => {
    if (done) return;
    const t = setTimeout(run, ms);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);
}

function StepIdentify({ d, set }: StepProps) {
  useFakeAi(d.identified, () => {
    const isCar = d.category === "cars";
    set({
      identified: true,
      specs: isCar
        ? { Year: d.year, Mileage: "55,000 km", Transmission: "Automatic", Engine: "2.5L 4-cyl", Fuel: "Petrol", Customs: "Duty fully paid" }
        : { Storage: d.year, RAM: "6GB", Battery: "88% health", Colour: "Deep Purple", Network: "Factory unlocked" },
    });
  });
  if (!d.identified) return <LoadingScreen inline label="AI is identifying your item from photos…" />;
  return (
    <>
      <StepTitle icon={ScanSearch} title="We identified your item" text="Our AI matched your photos. Check the details on the next step." />
      <div className="flex items-center gap-4 rounded-2xl bg-primary-soft p-4">
        <img src={d.photos[0]} alt="" className="h-20 w-20 rounded-xl object-cover" />
        <div>
          <p className="font-display text-lg font-semibold">{d.brand} {d.model}</p>
          <p className="text-sm text-muted-foreground">{d.year} · {d.condition}</p>
          <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-primary-deep"><CheckCircle2 className="h-3.5 w-3.5 text-primary" /> 96% match</p>
        </div>
      </div>
    </>
  );
}

function StepSpecs({ d, set }: StepProps) {
  return (
    <>
      <StepTitle icon={ListChecks} title="Confirm specifications" text="Correct anything the AI got wrong — accurate specs mean a fairer value." />
      <div className="grid gap-4 sm:grid-cols-2">
        {Object.entries(d.specs).map(([k, v]) => (
          <Field key={k} label={k} icon={ClipboardCheck}>
            <Input value={v} onChange={(e) => set({ specs: { ...d.specs, [k]: e.target.value }, aiValue: null })} className="h-11 rounded-xl" />
          </Field>
        ))}
      </div>
    </>
  );
}

function StepValuation({ d, set }: StepProps) {
  useFakeAi(!!d.aiValue, () => {
    const match = listings.find((l) => l.brand === d.brand && l.category === d.category);
    const base = match ? match.aiValue : d.category === "cars" ? { low: 15_000_000, high: 17_500_000 } : { low: 450_000, high: 540_000 };
    set({ aiValue: base, confidence: match ? "High" : "Medium", askingPrice: d.askingPrice || String(rangeMidpoint(base)) });
  }, 2200);
  if (!d.aiValue) return <LoadingScreen inline label="Valuing against recent Nigerian sales…" />;
  const asking = Number(d.askingPrice) || 0;
  const mid = rangeMidpoint(d.aiValue);
  return (
    <>
      <StepTitle icon={Sparkles} title="Your AI valuation" text="This is what similar items are selling for right now. You set the asking price." />
      <div className="rounded-3xl bg-gradient-deep p-6 text-primary-foreground">
        <div className="flex items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary-foreground/75"><Sparkles className="h-4 w-4 text-primary" /> AI Estimated Value</p>
          <ConfidenceBadge level={d.confidence} />
        </div>
        <p className="mt-2 font-display text-3xl font-bold">{formatRange(d.aiValue)}</p>
      </div>
      <div className="mt-5">
        <Field label="Your asking price (₦)" icon={Tag}>
          <Input inputMode="numeric" value={asking ? asking.toLocaleString("en-NG") : ""} onChange={(e) => set({ askingPrice: e.target.value.replace(/\D/g, "") })} className="h-12 rounded-xl text-lg font-semibold" />
        </Field>
        <p className={cn("mt-2 flex items-center gap-1.5 text-xs", asking > d.aiValue.high ? "text-destructive" : "text-muted-foreground")}>
          {asking > d.aiValue.high ? <ShieldAlert className="h-3.5 w-3.5" /> : <CheckCircle2 className="h-3.5 w-3.5 text-primary" />}
          {asking > d.aiValue.high ? "Above the AI range — this may take longer to sell." : asking < mid ? "Below midpoint — likely to sell fast." : "Within the fair range."}
        </p>
      </div>
    </>
  );
}

function StepPreference({ d, set }: StepProps) {
  const opts: { id: Preference; icon: React.ComponentType<{ className?: string }>; text: string }[] = [
    { id: "sell", icon: Wallet, text: "Only accept cash offers." },
    { id: "swap", icon: Repeat, text: "Only accept swap proposals." },
    { id: "both", icon: ArrowLeftRight, text: "Open to cash or swap — most popular." },
  ];
  return (
    <>
      <StepTitle icon={Repeat} title="How do you want to deal?" text="You can change this later." />
      <div className="grid gap-3">
        {opts.map((o) => (
          <button key={o.id} type="button" onClick={() => set({ preference: o.id })} className={cn("flex items-center gap-4 rounded-2xl border-2 p-4 text-left transition-colors", d.preference === o.id ? "border-primary bg-primary-soft" : "border-border hover:border-primary/50")}>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-background text-primary shadow-sm"><o.icon className="h-5 w-5" /></span>
            <span>
              <span className="block font-semibold">{PREFERENCE_LABEL[o.id]}</span>
              <span className="text-sm text-muted-foreground">{o.text}</span>
            </span>
            {d.preference === o.id && <CheckCircle2 className="ml-auto h-5 w-5 text-primary" />}
          </button>
        ))}
      </div>
    </>
  );
}

function StepDesired({ d, set }: StepProps) {
  if (d.preference === "sell")
    return (
      <>
        <StepTitle icon={Target} title="Desired item" text="You chose Sell Only, so no swap item is needed." />
        <div className="flex items-center gap-3 rounded-2xl bg-primary-soft p-4 text-sm font-medium text-primary-deep"><Banknote className="h-5 w-5" /> Buyers will send cash offers only.</div>
      </>
    );
  return (
    <>
      <StepTitle icon={Target} title="What would you swap for?" text="Tell swappers what you're looking for." />
      <Field label="Desired item" icon={Target}>
        <Input value={d.desiredItem} onChange={(e) => set({ desiredItem: e.target.value })} placeholder={d.category === "cars" ? "e.g. Lexus RX 350 + cash" : "e.g. Samsung S23 Ultra"} className="h-11 rounded-xl" />
      </Field>
      <div className="mt-4 flex flex-wrap gap-2">
        {(d.category === "cars" ? ["Lexus RX 350", "Toyota Highlander", "Mercedes GLE", "Cash + smaller car"] : ["iPhone 15 Pro", "Samsung S24 Ultra", "Pixel 9", "iPhone + cash"]).map((s) => (
          <button key={s} type="button" onClick={() => set({ desiredItem: s })} className="rounded-full border border-border px-3 py-1.5 text-xs font-semibold hover:border-primary hover:text-primary-deep">
            {s}
          </button>
        ))}
      </div>
    </>
  );
}

function StepPreview({ d }: { d: Draft }) {
  const ok = canPublish(d);
  return (
    <>
      <StepTitle icon={Eye} title="Preview & publish" text="This is how buyers will see your listing." />
      <div className="overflow-hidden rounded-2xl border border-border">
        <img src={d.photos[0]} alt="" className="aspect-[16/9] w-full object-cover" />
        <div className="space-y-4 p-5">
          <div>
            <p className="font-display text-xl font-bold">{d.year} {d.brand} {d.model}</p>
            <p className="flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="h-4 w-4 text-primary" /> {d.location} · {d.condition} · {PREFERENCE_LABEL[d.preference]}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <MoneyStat label="AI Estimated Value" icon={Sparkles} tone="primary" value={d.aiValue ? formatRange(d.aiValue, true) : "Not valued"} />
            <MoneyStat label="Asking Price" icon={Tag} value={formatNaira(Number(d.askingPrice) || 0)} />
          </div>
          {d.preference !== "sell" && d.desiredItem && (
            <p className="flex items-center gap-2 text-sm"><ArrowLeftRight className="h-4 w-4 text-primary" /> Wants: <span className="font-semibold">{d.desiredItem}</span></p>
          )}
        </div>
      </div>
      <p className={cn("mt-4 flex items-center gap-2 text-sm font-medium", ok ? "text-primary-deep" : "text-destructive")}>
        {ok ? <CheckCircle2 className="h-4 w-4 text-primary" /> : <ShieldAlert className="h-4 w-4" />}
        {ok ? "AI valuation complete — ready to go live." : "AI valuation required before publishing."}
      </p>
    </>
  );
}

function Field({ label, icon: Icon, children }: { label: string; icon: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="flex items-center gap-1.5 text-sm font-semibold"><Icon className="h-4 w-4 text-primary" /> {label}</Label>
      {children}
    </div>
  );
}
