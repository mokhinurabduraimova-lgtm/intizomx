import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

const links = [
  { href: "#home", label: "Bosh sahifa" },
  { href: "#rejal", label: "Rejalar" },
  { href: "#habits", label: "Sog'lom odatlar" },
  { href: "#timer", label: "Mutolaa taymeri" },
  { href: "#statistika", label: "Statistika" },
  { href: "#mentor", label: "AI Mentor" },
];

export function Navbar() {
  const [currentHash, setCurrentHash] = useState("home");

  useEffect(() => {
    const updateHash = () => setCurrentHash(window.location.hash.replace("#", "") || "home");
    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto mt-4 max-w-6xl px-4">
        <nav className="glass shadow-soft flex items-center justify-between rounded-2xl border border-border/60 px-4 py-3">
          <a href="#home" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-brand text-primary-foreground shadow-glow">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">IntizomX</span>
          </a>
          <ul className="hidden items-center gap-8 md:flex">
            {links.map((l) => {
              const active = currentHash === l.href.slice(1);
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={`text-sm font-medium transition-colors ${
                      active ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center gap-2">
            <a href="#home" className="hidden text-sm font-medium text-muted-foreground hover:text-foreground sm:inline">
              Kirish
            </a>
            <a href="#cta" className="rounded-xl bg-gradient-brand px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5">
              Boshlash
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
