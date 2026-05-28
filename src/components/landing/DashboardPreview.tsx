import { useEffect, useRef, useState } from "react";
import {
  LayoutDashboard,
  CalendarDays,
  HeartPulse,
  Timer,
  CheckSquare,
  Sparkles,
  TrendingUp,
  Search,
  Bell,
  Plus,
} from "lucide-react";

type Task = { id: string; text: string; done: boolean };
type Habit = { label: string; value: number; color: string };
type TimerState = { remainingSeconds: number; isRunning: boolean; subject: string };

type NavItem = { id: string; icon: typeof LayoutDashboard; label: string };

const navItems: NavItem[] = [
  { id: "bosh", icon: LayoutDashboard, label: "Bosh sahifa" },
  { id: "rejal", icon: CalendarDays, label: "Rejalar" },
  { id: "habits", icon: HeartPulse, label: "Sog'lom odatlar" },
  { id: "timer", icon: Timer, label: "Mutolaa taymeri" },
  { id: "statistika", icon: TrendingUp, label: "Statistika" },
  { id: "mentor", icon: Sparkles, label: "AI Mentor" },
];

const initialTasks: Task[] = [
  { id: "t1", text: "Ertalabki sport — 20 daqiqa", done: true },
  { id: "t2", text: "Matematika: 3-bob misollari", done: true },
  { id: "t3", text: "Ingliz tili — 30 daqiqa", done: false },
  { id: "t4", text: "Kitob o'qish — 1 bob", done: false },
];

const initialHabits: Habit[] = [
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

function saveState<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event("intizomx-data-updated"));
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${secs}`;
}

export function DashboardPreview() {
  const [selectedSection, setSelectedSection] = useState("Bosh sahifa");
  const [tasks, setTasks] = useState<Task[]>(() => {
    const loaded = loadState<any[]>("intizomx-tasks", initialTasks as any);
    const normalized = loaded.map((t) => (t && t.id ? t : { ...t, id: Date.now().toString() + Math.random().toString(36).slice(2) })) as Task[];
    // if normalization changed data shape, persist back
    try {
      if (JSON.stringify(loaded) !== JSON.stringify(normalized)) {
        saveState("intizomx-tasks", normalized);
      }
    } catch {}
    return normalized;
  });
  const [newTaskText, setNewTaskText] = useState("");
  const [habits, setHabits] = useState<Habit[]>(() => loadState("intizomx-habits", initialHabits));
  const [timer, setTimer] = useState<TimerState>(() => loadState("intizomx-timer", defaultTimer));
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    saveState("intizomx-tasks", tasks);
  }, [tasks]);

  useEffect(() => {
    saveState("intizomx-habits", habits);
  }, [habits]);

  useEffect(() => {
    saveState("intizomx-timer", timer);
  }, [timer]);

  useEffect(() => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (!timer.isRunning) return;

    timerRef.current = window.setInterval(() => {
      setTimer((prev) => {
        if (prev.remainingSeconds <= 1) {
          return { ...prev, remainingSeconds: 0, isRunning: false };
        }
        return { ...prev, remainingSeconds: prev.remainingSeconds - 1 };
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [timer.isRunning]);

  const toggleTask = (id: string) => {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  };

  const addTask = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const t: Task = { id: Date.now().toString(), text: trimmed, done: false };
    setTasks((cur) => [...cur, t]);
    setNewTaskText("");
  };

  const deleteTask = (id: string) => {
    setTasks((cur) => cur.filter((t) => t.id !== id));
  };

  const handleHabitClick = (index: number) => {
    setHabits((current) =>
      current.map((habit, i) =>
        i === index
          ? { ...habit, value: Math.min(100, habit.value + 10) }
          : habit
      )
    );
  };

  const updateHabitValue = (index: number, value: number) => {
    setHabits((current) =>
      current.map((habit, i) =>
        i === index ? { ...habit, value: Math.min(100, Math.max(0, value)) } : habit
      )
    );
  };

  const toggleTimer = () => {
    setTimer((prev) => {
      if (prev.remainingSeconds === 0) {
        return { ...prev, remainingSeconds: defaultTimer.remainingSeconds, isRunning: true };
      }
      return { ...prev, isRunning: !prev.isRunning };
    });
  };

  const resetTimer = () => {
    setTimer({ ...defaultTimer, isRunning: false });
  };

  const activeTaskCount = tasks.filter((task) => task.done).length;

  return (
    <div className="relative">
      <div aria-hidden className="absolute -inset-x-10 -inset-y-6 -z-10 rounded-[2.5rem] bg-gradient-to-b from-white/40 to-transparent blur-2xl" />
      <div className="overflow-hidden rounded-3xl border border-border/70 bg-white shadow-card">
        <div className="grid grid-cols-12">
          {/* Sidebar */}
          <aside className="col-span-3 hidden border-r border-border/70 bg-gradient-to-b from-brand-soft/40 to-mint-soft/30 p-5 md:block">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-brand text-primary-foreground">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="font-display font-bold">IntizomX</span>
            </div>
            <nav className="mt-8 space-y-1">
              {navItems.map((item) => {
                const active = selectedSection === item.label;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedSection(item.label)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                      active ? "bg-white text-foreground shadow-soft" : "text-muted-foreground hover:bg-white/60"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="mt-8 rounded-2xl border border-border/60 bg-white/70 p-4 backdrop-blur">
              <p className="text-xs font-semibold text-foreground">Haftalik maqsad</p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full w-3/4 rounded-full bg-gradient-brand" />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{activeTaskCount} / {tasks.length} vazifa bajarildi</p>
            </div>
          </aside>

          {/* Main */}
          <main className="col-span-12 md:col-span-9">
            <div className="flex items-center justify-between border-b border-border/70 px-6 py-4">
              <div>
                <p className="text-xs text-muted-foreground">Assalomu alaykum 👋</p>
                <h3 className="font-display text-lg font-bold">Bugungi rejangiz</h3>
              </div>
              <div className="flex items-center gap-2">
                <div className="hidden items-center gap-2 rounded-xl border border-border bg-secondary/60 px-3 py-2 text-xs text-muted-foreground sm:flex">
                  <Search className="h-3.5 w-3.5" />
                  Qidirish...
                </div>
                <button className="grid h-9 w-9 place-items-center rounded-xl border border-border bg-white text-muted-foreground">
                  <Bell className="h-4 w-4" />
                </button>
                <div className="h-9 w-9 rounded-xl bg-gradient-brand" />
              </div>
            </div>

            <div className="grid gap-4 p-6 md:grid-cols-3">
              {/* Tasks block */}
              {selectedSection === "Rejalar" || selectedSection === "Bosh sahifa" ? (
                <div id="rejal" className={`rounded-2xl border border-border/70 bg-white p-5 shadow-soft ${
                  selectedSection === "Rejalar" ? "md:col-span-3" : "md:col-span-2"
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckSquare className="h-4 w-4 text-primary" />
                      <p className="text-sm font-semibold">Vazifalar ro'yxati</p>
                    </div>
                    <button className="grid h-7 w-7 place-items-center rounded-lg bg-secondary text-muted-foreground">
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="flex gap-2">
                    <input
                      value={newTaskText}
                      onChange={(e) => setNewTaskText(e.target.value)}
                      onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTask(newTaskText); } }}
                      placeholder="Yangi vazifa qo'shish..."
                      className="flex-1 rounded-lg border border-border/60 px-3 py-2 text-sm outline-none"
                    />
                    <button
                      onClick={() => addTask(newTaskText)}
                      className="rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground"
                      type="button"
                    >
                      Qo'shish
                    </button>
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {tasks.map((task) => (
                      <li key={task.id}>
                        <div
                          className={`group flex items-center gap-3 rounded-xl border border-border/60 px-3 py-2.5 transition-colors ${
                            task.done ? "bg-mint/10" : "bg-secondary/40"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={task.done}
                            onChange={() => toggleTask(task.id)}
                            className="h-4 w-4 rounded"
                          />
                          <span className={`flex-1 text-sm ${task.done ? "text-muted-foreground line-through" : "text-foreground"}`}>{task.text}</span>
                          <button
                            onClick={(e) => { e.stopPropagation(); deleteTask(task.id); }}
                            aria-label="Delete task"
                            className="ml-2 text-sm text-muted-foreground hover:text-red-500"
                            type="button"
                          >
                            ✕
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* Timer block */}
              {selectedSection === "Mutolaa taymeri" || selectedSection === "Bosh sahifa" ? (
                <div id="timer" className={`rounded-2xl p-5 text-primary-foreground shadow-glow ${
                  selectedSection === "Mutolaa taymeri" ? "md:col-span-3 bg-gradient-brand" : "md:col-span-1 bg-gradient-brand"
                }`}>
                  <div className="flex items-center gap-2 text-xs opacity-80">
                    <Timer className="h-3.5 w-3.5" />
                    Mutolaa taymeri
                  </div>
                  <p className="mt-6 font-display text-4xl font-extrabold tabular-nums">{formatTime(timer.remainingSeconds)}</p>
                  <p className="mt-1 text-xs opacity-80">Diqqat rejimi — {timer.subject}</p>
                  <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/20">
                    <div
                      className="h-full rounded-full bg-white"
                      style={{ width: `${(timer.remainingSeconds / defaultTimer.remainingSeconds) * 100}%` }}
                    />
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      onClick={toggleTimer}
                      className="rounded-xl bg-white/15 px-4 py-2 text-xs font-semibold backdrop-blur transition-colors hover:bg-white/25"
                    >
                      {timer.isRunning ? "To'xtatish" : timer.remainingSeconds === 0 ? "Qayta boshlash" : "Boshlash"}
                    </button>
                    <button
                      type="button"
                      onClick={resetTimer}
                      className="rounded-xl border border-white/30 bg-transparent px-4 py-2 text-xs font-semibold text-white/90 transition-colors hover:bg-white/10"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              ) : null}

              {/* Habits block */}
              {selectedSection === "Sog'lom odatlar" || selectedSection === "Bosh sahifa" ? (
                <div id="habits" className={`rounded-2xl border border-border/70 bg-white p-5 shadow-soft ${
                  selectedSection === "Sog'lom odatlar" ? "md:col-span-3" : "md:col-span-2"
                }`}>
                  <div className="flex items-center gap-2">
                    <HeartPulse className="h-4 w-4 text-mint" />
                    <p className="text-sm font-semibold">Sog'lom odatlar</p>
                  </div>
                  <div className="mt-4 space-y-3">
                    {habits.map((habit, index) => (
                      <div key={habit.label} className="space-y-3 rounded-3xl border border-border/70 bg-secondary/50 p-4 transition-shadow hover:shadow-soft">
                        <div className="flex items-center justify-between text-xs">
                          <button
                            type="button"
                            onClick={() => handleHabitClick(index)}
                            className="text-left font-medium text-foreground transition-colors hover:text-primary"
                          >
                            {habit.label}
                          </button>
                          <span className="text-muted-foreground">{habit.value}%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-muted">
                          <div className={`${habit.color} h-full rounded-full`} style={{ width: `${habit.value}%` }} />
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={habit.value}
                          onChange={(e) => updateHabitValue(index, Number(e.target.value))}
                          className="mt-2 w-full accent-mint"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Stats block */}
              {selectedSection === "Statistika" ? (
                <div className="md:col-span-3 rounded-2xl border border-border/70 bg-white p-5 shadow-soft">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    <p className="text-sm font-semibold">Statistika</p>
                  </div>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl border border-border/70 bg-secondary p-5">
                      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Haftalik bajarish</p>
                      <p className="mt-4 text-3xl font-bold text-foreground">{Math.round((activeTaskCount / tasks.length) * 100)}%</p>
                      <p className="mt-2 text-sm text-muted-foreground">Vazifalardagi holat</p>
                    </div>
                    <div className="rounded-3xl border border-border/70 bg-secondary p-5">
                      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">O'rta sahifalanish</p>
                      <div className="mt-4 flex items-center justify-between text-3xl font-bold text-foreground">
                        <span>{habits[0].value}%</span>
                        <span>+{habits[1].value - 50}%</span>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">Suv va uyqu progress</p>
                    </div>
                  </div>
                </div>
              ) : null}

              {/* AI Mentor block */}
              {selectedSection === "AI Mentor" ? (
                <div className="md:col-span-3 rounded-2xl border border-border/70 bg-gradient-to-br from-mint-soft/60 to-brand-soft/60 p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                    <Sparkles className="h-3.5 w-3.5 text-primary" />
                    AI tavsiyasi
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                    Bugun soat 16:00 da 25 daqiqalik qisqa tanaffus oling — diqqatingiz 32% ga ortadi. Har bir odatni bosganingizda progress saqlanadi.
                  </p>
                </div>
              ) : null}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
