const experiences = [
  {
    period: "Août — septembre 2024",
    role: "Stagiaire Full Stack Web",
    company: "DevWise · Nabeul, Tunisie",
    description:
      "Gestion des utilisateurs et des achats, intégration d’API tierces.",
    technologies: ["Angular 17", "Spring Boot", "MySQL", "JWT"],
  },
  {
    period: "Juin — septembre 2024",
    role: "Stagiaire Full Stack Web",
    company: "Gaea21 · Télétravail, Suisse",
    description:
      "Relations entre GaeaUser et Gaea21, automatisation de traitements.",
    technologies: ["React.js", "Symfony 6.4", "PHP 8.3", "MySQL"],
  },
  {
    period: "Avril — juillet 2022",
    role: "Stagiaire",
    company: "ONAS · Tunisie",
    description:
      "Développement d’une application mobile de gestion des réclamations clients.",
    technologies: [],
  },
];

export const Experience = () => (
  <section id="experience" className="py-32 relative overflow-hidden">
    <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
    <div className="container mx-auto px-6 relative z-10">
      <div className="max-w-3xl mb-16">
        <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
          Stages
        </span>
        <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-secondary-foreground">
          Expériences en{" "}
          <span className="font-serif italic font-normal text-white">
            développement web.
          </span>
        </h2>
        <p className="text-muted-foreground">
          Mes stages en développement web et mobile.
        </p>
      </div>

      <div className="relative">
        <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2" />
        <div className="space-y-12">
          {experiences.map((experience, index) => (
            <div
              key={experience.company}
              className="relative grid md:grid-cols-2 gap-8 animate-fade-in"
              style={{ animationDelay: `${(index + 1) * 150}ms` }}
            >
              <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10" />
              <div
                className={`pl-8 md:pl-0 ${
                  index % 2 === 0
                    ? "md:pr-16 md:text-right"
                    : "md:col-start-2 md:pl-16"
                }`}
              >
                <div className="glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500">
                  <span className="text-sm text-primary font-medium">
                    {experience.period}
                  </span>
                  <h3 className="text-xl font-semibold mt-2">
                    {experience.role}
                  </h3>
                  <p className="text-muted-foreground">{experience.company}</p>
                  <p className="text-sm text-muted-foreground mt-4">
                    {experience.description}
                  </p>
                  {experience.technologies.length > 0 && (
                    <div
                      className={`flex flex-wrap gap-2 mt-4 ${
                        index % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      {experience.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
