import { Users, Server, Shield } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import logoCir from "@/assets/logo-cir.png";

const stats = [
  { icon: Users, label: "Players Aktif", value: "500+" },
  { icon: Server, label: "Uptime", value: "99.9%" },
  { icon: Shield, label: "Anti-Cheat", value: "Aktif" },
];

const HeroSection = () => (
  <section id="beranda" className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0">
      <img src={heroBg} alt="" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-background/70" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
    </div>
    <div className="relative z-10 container mx-auto px-4 text-center py-32">
      <img src={logoCir} alt="CIR Logo" className="mx-auto h-28 w-auto mb-6 drop-shadow-2xl animate-fade-in-up" />
      <h1 className="font-heading text-4xl md:text-6xl font-black tracking-tight text-glow text-primary mb-4" style={{ animationDelay: "0.1s" }}>
        CERITA INDO ROLEPLAY
      </h1>
      <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
        Server FiveM roleplay Indonesia terbaik. Bergabunglah dan ciptakan ceritamu sendiri di dunia yang penuh petualangan.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
        <a
          href="https://cfx.re"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-primary text-primary-foreground font-heading text-sm font-bold px-8 py-3 rounded-lg animate-pulse-glow hover:opacity-90 transition-opacity"
        >
          🎮 GABUNG SEKARANG
        </a>
        <a
          href="https://discord.gg/your-server"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[hsl(235,86%,65%)] hover:bg-[hsl(235,86%,55%)] text-white font-heading text-sm font-bold px-8 py-3 rounded-lg transition-colors"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>
          JOIN DISCORD
        </a>
      </div>
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl mx-auto">
        {stats.map((s, i) => (
          <div key={s.label} className="glass rounded-lg p-4 animate-fade-in-up" style={{ animationDelay: `${0.4 + i * 0.1}s` }}>
            <s.icon className="mx-auto h-6 w-6 text-primary mb-2" />
            <div className="font-heading text-xl font-bold text-foreground">{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HeroSection;
