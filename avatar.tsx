import { Crown, Star, Wrench, Code } from "lucide-react";

const team = [
  { name: "RavenX", role: "Founder & Owner", icon: Crown },
  { name: "ShadowKing", role: "Co-Owner", icon: Crown },
  { name: "BlazeFire", role: "Head Developer", icon: Code },
  { name: "NightWolf", role: "Lead Designer", icon: Star },
];

const staff = [
  { name: "DarkStar", role: "Head Admin", icon: Wrench },
  { name: "ThunderZ", role: "Senior Admin", icon: Wrench },
  { name: "IceBreaker", role: "Moderator", icon: Star },
  { name: "PhoenixRise", role: "Moderator", icon: Star },
  { name: "SilentStorm", role: "Helper", icon: Star },
  { name: "CyberWolf", role: "Helper", icon: Star },
];

const PersonCard = ({ name, role, icon: Icon }: { name: string; role: string; icon: typeof Crown }) => (
  <div className="glass rounded-xl p-5 text-center hover:box-glow transition-shadow duration-300 group">
    <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
      <Icon className="h-7 w-7 text-primary" />
    </div>
    <h3 className="font-heading text-sm font-bold text-foreground">{name}</h3>
    <p className="text-xs text-primary mt-1">{role}</p>
  </div>
);

const TeamSection = () => (
  <>
    <section id="team" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
          Team <span className="text-primary">Management</span>
        </h2>
        <p className="text-center text-muted-foreground max-w-xl mx-auto mb-16">
          Orang-orang di balik layar yang menjaga server tetap berjalan.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {team.map((t) => (
            <PersonCard key={t.name} {...t} />
          ))}
        </div>
      </div>
    </section>
    <section id="staff" className="py-24">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
          Staff <span className="text-primary">Server</span>
        </h2>
        <p className="text-center text-muted-foreground max-w-xl mx-auto mb-16">
          Tim staff yang selalu siap menjaga ketertiban dan membantu pemain.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {staff.map((s) => (
            <PersonCard key={s.name} {...s} />
          ))}
        </div>
      </div>
    </section>
  </>
);

export default TeamSection;
