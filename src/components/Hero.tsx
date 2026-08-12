import { ArrowDown, Github, Linkedin } from "lucide-react";

export function Hero() {
  const handleScroll = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="hero-gradient relative flex min-h-screen items-center pt-20"
    >
      <div className="container-width section-padding grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Text content */}
        <div className="order-2 lg:order-1">
          <div className="animate-fade-in-up opacity-0-start">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-sm font-medium text-secondary-foreground">
              <span className="h-2 w-2 animate-pulse-soft rounded-full bg-teal" />
              Available for projects
            </span>
          </div>

          <h1 className="animate-fade-in-up animate-delay-100 opacity-0-start mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Hi, I&apos;m <span className="gradient-text">Shristi Dhungel</span>
          </h1>

          <p className="animate-fade-in-up animate-delay-200 opacity-0-start mt-4 text-lg font-medium text-primary sm:text-xl">
            Web Developer
          </p>

          <p className="animate-fade-in-up animate-delay-300 opacity-0-start mt-4 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            I build simple, modern, and user-friendly web applications that look
            great and work beautifully. Turning ideas into clean, responsive digital
            experiences is what I love to do.
          </p>

          <div className="animate-fade-in-up animate-delay-400 opacity-0-start mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => handleScroll("#projects")}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5"
            >
              View Projects
              <ArrowDown className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll("#contact")}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-card-foreground transition-all hover:bg-muted hover:-translate-y-0.5"
            >
              Contact Me
            </button>
          </div>

          <div className="animate-fade-in-up animate-delay-500 opacity-0-start mt-8 flex items-center gap-4">
            <a
              href="https://github.com/dhungelshristi72-ui"
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm font-medium text-muted-foreground transition-all hover:bg-muted/80 hover:text-foreground"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/shristi-dhungel-0202833a4/"
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm font-medium text-muted-foreground transition-all hover:bg-muted/80 hover:text-foreground"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>

        {/* Photo */}
        <div className="order-1 flex justify-center lg:order-2">
          <div className="animate-slide-in-right opacity-0-start relative">
            <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-primary/20 via-teal/20 to-coral/20 blur-md" />
            <div className="relative animate-float overflow-hidden rounded-full border-4 border-card shadow-2xl">
              <img
                src="/shristi.png"
                alt="Shristi Dhungel - Web Developer"
                width={400}
                height={400}
                className="h-72 w-72 object-cover sm:h-80 sm:w-80 lg:h-96 lg:w-96"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-bounce lg:block">
        <button
          type="button"
          onClick={() => handleScroll("#about")}
          className="focus-ring rounded-full p-2 text-muted-foreground transition-colors hover:text-foreground"
          aria-label="Scroll down"
        >
          <ArrowDown className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
