import { useEffect, useRef, useState } from "react";
import { Target, TrendingUp, HeartPulse, Users } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip as ReTooltip,
  CartesianGrid,
} from "recharts";

type Task = { text: string; done: boolean };
type Habit = { label: string; value: number; color: string };
type TimerState = { remainingSeconds: number; isRunning: boolean; subject: string };

const defaultTasks: Task[] = [
  { text: "Ertalabki sport — 20 daqiqa", done: true },
  { text: "Matematika: 3-bob misollari", done: true },
  { text: "Ingliz tili — 30 daqiqa", done: false },
  { text: "Kitob o'qish — 1 bob", done: false },
];

const defaultHabits: Habit[] = [
  { label: "Suv ichish", value: 80, color: "bg-gradient-brand" },
  { label: "Uyqu rejimi", value: 92, color: "bg-gradient-mint" },
  { label: "Sport", value: 65, color: "bg-gradient-brand" },
];

const defaultTimer: TimerState = { remainingSeconds: 25 * 60, isRunning: false, subject: "Matematika" };

function loadState<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const stored = window.localStorage.getItem(key);
    return stored ? (JSON.parse(stored) as T) : fallback;
  } catch {
    return fallback;
  }
}

function useCountUp(end: number, start: boolean) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf: number;
    const t0 = performance.now();
    const d = 1400;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / d);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(Math.round(end * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [end, start]);
  return v;
}

function buildStats() {
  const tasks = loadState<Task[]>("intizomx-tasks", defaultTasks);
  const habits = loadState<Habit[]>("intizomx-habits", defaultHabits);
  const timer = loadState<TimerState>("intizomx-timer", defaultTimer);

  const completedTasks = tasks.filter((task) => task.done).length;
  const percentComplete = tasks.length ? Math.round((completedTasks / tasks.length) * 100) : 0;
  const habitAvg = habits.length ? Math.round(habits.reduce((sum, habit) => sum + habit.value, 0) / habits.length) : 0;
  const timerPercent = Math.round((timer.remainingSeconds / defaultTimer.remainingSeconds) * 100);

  return [
    { icon: Target, label: "Bajarilgan vazifalar", value: completedTasks, suffix: "" },
    { icon: TrendingUp, label: "Haftalik progress", value: percentComplete, suffix: "%" },
    { icon: HeartPulse, label: "O'rtacha odat", value: habitAvg, suffix: "%" },
    { icon: Users, label: "Taymer holati", value: timerPercent, suffix: "%" },
  ] as const;
}

function StatCard({ s }: { s: ReturnType<typeof buildStats>[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setVis(true), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const v = useCountUp(s.value, vis);
  return (
    <div ref={ref} className="rounded-3xl border border-border/70 bg-card p-7 shadow-soft">
      <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-soft text-primary">
        <s.icon className="h-5 w-5" />
      </div>
      <p className="mt-5 font-display text-4xl font-extrabold tracking-tight tabular-nums">
        {v.toLocaleString("uz-UZ")}
        {s.suffix}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
    </div>
  );
}

export function Stats() {
  const [stats, setStats] = useState(buildStats);
  const [chartData, setChartData] = useState(() => {
    const habits = loadState<Habit[]>("intizomx-habits", defaultHabits);
    return habits.map((h) => ({ name: h.label, value: h.value }));
  });

  useEffect(() => {
    const handleUpdate = () => setStats(buildStats());
    window.addEventListener("intizomx-data-updated", handleUpdate);
    return () => window.removeEventListener("intizomx-data-updated", handleUpdate);
  }, []);

  return (
    <section id="statistika" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">Statistika</span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Raqamlarda IntizomX
          </h2>
          <p className="mt-4 text-muted-foreground">
            Minglab talabalar har kuni IntizomX yordamida o'z hayotini yaxshilab kelmoqda.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => <StatCard key={s.label} s={s} />)}
        </div>

        <div className="mt-8">
          <h3 className="text-sm font-semibold">Odatlar bo'yicha progress</h3>
          <div className="mt-4 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <ReTooltip />
                <Bar dataKey="value" fill="#34d399" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
