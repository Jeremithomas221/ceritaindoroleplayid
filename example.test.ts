@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 220 20% 6%;
    --foreground: 0 0% 95%;

    --card: 220 18% 10%;
    --card-foreground: 0 0% 95%;

    --popover: 220 18% 10%;
    --popover-foreground: 0 0% 95%;

    --primary: 0 85% 50%;
    --primary-foreground: 0 0% 100%;

    --secondary: 220 15% 15%;
    --secondary-foreground: 0 0% 90%;

    --muted: 220 15% 15%;
    --muted-foreground: 220 10% 55%;

    --accent: 0 85% 50%;
    --accent-foreground: 0 0% 100%;

    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 100%;

    --border: 220 15% 18%;
    --input: 220 15% 18%;
    --ring: 0 85% 50%;

    --radius: 0.75rem;

    --sidebar-background: 220 18% 8%;
    --sidebar-foreground: 0 0% 90%;
    --sidebar-primary: 0 85% 50%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 220 15% 15%;
    --sidebar-accent-foreground: 0 0% 90%;
    --sidebar-border: 220 15% 18%;
    --sidebar-ring: 0 85% 50%;

    --glow-red: 0 85% 50%;
    --surface-glass: 220 20% 10%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground font-body antialiased;
  }
  h1, h2, h3, h4, h5, h6 {
    @apply font-heading;
  }
}

@layer utilities {
  .text-glow {
    text-shadow: 0 0 20px hsl(0 85% 50% / 0.5), 0 0 40px hsl(0 85% 50% / 0.3);
  }
  .box-glow {
    box-shadow: 0 0 20px hsl(0 85% 50% / 0.3), 0 0 40px hsl(0 85% 50% / 0.15);
  }
  .glass {
    @apply bg-card/60 backdrop-blur-xl border border-border/50;
  }
}
