const skills = [
  { title: "Frontend", items: "React.js, Angular, HTML5, CSS3, JavaScript" },
  { title: "Backend", items: "Symfony, PHP, Node.js" },
  { title: "Bases de données", items: "MySQL, MongoDB" },
  { title: "Outils", items: "Git, GitLab, Postman, Redux" },
];

export const About = () => (
  <section id="about" className="py-32 relative overflow-hidden">
    <div className="container mx-auto px-6 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
            À propos
          </span>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-secondary-foreground">
            Développeur web
            <span className="font-serif italic font-normal text-white">
              {" "}
              Full Stack.
            </span>
          </h2>
          <p className="text-muted-foreground">
            Développeur junior certifié Full Stack JavaScript à GoMyCode, avec
            une expérience pratique en React.js, Symfony et MySQL. J’ai
            contribué à des projets web concrets et à l’automatisation de
            processus.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {skills.map((skill) => (
            <div key={skill.title} className="glass p-6 rounded-2xl">
              <h3 className="text-lg font-semibold mb-2 text-primary">
                {skill.title}
              </h3>
              <p className="text-sm text-muted-foreground">{skill.items}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
