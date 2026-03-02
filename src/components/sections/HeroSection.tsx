"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Scene from "@/components/Scene";

export default function HeroSection() {
  const rootRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      const targets = rootRef.current?.querySelectorAll("[data-hero]");
      if (!targets?.length) return;

      gsap.fromTo(
        targets,
        { y: 14, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.08,
        },
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={rootRef}
      className="relative min-h-screen w-full overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <Scene />
      </div>

      <div className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 pt-24 pb-16">
        <p data-hero className="text-sm text-foreground/70">
          Hello World
        </p>

        <h1
          data-hero
          className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl"
        >
          Random Developer Name
        </h1>

        <p data-hero className="mt-4 max-w-2xl text-foreground/70">
          Crafting immersive web experiences with Next.js, Three.js, and GSAP.
          This is placeholder content—swap it with your details anytime.
        </p>

        <div
          data-hero
          className="mt-8 flex flex-wrap items-center gap-3 text-sm"
        >
          <a
            href="#projects"
            className="inline-flex items-center justify-center border border-foreground/15 bg-foreground px-4 py-2 text-background transition hover:opacity-90"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center border border-foreground/15 px-4 py-2 text-foreground/90 transition hover:text-foreground"
          >
            Hire Me
          </a>
        </div>

        <div
          data-hero
          className="mt-10 max-w-2xl border border-foreground/10 bg-background/40 p-4 font-mono text-xs text-foreground/80 backdrop-blur"
        >
          <div>const mission = "Crafting immersive digital experiences";</div>
          <div className="mt-2">&gt; Initialize System..._</div>
        </div>
      </div>
    </section>
  );
}
