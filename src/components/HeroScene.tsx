
"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Environment,
  MeshDistortMaterial,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function MetallicOrb() {
  const orb = useRef<THREE.Mesh>(null);
  const ringOne = useRef<THREE.Mesh>(null);
  const ringTwo = useRef<THREE.Mesh>(null);
  const scrollGroup = useRef<THREE.Group>(null);
  const interactionGroup = useRef<THREE.Group>(null);

  // Scroll animation runs inside the Three.js Canvas component
  useEffect(() => {
    const group = scrollGroup.current;

    if (!group) return;

    const context = gsap.context(() => {
      gsap.to(group.scale, {
        x: 0.58,
        y: 0.58,
        z: 0.58,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      gsap.to(group.position, {
        x: 0.8,
        y: -0.65,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      gsap.to(group.rotation, {
        z: 0.8,
        y: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    // Refresh after ScrollTrigger has registered
    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => context.revert();
  }, []);

  useFrame((state, delta) => {
    if (orb.current) {
      orb.current.rotation.y += delta * 0.18;
      orb.current.rotation.x += delta * 0.08;
    }

    if (ringOne.current) {
      ringOne.current.rotation.x += delta * 0.2;
      ringOne.current.rotation.z += delta * 0.12;
    }

    if (ringTwo.current) {
      ringTwo.current.rotation.y -= delta * 0.16;
      ringTwo.current.rotation.x += delta * 0.08;
    }

    if (interactionGroup.current) {
      const targetX = state.pointer.y * 0.18;
      const targetY = state.pointer.x * 0.25;

      interactionGroup.current.rotation.x = THREE.MathUtils.lerp(
        interactionGroup.current.rotation.x,
        targetX,
        0.04
      );

      interactionGroup.current.rotation.y = THREE.MathUtils.lerp(
        interactionGroup.current.rotation.y,
        targetY,
        0.04
      );
    }
  });

  return (
    <group ref={scrollGroup}>
      <group ref={interactionGroup}>
        <Float speed={1.5} rotationIntensity={0.18} floatIntensity={0.25}>
          <mesh ref={orb}>
            <icosahedronGeometry args={[1.25, 5]} />
            <MeshDistortMaterial
              color="#777b86"
              metalness={0.95}
              roughness={0.19}
              distort={0.12}
              speed={1.5}
              envMapIntensity={1.8}
            />
          </mesh>
        </Float>

        <mesh scale={0.83}>
          <sphereGeometry args={[1, 48, 48]} />
          <meshBasicMaterial
            color="#ff6b35"
            transparent
            opacity={0.055}
          />
        </mesh>

        <mesh ref={ringOne}>
          <torusGeometry args={[1.75, 0.012, 12, 180]} />
          <meshStandardMaterial
            color="#ff6b35"
            emissive="#ff4d1a"
            emissiveIntensity={2}
            metalness={0.8}
          />
        </mesh>

        <mesh ref={ringTwo} rotation={[1.1, 0.4, 0.5]}>
          <torusGeometry args={[2, 0.008, 8, 180]} />
          <meshStandardMaterial
            color="#b9c2d2"
            metalness={1}
            roughness={0.2}
            emissive="#343b50"
            emissiveIntensity={0.7}
          />
        </mesh>

        <mesh position={[0.85, 0.85, 0.7]} scale={0.07}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshBasicMaterial color="#ff8a55" />
        </mesh>
      </group>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.55} />

      <directionalLight
        position={[4, 5, 5]}
        intensity={2.2}
        color="#ffffff"
      />

      <pointLight
        position={[-3, 1, 3]}
        intensity={35}
        color="#ff6b35"
        distance={8}
      />

      <pointLight
        position={[3, -2, -2]}
        intensity={20}
        color="#8da4ff"
        distance={7}
      />

      <MetallicOrb />

      <Sparkles
        count={100}
        scale={6}
        size={2}
        speed={0.25}
        opacity={0.65}
        color="#ff986b"
      />

      <Environment preset="city" />
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="hero-3d-scene">
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
