import { Car, Bike, Truck, Plane, Ship, Gift, Crown, Gem, Star, Sparkles } from "lucide-react";

const vehicles = [
  { icon: Car, title: "Sedan Premium", desc: "Koleksi sedan mewah untuk perjalanan kota." },
  { icon: Car, title: "Supercar", desc: "Kendaraan sport berperforma tinggi." },
  { icon: Bike, title: "Motor Custom", desc: "Motor modifikasi dengan berbagai gaya." },
  { icon: Truck, title: "Truck & SUV", desc: "Kendaraan besar untuk segala medan." },
  { icon: Plane, title: "Helikopter", desc: "Akses udara eksklusif untuk member VIP." },
  { icon: Ship, title: "Speedboat", desc: "Kendaraan laut untuk menjelajahi perairan." },
];

const donations = [
  { icon: Crown, title: "VIP Pass", desc: "Akses eksklusif kendaraan & properti premium.", tag: "Popular" },
  { icon: Gem, title: "Diamond Pack", desc: "Paket in-game currency untuk kebutuhanmu.", tag: "Best Value" },
  { icon: Star, title: "Starter Pack", desc: "Paket pemula dengan item esensial.", tag: null },
  { icon: Sparkles, title: "Custom Livery", desc: "Livery kendaraan custom sesuai keinginan.", tag: "New" },
];

const GalleryDonationSection = () => (
  <section id="galeri" className="py-24 bg-secondary/10">
    <div className="container mx-auto px-4">
      {/* Kendaraan */}
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
        Koleksi <span className="text-primary">Kendaraan</span>
      </h2>
      <p className="text-center text-muted-foreground max-w-xl mx-auto mb-12">
        Berbagai kendaraan yang bisa kamu dapatkan dan gunakan dalam server.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-20">
        {vehicles.map((v) => (
          <div key={v.title} className="glass rounded-xl p-5 text-center hover:box-glow transition-shadow duration-300 group">
            <div className="w-14 h-14 mx-auto rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
              <v.icon className="h-7 w-7 text-primary" />
            </div>
            <h3 className="font-heading text-xs font-bold text-foreground mb-1">{v.title}</h3>
            <p className="text-[11px] text-muted-foreground leading-relaxed">{v.desc}</p>
          </div>
        ))}
      </div>

      {/* Donasi */}
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
        <Gift className="inline-block h-8 w-8 text-primary mr-2 -mt-1" />
        Donasi & <span className="text-primary">Item</span>
      </h2>
      <p className="text-center text-muted-foreground max-w-xl mx-auto mb-12">
        Dukung server dan dapatkan item eksklusif sebagai apresiasi.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {donations.map((d) => (
          <div key={d.title} className="glass rounded-xl p-6 hover:box-glow transition-shadow duration-300 relative overflow-hidden group">
            {d.tag && (
              <span className="absolute top-3 right-3 bg-primary/20 text-primary text-[10px] font-heading font-bold px-2 py-0.5 rounded-full">
                {d.tag}
              </span>
            )}
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
              <d.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-heading text-sm font-bold text-foreground mb-1">{d.title}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">{d.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default GalleryDonationSection;
