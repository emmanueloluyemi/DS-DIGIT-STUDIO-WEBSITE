"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useMotion } from "@/components/providers/MotionProvider";

interface PointerRef {
  x: number;
  y: number;
}

function DigitEmblem({ pointer, isLight }: { pointer: React.MutableRefObject<PointerRef>; isLight: boolean }) {
  const loop1Ref = useRef<THREE.Mesh>(null);
  const loop2Ref = useRef<THREE.Mesh>(null);
  const loop3Ref = useRef<THREE.Mesh>(null);

  const springs = useRef([
    { rx: 0, ry: 0, vx: 0, vy: 0 },
    { rx: 0, ry: 0, vx: 0, vy: 0 },
    { rx: 0, ry: 0, vx: 0, vy: 0 },
  ]);

  const geometries = useMemo(() => {
    const c1 = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-2.6, -3.4, 0),
        new THREE.Vector3(-2.6, 3.4, 0),
        new THREE.Vector3(1.2, 3.4, 0.9),
        new THREE.Vector3(3.6, 0, 0.4),
        new THREE.Vector3(1.2, -3.4, -0.7),
      ],
      true
    );
    const c2 = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-1.5, -2.2, 0.35),
        new THREE.Vector3(-1.5, 2.2, 0.35),
        new THREE.Vector3(0.9, 2.2, -0.35),
        new THREE.Vector3(2.3, 0, 0.25),
        new THREE.Vector3(0.9, -2.2, 0.45),
      ],
      true
    );
    const c3 = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-0.6, -1.2, -0.3),
        new THREE.Vector3(-0.6, 1.2, -0.3),
        new THREE.Vector3(0.6, 1.1, 0.4),
        new THREE.Vector3(1.3, 0, -0.1),
        new THREE.Vector3(0.5, -1.1, -0.4),
      ],
      true
    );
    return [
      new THREE.TubeGeometry(c1, 80, 0.38, 16, true),
      new THREE.TubeGeometry(c2, 72, 0.26, 14, true),
      new THREE.TubeGeometry(c3, 64, 0.16, 12, true),
    ];
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const refs = [loop1Ref.current, loop2Ref.current, loop3Ref.current];
    const stiffness = 120;
    const damping = 14;
    const maxRot = 0.35;

    refs.forEach((mesh, i) => {
      if (!mesh) return;
      const s = springs.current[i];
      const mult = 1 - i * 0.18;
      const targetY = THREE.MathUtils.clamp(pointer.current.x * 0.35 * mult, -maxRot, maxRot);
      const targetX = THREE.MathUtils.clamp(-pointer.current.y * 0.35 * mult, -maxRot, maxRot);

      const ax = (targetX - s.rx) * stiffness - s.vx * damping;
      const ay = (targetY - s.ry) * stiffness - s.vy * damping;
      s.vx += ax * dt;
      s.vy += ay * dt;
      s.rx += s.vx * dt;
      s.ry += s.vy * dt;

      mesh.rotation.x = s.rx + Math.sin(t * 0.4 + i) * 0.05;
      mesh.rotation.y = s.ry + t * (0.08 + i * 0.03);
      mesh.rotation.z = Math.cos(t * 0.35 + i) * 0.06;
    });
  });

  return (
    <group position={[1.4, 0, 0]}>
      <mesh ref={loop1Ref} geometry={geometries[0]}>
        <meshStandardMaterial
          color={isLight ? "#8B0D1A" : "#8B0D1A"}
          emissive={isLight ? "#3B060D" : "#4A0710"}
          roughness={0.28}
          metalness={0.65}
        />
      </mesh>
      <mesh ref={loop2Ref} geometry={geometries[1]}>
        <meshStandardMaterial
          color="#E63946"
          emissive="#8B0D1A"
          emissiveIntensity={0.8}
          roughness={0.2}
          metalness={0.5}
        />
      </mesh>
      <mesh ref={loop3Ref} geometry={geometries[2]}>
        <meshStandardMaterial
          color={isLight ? "#1C1717" : "#F5F2ED"}
          emissive="#E63946"
          emissiveIntensity={0.55}
          roughness={0.18}
          metalness={0.75}
        />
      </mesh>
    </group>
  );
}

function DriftingShapes({
  pointer,
  isLight,
}: {
  pointer: React.MutableRefObject<PointerRef>;
  isLight: boolean;
}) {
  const shapes = useMemo(() => {
    const items = [];
    for (let i = 0; i < 24; i++) {
      const seed = (i + 1) * 1.618;
      items.push({
        type: i % 4,
        baseX: ((Math.sin(seed * 3.1) * 0.5 + 0.5) - 0.5) * 20,
        baseY: ((Math.cos(seed * 2.7) * 0.5 + 0.5) - 0.5) * 11,
        baseZ: -6 + ((i / 23) * 8), // spread between z = -6 and z = 2
        amp: 0.2 + (i % 5) * 0.09,
        speed: 0.35 + (i % 4) * 0.14,
        phase: i * 0.7,
        pushX: 0,
        pushY: 0,
      });
    }
    return items;
  }, []);

  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);

  const geoms = useMemo(
    () => [
      new THREE.BoxGeometry(0.45, 0.45, 0.45),
      new THREE.TorusGeometry(0.32, 0.1, 10, 20),
      new THREE.SphereGeometry(0.28, 14, 14),
      new THREE.ConeGeometry(0.28, 0.55, 12),
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);
    const cursorWorldX = pointer.current.x * 10;
    const cursorWorldY = pointer.current.y * 6;

    shapes.forEach((s, i) => {
      const m = meshRefs.current[i];
      if (!m) return;

      const depthFactor = (s.baseZ + 6) / 8; // 0 to 1
      const driftX = Math.sin(t * s.speed + s.phase) * s.amp;
      const driftY = Math.cos(t * s.speed * 0.85 + s.phase) * s.amp;
      const parallaxX = pointer.current.x * (0.4 + depthFactor * 1.1);
      const parallaxY = pointer.current.y * (0.3 + depthFactor * 0.8);

      const wx = s.baseX + driftX + parallaxX;
      const wy = s.baseY + driftY + parallaxY;

      // Cursor repulsion within 2.5-unit radius
      const dx = wx - cursorWorldX;
      const dy = wy - cursorWorldY;
      const dist = Math.hypot(dx, dy);
      if (dist < 2.5 && dist > 0.001) {
        const force = (1 - dist / 2.5) * 1.8;
        s.pushX += ((dx / dist) * force - s.pushX) * Math.min(1, dt * 10);
        s.pushY += ((dy / dist) * force - s.pushY) * Math.min(1, dt * 10);
      } else {
        s.pushX += (0 - s.pushX) * Math.min(1, dt * 4);
        s.pushY += (0 - s.pushY) * Math.min(1, dt * 4);
      }

      m.position.set(wx + s.pushX, wy + s.pushY, s.baseZ);
      m.rotation.x += dt * 0.35;
      m.rotation.y += dt * 0.25;
    });
  });

  return (
    <group>
      {shapes.map((s, i) => (
        <mesh
          key={i}
          ref={(el) => {
            meshRefs.current[i] = el;
          }}
          geometry={geoms[s.type]}
          position={[s.baseX, s.baseY, s.baseZ]}
        >
          <meshStandardMaterial
            color={isLight ? "#2A2421" : "#1C1717"}
            emissive={isLight ? "#3D0A10" : "#1E0509"}
            roughness={0.22}
            metalness={0.75}
          />
        </mesh>
      ))}
    </group>
  );
}

export function Hero3DScene() {
  const { theme } = useTheme();
  const { reducedMotion } = useMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const pointer = useRef<PointerRef>({ x: 0, y: 0 });
  const [webglOk, setWebglOk] = useState(true);
  const [isActive, setIsActive] = useState(true);

  const isLight = theme === "light";

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) setWebglOk(false);
    } catch {
      setWebglOk(false);
    }
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onVis = () => {
      setIsActive(document.visibilityState === "visible");
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);

    const el = containerRef.current;
    let observer: IntersectionObserver | null = null;
    if (el) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]) setIsActive(entries[0].isIntersecting);
        },
        { threshold: 0.05 }
      );
      observer.observe(el);
    }

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      observer?.disconnect();
    };
  }, []);

  if (!webglOk || reducedMotion) {
    return (
      <div
        ref={containerRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none flex items-center justify-end pr-8 md:pr-24 opacity-45"
      >
        <svg viewBox="0 0 320 320" className="w-72 h-72 md:w-[420px] md:h-[420px]">
          <circle cx="160" cy="160" r="120" fill="none" stroke="#8B0D1A" strokeWidth="14" opacity="0.65" />
          <circle cx="160" cy="160" r="82" fill="none" stroke="#E63946" strokeWidth="8" opacity="0.8" />
          <circle cx="160" cy="160" r="40" fill="#8B0D1A" opacity="0.35" />
        </svg>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none z-0">
      <Canvas
        dpr={[1, 1.75]}
        frameloop={isActive ? "always" : "never"}
        camera={{ position: [0, 0, 12], fov: 45 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        {isLight && <fog attach="fog" args={["#F5F2ED", 10, 22]} />}
        <ambientLight intensity={isLight ? 0.8 : 0.55} />
        <pointLight position={[6, 6, 8]} intensity={3.2} color="#E63946" distance={30} />
        <pointLight position={[-7, -5, 6]} intensity={2.4} color="#8B0D1A" distance={25} />
        <directionalLight position={[0, 10, 10]} intensity={1.1} color="#F5F2ED" />
        <DigitEmblem pointer={pointer} isLight={isLight} />
        <DriftingShapes pointer={pointer} isLight={isLight} />
      </Canvas>
    </div>
  );
}
