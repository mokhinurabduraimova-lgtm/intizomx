import { CalendarCheck, Bot, HeartPulse, Timer, BarChart3, BookOpen } from "lucide-react";

const features = [
  {
    icon: CalendarCheck,
    title: "Shaxsiy reja",
    desc: "AI sizning maqsadlaringiz asosida shaxsiy kunlik va haftalik reja tuzib beradi.",
    accent: "bg-gradient-brand",
  },
  {
    icon: Bot,
    title: "Virtual Mentor",
    desc: "Sodda AI chatbot — vaqt boshqaruvi, motivatsiya va o'qish bo'yicha maslahatlar beradi.",
    accent: "bg-gradient-mint",
  },
  {
    icon: HeartPulse,
    title: "Sog'lom odatlar",
    desc: "Suv, uyqu, sport va ovqatlanish odatlarini kuzatib boring va izchillik shakllantiring.",
    accent: "bg-gradient-brand",
  },
  {
    icon: Timer,
    title: "Mutolaa taymeri",
    desc: "Pomodoro asosida diqqatni jamlang va o'qish samaradorligini oshiring.",
    accent: "bg-gradient-mint",
  },
  {
    icon: BarChart3,
    title: "Progress tahlili",
    desc: "Haftalik statistika orqali kuchli va zaif tomonlaringizni aniq ko'ring.",
    accent: "bg-gradient-brand",
  },
  {
    icon: BookOpen,
    title: "Bilim kundaligi",
    desc: "Har kuni o'rgangan narsalaringizni qisqacha yozib boring va eslab qoling.",
    accent: "bg-gradient-mint",
  },
];

export function Features() {
  return (
    <section id="imkoniyatlar" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">Imkoniyatlar</span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Talabalar uchun mo'ljallangan barcha vositalar
          </h2>
          <p className="mt-4 text-muted-foreground">
            Oddiy, chiroyli va samarali — IntizomX sizga kuningizni boshqarish, o'rganish va o'sish uchun zarur hamma narsani beradi.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group relative overflow-hidden rounded-3xl border border-border/70 bg-card p-7 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card"
            >
              <div className={`grid h-12 w-12 place-items-center rounded-2xl ${f.accent} text-primary-foreground shadow-glow`}>
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              <div aria-hidden className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-brand-soft opacity-0 blur-2xl transition-opacity group-hover:opacity-60" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
