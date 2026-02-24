import { Map, Cpu, Wallet, Home, ShieldCheck, Headphones } from "lucide-react";

const features = [
  { icon: Map, title: "Custom Map", desc: "Map modifikasi dengan lokasi-lokasi khas Indonesia." },
  { icon: Cpu, title: "Anti-Lag System", desc: "Server dioptimasi agar tetap smooth di berbagai kondisi." },
  { icon: Wallet, title: "Ekonomi Realistis", desc: "Sistem ekonomi yang balance dan terus diperbarui." },
  { icon: Home, title: "Housing System", desc: "Beli dan dekorasi rumah impianmu di dalam game." },
  { icon: ShieldCheck, title: "Whitelist System", desc: "Proses seleksi ketat untuk menjaga kualitas roleplay." },
  { icon: Headphones, title: "Support 24/7", desc: "Tim support siap membantu kapan saja melalui Discord." },
];

const FeaturesSection = () => (
  <section id="fitur" className="py-24">
    <div className="container mx-auto px-4">
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
        Fitur <span className="text-primary">Unggulan</span>
      </h2>
      <p className="text-center text-muted-foreground max-w-xl mx-auto mb-16">
        Nikmati fitur-fitur terbaik yang kami sediakan untuk pengalaman roleplay yang tak terlupakan.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f) => (
          <div key={f.title} className="glass rounded-xl p-6 flex items-start gap-4 hover:box-glow transition-shadow duration-300">
            <div className="shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <f.icon className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-heading text-sm font-bold mb-1 text-foreground">{f.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
