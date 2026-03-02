"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { Canvas } from "@react-three/fiber";
import type * as THREE from "three";

type NavItem = {
  label: string;
  href: string;
};

function LogoMesh({ color }: { color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    if (!meshRef.current) return;

    const tween = gsap.to(meshRef.current.rotation, {
      y: Math.PI * 2,
      duration: 6,
      repeat: -1,
      ease: "none",
    });

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <mesh ref={meshRef} rotation={[0.3, 0.2, 0]}>
      <torusKnotGeometry args={[0.6, 0.2, 96, 12]} />
      <meshStandardMaterial color={color} wireframe />
    </mesh>
  );
}

function LogoMark() {
  const [foreground, setForeground] = useState<string>("#ededed");

  useEffect(() => {
    const root = document.documentElement;
    const next = getComputedStyle(root).getPropertyValue("--foreground").trim();
    if (next) setForeground(next);
  }, []);

  return (
    <div className="h-10 w-10">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 2.8], fov: 50 }}
        style={{ width: "100%", height: "100%" }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[2, 2, 3]} intensity={0.7} />
        <LogoMesh color={foreground} />
      </Canvas>
    </div>
  );
}

export default function Navbar() {
  const items: NavItem[] = useMemo(
    () => [
      { label: "Home", href: "#hero" },
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
      { label: "Experience", href: "#experience" },
      { label: "Contact", href: "#contact" },
    ],
    [],
  );

  const [menuOpen, setMenuOpen] = useState(false);
  const rootRef = useRef<HTMLElement | null>(null);
  const desktopLinksRef = useRef<HTMLDivElement | null>(null);
  const mobilePanelRef = useRef<HTMLDivElement | null>(null);
  const mobileLinksRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.set([rootRef.current, desktopLinksRef.current], { autoAlpha: 1 });

      gsap.fromTo(
        rootRef.current,
        { y: -14, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.6, ease: "power2.out" },
      );

      const desktopLinks = desktopLinksRef.current?.querySelectorAll("a");
      if (desktopLinks?.length) {
        gsap.fromTo(
          desktopLinks,
          { y: -8, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.5,
            ease: "power2.out",
            stagger: 0.06,
            delay: 0.1,
          },
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    if (!mobilePanelRef.current || !mobileLinksRef.current) return;

    const panel = mobilePanelRef.current;
    const links = mobileLinksRef.current.querySelectorAll("a");

    if (!menuOpen) {
      gsap.to(panel, { height: 0, duration: 0.35, ease: "power2.inOut" });
      gsap.to(links, {
        y: -6,
        autoAlpha: 0,
        duration: 0.2,
        ease: "power1.out",
      });
      return;
    }

    const tl = gsap.timeline();
    tl.to(panel, { height: "auto", duration: 0.35, ease: "power2.out" });
    tl.fromTo(
      links,
      { y: -8, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.35, ease: "power2.out", stagger: 0.06 },
      0.05,
    );

    return () => {
      tl.kill();
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <nav
      ref={rootRef}
      aria-label="Primary"
      className="fixed left-0 right-0 top-0 z-50 border-b border-foreground/10 bg-background/70 backdrop-blur supports-backdrop-filter:bg-background/60"
      style={{ opacity: 0 }}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          href="#hero"
          className="flex items-center gap-3 text-sm font-medium tracking-wide"
          onClick={() => setMenuOpen(false)}
        >
          <div className="pointer-events-none select-none">
            <LogoMark />
          </div>
          <span>Portfolio</span>
        </Link>

        <div
          ref={desktopLinksRef}
          className="hidden items-center gap-6 md:flex"
          style={{ opacity: 0 }}
        >
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-foreground/80 transition hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          className="md:hidden text-sm text-foreground/80 transition hover:text-foreground"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      <div
        id="mobile-nav"
        ref={mobilePanelRef}
        className="md:hidden overflow-hidden border-t border-foreground/10"
        style={{ height: 0 }}
      >
        <div
          ref={mobileLinksRef}
          className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-4"
        >
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-foreground/80 transition hover:text-foreground"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
