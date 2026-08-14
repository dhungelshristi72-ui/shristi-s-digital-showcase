import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Portfolio Website",
    description:
      "A clean, responsive personal portfolio built with React and modern CSS to showcase projects and skills.",
    tags: ["React", "HTML", "CSS"],
    github: "#",
    demo: "#",
    color: "from-primary/20 to-primary/5",
  },
  {
    id: 2,
    title: "To-Do App",
    description:
      "A simple task manager with add, complete, and delete features. Focused on usability and clean design.",
    tags: ["JavaScript", "React", "CSS"],
    github: "#",
    demo: "#",
    color: "from-teal/20 to-teal/5",
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description:
      "A responsive weather app that displays current conditions using a public API and clean UI cards.",
    tags: ["API", "JavaScript", "UI Design"],
    github: "#",
    demo: "file:///C:/Users/dhung/OneDrive/Desktop/Age%20Calculator_files/AgeCalculator.html",
    color: "from-coral/20 to-coral/5",
  },
  {
    id: 4,
    title: "Landing Page Template",
    description:
      "A modern, conversion-focused landing page template with smooth scrolling and responsive layout.",
    tags: ["HTML", "CSS", "Responsive"],
    github: "#",
    demo: "#",
    color: "from-warm/30 to-warm/5",
  },
  {
    id: 5,
    title: "AI Content Helper",
    description:
      "A lightweight frontend for an AI-assisted writing tool, built with clean forms and a simple UX.",
    tags: ["React", "AI Tools", "UX"],
    github: "#",
    demo: "#",
    color: "from-primary/20 to-teal/5",
  },
];

export function Projects() {
  return (
    <section id="projects" className="bg-background">
      <div className="container-width section-padding">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Projects
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Things I&apos;ve built
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A selection of sample projects that show my skills and style.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="animate-fade-in-up opacity-0-start project-card"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div
                className={`mb-5 h-40 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center`}
              >
                <span className="text-4xl font-bold text-foreground/10">
                  {String(project.id).padStart(2, "0")}
                </span>
              </div>

              <h3 className="text-xl font-bold text-foreground">
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-all hover:bg-muted"
                >
                  <Github className="h-4 w-4" />
                  Code
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90"
                >
                  <ExternalLink className="h-4 w-4" />
                  Demo
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
