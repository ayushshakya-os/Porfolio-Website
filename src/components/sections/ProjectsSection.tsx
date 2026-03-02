import Reveal from "@/components/Reveal";

type Project = {
  title: string;
  description: string;
  tech: string[];
  repoUrl: string;
  liveUrl: string;
};

const projects: Project[] = [
  {
    title: "const Aurora Dashboard",
    description:
      "A modern analytics dashboard with realtime charts, auth, and role-based access. Placeholder project.",
    tech: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL"],
    repoUrl: "https://github.com/example/aurora-dashboard",
    liveUrl: "https://example.com/aurora-dashboard",
  },
  {
    title: "const Orbit Store",
    description:
      "An e-commerce experience with product search, payments, and an admin panel. Placeholder project.",
    tech: ["React", "Node.js", "Stripe", "REST"],
    repoUrl: "https://github.com/example/orbit-store",
    liveUrl: "https://example.com/orbit-store",
  },
  {
    title: "const Pulse Chat",
    description:
      "A realtime chat app with presence, typing indicators, and media sharing. Placeholder project.",
    tech: ["WebSockets", "MongoDB", "Cloud Storage"],
    repoUrl: "https://github.com/example/pulse-chat",
    liveUrl: "https://example.com/pulse-chat",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="w-full border-t border-foreground/10">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <Reveal>
          <p className="text-sm text-foreground/70">
            SOMETHING COOL AWAITS YOU
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
            My Projects
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-foreground/70">
            Three placeholder projects, styled in a code-ish format.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6">
          {projects.map((p) => (
            <Reveal
              key={p.title}
              className="border border-foreground/10 bg-background/40 p-6"
            >
              <div className="font-mono text-sm text-foreground">{p.title}</div>
              <p className="mt-2 text-sm text-foreground/70">{p.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="border border-foreground/10 px-2 py-1 text-xs text-foreground/70"
                  >
                    #{t}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-3 text-sm">
                <a
                  href={p.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-foreground/10 px-3 py-2 text-foreground/80 transition hover:text-foreground"
                >
                  Repo
                </a>
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-foreground/10 bg-foreground px-3 py-2 text-background transition hover:opacity-90"
                >
                  Live Demo
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
