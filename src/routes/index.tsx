import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Shristi Dhungel | Web Developer" },
      { name: "description", content: "Portfolio of Shristi Dhungel, a web developer building simple, modern, and user-friendly web applications with React, HTML, CSS, and JavaScript." },
      { property: "og:title", content: "Shristi Dhungel | Web Developer" },
      { property: "og:description", content: "Portfolio of Shristi Dhungel, a web developer building simple, modern, and user-friendly web applications." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/myphoto.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Shristi Dhungel | Web Developer" },
      { name: "twitter:description", content: "Portfolio of Shristi Dhungel, a web developer building simple, modern, and user-friendly web applications." },
      { name: "twitter:image", content: "/myphoto.jpg" },
    ],
  }),
});

function Index() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
