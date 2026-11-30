
"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Float,
  MeshDistortMaterial,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Orb() {
  const group = useRef<THREE.Group>(null);
  const sphere = useRef<THREE.Mesh>(null);
  const ringOne = useRef<THREE.Mesh>(null);
  const ringTwo = useRef<THREE.Mesh>(null);

  const { camera } = useThree();

  useEffect(() => {
    const target = group.current;
    if (!target) return;

    const media = gsap.matchMedia();

    // Initial Hero position
    gsap.set(target.position, {
      x: 2,
      y: 0.1,
      z: 0,
    });

    gsap.set(target.scale, {
      x: 0.9,
      y: 0.9,
      z: 0.9,
    });

    gsap.set(camera.position, {
      x: 0,
      y: 0,
      z: 6.5,
    });

    // DESKTOP ANIMATIONS
    media.add("(min-width: 769px)", () => {
      // ABOUT SECTION
      const aboutTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".intro-section",
          start: "top top",
          end: "+=1400",
          pin: true,
          pinSpacing: true,
          scrub: 1.2,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      aboutTimeline
        .to(
          target.position,
          {
            x: -1.7,
            y: 0.15,
            duration: 1,
            ease: "none",
          },
          0
        )
        .to(
          target.scale,
          {
            x: 0.58,
            y: 0.58,
            z: 0.58,
            duration: 1,
            ease: "none",
          },
          0
        )
        .to(
          camera.position,
          {
            x: -0.25,
            z: 5.4,
            duration: 1,
            ease: "none",
          },
          0
        )
        .to(
          target.rotation,
          {
            x: 0.5,
            y: Math.PI * 1.5,
            z: 0.7,
            duration: 2,
            ease: "none",
          },
          0
        )
        .to(
          target.position,
          {
            x: 1.7,
            y: 0.2,
            duration: 1,
            ease: "none",
          },
          1
        )
        .to(
          target.scale,
          {
            x: 0.72,
            y: 0.72,
            z: 0.72,
            duration: 1,
            ease: "none",
          },
          1
        )
        .to(
          camera.position,
          {
            x: 0,
            z: 6.5,
            duration: 1,
            ease: "none",
          },
          1
        );

      // PORTFOLIO SECTION
      const portfolioTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".portfolio-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
          invalidateOnRefresh: true,
        },
      });

      portfolioTimeline
        .to(
          target.position,
          {
            x: -1.8,
            y: 0.25,
            duration: 1,
            ease: "none",
          },
          0
        )
        .to(
          target.scale,
          {
            x: 0.62,
            y: 0.62,
            z: 0.62,
            duration: 1,
            ease: "none",
          },
          0
        )
        .to(
          camera.position,
          {
            x: -0.15,
            z: 4.9,
            duration: 1,
            ease: "none",
          },
          0
        )
        .to(
          target.position,
          {
            x: 1.7,
            y: -0.2,
            duration: 1,
            ease: "none",
          },
          0.55
        )
        .to(
          target.scale,
          {
            x: 0.48,
            y: 0.48,
            z: 0.48,
            duration: 1,
            ease: "none",
          },
          0.55
        )
        .to(
          camera.position,
          {
            x: 0.2,
            z: 4.5,
            duration: 1,
            ease: "none",
          },
          0.55
        );

      // SERVICES SECTION
      const servicesTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".services-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
          invalidateOnRefresh: true,
        },
      });

      servicesTimeline
        .to(
          target.position,
          {
            x: 0,
            y: 0.35,
            duration: 1,
            ease: "none",
          },
          0
        )
        .to(
          target.scale,
          {
            x: 0.55,
            y: 0.55,
            z: 0.55,
            duration: 1,
            ease: "none",
          },
          0
        )
        .to(
          camera.position,
          {
            x: 0,
            z: 5.2,
            duration: 1,
            ease: "none",
          },
          0
        );

      // FAQ SECTION
      const faqTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".faq-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
          invalidateOnRefresh: true,
        },
      });

      faqTimeline
        .to(
          target.position,
          {
            x: 1.6,
            y: 0,
            duration: 1,
            ease: "none",
          },
          0
        )
        .to(
          target.scale,
          {
            x: 0.65,
            y: 0.65,
            z: 0.65,
            duration: 1,
            ease: "none",
          },
          0
        )
        .to(
          camera.position,
          {
            x: 0.15,
            z: 6,
            duration: 1,
            ease: "none",
          },
          0
        );

      return () => {
        aboutTimeline.scrollTrigger?.kill();
        portfolioTimeline.scrollTrigger?.kill();
        servicesTimeline.scrollTrigger?.kill();
        faqTimeline.scrollTrigger?.kill();

        aboutTimeline.kill();
        portfolioTimeline.kill();
        servicesTimeline.kill();
        faqTimeline.kill();
      };
    });

    // MOBILE POSITION
    media.add("(max-width: 768px)", () => {
      gsap.set(target.position, {
        x: 0,
        y: 0,
        z: 0,
      });

      gsap.set(target.scale, {
        x: 0.45,
        y: 0.45,
        z: 0.45,
      });

      gsap.set(camera.position, {
        x: 0,
        y: 0,
        z: 6.5,
      });
    });

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    return () => {
      window.clearTimeout(refreshTimer);
      media.revert();
    };
  }, [camera]);

  // Continuous 3D rotation
  useFrame((state, delta) => {
    if (sphere.current) {
      sphere.current.rotation.y += delta * 0.14;
      sphere.current.rotation.x += delta * 0.06;
    }

    if (ringOne.current) {
      ringOne.current.rotation.x += delta * 0.18;
      ringOne.current.rotation.z += delta * 0.1;
    }

    if (ringTwo.current) {
      ringTwo.current.rotation.y -= delta * 0.12;
    }
  });

  return (
    <group ref={group}>
      <Float
        speed={1.2}
        rotationIntensity={0.12}
        floatIntensity={0.18}
      >
        <mesh ref={sphere}>
          <icosahedronGeometry args={[1.25, 5]} />

          <MeshDistortMaterial
            color="#858995"
            metalness={0.95}
            roughness={0.18}
            distort={0.1}
            speed={1.2}
            envMapIntensity={1.8}
          />
        </mesh>
      </Float>

      <mesh scale={0.82}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshBasicMaterial
          color="#ff6b35"
          transparent
          opacity={0.06}
        />
      </mesh>

      <mesh ref={ringOne}>
        <torusGeometry args={[1.75, 0.013, 12, 180]} />
        <meshStandardMaterial
          color="#ff6b35"
          emissive="#ff4d1a"
          emissiveIntensity={2}
          metalness={0.8}
        />
      </mesh>

      <mesh ref={ringTwo} rotation={[1.1, 0.4, 0.5]}>
        <torusGeometry args={[2, 0.009, 8, 180]} />
        <meshStandardMaterial
          color="#b9c2d2"
          metalness={1}
          roughness={0.2}
          emissive="#343b50"
          emissiveIntensity={0.7}
        />
      </mesh>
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

      <Orb />

      <Sparkles
        count={100}
        scale={7}
        size={2}
        speed={0.25}
        opacity={0.6}
        color="#ff986b"
      />

      <Environment preset="city" />
    </>
  );
}

export default function CinematicScene() {
  return (
    <div className="cinematic-scene" aria-hidden="true">
      <Canvas
        camera={{
          position: [0, 0, 6.5],
          fov: 42,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
        }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
