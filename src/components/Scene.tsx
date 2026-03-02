"use client";

import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import type * as THREE from "three";

function AccentMesh({ color }: { color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    if (!meshRef.current) return;

    const tween = gsap.to(meshRef.current.rotation, {
      y: Math.PI * 2,
      duration: 5,
      repeat: -1,
      ease: "none",
    });

    return () => tween.kill();
  }, []);

  return (
    <Float speed={1.2} rotationIntensity={0.8} floatIntensity={0.9}>
      <mesh ref={meshRef} rotation={[0.3, 0.2, 0]}>
        <icosahedronGeometry args={[1.0, 0]} />
        <meshStandardMaterial color={color} wireframe />
      </mesh>
    </Float>
  );
}

export default function Scene() {
  const [foreground, setForeground] = useState<string>("#ededed");

  useEffect(() => {
    const root = document.documentElement;
    const next = getComputedStyle(root).getPropertyValue("--foreground").trim();
    if (next) setForeground(next);
  }, []);

  return (
    <Canvas
      style={{ width: "100%", height: "100%" }}
      shadows
      camera={{ position: [0, 0, 5], fov: 50 }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[2, 2, 5]} />
      <AccentMesh color={foreground} />
    </Canvas>
  );
}
