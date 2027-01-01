
"use client";

import {
  useRef,
  useMemo,
  useEffect,
  type CSSProperties,
  type RefObject,
} from "react";

import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─────────────────────────────────────────────────────────────────────────────
// ROCKET COLOR PALETTE
// ─────────────────────────────────────────────────────────────────────────────

const ROCKET_COLORS = {
  // Body tetap mengikuti desain baru
  body: "#FFF0E8",
  bodyEmissive: "#54272A",

  crimson: "#C92736",
  crimsonLight: "#E7474B",
  coral: "#FF8068",

  engine: "#D8B7A6",
  engineDark: "#713A3B",

  window: "#FFD6C4",
  windowEmissive: "#FF8068",

  // Api dikembalikan ke warna kode lama
  flameInner: "#FFF5AA",
  flameInnerEmissive: "#FFCC00",

  flameOuter: "#FF5500",
  flameOuterEmissive: "#FF2200",

  // Particle trail kode lama
  particle: "#FFC46A",

  lightWarm: "#FFF0E8",
  lightRed: "#D94A4A",
  lightGold: "#FF7700",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// ROCKET BODY
// ─────────────────────────────────────────────────────────────────────────────

function RocketBody() {
  return (
    <group>
      {/* Main rocket body */}
      <mesh castShadow>
        <cylinderGeometry args={[0.32, 0.32, 2.2, 32]} />
        <meshStandardMaterial
          color={ROCKET_COLORS.body}
          roughness={0.24}
          metalness={0.62}
          emissive={ROCKET_COLORS.bodyEmissive}
          emissiveIntensity={0.12}
        />
      </mesh>

      {/* Upper body accent */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.325, 0.325, 0.22, 32]} />
        <meshStandardMaterial
          color={ROCKET_COLORS.crimsonLight}
          roughness={0.32}
          metalness={0.48}
        />
      </mesh>

      {/* Lower body accent */}
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[0.325, 0.325, 0.14, 32]} />
        <meshStandardMaterial
          color={ROCKET_COLORS.crimson}
          roughness={0.32}
          metalness={0.48}
        />
      </mesh>

      {/* Nose cone */}
      <mesh castShadow position={[0, 1.42, 0]}>
        <coneGeometry args={[0.32, 0.88, 32]} />
        <meshStandardMaterial
          color={ROCKET_COLORS.crimson}
          roughness={0.3}
          metalness={0.52}
        />
      </mesh>

      {/* Rear body */}
      <mesh castShadow position={[0, -1.14, 0]}>
        <sphereGeometry
          args={[
            0.32,
            32,
            16,
            0,
            Math.PI * 2,
            Math.PI / 2,
            Math.PI / 2,
          ]}
        />
        <meshStandardMaterial
          color={ROCKET_COLORS.body}
          roughness={0.26}
          metalness={0.6}
          emissive={ROCKET_COLORS.bodyEmissive}
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Rocket window glass */}
      <mesh position={[0, 0.55, 0.335]}>
        <circleGeometry args={[0.13, 32]} />
        <meshStandardMaterial
          color={ROCKET_COLORS.window}
          roughness={0.12}
          metalness={0.25}
          transparent
          opacity={0.92}
          emissive={ROCKET_COLORS.windowEmissive}
          emissiveIntensity={0.55}
        />
      </mesh>

      {/* Window frame */}
      <mesh position={[0, 0.55, 0.332]}>
        <torusGeometry args={[0.13, 0.025, 12, 48]} />
        <meshStandardMaterial
          color={ROCKET_COLORS.coral}
          roughness={0.32}
          metalness={0.55}
        />
      </mesh>
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ROCKET FINS
// ─────────────────────────────────────────────────────────────────────────────

function Fins() {
  const finGeo = useMemo(() => {
    const shape = new THREE.Shape();

    shape.moveTo(0, 0);
    shape.lineTo(0.56, -0.44);
    shape.lineTo(0.56, -0.78);
    shape.lineTo(0, -0.5);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.065,
      bevelEnabled: true,
      bevelSize: 0.018,
      bevelThickness: 0.018,
      bevelSegments: 2,
    });

    geo.computeVertexNormals();

    return geo;
  }, []);

  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <mesh
          key={i}
          geometry={finGeo}
          position={[0, -0.9, 0]}
          rotation={[0, (i * Math.PI) / 2, 0]}
          castShadow
        >
          <meshStandardMaterial
            color={ROCKET_COLORS.crimson}
            roughness={0.38}
            metalness={0.48}
          />
        </mesh>
      ))}
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ENGINE & FLAME
// Warna, intensitas, dan animasi api menggunakan kode lama
// ─────────────────────────────────────────────────────────────────────────────

function Engine() {
  const innerFlameRef = useRef<THREE.Mesh>(null);
  const outerFlameRef = useRef<THREE.Mesh>(null);
  const glowLightRef = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (innerFlameRef.current) {
      const f =
        0.86 +
        Math.sin(t * 19.3) * 0.07 +
        Math.sin(t * 11.7) * 0.04 +
        Math.sin(t * 7.1) * 0.03;

      innerFlameRef.current.scale.set(
        f,
        0.88 + Math.sin(t * 13) * 0.14,
        f
      );
    }

    if (outerFlameRef.current) {
      const f2 =
        0.9 +
        Math.sin(t * 8.4 + 1) * 0.08 +
        Math.sin(t * 14.2) * 0.05;

      outerFlameRef.current.scale.set(
        f2,
        0.92 + Math.sin(t * 9) * 0.1,
        f2
      );
    }

    // Intensitas glow dikembalikan seperti kode lama
    if (glowLightRef.current) {
      glowLightRef.current.intensity =
        2.4 +
        Math.sin(t * 16) * 0.6 +
        Math.sin(t * 9.5) * 0.35;
    }
  });

  return (
    <group position={[0, -1.42, 0]}>
      {/* Engine housing */}
      <mesh castShadow>
        <cylinderGeometry args={[0.22, 0.34, 0.26, 24]} />
        <meshStandardMaterial
          color={ROCKET_COLORS.engine}
          roughness={0.3}
          metalness={0.82}
        />
      </mesh>

      {/* Engine nozzle */}
      <mesh position={[0, -0.14, 0]}>
        <cylinderGeometry args={[0.18, 0.21, 0.09, 24]} />
        <meshStandardMaterial
          color={ROCKET_COLORS.engineDark}
          roughness={0.5}
          metalness={0.65}
        />
      </mesh>

      {/* Inner flame - original yellow fire */}
      <mesh ref={innerFlameRef} position={[0, -0.52, 0]}>
        <coneGeometry args={[0.19, 0.82, 20]} />
        <meshStandardMaterial
          color={ROCKET_COLORS.flameInner}
          emissive={ROCKET_COLORS.flameInnerEmissive}
          emissiveIntensity={2.6}
          transparent
          opacity={0.85}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      {/* Outer flame - original orange red fire */}
      <mesh ref={outerFlameRef} position={[0, -0.44, 0]}>
        <coneGeometry args={[0.3, 0.62, 20]} />
        <meshStandardMaterial
          color={ROCKET_COLORS.flameOuter}
          emissive={ROCKET_COLORS.flameOuterEmissive}
          emissiveIntensity={1.6}
          transparent
          opacity={0.42}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      {/* Original orange engine glow */}
      <pointLight
        ref={glowLightRef}
        color={ROCKET_COLORS.lightGold}
        intensity={2.4}
        distance={3.5}
        decay={2}
        position={[0, -0.65, 0]}
      />
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PARTICLE TRAIL
// ─────────────────────────────────────────────────────────────────────────────

function ParticleTrail() {
  const pointsRef = useRef<THREE.Points>(null);

  const COUNT = 80;

  const particleData = useMemo(() => {
    const pos = new Float32Array(COUNT * 3);
    const vel = new Float32Array(COUNT * 3);
    const age = new Float32Array(COUNT);

    for (let i = 0; i < COUNT; i++) {
      age[i] = Math.random();

      const spread = 0.14;

      pos[i * 3 + 0] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 1] = -1.9 - Math.random() * 1.2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * spread;

      vel[i * 3 + 0] = (Math.random() - 0.5) * 0.007;
      vel[i * 3 + 1] = -0.018 - Math.random() * 0.016;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.007;
    }

    return { pos, vel, age };
  }, []);

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();

    g.setAttribute(
      "position",
      new THREE.BufferAttribute(particleData.pos, 3)
    );

    return g;
  }, [particleData]);

  useFrame(() => {
    if (!pointsRef.current) return;

    const { pos, vel, age } = particleData;
    const spread = 0.14;

    for (let i = 0; i < COUNT; i++) {
      age[i] += 0.016;

      pos[i * 3 + 0] += vel[i * 3 + 0];
      pos[i * 3 + 1] += vel[i * 3 + 1];
      pos[i * 3 + 2] += vel[i * 3 + 2];

      if (age[i] > 1 || pos[i * 3 + 1] < -4.2) {
        age[i] = 0;

        pos[i * 3 + 0] = (Math.random() - 0.5) * spread;
        pos[i * 3 + 1] = -1.9;
        pos[i * 3 + 2] = (Math.random() - 0.5) * spread;

        vel[i * 3 + 0] = (Math.random() - 0.5) * 0.007;
        vel[i * 3 + 1] = -0.018 - Math.random() * 0.016;
        vel[i * 3 + 2] = (Math.random() - 0.5) * 0.007;
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geo}>
      <pointsMaterial
        color={ROCKET_COLORS.particle}
        size={0.07}
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
        toneMapped={false}
      />
    </points>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ROCKET ASSEMBLY
// ─────────────────────────────────────────────────────────────────────────────

function RocketAssembly() {
  const floatRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!floatRef.current) return;

    const t = clock.getElapsedTime();

    floatRef.current.position.y =
      Math.sin(t * 0.85) * 0.14 +
      Math.sin(t * 1.6) * 0.05;

    floatRef.current.rotation.z =
      Math.sin(t * 0.72) * 0.045 +
      Math.sin(t * 1.3) * 0.015;
  });

  return (
    <group rotation={[0, 0, -Math.PI / 2]}>
      <group ref={floatRef}>
        <RocketBody />
        <Fins />
        <Engine />
        <ParticleTrail />
      </group>
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SCENE MOVEMENT
// ─────────────────────────────────────────────────────────────────────────────

const AMP_DESK = 3.0;
const AMP_MOB = 1.6;

function yFromX(x: number): number {
  return 0.12 + Math.abs(x / AMP_DESK) * 0.18;
}

function ryFromX(x: number): number {
  return (x / AMP_DESK) * 0.14;
}

const WAVE_X = [
  AMP_DESK,
  0,
  -AMP_DESK,
  0,
  AMP_DESK,
  0,
  -AMP_DESK,
  0,
  AMP_DESK,
  0,
];

// ─────────────────────────────────────────────────────────────────────────────
// SCENE CONTENTS
// ─────────────────────────────────────────────────────────────────────────────

function SceneContents({
  canvasRef,
}: {
  canvasRef: RefObject<HTMLDivElement | null>;
}) {
  const pivotRef = useRef<THREE.Group>(null);

  useEffect(() => {
    const pivot = pivotRef.current;

    if (!pivot) return;

    const mob = window.innerWidth < 768;
    const amp = mob ? AMP_MOB : AMP_DESK;

    const wave = WAVE_X.map((v) =>
      v === 0 ? 0 : v > 0 ? amp : -amp
    );

    // Initial position
    pivot.position.set(-amp - 6, 0.2, 0);
    pivot.rotation.y = 0;

    const aboutEl = document.getElementById("about");
    const certEl = document.getElementById("certificates");
    const skillsEl = document.getElementById("skills");
    const contactEl = document.getElementById("contact");

    if (!aboutEl || !certEl || !contactEl) return;

    const proxy = {
      x: -amp - 6,
      y: 0.2,
      ry: 0,
    };

    const applyProxy = () => {
      pivot.position.x = proxy.x;
      pivot.position.y = proxy.y;
      pivot.rotation.y = proxy.ry;
    };

    const poseAt = (x: number) => ({
      x,
      y: yFromX(x),
      ry: ryFromX(x),
    });

    const OFF = {
      x: -amp - 6,
      y: 0.2,
      ry: 0,
    };

    const contactX = mob ? 1.5 : 3.2;
    const contactY = 0.08;
    const contactRy = 0.13;

    // Hide canvas in hero section
    const canvas = canvasRef.current;

    if (canvas) {
      canvas.style.visibility = "hidden";
    }

    const stHeroHide = ScrollTrigger.create({
      trigger: "#about",
      start: "top 92%",

      onEnter: () => {
        if (canvas) {
          canvas.style.visibility = "visible";
        }
      },

      onLeaveBack: () => {
        if (canvas) {
          canvas.style.visibility = "hidden";
        }
      },
    });

    // ── Segment 1: Enter from left ──────────────────────────────────────────

    const tlEnter = gsap.timeline({
      scrollTrigger: {
        trigger: "#about",
        start: "top 90%",
        end: "top 40%",
        scrub: 0.4,
      },
    });

    tlEnter.fromTo(
      proxy,
      {
        x: OFF.x,
        y: OFF.y,
        ry: OFF.ry,
      },
      {
        x: wave[0],
        y: poseAt(wave[0]).y,
        ry: poseAt(wave[0]).ry,
        onUpdate: applyProxy,
      }
    );

    // ── Segment 2: Main wave ─────────────────────────────────────────────────

    const tlMain = gsap.timeline({
      scrollTrigger: {
        trigger: "#about",
        start: "top 40%",
        endTrigger: "#certificates",
        end: "bottom 10%",
        scrub: 0.5,
      },
    });

    for (let i = 1; i < wave.length; i++) {
      const from = poseAt(wave[i - 1]);
      const to = poseAt(wave[i]);

      tlMain.fromTo(
        proxy,
        {
          x: from.x,
          y: from.y,
          ry: from.ry,
        },
        {
          x: to.x,
          y: to.y,
          ry: to.ry,
          ease: "power1.inOut",
          onUpdate: applyProxy,
          duration: 1,
          immediateRender: false,
        }
      );
    }

    // ── Segment 3: Skills and Contact ────────────────────────────────────────

    const tlSkills = gsap.timeline({
      scrollTrigger: {
        trigger: certEl,
        start: "bottom 10%",
        endTrigger: "#contact",
        end: "bottom bottom",
        scrub: 0.5,
      },
    });

    const scWaypoints = [
      poseAt(0),
      poseAt(-amp),
      poseAt(0),
      {
        x: contactX,
        y: contactY,
        ry: contactRy,
      },
      {
        x: contactX,
        y: contactY,
        ry: contactRy,
      },
    ];

    for (let i = 1; i < scWaypoints.length; i++) {
      const from = scWaypoints[i - 1];
      const to = scWaypoints[i];

      const ease =
        i < scWaypoints.length - 1
          ? "power1.inOut"
          : "none";

      tlSkills.fromTo(
        proxy,
        {
          x: from.x,
          y: from.y,
          ry: from.ry,
        },
        {
          x: to.x,
          y: to.y,
          ry: to.ry,
          ease,
          onUpdate: applyProxy,
          duration: 1,
          immediateRender: false,
        }
      );
    }

    // Empty timeline for cleanup compatibility
    const tlContact = gsap.timeline();

    // Synchronize current scroll position
    const stEnter = tlEnter.scrollTrigger;
    const stMain = tlMain.scrollTrigger;
    const stSkills = tlSkills.scrollTrigger;

    if (stSkills && stSkills.progress > 0) {
      tlSkills.progress(stSkills.progress);
    } else if (stMain && stMain.progress > 0) {
      tlMain.progress(stMain.progress);
    } else if (stEnter) {
      tlEnter.progress(stEnter.progress);
    }

    applyProxy();

    // Resize
    const onResize = () => ScrollTrigger.refresh();

    window.addEventListener("resize", onResize);

    return () => {
      stHeroHide.kill();

      tlEnter.scrollTrigger?.kill();
      tlEnter.kill();

      tlMain.scrollTrigger?.kill();
      tlMain.kill();

      tlSkills.scrollTrigger?.kill();
      tlSkills.kill();

      tlContact.scrollTrigger?.kill();
      tlContact.kill();

      gsap.killTweensOf(proxy);

      window.removeEventListener("resize", onResize);
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {/* Ambient lighting */}
      <ambientLight
        intensity={0.8}
        color="#FFF0E8"
      />

      <hemisphereLight
        intensity={0.42}
        color="#FFE6D8"
        groundColor="#70232B"
      />

      {/* Main warm white light */}
      <directionalLight
        position={[-5, 6, 4]}
        intensity={1.9}
        color="#FFF4EC"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.001}
      />

      {/* Warm coral rim */}
      <directionalLight
        position={[3, 4, 6]}
        intensity={0.65}
        color="#FFD1BE"
      />

      {/* Warm red fill */}
      <directionalLight
        position={[4, 2, -3]}
        intensity={0.65}
        color="#FFB49C"
      />

      {/* Soft red bounce light */}
      <pointLight
        position={[0, -3.5, 1]}
        color="#D94A4A"
        intensity={0.3}
        distance={8}
        decay={2}
      />

      <group ref={pivotRef}>
        <RocketAssembly />
      </group>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CANVAS WRAPPER
// ─────────────────────────────────────────────────────────────────────────────

const SCENE_STYLE: CSSProperties = {
  position: "fixed",
  inset: 0,
  width: "100vw",
  height: "100dvh",
  pointerEvents: "none",
  zIndex: 0,
};

export default function RocketScene({
  maxDpr,
}: {
  maxDpr: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      style={SCENE_STYLE}
    >
      <Canvas
        dpr={[0.75, Math.min(maxDpr, 2)]}
        camera={{
          position: [0, 0, 9],
          fov: 38,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        shadows
        style={{
          background: "transparent",
        }}
      >
        <SceneContents canvasRef={containerRef} />
      </Canvas>
    </div>
  );
}
