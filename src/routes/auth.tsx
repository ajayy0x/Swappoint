import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  Mail,
  Phone,
  ShieldCheck,
  User,
  UserPlus,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { LogoMark } from "@/components/site/Logo";
import { LoadingScreen } from "@/components/site/LoadingScreen";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign up or log in — Swappoint" },
      { name: "description", content: "Create your Swappoint account to list, sell and swap phones and cars." },
      { property: "og:title", content: "Join Swappoint" },
      { property: "og:description", content: "Create your account to list, sell and swap phones and cars in Nigeria." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

type Mode = "signup" | "login";
type Stage = "form" | "verify" | "loading";

function AuthPage() {
  const [mode, setMode] = useState<Mode>("signup");
  const [stage, setStage] = useState<Stage>("form");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [emailCode, setEmailCode] = useState("");
  const [phoneCode, setPhoneCode] = useState("");
  const navigate = useNavigate();

  const finish = (msg: string) => {
    setStage("loading");
    setTimeout(() => {
      toast.success(msg);
      navigate({ to: "/dashboard" });
    }, 1200);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "signup") setStage("verify");
    else finish("Welcome back to Swappoint");
  };

  return (
    <section className="relative overflow-hidden bg-hero py-12 sm:py-16">
      <div className="pointer-events-none absolute inset-0 grid-dots opacity-50 [mask-image:radial-gradient(60%_50%_at_50%_30%,black,transparent)]" />
      <div className="container-page relative flex flex-col items-center">
        <LogoMark full className="h-28 w-28 drop-shadow-lg sm:h-32 sm:w-32" />
        <h1 className="mt-4 text-center text-2xl font-bold sm:text-3xl">
          {stage === "verify" ? "Verify your account" : mode === "signup" ? "Create your account" : "Welcome back"}
        </h1>
        <p className="mt-1 text-center text-sm text-muted-foreground">
          {stage === "verify"
            ? "We sent 6-digit codes to your email and phone."
            : "Everything has value. Everything can be swapped."}
        </p>

        <div className="mt-8 w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-lift sm:p-8">
          {stage === "loading" && <LoadingScreen inline label="Setting up your account…" />}

          {stage === "form" && (
            <>
              <div className="mb-6 grid grid-cols-2 gap-1 rounded-xl bg-surface p-1">
                {(["signup", "login"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className={cn(
                      "flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold transition-colors",
                      mode === m ? "bg-background text-primary-deep shadow-sm" : "text-muted-foreground",
                    )}
                  >
                    {m === "signup" ? <UserPlus className="h-4 w-4" /> : <LogIn className="h-4 w-4" />}
                    {m === "signup" ? "Sign up" : "Log in"}
                  </button>
                ))}
              </div>

              <GoogleButton label={mode === "signup" ? "Sign up with Google" : "Sign in with Google"} onClick={() => finish("Signed in with Google")} />

              <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
                <span className="h-px flex-1 bg-border" /> or use email <span className="h-px flex-1 bg-border" />
              </div>

              <form onSubmit={onSubmit} className="space-y-4">
                {mode === "signup" && (
                  <IconField id="name" label="Full Name" icon={User}>
                    <Input id="name" required placeholder="Adaeze Okonkwo" className="h-11 rounded-xl pl-10" autoComplete="name" />
                  </IconField>
                )}
                <IconField id="email" label="Email" icon={Mail}>
                  <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="h-11 rounded-xl pl-10" autoComplete="email" />
                </IconField>
                {mode === "signup" && (
                  <IconField id="phone" label="Phone Number" icon={Phone}>
                    <Input id="phone" type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+234 801 234 5678" className="h-11 rounded-xl pl-10" autoComplete="tel" />
                  </IconField>
                )}
                <IconField id="password" label="Password" icon={Lock}>
                  <Input id="password" type={showPassword ? "text" : "password"} required minLength={8} placeholder="At least 8 characters" className="h-11 rounded-xl pl-10 pr-11" autoComplete={mode === "signup" ? "new-password" : "current-password"} />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary-deep"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </IconField>
                <Button type="submit" size="lg" className="w-full">
                  {mode === "signup" ? <UserPlus /> : <LogIn />}
                  {mode === "signup" ? "Create account" : "Log in"}
                </Button>
              </form>
            </>
          )}

          {stage === "verify" && (
            <div className="space-y-6">
              <VerifyBlock icon={Mail} title="Email verification" target={email || "your email"} value={emailCode} onChange={setEmailCode} />
              <VerifyBlock icon={Phone} title="Phone verification" target={phone || "your phone"} value={phoneCode} onChange={setPhoneCode} />
              <Button
                size="lg"
                className="w-full"
                disabled={emailCode.length < 6 || phoneCode.length < 6}
                onClick={() => finish("Account verified — welcome to Swappoint!")}
              >
                <ShieldCheck /> Verify &amp; continue
              </Button>
              <Button variant="ghost" className="w-full" onClick={() => setStage("form")}>
                <ArrowLeft /> Back
              </Button>
            </div>
          )}
        </div>

        <p className="mt-6 flex items-center gap-1.5 text-xs text-muted-foreground">
          <ShieldCheck className="h-4 w-4 text-primary" /> Your details are encrypted and never shared.{" "}
          <Link to="/" className="font-semibold text-primary-deep hover:underline">Learn more</Link>
        </p>
      </div>
    </section>
  );
}

function IconField({
  id,
  label,
  icon: Icon,
  children,
}: {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-sm font-semibold">{label}</Label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-primary" />
        {children}
      </div>
    </div>
  );
}

function VerifyBlock({
  icon: Icon,
  title,
  target,
  value,
  onChange,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  target: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const done = value.length === 6;
  return (
    <div className="rounded-2xl border border-border bg-surface p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <Icon className="h-4 w-4 text-primary" /> {title}
        </p>
        {done ? (
          <CheckCircle2 className="h-5 w-5 text-primary" />
        ) : (
          <ShieldCheck className="h-5 w-5 text-muted-foreground" />
        )}
      </div>
      <p className="mb-3 text-xs text-muted-foreground">Code sent to {target}</p>
      <InputOTP maxLength={6} value={value} onChange={onChange}>
        <InputOTPGroup className="gap-1.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <InputOTPSlot key={i} index={i} className="h-11 w-11 rounded-lg border bg-background text-base" />
          ))}
        </InputOTPGroup>
      </InputOTP>
    </div>
  );
}

function GoogleButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-11 w-full items-center justify-center gap-[10px] rounded-xl border border-[#747775] bg-[#FFFFFF] px-3 text-[14px] font-medium leading-5 text-[#1F1F1F] transition-shadow hover:shadow-card"
      style={{ fontFamily: "'Google Sans', var(--font-sans)" }}
    >
      <svg aria-hidden="true" width="18" height="18" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
      {label}
    </button>
  );
}
