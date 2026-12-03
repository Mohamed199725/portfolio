import { useState } from "react";
import { ExternalLink, Film, ImagePlus, X } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Resumind",
    description:
      "Upload résumés, get AI-powered scores and improvement feedback, then keep your job applications organized in one place.",
    screenshot: "/projects/Capture10.JPG",
    demoUrl: "https://resumeapp-five.vercel.app/",
    video: "/projects/videos/2026-12-02 14-23-42.mkv",
    technologies: ["React", "React Router", "Tailwind CSS", "PDF.js", "Zustand"],
  },
  {
    id: 2,
    title: "Imagenify",
    description:
      "Sign in to restore photos, generate missing image content, remove or recolor objects, and revisit recent edits. Stripe powers paid access to the AI workspace.",
    screenshot: "/projects/Capture3.JPG",
    demoUrl: "https://imagenify-two.vercel.app/",
    video: "/projects/videos/2026-11-28 20-04-17.mkv",
    technologies: ["Next.js", "React", "MongoDB", "Clerk", "Cloudinary", "Stripe", "Tailwind CSS"],
  },
  {
    id: 3,
    title: "MeetDoctor",
    description:
      "Create an account to find doctors, book appointments, manage your care, and meet with providers through secure video consultations.",
    screenshot: "/projects/Capture2.JPG",
    demoUrl: "https://meetdoctor.vercel.app/",
    video: "/projects/videos/2026-12-01 12-02-51.mkv",
    technologies: ["Next.js", "React", "Prisma", "Clerk", "Vonage Video", "Tailwind CSS"],
  },
  {
    id: 4,
    title: "Vehiqly",
    description:
      "Use the advanced search bar and filters to explore a large vehicle catalog by make, model, or image, then view car details and test-drive options with AI assistance. Sign in to manage your experience.",
    screenshot: "/projects/Capture1.JPG",
    demoUrl: "https://vehiqly.vercel.app/",
    video: "/projects/videos/2026-12-01 12-25-38.mkv",
    technologies: ["Next.js", "React", "Supabase", "Prisma", "Google Gemini", "Clerk", "Tailwind CSS"],
  },
  {
    id: 5,
    title: "Spott",
    description:
      "Sign in to discover nearby events, filter by location, and create event pages to bring attendees together.",
    screenshot: "/projects/Capture4.JPG",
    demoUrl: "https://event-organizer-peach.vercel.app/",
    video: "/projects/videos/2026-12-01 12-34-11.mkv",
    technologies: ["Next.js", "React", "Convex", "Clerk", "QR Code", "Tailwind CSS"],
  },
  {
    id: 6,
    title: "Servd Recipe Assistant",
    description:
      "Sign in to turn ingredients you already have into recipe ideas, save favorites, and use your pantry to plan meals and reduce food waste.",
    screenshot: "/projects/Capture7.JPG",
    demoUrl: "https://frontend-bice-eta-30.vercel.app/",
    video: "/projects/videos/2026-12-01 12-42-23.mkv",
    technologies: ["Next.js", "React", "Strapi", "PostgreSQL", "Google Gemini", "Clerk", "Tailwind CSS"],
  },
  {
    id: 7,
    title: "Refine Dashboard",
    description:
      "Track and filter companies, contacts, tasks, upcoming events, and sales deals, with pipeline charts and key totals in one CRM dashboard.",
    screenshot: "/projects/Capture8.JPG",
    demoUrl: "https://refinedashboard-gamma.vercel.app/",
    video: "/projects/videos/2026-12-01 13-06-52.mkv",
    technologies: ["React", "Refine", "Ant Design", "GraphQL", "TypeScript", "Vite"],
  },
  {
    id: 8,
    title: "Journal App",
    description:
      "Sign in to write and organize daily entries, reflect on your mood, and revisit personal thoughts in a calm journaling space.",
    screenshot: "/projects/Capture6.JPG",
    demoUrl: "https://journal-app-seven-flame.vercel.app/",
    video: "/projects/videos/2026-12-01 13-58-32.mkv",
    technologies: ["Next.js", "React", "Prisma", "Clerk", "Tailwind CSS"],
  },
  {
    id: 9,
    title: "Gym Exercises App",
    description:
      "Explore guided strength workouts, training tips, and nutrition advice to build a consistent fitness routine.",
    screenshot: "/projects/Capture9.JPG",
    demoUrl: "https://gymexercicesapp.vercel.app/",
    video: "/projects/videos/2026-12-01 14-13-05.mkv",
    technologies: ["React", "React Router", "Material UI", "Emotion"],
  },
  {
    id: 10,
    title: "Cryptoverse",
    description:
      "Follow live crypto prices, explore currencies and exchanges, read market news, and set local alerts for price changes.",
    screenshot: "/projects/Capture11.JPG",
    demoUrl: "https://cryptoverse-snowy.vercel.app/",
    video: "/projects/videos/2026-12-01 14-41-30.mkv",
    technologies: ["React", "Redux Toolkit", "Ant Design", "Chart.js", "Axios"],
  },
  {
    id: 11,
    title: "SensAI",
    description:
      "Sign in to get personalized career guidance, prepare for interviews, explore industry insights, and use AI tools to plan your next move.",
    screenshot: "/projects/Capture5.JPG",
    demoUrl: "https://sensaii-drab.vercel.app/",
    video: "/projects/videos/2026-12-01 15-05-30.mkv",
    technologies: ["Next.js", "React", "Prisma", "Clerk", "Google Gemini", "Inngest", "Tailwind CSS"],
  },
  {
    id: 12,
    title: "Bookified",
    description:
      "Sign in to upload PDF books for AI analysis, organize and filter your library, and ask questions or discuss what you're reading through voice chat.",
    screenshot: "/projects/Capture.JPG",
    demoUrl: "https://book-assistant-app-kappa.vercel.app/",
    video: "/projects/videos/2026-11-28 18-10-11.mkv",
    technologies: ["Next.js", "React", "MongoDB", "Mongoose", "Clerk", "Vapi AI", "Vercel Blob", "Tailwind CSS"],
  },
];

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
            Projets
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-secondary-foreground">
            Réalisations
          </h2>
          <p className="text-muted-foreground">
            Découvrez mes applications, leurs captures et leurs démonstrations.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.id}
              className="glass rounded-2xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`Ouvrir les détails de ${project.title}`}
                className="group relative w-full aspect-video flex flex-col items-center justify-center gap-3 bg-surface/70 text-muted-foreground transition-colors hover:text-primary"
              >
                {project.screenshot ? (
                  <img
                    src={project.screenshot}
                    alt={`Capture d’écran — ${project.title}`}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <>
                    <ImagePlus className="w-8 h-8" />
                    <span className="text-sm">Capture à ajouter</span>
                  </>
                )}
              </button>
              <div className="p-5">
                <h3 className="font-semibold">{project.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-border/70 bg-surface/70 px-3 py-1 text-xs text-muted-foreground"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Voir le projet
                  </a>
                  {project.video && (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium hover:border-primary hover:text-primary"
                    >
                      <Film className="h-4 w-4" />
                      Vidéo
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/80 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedProject(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            className="glass-strong relative my-auto w-full max-w-3xl rounded-3xl p-6 md:p-8"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Fermer"
              className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 id="project-title" className="pr-10 text-2xl font-semibold">
              {selectedProject.title}
            </h3>
            <div className="mt-6 aspect-video overflow-hidden rounded-xl bg-surface/70">
              {selectedProject.screenshot ? (
                <img
                  src={selectedProject.screenshot}
                  alt={`Capture d’écran — ${selectedProject.title}`}
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-muted-foreground">
                  <ImagePlus className="h-8 w-8" />
                  <span>Capture d’écran à ajouter</span>
                </div>
              )}
            </div>
            <p className="mt-5 text-muted-foreground">
              {selectedProject.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {selectedProject.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-border/70 bg-surface/70 px-3 py-1 text-xs text-muted-foreground"
                >
                  {technology}
                </span>
              ))}
            </div>
            {selectedProject.video && (
              <div className="mt-6">
                <video
                  controls
                  preload="metadata"
                  className="w-full rounded-xl bg-black"
                >
                  <source
                    src={selectedProject.video}
                    type="video/x-matroska"
                  />
                  Votre navigateur ne prend pas en charge la lecture de cette vidéo.
                </video>
                <a
                  href={selectedProject.video}
                  download
                  className="mt-3 inline-flex items-center gap-2 text-sm text-primary hover:underline"
                >
                  <Film className="h-4 w-4" />
                  Télécharger la vidéo
                </a>
              </div>
            )}
            <a
              href={selectedProject.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
            >
              <ExternalLink className="h-4 w-4" />
              Voir le projet
            </a>
          </div>
        </div>
      )}
    </section>
  );
};
