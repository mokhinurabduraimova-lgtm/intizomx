import { Sparkles, Instagram, Send, Youtube, Twitter, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-secondary/30">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <a href="#" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-brand text-primary-foreground shadow-glow">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="font-display text-xl font-bold">IntizomX</span>
            </a>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Talabalar uchun sun'iy intellektga asoslangan kunlik rejalashtirish va sog'lom odatlar platformasi.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {[Instagram, Send, Youtube, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-xl border border-border bg-card text-muted-foreground transition-colors hover:bg-white hover:text-foreground">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">Platforma</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><a href="#imkoniyatlar" className="hover:text-foreground">Imkoniyatlar</a></li>
              <li><a href="#dashboard" className="hover:text-foreground">Boshqaruv paneli</a></li>
              <li><a href="#statistika" className="hover:text-foreground">Statistika</a></li>
              <li><a href="#mentor" className="hover:text-foreground">AI Mentor</a></li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">Bog'lanish</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> info@intizomx.uz</li>
              <li>Toshkent, O'zbekiston</li>
              <li><a href="#" className="hover:text-foreground">Yordam markazi</a></li>
              <li><a href="#" className="hover:text-foreground">Maxfiylik siyosati</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} IntizomX. Barcha huquqlar himoyalangan.</p>
          <p>O'zbekistonda ❤️ bilan yaratildi</p>
        </div>
      </div>
    </footer>
  );
}
