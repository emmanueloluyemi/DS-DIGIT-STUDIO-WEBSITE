"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useMotion } from "@/components/providers/MotionProvider";
import { siteConfig } from "@/data/site";

interface PointerRef {
  x: number;
  y: number;
}

interface BuiltLogo {
  frontTexture: THREE.CanvasTexture;
  depthTexture: THREE.CanvasTexture;
  glowTexture: THREE.CanvasTexture;
  aspect: number;
}

function buildLogoTextures(img: HTMLImageElement, isLight: boolean): BuiltLogo | null {
  const isDark = !isLight;
  const width = 1024;
  const height = Math.max(256, Math.round((img.naturalHeight / img.naturalWidth) * width));

  const sourceCanvas = document.createElement("canvas");
  sourceCanvas.width = width;
  sourceCanvas.height = height;
  const srcCtx = sourceCanvas.getContext("2d");
  if (!srcCtx) return null;

  srcCtx.drawImage(img, 0, 0, width, height);
  const srcData = srcCtx.getImageData(0, 0, width, height);
  const pixels = srcData.data;

  // Sample background color from top-left corner to key out cleanly
  const bgR = pixels[0];
  const bgG = pixels[1];
  const bgB = pixels[2];

  const frontCanvas = document.createElement("canvas");
  frontCanvas.width = width;
  frontCanvas.height = height;
  const frontCtx = frontCanvas.getContext("2d");

  const depthCanvas = document.createElement("canvas");
  depthCanvas.width = width;
  depthCanvas.height = height;
  const depthCtx = depthCanvas.getContext("2d");

  if (!frontCtx || !depthCtx) return null;

  const frontImg = frontCtx.createImageData(width, height);
  const depthImg = depthCtx.createImageData(width, height);

  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];
    const a = pixels[i + 3];

    const dist = Math.sqrt((r - bgR) ** 2 + (g - bgG) ** 2 + (b - bgB) ** 2);

    let alpha = 255;
    if (dist < 24) {
      alpha = 0;
    } else if (dist < 62) {
      alpha = Math.round(((dist - 24) / 38) * 255);
    }
    alpha = Math.round((alpha * a) / 255);

    const isCrimson = r > g + 35 && r > b + 35;

    if (isDark) {
      if (isCrimson) {
        frontImg.data[i] = Math.min(255, Math.round(r * 1.35));
        frontImg.data[i + 1] = Math.min(255, Math.round(g * 1.4));
        frontImg.data[i + 2] = Math.min(255, Math.round(b * 1.4));
      } else {
        frontImg.data[i] = Math.min(255, r + 34);
        frontImg.data[i + 1] = Math.min(255, g + 30);
        frontImg.data[i + 2] = Math.min(255, b + 32);
      }
    } else {
      frontImg.data[i] = r;
      frontImg.data[i + 1] = g;
      frontImg.data[i + 2] = b;
    }
    frontImg.data[i + 3] = alpha;

    // Extrusion depth slices tinted in metallic crimson/graphite
    if (isCrimson) {
      depthImg.data[i] = 165;
      depthImg.data[i + 1] = 24;
      depthImg.data[i + 2] = 38;
    } else {
      depthImg.data[i] = isDark ? 68 : 42;
      depthImg.data[i + 1] = 36;
      depthImg.data[i + 2] = isDark ? 40 : 38;
    }
    depthImg.data[i + 3] = alpha;
  }

  frontCtx.putImageData(frontImg, 0, 0);
  depthCtx.putImageData(depthImg, 0, 0);

  // Soft crimson rim glow silhouette canvas
  const glowCanvas = document.createElement("canvas");
  glowCanvas.width = width;
  glowCanvas.height = height;
  const glowCtx = glowCanvas.getContext("2d");
  if (!glowCtx) return null;

  glowCtx.save();
  glowCtx.shadowColor = isDark ? "rgba(255, 83, 91, 0.75)" : "rgba(146, 19, 30, 0.35)";
  glowCtx.shadowBlur = 28;
  glowCtx.drawImage(frontCanvas, 0, 0);
  glowCtx.restore();

  const frontTexture = new THREE.CanvasTexture(frontCanvas);
  frontTexture.colorSpace = THREE.SRGBColorSpace;
  frontTexture.anisotropy = 4;

  const depthTexture = new THREE.CanvasTexture(depthCanvas);
  depthTexture.colorSpace = THREE.SRGBColorSpace;

  const glowTexture = new THREE.CanvasTexture(glowCanvas);
  glowTexture.colorSpace = THREE.SRGBColorSpace;

  return {
    frontTexture,
    depthTexture,
    glowTexture,
    aspect: width / height,
  };
}

function DigitEmblem({ pointer, isLight }: { pointer: React.MutableRefObject<PointerRef>; isLight: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const [builtLogo, setBuiltLogo] = useState<BuiltLogo | null>(null);
  const spring = useRef({ rx: 0, ry: 0, vx: 0, vy: 0 });

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.src = siteConfig.logoUrl;
    img.onload = () => {
      if (cancelled) return;
      const result = buildLogoTextures(img, isLight);
      if (result) setBuiltLogo(result);
    };

    return () => {
      cancelled = true;
    };
  }, [isLight]);

  useEffect(() => {
    return () => {
      if (builtLogo) {
        builtLogo.frontTexture.dispose();
        builtLogo.depthTexture.dispose();
        builtLogo.glowTexture.dispose();
      }
    };
  }, [builtLogo]);

  const slicePositions = useMemo(() => {
    const sliceCount = 14;
    const totalDepth = 0.36;
    return Array.from({ length: sliceCount }, (_, idx) => -((idx + 1) / sliceCount) * totalDepth);
  }, []);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    const targetY = THREE.MathUtils.clamp(pointer.current.x * 0.48, -0.5, 0.5);
    const targetX = THREE.MathUtils.clamp(-pointer.current.y * 0.3, -0.35, 0.35);
    const idleYaw = Math.sin(t * 0.6) * 0.24;
    const idlePitch = Math.cos(t * 0.45) * 0.07;

    const s = spring.current;
    const stiffness = 110;
    const damping = 14;
    const ax = (targetX + idlePitch - s.rx) * stiffness - s.vx * damping;
    const ay = (targetY + idleYaw - s.ry) * stiffness - s.vy * damping;
    s.vx += ax * dt;
    s.vy += ay * dt;
    s.rx += s.vx * dt;
    s.ry += s.vy * dt;

    group.rotation.x = s.rx;
    group.rotation.y = s.ry;
    group.position.y = Math.sin(t * 1.15) * 0.26;
    const pulseScale = 1 + Math.sin(t * 1.4) * 0.02;
    group.scale.set(pulseScale, pulseScale, 1);
  });

  if (!builtLogo) return null;

  const logoWidth = 7.6;
  const logoHeight = logoWidth / builtLogo.aspect;

  return (
    <group ref={groupRef} position={[2.1, 0, 0]}>
      {/* Soft crimson rim glow backdrop layer */}
      <mesh position={[0, 0, -0.4]}>
        <planeGeometry args={[logoWidth, logoHeight]} />
        <meshBasicMaterial
          map={builtLogo.glowTexture}
          transparent
          opacity={isLight ? 0.45 : 0.85}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Stacked 3D extrusion layers for true dimensional depth */}
      {slicePositions.map((z, idx) => (
        <mesh key={idx} position={[0, 0, z]}>
          <planeGeometry args={[logoWidth, logoHeight]} />
          <meshStandardMaterial
            map={builtLogo.depthTexture}
            transparent
            alphaTest={0.15}
            roughness={0.35}
            metalness={0.65}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}

      {/* Crisp front face of the actual DS logo */}
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[logoWidth, logoHeight]} />
        <meshStandardMaterial
          map={builtLogo.frontTexture}
          transparent
          alphaTest={0.1}
          roughness={0.25}
          metalness={0.35}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Clean back face so full 3D rotation looks finished from behind */}
      <mesh position={[0, 0, -0.38]}>
        <planeGeometry args={[logoWidth, logoHeight]} />
        <meshStandardMaterial
          map={builtLogo.frontTexture}
          transparent
          alphaTest={0.1}
          roughness={0.25}
          metalness={0.35}
          side={THREE.DoubleSide}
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
        className="absolute inset-0 pointer-events-none flex items-center justify-end pr-8 md:pr-24 opacity-25"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={siteConfig.logoUrl}
          alt=""
          className="max-h-64 w-auto rounded-2xl object-contain"
        />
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
