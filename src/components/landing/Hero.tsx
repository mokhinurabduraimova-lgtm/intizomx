import { ArrowRight, Sparkles } from "lucide-react";
import { DashboardPreview } from "./DashboardPreview";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-hero pt-32 pb-24">
      <div aria-hidden className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-brand-soft blur-3xl opacity-70 animate-blob" />
      <div aria-hidden className="pointer-events-none absolute top-20 right-0 h-[28rem] w-[28rem] rounded-full bg-mint-soft blur-3xl opacity-70 animate-blob" style={{ animationDelay: "-6s" }} />

      <div className="relative mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex animate-fade-in items-center gap-2 rounded-full border border-border/60 bg-white/70 px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-soft backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Talabalar uchun AI platforma
          </span>
          <h1 className="mt-6 animate-fade-up font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Sun'iy intellekt yordamida{" "}
            <span className="bg-gradient-to-r from-primary via-[oklch(0.65_0.15_210)] to-mint bg-clip-text text-transparent">
              sog'lom va tartibli hayot
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl animate-fade-up text-base text-muted-foreground sm:text-lg" style={{ animationDelay: "0.1s" }}>
            IntizomX — talabalarga vaqtni samarali boshqarish, kunlik rejalar tuzish va sog'lom odatlar shakllantirishda yordam beradigan zamonaviy AI platforma.
          </p>
          <div className="mt-8 flex animate-fade-up flex-wrap items-center justify-center gap-3" style={{ animationDelay: "0.2s" }}>
            <a href="#cta" className="group inline-flex items-center gap-2 rounded-xl bg-gradient-brand px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5">
              Boshlash
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#dashboard" className="inline-flex items-center gap-2 rounded-xl border border-border bg-white/70 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:bg-white">
              Demoni ko'rish
            </a>
          </div>
        </div>

        <div id="dashboard" className="mt-20 animate-fade-up" style={{ animationDelay: "0.35s" }}>
          <DashboardPreview />
        </div>
      </div>
    </section>
  );
}
