import { Code2, Sparkles, Users } from "lucide-react";

export function About() {
  return (
    <section id="about" className="bg-background">
      <div className="container-width section-padding">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            About Me
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Passionate about building the web
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            I&apos;m Shristi Dhungel, a dedicated web developer focused on creating
            clean, modern, and user-friendly applications.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <p className="text-base leading-relaxed text-muted-foreground">
              I started my journey with curiosity about how websites work, and that
              curiosity grew into a passion for building them. Today, I work with
              modern technologies like HTML, CSS, JavaScript, and React to bring
              ideas to life.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              I enjoy the entire process of creating a web experience — from
              designing clean layouts to writing responsive code and making sure every
              interaction feels smooth. I also explore AI-assisted development tools
              to work smarter and faster.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              My goal is to keep learning, keep building, and contribute to projects
              that make people&apos;s lives easier.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="glass-card rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-md">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Code2 className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">Clean Code</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Writing readable, maintainable, and well-structured code is my priority.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-md">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">Modern Design</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Crafting interfaces that are fresh, minimal, and visually appealing.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-md">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-coral/10 text-coral">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">User First</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                I design with users in mind, aiming for intuitive and friendly experiences.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-md">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-warm/30 text-warm-foreground">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">Always Learning</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Constantly exploring new tools and technologies to grow as a developer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
