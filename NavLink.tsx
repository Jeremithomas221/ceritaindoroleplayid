import { Gamepad2, MessageCircle, Car, Briefcase } from "lucide-react";

const items = [
  { icon: Gamepad2, title: "Roleplay Realistis", desc: "Sistem roleplay yang mendalam dengan aturan ketat untuk pengalaman terbaik." },
  { icon: MessageCircle, title: "Komunitas Aktif", desc: "Discord dan forum aktif untuk diskusi, event, dan koordinasi antar pemain." },
  { icon: Car, title: "Custom Vehicles", desc: "Ratusan kendaraan custom Indonesia dan internasional siap digunakan." },
  { icon: Briefcase, title: "Banyak Pekerjaan", desc: "Polisi, medis, mekanik, supir, dan masih banyak job menarik lainnya." },
];

const AboutSection = () => (
  <section id="tentang" className="py-24 bg-secondary/30">
    <div className="container mx-auto px-4">
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
        Tentang <span className="text-primary">Server</span>
      </h2>
      <p className="text-center text-muted-foreground max-w-xl mx-auto mb-16">
        Cerita Indo Roleplay (CIR) adalah server FiveM berbasis roleplay Indonesia yang mengutamakan kualitas dan komunitas.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item) => (
          <div key={item.title} className="glass rounded-xl p-6 text-center hover:box-glow transition-shadow duration-300 group">
            <div className="mx-auto w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
              <item.icon className="h-7 w-7 text-primary" />
            </div>
            <h3 className="font-heading text-sm font-bold mb-2 text-foreground">{item.title}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
