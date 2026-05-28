import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section id="cta" className="px-4 py-20">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-gradient-brand p-10 text-center text-primary-foreground shadow-glow sm:p-16">
        <div aria-hidden className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
        <div aria-hidden className="absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-mint/30 blur-3xl" />
        <h2 className="relative font-display text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
          Bugundan boshlab tartibli hayotni quring
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-sm opacity-90 sm:text-base">
          Bepul ro'yxatdan o'ting va IntizomX AI bilan birinchi rejangizni 2 daqiqada tuzing.
        </p>
        <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="#" className="group inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-primary shadow-soft transition-transform hover:-translate-y-0.5">
            Bepul boshlash
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#imkoniyatlar" className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3 text-sm font-semibold backdrop-blur transition-colors hover:bg-white/10">
            Batafsil
          </a>
        </div>
      </div>
    </section>
  );
}
