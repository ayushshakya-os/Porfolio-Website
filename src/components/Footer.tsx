import Reveal from "@/components/Reveal";

const links = [
  { label: "Home", href: "#hero" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-foreground/10">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <Reveal>
          <div className="text-sm font-medium">Additional Links</div>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="border border-foreground/10 px-3 py-2 text-foreground/80 transition hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="mt-8 text-xs text-foreground/60">
            © {new Date().getFullYear()} All Rights Reserved.
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
