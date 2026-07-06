import {
  Code2,
  FileCode2,
  Figma,
  GitBranch,
  Layers,
  Palette,
  Wand2,
  Braces,
} from "lucide-react";

const skills = [
  { name: "HTML", icon: FileCode2, color: "text-coral" },
  { name: "CSS", icon: Palette, color: "text-primary" },
  { name: "JavaScript", icon: Braces, color: "text-warm-foreground" },
  { name: "React", icon: Code2, color: "text-teal" },
  { name: "Git / GitHub", icon: GitBranch, color: "text-foreground" },
  { name: "UI Design", icon: Figma, color: "text-coral" },
  { name: "AI Tools", icon: Wand2, color: "text-primary" },
  { name: "Responsive Layouts", icon: Layers, color: "text-teal" },
];

export function Skills() {
  return (
    <section id="skills" className="bg-secondary/50">
      <div className="container-width section-padding">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            My Skills
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Tools & technologies I use
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A growing toolkit for building modern web experiences.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.name}
                className="animate-fade-in-up opacity-0-start group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                style={{ animationDelay: `${index * 75}ms` }}
              >
                <div
                  className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-muted transition-colors group-hover:bg-primary/10`}
                >
                  <Icon className={`h-5 w-5 ${skill.color}`} />
                </div>
                <span className="text-base font-semibold text-foreground">
                  {skill.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
