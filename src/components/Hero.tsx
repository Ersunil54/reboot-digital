
"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function Hero() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      tl.from(".hero-eyebrow", {
        y: 20,
        opacity: 0,
        duration: 0.7,
      })
        .from(
          ".hero-title span",
          {
            y: 90,
            opacity: 0,
            stagger: 0.14,
            duration: 1,
          },
          "-=0.35"
        )
        .from(
          ".hero-description, .hero-actions",
          {
            y: 25,
            opacity: 0,
            stagger: 0.2,
            duration: 0.8,
          },
          "-=0.45"
        )
        .from(
          ".hero-visual",
          {
            scale: 0.7,
            opacity: 0,
            duration: 1.2,
          },
          "-=0.9"
        );

      gsap.to(".floating-label", {
        y: -10,
        duration: 2.5,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.5,
      });
    },
    { scope: container }
  );

  return (
    <section ref={container} className="hero-section">
      <div className="hero-grid"></div>

      <div className="hero-content">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span className="status-dot"></span>
            CREATIVE DIGITAL AGENCY
          </div>

          <h1 className="hero-title">
            <span>We Build.</span>
            <span>
              We <em>Grow.</em>
            </span>
            <span>We Transform.</span>
          </h1>

          <p className="hero-description">
            We create powerful digital experiences through innovative
            web development, creative technology and performance-driven
            digital marketing.
          </p>

          <div className="hero-actions">
            <Link href="/contact" className="primary-button">
              Start a Project <ArrowUpRight size={18} />
            </Link>

            <Link href="/portfolio" className="secondary-button">
              Explore Our Work
            </Link>
          </div>


        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="orb-glow"></div>

       

          <div className="floating-label label-top">
            <span className="label-dot"></span>
            DIGITAL INNOVATION
          </div>

          <div className="floating-label label-bottom">
            <span>01 / 03</span>
            BUILDING THE FUTURE
          </div>
        </div>
      </div>


    </section>
  );
}
