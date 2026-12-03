import { Button } from "@/components/Button";
import { ArrowRight, ChevronDown, Github, Linkedin } from "lucide-react";

const skills = [
  "React.js",
  "Angular",
  "Symfony",
  "PHP",
  "Node.js",
  "MySQL",
  "MongoDB",
  "Redux",
  "Material UI",
  "Git",
];

const socialLinks = [
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/mohamed-ben-maaouia/",
    label: "LinkedIn",
  },
  {
    icon: Github,
    href: "https://github.com/Mohamed199725",
    label: "GitHub",
  },
];

export const Hero = () => (
  <section className="relative min-h-screen flex items-center overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
    <div className="absolute top-1/4 right-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

    <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
            <span className="w-2 h-2 bg-primary rounded-full" />
            Développeur Full Stack Web junior
          </span>

          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Mohamed
              <br />
              <span className="text-primary glow-text">Ben Maaouia</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg">
              Développeur web junior basé à Nabeul, en Tunisie. Spécialisé en
              React.js, Symfony et MySQL.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <a href="#contact">
              <Button size="lg">
                Me contacter <ArrowRight className="w-5 h-5" />
              </Button>
            </a>
            <a
              href="#projects"
              className="inline-flex items-center rounded-full border border-border px-6 py-3 font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Voir les projets
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Suivez-moi :</span>
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="relative max-w-md mx-auto">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/30 via-transparent to-primary/10 blur-2xl" />
          <div className="relative glass glow-border rounded-3xl p-2">
            <img
              src="/profile-photo.jpg"
              alt="Portrait de Mohamed Ben Maaouia"
              className="w-full aspect-[4/5] object-cover object-center rounded-2xl"
            />
          </div>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            Mohamed Ben Maaouia · Développeur Full Stack
          </p>
        </div>
      </div>

      <div className="mt-20">
        <p className="text-sm text-muted-foreground mb-6 text-center">
          Technologies utilisées
        </p>
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
          <div className="flex animate-marquee">
            {[...skills, ...skills].map((skill, index) => (
              <div
                key={`${skill}-${index}`}
                className="flex-shrink-0 px-8 py-4"
              >
                <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    <a
      href="#about"
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
    >
      <span className="text-xs uppercase tracking-wider">Défiler</span>
      <ChevronDown className="w-6 h-6 animate-bounce" />
    </a>
  </section>
);
