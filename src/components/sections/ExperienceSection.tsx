import Reveal from "@/components/Reveal";

type ExperienceItem = {
  hash: string;
  range: string;
  title: string;
  org: string;
  summary: string;
};

const experience: ExperienceItem[] = [
  {
    hash: "5d6e7a",
    range: "Oct 2024 — Present",
    title: "feat(career): Full-Stack Developer",
    org: "Freelancing",
    summary:
      "Shipped multiple client web apps, improved UX, and built scalable APIs. Placeholder experience entry.",
  },
  {
    hash: "1df367",
    range: "Jan 2023 — Dec 2023",
    title: "feat(career): Frontend Developer",
    org: "Company Name",
    summary:
      "Owned UI architecture, collaborated with backend, and delivered responsive interfaces. Placeholder entry.",
  },
  {
    hash: "f7242a",
    range: "Jun 2022 — Dec 2022",
    title: "feat(career): Web Developer Intern",
    org: "Company Name",
    summary:
      "Built landing pages, improved performance, and helped maintain internal tools. Placeholder entry.",
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="w-full border-t border-foreground/10">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <Reveal>
          <p className="text-sm text-foreground/70">Commit History</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
            Experience
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-foreground/70">
            Styled like a git log (placeholder content).
          </p>
        </Reveal>

        <div className="mt-10 space-y-4">
          {experience.map((e) => (
            <Reveal
              key={e.hash}
              className="border border-foreground/10 bg-background/40 p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-mono text-sm">
                  <span className="text-foreground">{e.hash}</span>
                  <span className="text-foreground/60"> {e.range}</span>
                </div>
                <div className="text-xs text-foreground/60">
                  Author: {e.org}
                </div>
              </div>

              <div className="mt-3 font-mono text-sm text-foreground">
                {e.title}
              </div>
              <p className="mt-2 text-sm text-foreground/70">{e.summary}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
