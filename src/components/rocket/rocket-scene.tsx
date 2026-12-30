"use client";

/**
 * RocketScene — roket 3D horizontal, bergerak mengikuti scroll.
 *
 * Perbaikan v3:
 *   • Canvas z-index: 0  → selalu di belakang <main z-[2]>
 *   • Muncul dari KIRI (x = -14) bukan kanan
 *   • Tiap section roket kembali ke tengah (x ≈ 0) sebelum bergerak ke posisi khas
 *   • Section contact: roket di kanan (x = 2.8) tanpa menutupi form
 *
 * Perbaikan v4 (stabilitas scroll bolak-balik):
 *   • Seluruh posisi roket dikendalikan HANYA oleh timeline scrub GSAP yang
 *     endpoint-nya eksplisit (fromTo), sehingga posisi selalu fungsi murni dari
 *     posisi scroll aktual — bukan dari riwayat animasi sebelumnya.
 *   • Tidak ada lagi kill/resume timeline, tween berbasis waktu, atau trigger
 *     yang memaksa posisi (sumber roket "mentok di kanan" setelah bolak-balik).
 *   • Segmen enter (about), gelombang utama (about→certificates), dan segmen
 *     contact menyambung tepat di batas scroll yang sama sehingga tidak ada
 *     dua penulis proxy yang aktif bersamaan.
 *   • Floating roket tetap independen di grup anak (floatRef), terpisah dari
 *     pivot yang digerakkan scroll.
 *
 * Stack: @react-three/fiber · three.js · GSAP ScrollTrigger (sudah ada).
 */

import { useRef, useMemo, useEffect, type CSSProperties, type RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─────────────────────────────────────────────────────────────────────────────
// Sub-komponen geometri (tidak berubah dari versi sebelumnya)
// ─────────────────────────────────────────────────────────────────────────────

function RocketBody() {
  return (
    <group>
      <mesh castShadow>
        <cylinderGeometry args={[0.32, 0.32, 2.2, 32]} />
        <meshStandardMaterial
          color="#eef1f7" roughness={0.14} metalness={0.8}
          emissive="#2a2f3a" emissiveIntensity={0.3}
        />
      </mesh>
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.325, 0.325, 0.22, 32]} />
        <meshStandardMaterial color="#ef2440" roughness={0.3} metalness={0.45} />
      </mesh>
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[0.325, 0.325, 0.14, 32]} />
        <meshStandardMaterial color="#ef2440" roughness={0.3} metalness={0.45} />
      </mesh>
      <mesh castShadow position={[0, 1.42, 0]}>
        <coneGeometry args={[0.32, 0.88, 32]} />
        <meshStandardMaterial color="#ef2440" roughness={0.28} metalness={0.5} />
      </mesh>
      <mesh castShadow position={[0, -1.14, 0]}>
        <sphereGeometry args={[0.32, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
        <meshStandardMaterial
          color="#dde2ea" roughness={0.2} metalness={0.72}
          emissive="#2a2f3a" emissiveIntensity={0.25}
        />
      </mesh>
      <mesh position={[0, 0.55, 0.335]}>
        <circleGeometry args={[0.13, 32]} />
        <meshStandardMaterial
          color="#aaddff" roughness={0.04} metalness={0.1}
          transparent opacity={0.88} emissive="#66aaff" emissiveIntensity={1.1}
        />
      </mesh>
      <mesh position={[0, 0.55, 0.332]}>
        <torusGeometry args={[0.13, 0.025, 12, 48]} />
        <meshStandardMaterial color="#ef2440" roughness={0.35} metalness={0.5} />
      </mesh>
    </group>
  );
}

function Fins() {
  const finGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(0.56, -0.44);
    shape.lineTo(0.56, -0.78);
    shape.lineTo(0, -0.5);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.065, bevelEnabled: true,
      bevelSize: 0.018, bevelThickness: 0.018, bevelSegments: 2,
    });
    geo.computeVertexNormals();
    return geo;
  }, []);

  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} geometry={finGeo} position={[0, -0.9, 0]}
          rotation={[0, (i * Math.PI) / 2, 0]} castShadow>
          <meshStandardMaterial color="#ef2440" roughness={0.38} metalness={0.42} />
        </mesh>
      ))}
    </>
  );
}

function Engine() {
  const innerFlameRef = useRef<THREE.Mesh>(null);
  const outerFlameRef = useRef<THREE.Mesh>(null);
  const glowLightRef  = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (innerFlameRef.current) {
      const f = 0.86 + Math.sin(t * 19.3) * 0.07 + Math.sin(t * 11.7) * 0.04 + Math.sin(t * 7.1) * 0.03;
      innerFlameRef.current.scale.set(f, 0.88 + Math.sin(t * 13) * 0.14, f);
    }
    if (outerFlameRef.current) {
      const f2 = 0.9 + Math.sin(t * 8.4 + 1) * 0.08 + Math.sin(t * 14.2) * 0.05;
      outerFlameRef.current.scale.set(f2, 0.92 + Math.sin(t * 9) * 0.1, f2);
    }
    if (glowLightRef.current) {
      glowLightRef.current.intensity = 2.4 + Math.sin(t * 16) * 0.6 + Math.sin(t * 9.5) * 0.35;
    }
  });

  return (
    <group position={[0, -1.42, 0]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.22, 0.34, 0.26, 24]} />
        <meshStandardMaterial color="#c9cfd9" roughness={0.26} metalness={0.95} />
      </mesh>
      <mesh position={[0, -0.14, 0]}>
        <cylinderGeometry args={[0.18, 0.21, 0.09, 24]} />
        <meshStandardMaterial color="#414750" roughness={0.55} />
      </mesh>
      <mesh ref={innerFlameRef} position={[0, -0.52, 0]}>
        <coneGeometry args={[0.19, 0.82, 20]} />
        <meshStandardMaterial
          color="#fff5aa" emissive="#ffcc00" emissiveIntensity={2.6}
          transparent opacity={0.85} depthWrite={false}
          blending={THREE.AdditiveBlending} toneMapped={false}
        />
      </mesh>
      <mesh ref={outerFlameRef} position={[0, -0.44, 0]}>
        <coneGeometry args={[0.3, 0.62, 20]} />
        <meshStandardMaterial
          color="#ff5500" emissive="#ff2200" emissiveIntensity={1.6}
          transparent opacity={0.42} depthWrite={false}
          blending={THREE.AdditiveBlending} toneMapped={false}
        />
      </mesh>
      <pointLight ref={glowLightRef} color="#ff7700" intensity={2.4}
        distance={3.5} decay={2} position={[0, -0.65, 0]} />
    </group>
  );
}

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
    g.setAttribute("position", new THREE.BufferAttribute(particleData.pos, 3));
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
      <pointsMaterial color="#ffc46a" size={0.07} transparent opacity={0.75}
        sizeAttenuation depthWrite={false} toneMapped={false} />
    </points>
  );
}

function RocketAssembly() {
  const floatRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!floatRef.current) return;
    const t = clock.getElapsedTime();
    floatRef.current.position.y = Math.sin(t * 0.85) * 0.14 + Math.sin(t * 1.6) * 0.05;
    floatRef.current.rotation.z = Math.sin(t * 0.72) * 0.045 + Math.sin(t * 1.3) * 0.015;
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
// Scene utama
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Pola pergerakan: KANAN → TENGAH → KIRI → TENGAH → KANAN (berulang)
 *
 * Implementasi: satu GSAP timeline scrub tunggal yang di-pin dari awal
 * #about sampai akhir #certificates.  Keyframe x-position roket membentuk
 * gelombang bolak-balik simetris.  Setiap "puncak" gelombang bertepatan
 * dengan pergantian section sehingga terasa alami.
 *
 * Urutan section (dari page.tsx):
 *   hero → about → experience → projects → certificates → skills → contact
 *
 * Segmen timeline:
 *   tlEnter  : offscreen kiri → wave[0]  (#about masuk)
 *   tlMain   : wave[0..9]               (#about top 40% → #certificates bottom 10%)
 *              Step  0  about-enter   : x = +amp  (kanan)
 *              Step  1  about-mid     : x =  0    (tengah)
 *              Step  2  exp-enter     : x = -amp  (kiri)
 *              Step  3  exp-mid       : x =  0    (tengah)
 *              Step  4  proj-enter    : x = +amp  (kanan)
 *              Step  5  proj-mid      : x =  0    (tengah)
 *              Step  6  cert-enter    : x = -amp  (kiri)
 *              Step  7  cert-mid      : x =  0    (tengah)
 *              Step  8  cert-peak     : x = +amp  (kanan)
 *              Step  9  cert-end      : x =  0    (tengah)
 *   tlSkills : tengah → kiri → tengah → kanan form → hold
 *              (#skills top 40% → #contact bottom bottom, satu timeline)
 */

// Amplitude horizontal (world units). Mobile dikurangi setengah.
const AMP_DESK = 3.0;
const AMP_MOB  = 1.6;

// y dan ry bergelombang sedikit mengikuti posisi x agar terasa melayang.
function yFromX(x: number): number {
  // Sedikit lebih tinggi di kiri/kanan, sedikit lebih rendah di tengah.
  return 0.12 + Math.abs(x / AMP_DESK) * 0.18;
}
function ryFromX(x: number): number {
  // Yaw ringan mengikuti arah: ke kanan → sedikit miring kanan, dst.
  return (x / AMP_DESK) * 0.14;
}

// Urutan posisi-x di tiap step (10 step = 5 bolak-balik).
// Pola: R, 0, L, 0, R, 0, L, 0, R, 0
const WAVE_X = [
   AMP_DESK,  // 0  about masuk
   0,          // 1  about penuh
  -AMP_DESK,  // 2  skills masuk
   0,          // 3  skills penuh
   AMP_DESK,  // 4  experience masuk
   0,          // 5  experience penuh
  -AMP_DESK,  // 6  projects masuk
   0,          // 7  projects penuh
   AMP_DESK,  // 8  certificates masuk
   0,          // 9  certificates penuh
];

function SceneContents({ canvasRef }: { canvasRef: RefObject<HTMLDivElement | null> }) {
  const pivotRef = useRef<THREE.Group>(null);

  useEffect(() => {
    const pivot = pivotRef.current;
    if (!pivot) return;

    const mob = window.innerWidth < 768;
    const amp = mob ? AMP_MOB : AMP_DESK;
    // Skala keyframe x sesuai device
    const wave = WAVE_X.map((v) => v === 0 ? 0 : (v > 0 ? amp : -amp));

    // ── Posisi awal: offscreen kiri (sebelum about) ───────────────────────────
    pivot.position.set(-amp - 6, 0.2, 0);
    pivot.rotation.y = 0;

    // ─────────────────────────────────────────────────────────────────────────
    // Arsitektur v4 — satu penulis posisi, murni fungsi dari scroll:
    //
    //  • Proxy tunggal {x, y, ry}; pivot hanya ditulis lewat applyProxy.
    //  • Tiga timeline scrub dengan endpoint eksplisit (fromTo berantai):
    //      tlEnter    : #about top 90% → top 40%   (offscreen kiri → wave[0])
    //      tlMain     : #about top 40% → #certificates bottom 10% (wave[0..9])
    //      tlContact  : #certificates bottom 10% → #contact bottom bottom
    //                   (tengah → kanan, lalu hold sampai footer)
    //    Batas akhir tiap segmen = batas awal segmen berikutnya, dan pose di
    //    batas tersebut sama di kedua sisi, jadi tidak pernah ada dua timeline
    //    yang aktif menulis proxy pada posisi scroll yang sama.
    //  • Tidak ada kill/resume timeline, tween berbasis waktu, atau trigger
    //    yang memaksa posisi — semua arah scroll (cepat, lambat, bolak-balik)
    //    menghasilkan pose yang identik untuk posisi scroll yang sama.
    //  • Floating tetap independen di grup anak (RocketAssembly/floatRef),
    //    terpisah dari pivot yang digerakkan scroll.
    // ─────────────────────────────────────────────────────────────────────────
    const aboutEl   = document.getElementById("about");
    const certEl    = document.getElementById("certificates");
    const skillsEl  = document.getElementById("skills");
    const contactEl = document.getElementById("contact");
    if (!aboutEl || !certEl || !contactEl) return;

    const proxy = { x: -amp - 6, y: 0.2, ry: 0 };

    const applyProxy = () => {
      pivot.position.x = proxy.x;
      pivot.position.y = proxy.y;
      pivot.rotation.y = proxy.ry;
    };

    // Pose eksplisit per keyframe (fungsi murni, tanpa menyimpan state animasi).
    const poseAt = (x: number) => ({ x, y: yFromX(x), ry: ryFromX(x) });
    const OFF    = { x: -amp - 6, y: 0.2, ry: 0 };
    const MID    = poseAt(0);

    const contactX  = mob ? 1.5 : 3.2;
    const contactY  = 0.08;
    const contactRy = 0.13;

    // ── Sembunyikan canvas saat di Hero ──────────────────────────────────────
    // Visibilitas saja; posisi offscreen dikembalikan oleh scrub tlEnter
    // (progress 0) saat scroll mundur — tidak ada penulisan proxy manual.
    const canvas = canvasRef.current;
    if (canvas) canvas.style.visibility = "hidden";

    const stHeroHide = ScrollTrigger.create({
      trigger: "#about",
      start: "top 92%",
      onEnter: () => {
        if (canvas) canvas.style.visibility = "visible";
      },
      onLeaveBack: () => {
        if (canvas) canvas.style.visibility = "hidden";
      },
    });

    // ── Segmen 1: masuk dari offscreen kiri ke wave[0] (kanan) ───────────────
    const tlEnter = gsap.timeline({
      scrollTrigger: {
        trigger: "#about",
        start: "top 90%",
        end:   "top 40%",
        scrub: 0.4,
      },
    });
    tlEnter.fromTo(proxy,
      { x: OFF.x, y: OFF.y, ry: OFF.ry },
      { x: wave[0], y: poseAt(wave[0]).y, ry: poseAt(wave[0]).ry,
        onUpdate: applyProxy },
    );

    // ── Segmen 2: gelombang utama wave[0] → wave[9] ───────────────────────────
    // Tiap step memakai fromTo dengan nilai awal/akhir eksplisit sehingga
    // scrub maju maupun mundur selalu menghasilkan pose yang sama dan tidak
    // bergantung pada nilai yang tertangkap dari render animasi sebelumnya.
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
      const to   = poseAt(wave[i]);
      tlMain.fromTo(proxy,
        { x: from.x, y: from.y, ry: from.ry },
        { x: to.x, y: to.y, ry: to.ry,
          ease: "power1.inOut",
          onUpdate: applyProxy,
          duration: 1,
          immediateRender: false },
      );
    }

    // ── Segmen 3 + 4: skills & contact — satu timeline bersambung ────────────
    //
    // PENYEBAB MASALAH (teridentifikasi dari audit):
    //
    //   tlMain berakhir di: #certificates bottom 10%
    //   tlSkills mulai di:  #skills top 40%
    //
    //   Karena section berdampingan (posTop(#skills) = posBottom(#certificates)),
    //   GAP yang tidak tercakup timeline adalah:
    //     (posBottom(cert) - 0.10 × H_cert) hingga (posTop(skills) + 0.40 × H_skills)
    //     ≈ 0.53H scroll — di rentang ini TIDAK ADA timeline yang menulis proxy.
    //
    //   Efek: roket membeku di x=0 selama ~0.53H scroll, kemudian mendadak
    //   mulai bergerak saat tlSkills aktif → terasa seperti animasi patah/melompat.
    //
    // SOLUSI: jadikan start tlSkills = end tlMain, yaitu "#certificates bottom 10%".
    //   GAP menjadi 0. Pose handoff = wave[9] = poseAt(0) di kedua sisi batas.
    //
    // Pola beat (sama dengan tlMain: power1.inOut, duration=1 tiap beat):
    //   Beat 1: 0   → -amp   (kiri)        — melewati skills
    //   Beat 2: -amp → 0     (tengah)       — akhir skills / awal contact
    //   Beat 3: 0   → contactX (kanan form) — masuk contact, mendarat
    //   Beat 4: hold di contactX             — sisa contact sampai footer
    //
    // Rentang total: #certificates bottom 10% → #contact bottom bottom
    //   = 0.13H (sisa cert) + 1.0H (skills) + 1.0H (contact) = 2.13H
    //   Beat 1-3 bergerak + 1 hold = 4 duration units
    //   Scroll per beat: 2.13H / 4 = 0.533H
    //   vs tlMain: 4.3H / 9 = 0.478H → rasio 1.11× (11% lebih lambat, sangat acceptable)
    //
    // scrub: 0.5 — identik dengan tlMain.
    // ease per beat: power1.inOut — identik dengan tlMain.
    const tlSkills = gsap.timeline({
      scrollTrigger: {
        trigger:    certEl,          // sama dengan endTrigger tlMain
        start:      "bottom 10%",   // sama persis dengan end tlMain → GAP = 0
        endTrigger: "#contact",
        end:        "bottom bottom",
        scrub: 0.5,
      },
    });

    // Waypoints: masuk dari tengah (wave[9]=0) → kiri → tengah → kanan form → hold
    const scWaypoints = [
      poseAt(0),                                  // entry (handoff dari tlMain)
      poseAt(-amp),                               // beat 1: kiri (tengah skills)
      poseAt(0),                                  // beat 2: tengah (akhir skills)
      { x: contactX, y: contactY, ry: contactRy }, // beat 3: kanan form (contact)
      { x: contactX, y: contactY, ry: contactRy }, // beat 4: hold
    ];

    for (let i = 1; i < scWaypoints.length; i++) {
      const from = scWaypoints[i - 1];
      const to   = scWaypoints[i];
      // Beat 4 (hold) tidak perlu easing karena tidak bergerak.
      const ease = i < scWaypoints.length - 1 ? "power1.inOut" : "none";
      tlSkills.fromTo(proxy,
        { x: from.x, y: from.y, ry: from.ry },
        { x: to.x,   y: to.y,   ry: to.ry,
          ease,
          onUpdate: applyProxy,
          duration: 1,
          immediateRender: false },
      );
    }

    // tlContact adalah alias kosong agar cleanup loop tidak perlu diubah.
    // Seluruh logika contact sudah masuk tlSkills di atas.
    const tlContact = gsap.timeline(); // kosong, tidak ada ScrollTrigger

    // Sinkronkan pivot dengan posisi scroll saat ini (mis. halaman dimuat di
    // tengah dokumen). Render awal timeline yang sedang di luar rentangnya
    // bisa menimpa proxy dengan pose batasnya, jadi render ulang secara
    // eksplisit segmen yang benar-benar sesuai scroll sekarang — segmen
    // paling kanan yang aktif menang, konsisten dengan urutan update
    // ScrollTrigger.
    const stEnter  = tlEnter.scrollTrigger;
    const stMain   = tlMain.scrollTrigger;
    const stSkills = tlSkills.scrollTrigger;
    // tlContact kosong (tidak ada ScrollTrigger), sinkronisasi cukup lewat tlSkills.
    if (stSkills && stSkills.progress > 0) {
      tlSkills.progress(stSkills.progress);
    } else if (stMain && stMain.progress > 0) {
      tlMain.progress(stMain.progress);
    } else if (stEnter) {
      tlEnter.progress(stEnter.progress);
    }
    applyProxy();

    // ── Resize ────────────────────────────────────────────────────────────────
    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
      stHeroHide.kill();
      tlEnter.scrollTrigger?.kill(); tlEnter.kill();
      tlMain.scrollTrigger?.kill();  tlMain.kill();
      tlSkills.scrollTrigger?.kill(); tlSkills.kill();
      tlContact.scrollTrigger?.kill(); tlContact.kill();
      gsap.killTweensOf(proxy);
      window.removeEventListener("resize", onResize);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {/* Lighting — silver/putih dominan agar roket kontras dengan background merah-oranye */}
      <ambientLight intensity={0.74} color="#fff1ea" />
      <hemisphereLight intensity={0.35} color="#e8eeff" groundColor="#401318" />
      <directionalLight position={[-5, 6, 4]} intensity={2.2} color="#ffffff"
        castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.001} />
      {/* Cool rim dari depan-atas — memberi highlight pantulan pada logam */}
      <directionalLight position={[3, 4, 6]} intensity={0.7} color="#eaf1ff" />
      <directionalLight position={[4, 2, -3]} intensity={0.85} color="#ffd9c2" />
      {/* Red fill dari bawah — dikurangi agar tidak menjadikan roket kusam */}
      <pointLight position={[0, -3.5, 1]} color="#8b101c" intensity={0.4} distance={8} decay={2} />

      <group ref={pivotRef}>
        <RocketAssembly />
      </group>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Canvas wrapper
// ─────────────────────────────────────────────────────────────────────────────
/**
 * z-index: 0  — canvas berada di bawah <main> yang diberi z-[2].
 * pointerEvents: "none" — tidak ada interaksi yang terblokir oleh canvas.
 *
 * Stacking order (dari belakang ke depan):
 *   body::before  (z: -1)  → gradient merah
 *   canvas div    (z:  0)  → roket 3D          ← layer ini
 *   <main>        (z:  2)  → seluruh konten UI
 *   header        (z: 1000)→ navbar
 */
const SCENE_STYLE: CSSProperties = {
  position: "fixed",
  inset: 0,
  width: "100vw",
  height: "100dvh",
  pointerEvents: "none",   // tidak memblokir klik/scroll/input apapun
  zIndex: 0,               // di bawah <main z-[2]>, di atas body::before z:-1
};

export default function RocketScene({ maxDpr }: { maxDpr: number }) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} style={SCENE_STYLE}>
      <Canvas
        dpr={[0.75, Math.min(maxDpr, 2)]}
        camera={{ position: [0, 0, 9], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        shadows
        style={{ background: "transparent" }}
      >
        <SceneContents canvasRef={containerRef} />
      </Canvas>
    </div>
  );
}
