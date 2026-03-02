import Reveal from "@/components/Reveal";

const skills = [
  { name: "Next.js", group: "Frontend" },
  { name: "React", group: "Frontend" },
  { name: "TypeScript", group: "Frontend" },
  { name: "Tailwind CSS", group: "Frontend" },
  { name: "Three.js", group: "Frontend" },
  { name: "GSAP", group: "Frontend" },
  { name: "Node.js", group: "Backend" },
  { name: "PostgreSQL", group: "Backend" },
  { name: "REST APIs", group: "Backend" },
  { name: "Git", group: "Tools" },
  { name: "Docker", group: "Tools" },
  { name: "Testing", group: "Tools" },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="w-full border-t border-foreground/10">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <Reveal>
          <p className="text-sm text-foreground/70">&lt;SKILLS /&gt;</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
            System Capabilities
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-foreground/70">
            A placeholder skill set. Replace with your real stack.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => (
            <Reveal
              key={s.name}
              className="border border-foreground/10 bg-background/40 p-4"
            >
              <div className="text-sm font-medium">{s.name}</div>
              <div className="mt-1 text-xs text-foreground/60">{s.group}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
