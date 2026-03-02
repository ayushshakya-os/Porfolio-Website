import Reveal from "@/components/Reveal";

const contacts = [
  { label: "Phone", value: "+00 0000000000", href: "tel:+00000000000" },
  { label: "Email", value: "you@example.com", href: "mailto:you@example.com" },
  {
    label: "GitHub",
    value: "github.com/your-handle",
    href: "https://github.com/",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/your-handle",
    href: "https://linkedin.com/",
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="w-full border-t border-foreground/10">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <Reveal>
          <p className="text-sm text-foreground/70">Initialize Connection</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
            Connect
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-foreground/70">
            Replace these placeholders with your real contact details.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <Reveal className="border border-foreground/10 bg-background/40 p-6 font-mono text-xs text-foreground/80">
            <div>VAR sender_name: STRING</div>
            <div>VAR sender_email: STRING</div>
            <div>VAR message_payload: STRING</div>
            <div className="mt-2">&gt; EXECUTE_SEND()</div>
            <div className="mt-2 text-foreground/60">&lt;Made by You /&gt;</div>
          </Reveal>

          <div className="space-y-3">
            {contacts.map((c) => (
              <Reveal
                key={c.label}
                className="border border-foreground/10 bg-background/40 p-4"
              >
                <div className="text-xs text-foreground/60">{c.label}</div>
                <a
                  className="mt-1 block text-sm text-foreground/85 transition hover:text-foreground"
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  {c.value}
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
