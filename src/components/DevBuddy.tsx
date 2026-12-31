"use client";

import { useState, useEffect, useRef, Suspense, useCallback, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sound } from "@/lib/sound";

// ============================================================
// Articulated 3D Developer Character (procedural sculpted 3D)
// ============================================================

function CharacterModel({
  state,
  pointerRef,
}: {
  state: string;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Group>(null);
  const headGroupRef = useRef<THREE.Group>(null);
  const leftEyeGroupRef = useRef<THREE.Group>(null);
  const rightEyeGroupRef = useRef<THREE.Group>(null);
  const leftBrowRef = useRef<THREE.Mesh>(null);
  const rightBrowRef = useRef<THREE.Mesh>(null);
  const mouthRef = useRef<THREE.Mesh>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const leftForearmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const rightForearmRef = useRef<THREE.Group>(null);
  const holoRingRef = useRef<THREE.Mesh>(null);

  const blinkTimer = useRef(0);
  const blinkProgress = useRef(-1);
  const talkTimer = useRef(0);
  const waveTimer = useRef(0);

  // Memoized PBR Materials tuned to Hariprakash's likeness (HARIPRAKASH.png)
  const mats = useMemo(() => {
    return {
      suit: new THREE.MeshStandardMaterial({
        color: "#161922",
        roughness: 0.72,
        metalness: 0.1,
      }),
      suitLapel: new THREE.MeshStandardMaterial({
        color: "#1E222E",
        roughness: 0.65,
        metalness: 0.12,
      }),
      shirt: new THREE.MeshStandardMaterial({
        color: "#F8FAFC",
        roughness: 0.5,
        metalness: 0.02,
      }),
      tie: new THREE.MeshStandardMaterial({
        color: "#172542",
        roughness: 0.45,
        metalness: 0.15,
      }),
      skin: new THREE.MeshStandardMaterial({
        color: "#C98C63",
        roughness: 0.52,
        metalness: 0.02,
      }),
      skinShadow: new THREE.MeshStandardMaterial({
        color: "#B47650",
        roughness: 0.58,
      }),
      hair: new THREE.MeshStandardMaterial({
        color: "#111216",
        roughness: 0.42,
        metalness: 0.18,
      }),
      mustache: new THREE.MeshStandardMaterial({
        color: "#1A1614",
        roughness: 0.75,
      }),
      sclera: new THREE.MeshStandardMaterial({
        color: "#F8FAFC",
        roughness: 0.2,
      }),
      iris: new THREE.MeshStandardMaterial({
        color: "#1A1310",
        roughness: 0.15,
        metalness: 0.08,
      }),
      catchlight: new THREE.MeshBasicMaterial({ color: "#FFFFFF" }),
      mouth: new THREE.MeshStandardMaterial({
        color: "#9A5F52",
        roughness: 0.55,
      }),
      accent: new THREE.MeshStandardMaterial({
        color: "#F59E0B",
        emissive: "#F59E0B",
        emissiveIntensity: 0.4,
        roughness: 0.3,
        metalness: 0.6,
      }),
      accentGlow: new THREE.MeshStandardMaterial({
        color: "#FCD34D",
        emissive: "#F59E0B",
        emissiveIntensity: 1.2,
        roughness: 0.2,
      }),
      glassesFrame: new THREE.MeshPhysicalMaterial({
        color: "#E2E8F0",
        transparent: true,
        opacity: 0.62,
        roughness: 0.12,
        metalness: 0.1,
        transmission: 0.45,
      }),
      glassesLens: new THREE.MeshPhysicalMaterial({
        color: "#E0F2FE",
        transparent: true,
        opacity: 0.14,
        roughness: 0.05,
        metalness: 0.05,
      }),
    };
  }, []);

  useFrame((stateCtx, delta) => {
    const t = stateCtx.clock.getElapsedTime();
    if (!rootRef.current) return;

    // Combine global window pointer with local pointer
    const targetX = pointerRef.current.x;
    const targetY = pointerRef.current.y;

    // Smooth head & upper-body tracking
    if (headGroupRef.current) {
      headGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.y,
        THREE.MathUtils.clamp(targetX * 0.45, -0.5, 0.5),
        0.08
      );
      headGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        headGroupRef.current.rotation.x,
        THREE.MathUtils.clamp(-targetY * 0.3, -0.35, 0.35),
        0.08
      );
    }

    if (torsoRef.current) {
      torsoRef.current.rotation.y = THREE.MathUtils.lerp(
        torsoRef.current.rotation.y,
        THREE.MathUtils.clamp(targetX * 0.15, -0.2, 0.2),
        0.05
      );
      // Subtle breathing
      torsoRef.current.scale.set(
        1 + Math.sin(t * 2.2) * 0.015,
        1 + Math.sin(t * 2.2) * 0.012,
        1 + Math.sin(t * 2.2) * 0.015
      );
    }

    // Idle hover float
    let baseY = -0.38 + Math.sin(t * 1.8) * 0.055;
    if (state === "excited") {
      baseY += Math.abs(Math.sin(t * 8)) * 0.14;
    }
    rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, baseY, 0.15);

    // Smooth frame-based blinking (no setTimeout)
    blinkTimer.current += delta;
    if (blinkTimer.current > 3.2 && blinkProgress.current < 0) {
      blinkProgress.current = 0;
      blinkTimer.current = 0;
    }
    if (blinkProgress.current >= 0 && leftEyeGroupRef.current && rightEyeGroupRef.current) {
      blinkProgress.current += delta * 11;
      const eyeScaleY = Math.max(0.08, Math.abs(Math.cos(blinkProgress.current * Math.PI)));
      leftEyeGroupRef.current.scale.y = eyeScaleY;
      rightEyeGroupRef.current.scale.y = eyeScaleY;
      if (blinkProgress.current >= 1) {
        blinkProgress.current = -1;
        leftEyeGroupRef.current.scale.y = 1;
        rightEyeGroupRef.current.scale.y = 1;
      }
    }

    // Eyebrows expression
    if (leftBrowRef.current && rightBrowRef.current) {
      const browLift = state === "excited" ? 0.04 : state === "talking" ? 0.02 : 0;
      leftBrowRef.current.position.y = THREE.MathUtils.lerp(
        leftBrowRef.current.position.y,
        0.13 + browLift,
        0.12
      );
      rightBrowRef.current.position.y = THREE.MathUtils.lerp(
        rightBrowRef.current.position.y,
        0.13 + browLift,
        0.12
      );
    }

    // Mouth animation
    if (mouthRef.current) {
      if (state === "talking") {
        talkTimer.current += delta;
        const open = 0.7 + Math.abs(Math.sin(talkTimer.current * 14)) * 1.4;
        mouthRef.current.scale.set(1.05, open, 1);
      } else if (state === "excited") {
        mouthRef.current.scale.set(1.3, 1.5, 1);
      } else {
        mouthRef.current.scale.set(1, 0.7, 1);
      }
    }

    // Articulated Wave & Idle Arms
    if (leftArmRef.current && leftForearmRef.current) {
      if (state === "wave") {
        waveTimer.current += delta;
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(
          leftArmRef.current.rotation.z,
          2.1 + Math.sin(waveTimer.current * 7) * 0.25,
          0.15
        );
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.3, 0.15);
        leftForearmRef.current.rotation.z = THREE.MathUtils.lerp(
          leftForearmRef.current.rotation.z,
          0.45 + Math.sin(waveTimer.current * 7 - 0.5) * 0.35,
          0.18
        );
      } else {
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(
          leftArmRef.current.rotation.z,
          0.18 + Math.sin(t * 1.6) * 0.04,
          0.1
        );
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 0.05, 0.1);
        leftForearmRef.current.rotation.z = THREE.MathUtils.lerp(leftForearmRef.current.rotation.z, -0.15, 0.1);
      }
    }

    if (rightArmRef.current && rightForearmRef.current) {
      const excitedSwing = state === "excited" ? Math.sin(t * 10) * 0.35 : Math.sin(t * 1.6 + 1) * 0.04;
      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(
        rightArmRef.current.rotation.z,
        -0.18 + excitedSwing,
        0.1
      );
      rightForearmRef.current.rotation.z = THREE.MathUtils.lerp(rightForearmRef.current.rotation.z, 0.15, 0.1);
    }

    // Holographic pedestal ring rotation
    if (holoRingRef.current) {
      holoRingRef.current.rotation.z = t * 0.7;
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.38, 0]} scale={1.08}>
      {/* Studio 3-Point Lighting */}
      <ambientLight intensity={0.7} />
      <directionalLight position={[2.5, 4, 4]} intensity={1.4} color="#FFF7ED" />
      <pointLight position={[-2.5, 1.5, 2.5]} intensity={1.1} color="#818CF8" />
      <pointLight position={[0, 1.5, -3]} intensity={1.6} color="#F59E0B" />

      {/* Holographic Base Ring */}
      <mesh ref={holoRingRef} position={[0, -0.82, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.accentGlow}>
        <torusGeometry args={[0.55, 0.014, 12, 48]} />
      </mesh>

      {/* ==================== TORSO (SUIT, WHITE SHIRT & NAVY TIE) ==================== */}
      <group ref={torsoRef} position={[0, -0.32, 0]}>
        {/* Main tailored dark suit torso */}
        <mesh position={[0, 0, 0]} scale={[1.2, 1.02, 0.78]} material={mats.suit}>
          <capsuleGeometry args={[0.29, 0.38, 12, 24]} />
        </mesh>

        {/* Crisp white dress shirt V-front */}
        <mesh position={[0, 0.14, 0.22]} rotation={[0, 0, Math.PI]} material={mats.shirt}>
          <coneGeometry args={[0.14, 0.36, 4]} />
        </mesh>

        {/* Shirt collar wings */}
        <mesh position={[-0.065, 0.31, 0.17]} rotation={[0.2, 0.3, -0.5]} material={mats.shirt}>
          <boxGeometry args={[0.09, 0.055, 0.025]} />
        </mesh>
        <mesh position={[0.065, 0.31, 0.17]} rotation={[0.2, -0.3, 0.5]} material={mats.shirt}>
          <boxGeometry args={[0.09, 0.055, 0.025]} />
        </mesh>

        {/* Navy tie knot & blade */}
        <mesh position={[0, 0.26, 0.245]} scale={[1, 0.9, 0.7]} material={mats.tie}>
          <boxGeometry args={[0.055, 0.055, 0.03]} />
        </mesh>
        <mesh position={[0, 0.08, 0.242]} material={mats.tie}>
          <boxGeometry args={[0.065, 0.28, 0.02]} />
        </mesh>

        {/* Suit lapels */}
        <mesh position={[-0.125, 0.16, 0.215]} rotation={[0.08, 0.22, -0.28]} material={mats.suitLapel}>
          <boxGeometry args={[0.075, 0.34, 0.03]} />
        </mesh>
        <mesh position={[0.125, 0.16, 0.215]} rotation={[0.08, -0.22, 0.28]} material={mats.suitLapel}>
          <boxGeometry args={[0.075, 0.34, 0.03]} />
        </mesh>

        {/* Subtle glowing amber lapel pin */}
        <mesh position={[0.13, 0.2, 0.24]} material={mats.accentGlow}>
          <sphereGeometry args={[0.015, 10, 10]} />
        </mesh>

        {/* ==================== LEFT ARM (ARTICULATED SUIT SLEEVE) ==================== */}
        <group ref={leftArmRef} position={[-0.37, 0.2, 0]}>
          <mesh material={mats.suit}>
            <sphereGeometry args={[0.095, 14, 14]} />
          </mesh>
          <mesh position={[0, -0.16, 0]} material={mats.suit}>
            <capsuleGeometry args={[0.082, 0.18, 8, 16]} />
          </mesh>
          <group ref={leftForearmRef} position={[0, -0.3, 0]}>
            <mesh position={[0, -0.14, 0]} material={mats.suit}>
              <capsuleGeometry args={[0.074, 0.16, 8, 16]} />
            </mesh>
            {/* White shirt cuff peeking out */}
            <mesh position={[0, -0.255, 0]} material={mats.shirt}>
              <cylinderGeometry args={[0.068, 0.066, 0.04, 16]} />
            </mesh>
            {/* Hand */}
            <mesh position={[0, -0.32, 0]} scale={[1, 1.15, 0.75]} material={mats.skin}>
              <sphereGeometry args={[0.07, 14, 14]} />
            </mesh>
          </group>
        </group>

        {/* ==================== RIGHT ARM (ARTICULATED SUIT SLEEVE) ==================== */}
        <group ref={rightArmRef} position={[0.37, 0.2, 0]}>
          <mesh material={mats.suit}>
            <sphereGeometry args={[0.095, 14, 14]} />
          </mesh>
          <mesh position={[0, -0.16, 0]} material={mats.suit}>
            <capsuleGeometry args={[0.082, 0.18, 8, 16]} />
          </mesh>
          <group ref={rightForearmRef} position={[0, -0.3, 0]}>
            <mesh position={[0, -0.14, 0]} material={mats.suit}>
              <capsuleGeometry args={[0.074, 0.16, 8, 16]} />
            </mesh>
            {/* White shirt cuff peeking out */}
            <mesh position={[0, -0.255, 0]} material={mats.shirt}>
              <cylinderGeometry args={[0.068, 0.066, 0.04, 16]} />
            </mesh>
            {/* Hand */}
            <mesh position={[0, -0.32, 0]} scale={[1, 1.15, 0.75]} material={mats.skin}>
              <sphereGeometry args={[0.07, 14, 14]} />
            </mesh>
          </group>
        </group>
      </group>

      {/* Neck */}
      <mesh position={[0, 0.05, 0]} material={mats.skinShadow}>
        <cylinderGeometry args={[0.105, 0.12, 0.16, 16]} />
      </mesh>

      {/* ==================== HEAD GROUP ==================== */}
      <group ref={headGroupRef} position={[0, 0.38, 0]}>
        {/* Rounder sculpted head matching HARIPRAKASH.png */}
        <mesh scale={[1.04, 1.06, 0.98]} material={mats.skin}>
          <sphereGeometry args={[0.335, 28, 28]} />
        </mesh>

        {/* Ears */}
        <mesh position={[-0.335, -0.02, 0]} scale={[0.42, 0.85, 0.65]} material={mats.skinShadow}>
          <sphereGeometry args={[0.08, 12, 12]} />
        </mesh>
        <mesh position={[0.335, -0.02, 0]} scale={[0.42, 0.85, 0.65]} material={mats.skinShadow}>
          <sphereGeometry args={[0.08, 12, 12]} />
        </mesh>

        {/* Nose */}
        <mesh position={[0, -0.03, 0.325]} scale={[0.95, 0.85, 1]} material={mats.skinShadow}>
          <sphereGeometry args={[0.042, 12, 12]} />
        </mesh>

        {/* ==================== NEAT SIDE-PARTED HAIR ==================== */}
        <group position={[0, 0.06, -0.02]}>
          {/* Base hair cap */}
          <mesh position={[0, 0.085, -0.02]} scale={[1.05, 0.9, 1.03]} material={mats.hair}>
            <sphereGeometry args={[0.338, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
          </mesh>
          {/* Side-swept neat top volume */}
          <mesh position={[-0.04, 0.25, 0.12]} rotation={[0.22, 0.1, -0.15]} scale={[1.65, 0.62, 1.15]} material={mats.hair}>
            <sphereGeometry args={[0.16, 16, 16]} />
          </mesh>
          {/* Clean sideburns */}
          <mesh position={[-0.31, 0.01, 0.09]} scale={[0.25, 0.9, 0.5]} material={mats.hair}>
            <boxGeometry args={[0.08, 0.14, 0.1]} />
          </mesh>
          <mesh position={[0.31, 0.01, 0.09]} scale={[0.25, 0.9, 0.5]} material={mats.hair}>
            <boxGeometry args={[0.08, 0.14, 0.1]} />
          </mesh>
        </group>

        {/* ==================== EYES & BROWS ==================== */}
        {/* Left Eye */}
        <group ref={leftEyeGroupRef} position={[-0.115, 0.03, 0.29]}>
          <mesh scale={[1, 1.1, 0.6]} material={mats.sclera}>
            <sphereGeometry args={[0.056, 16, 16]} />
          </mesh>
          <mesh position={[0, 0, 0.024]} scale={[1, 1.05, 0.6]} material={mats.iris}>
            <sphereGeometry args={[0.036, 14, 14]} />
          </mesh>
          <mesh position={[0.014, 0.016, 0.042]} material={mats.catchlight}>
            <sphereGeometry args={[0.01, 8, 8]} />
          </mesh>
        </group>

        {/* Right Eye */}
        <group ref={rightEyeGroupRef} position={[0.115, 0.03, 0.29]}>
          <mesh scale={[1, 1.1, 0.6]} material={mats.sclera}>
            <sphereGeometry args={[0.056, 16, 16]} />
          </mesh>
          <mesh position={[0, 0, 0.024]} scale={[1, 1.05, 0.6]} material={mats.iris}>
            <sphereGeometry args={[0.036, 14, 14]} />
          </mesh>
          <mesh position={[0.014, 0.016, 0.042]} material={mats.catchlight}>
            <sphereGeometry args={[0.01, 8, 8]} />
          </mesh>
        </group>

        {/* Natural Dark Eyebrows */}
        <mesh ref={leftBrowRef} position={[-0.115, 0.13, 0.305]} rotation={[0, 0, 0.06]} material={mats.hair}>
          <capsuleGeometry args={[0.017, 0.085, 6, 10]} />
        </mesh>
        <mesh ref={rightBrowRef} position={[0.115, 0.13, 0.305]} rotation={[0, 0, -0.06]} material={mats.hair}>
          <capsuleGeometry args={[0.017, 0.085, 6, 10]} />
        </mesh>

        {/* ==================== CLEAR RECTANGULAR GLASSES ==================== */}
        <group position={[0, 0.03, 0.335]}>
          {/* Left clear rectangular frame (top, bottom, outer, inner) */}
          <group position={[-0.12, 0, 0]}>
            <mesh position={[0, 0.055, 0]} material={mats.glassesFrame}><boxGeometry args={[0.155, 0.018, 0.018]} /></mesh>
            <mesh position={[0, -0.055, 0]} material={mats.glassesFrame}><boxGeometry args={[0.145, 0.016, 0.018]} /></mesh>
            <mesh position={[-0.072, 0, 0]} material={mats.glassesFrame}><boxGeometry args={[0.016, 0.115, 0.018]} /></mesh>
            <mesh position={[0.072, 0, 0]} material={mats.glassesFrame}><boxGeometry args={[0.016, 0.115, 0.018]} /></mesh>
            <mesh position={[0, 0, -0.002]} material={mats.glassesLens}><planeGeometry args={[0.13, 0.095]} /></mesh>
          </group>
          {/* Right clear rectangular frame */}
          <group position={[0.12, 0, 0]}>
            <mesh position={[0, 0.055, 0]} material={mats.glassesFrame}><boxGeometry args={[0.155, 0.018, 0.018]} /></mesh>
            <mesh position={[0, -0.055, 0]} material={mats.glassesFrame}><boxGeometry args={[0.145, 0.016, 0.018]} /></mesh>
            <mesh position={[-0.072, 0, 0]} material={mats.glassesFrame}><boxGeometry args={[0.016, 0.115, 0.018]} /></mesh>
            <mesh position={[0.072, 0, 0]} material={mats.glassesFrame}><boxGeometry args={[0.016, 0.115, 0.018]} /></mesh>
            <mesh position={[0, 0, -0.002]} material={mats.glassesLens}><planeGeometry args={[0.13, 0.095]} /></mesh>
          </group>
          {/* Nose bridge */}
          <mesh position={[0, 0.025, 0]} material={mats.glassesFrame}>
            <boxGeometry args={[0.075, 0.018, 0.018]} />
          </mesh>
          {/* Clear temples going back to ears */}
          <mesh position={[-0.21, 0.025, -0.14]} rotation={[0, 0.12, 0]} material={mats.glassesFrame}>
            <boxGeometry args={[0.014, 0.016, 0.28]} />
          </mesh>
          <mesh position={[0.21, 0.025, -0.14]} rotation={[0, -0.12, 0]} material={mats.glassesFrame}>
            <boxGeometry args={[0.014, 0.016, 0.28]} />
          </mesh>
        </group>

        {/* ==================== MUSTACHE & MOUTH ==================== */}
        {/* Neat dark mustache */}
        <mesh position={[-0.042, -0.095, 0.312]} rotation={[0, 0.15, 0.18]} material={mats.mustache}>
          <capsuleGeometry args={[0.014, 0.058, 6, 10]} />
        </mesh>
        <mesh position={[0.042, -0.095, 0.312]} rotation={[0, -0.15, -0.18]} material={mats.mustache}>
          <capsuleGeometry args={[0.014, 0.058, 6, 10]} />
        </mesh>

        {/* Mouth */}
        <mesh ref={mouthRef} position={[0, -0.145, 0.305]} rotation={[0, 0, Math.PI / 2]} material={mats.mouth}>
          <capsuleGeometry args={[0.02, 0.07, 8, 12]} />
        </mesh>
      </group>
    </group>
  );
}

// ============================================================
// Speech Bubble with Typewriter
// ============================================================

function SpeechBubble({
  text,
  visible,
  onSelectPrompt,
}: {
  text: string;
  visible: boolean;
  onSelectPrompt: (promptText: string) => void;
}) {
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    const timer = setTimeout(() => {
      if (!visible || !text) {
        setDisplayed("");
        setTyping(false);
        return;
      }

      setDisplayed("");
      setTyping(true);
      let i = 0;
      interval = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          setTimeout(() => setTyping(false), 600);
        }
      }, 32);
    }, 0);

    return () => {
      clearTimeout(timer);
      if (interval) clearInterval(interval);
    };
  }, [text, visible]);

  if (!visible) return null;

  return (
    <div
      className="absolute bottom-full right-0 mb-3 w-56 sm:w-64 max-w-[85vw] rounded-2xl rounded-br-sm border p-3.5 sm:p-4 text-xs leading-relaxed backdrop-blur-xl"
      style={{
        background: "rgba(13, 13, 20, 0.92)",
        borderColor: "var(--border-glow)",
        color: "var(--text-primary)",
        fontFamily: "var(--font-mono)",
        fontSize: "12px",
        boxShadow: "0 0 32px rgba(var(--accent-rgb), 0.16), 0 8px 32px rgba(0,0,0,0.55)",
      }}
    >
      <div>
        {displayed}
        {typing && (
          <span className="ml-0.5 inline-block animate-typewriter-cursor text-accent">|</span>
        )}
      </div>

      {/* Interactive Preset Prompts */}
      {!typing && (
        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/10 pt-2.5">
          <button
            onClick={() => onSelectPrompt("Top project?")}
            className="rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 text-[10px] text-accent transition-colors hover:bg-accent hover:text-black cursor-pointer"
          >
            🔥 Top Project?
          </button>
          <button
            onClick={() => onSelectPrompt("Hire Hari?")}
            className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 text-[10px] text-indigo-300 transition-colors hover:bg-indigo-500 hover:text-white cursor-pointer"
          >
            💼 Available?
          </button>
          <button
            onClick={() => onSelectPrompt("AI Stack?")}
            className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-300 transition-colors hover:bg-emerald-500 hover:text-black cursor-pointer"
          >
            🤖 AI Stack?
          </button>
          <button
            onClick={() => onSelectPrompt("World Record?")}
            className="rounded-full border border-yellow-500/30 bg-yellow-500/10 px-2 py-0.5 text-[10px] text-yellow-300 transition-colors hover:bg-yellow-500 hover:text-black cursor-pointer"
          >
            🏆 World Record?
          </button>
        </div>
      )}

      {/* Tail */}
      <div
        className="absolute -bottom-[10px] right-5"
        style={{
          width: 0,
          height: 0,
          borderLeft: "10px solid transparent",
          borderRight: "10px solid transparent",
          borderTop: "10px solid rgba(var(--accent-rgb), 0.35)",
        }}
      />
    </div>
  );
}

// ============================================================
// Dialogue Script
// ============================================================

const dialogues: Record<string, string> = {
  hero: "Hey! I'm Hari's dev buddy. Scroll down and let me walk you through what he's built. 👋",
  about: "Born in Salem, TN. Graduated from KSRIET with a minor in IoT. Likes Tamil cinema and exploring tech!",
  skills: "That stack isn't just a list — he's shipped production apps with every one of those. Actually used.",
  techstack: "Every tool here has been battle-tested in real projects. From React to Redis.",
  projects: "These aren't tutorial clones. LegalBuddy AI has real users. Real stakes. Real impact.",
  experience: "Real internships, real code, real growth. Every experience shaped his approach.",
  timeline: "From first commit to research paper presentations — years of building and shipping.",
  education: "KSRIET grad with strong fundamentals in IT and a curiosity that never stops.",
  certifications: "Always learning, always certifying. Google Cloud, Infosys, and more.",
  achievements: "World record holder?! Yes, that's real. Plus awards and leadership roles.",
  "coding-profiles": "Find him online — he's active on GitHub and LinkedIn.",
  contact: "He's open to work and collabs. Drop a message — he responds fast! 🚀",
};

// ============================================================
// Main DevBuddy Component
// ============================================================

export function DevBuddy() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const [charState, setCharState] = useState("wave");
  const [customText, setCustomText] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const bubbleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  // Global mouse tracking so DevBuddy looks toward the cursor anywhere on screen
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  const handleSelectPrompt = (prompt: string) => {
    sound.playBuddy();
    setBubbleVisible(false);
    setCharState("excited");
    setTimeout(() => {
      if (prompt === "Top project?") {
        setCustomText("LegalBuddy AI is Hari's flagship! A conversational AI platform using RAG & FAISS vector search for Indian statutes.");
      } else if (prompt === "Hire Hari?") {
        setCustomText("Hari is open to Full Stack, AI & Mobile Developer roles! Reach out via the Contact form or Email below. 🚀");
      } else if (prompt === "AI Stack?") {
        setCustomText("Hari works with Retrieval-Augmented Generation (RAG), FAISS dense vector search, OpenRouter, Node, & Python!");
      } else if (prompt === "World Record?") {
        setCustomText("Hari is an Asian Book of World Records holder for TanMillets awareness campaign leadership! 🏆");
      }
      setCharState("talking");
      setBubbleVisible(true);
      setTimeout(() => setCharState("idle"), 3000);
    }, 300);
  };

  const handleBuddyClick = () => {
    sound.playBuddy();
    setCustomText(null);
    setCharState("wave");
    setBubbleVisible(true);
    setTimeout(() => setCharState("idle"), 2400);
  };

  // Hydration-safe mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
      const mobile = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;
      setIsMobile(mobile);
      if (typeof window !== "undefined") {
        const saved = sessionStorage.getItem("devbuddy_collapsed");
        if (saved === "true" || (saved === null && mobile)) {
          setCollapsed(true);
        }
      }
    }, 3200);
    return () => clearTimeout(timer);
  }, []);

  // Section observer
  useEffect(() => {
    if (!mounted) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.3) {
            setCustomText(null);
            setActiveSection(entry.target.id || "hero");
          }
        });
      },
      { threshold: 0.4 }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((s) => observer.observe(s));

    return () => observer.disconnect();
  }, [mounted]);

  // Trigger dialogue on section change
  const triggerDialogue = useCallback(() => {
    setBubbleVisible(false);
    setCharState("idle");

    if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);

    bubbleTimerRef.current = setTimeout(() => {
      setCharState("talking");
      setBubbleVisible(true);

      const textLen = (dialogues[activeSection] || "").length;
      const typeDuration = textLen * 40 + 600;

      setTimeout(() => {
        setCharState("idle");
      }, typeDuration);

      setTimeout(() => {
        setBubbleVisible(false);
      }, 8000);
    }, 500);
  }, [activeSection]);

  useEffect(() => {
    if (mounted && !collapsed) {
      const timer = setTimeout(() => {
        triggerDialogue();
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [activeSection, mounted, collapsed, triggerDialogue]);

  // Initial wave
  useEffect(() => {
    if (mounted && !collapsed) {
      const timer = setTimeout(() => {
        setCharState("wave");
        setTimeout(() => {
          setCharState("talking");
          setBubbleVisible(true);
          const textLen = dialogues.hero.length;
          setTimeout(() => setCharState("idle"), textLen * 40 + 600);
          setTimeout(() => setBubbleVisible(false), 8000);
        }, 1200);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [mounted, collapsed]);

  const handleCollapse = () => {
    sound.playClick();
    setCollapsed(true);
    sessionStorage.setItem("devbuddy_collapsed", "true");
  };

  const handleExpand = () => {
    sound.playBuddy();
    setCollapsed(false);
    sessionStorage.setItem("devbuddy_collapsed", "false");
    setCharState("wave");
  };

  if (!mounted) return null;

  // Collapsed state — show small accent tab
  if (collapsed) {
    return (
      <button
        onClick={handleExpand}
        className="fixed bottom-6 right-6 z-[900] flex h-11 w-11 items-center justify-center rounded-full border text-xs font-bold transition-all hover:scale-110 cursor-pointer shadow-[0_0_24px_rgba(var(--accent-rgb),0.25)]"
        style={{
          background: "var(--bg-surface)",
          borderColor: "var(--border-glow)",
          color: "var(--accent)",
        }}
        title="Open 3D DevBuddy"
      >
        HP
      </button>
    );
  }

  return (
    <div
      className="fixed bottom-6 right-6 z-[900]"
      style={{ width: isMobile ? 140 : 185, height: isMobile ? 185 : 240 }}
    >
      {/* Close button */}
      <button
        onClick={handleCollapse}
        className="absolute -top-2 -right-2 z-10 flex h-6 w-6 items-center justify-center rounded-full text-xs transition-all hover:scale-110 cursor-pointer"
        style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--border-dim)",
          color: "var(--text-muted)",
        }}
        aria-label="Minimize DevBuddy"
      >
        ×
      </button>

      {/* Speech bubble */}
      <SpeechBubble
        text={customText || dialogues[activeSection] || dialogues.hero}
        visible={bubbleVisible}
        onSelectPrompt={handleSelectPrompt}
      />

      {/* 3D Character */}
      <div
        onClick={handleBuddyClick}
        className="h-full w-full rounded-2xl overflow-hidden cursor-pointer"
        style={{ background: "transparent" }}
        title="Click to interact with DevBuddy"
      >
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0.12, 3.1], fov: 35 }}
          style={{ background: "transparent" }}
          gl={{ alpha: true, antialias: true }}
        >
          <Suspense fallback={null}>
            <CharacterModel state={charState} pointerRef={pointerRef} />
          </Suspense>
        </Canvas>
      </div>
    </div>
  );
}
