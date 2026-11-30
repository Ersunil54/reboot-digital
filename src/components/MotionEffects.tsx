
"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function MotionEffects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });

    const updateScroll = () => ScrollTrigger.update();

    lenis.on("scroll", updateScroll);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    const context = gsap.context(() => {
      // ABOUT SECTION REVEALS
      gsap.fromTo(
        ".intro-section .section-label",
        { y: 25, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".intro-section",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".intro-section h2",
        { y: 65, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".intro-section h2",
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".intro-section p",
        { y: 30, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".intro-section p",
            start: "top 88%",
            once: true,
          },
        }
      );

      // PORTFOLIO HEADING
      gsap.fromTo(
        ".portfolio-heading",
        { y: 55, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".portfolio-heading",
            start: "top 85%",
            once: true,
          },
        }
      );

      // PORTFOLIO CARDS
      const cards = gsap.utils.toArray<HTMLElement>(
        ".portfolio-card"
      );

      cards.forEach((card, index) => {
        const image = card.querySelector<HTMLElement>(
          ".portfolio-image"
        );

        const imageContent = card.querySelector<HTMLElement>(
          ".portfolio-image img"
        );

        gsap.fromTo(
          card,
          {
            y: 90,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            delay: (index % 2) * 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              once: true,
            },
          }
        );

        if (image) {
          gsap.fromTo(
            image,
            {
              clipPath: "inset(12% 8% 12% 8%)",
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.25,
              ease: "power3.inOut",
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                once: true,
              },
            }
          );
        }

        if (imageContent) {
          // Initial image reveal
          gsap.fromTo(
            imageContent,
            {
              scale: 1.16,
            },
            {
              scale: 1,
              duration: 1.5,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                once: true,
              },
            }
          );

          // Subtle scroll parallax
          gsap.to(imageContent, {
            yPercent: -7,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        }
      });
    });

    const refresh = () => ScrollTrigger.refresh();

    window.addEventListener("load", refresh);

    const refreshTimer = window.setTimeout(refresh, 1000);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("load", refresh);

      context.revert();

      gsap.ticker.remove(tickerCallback);
      lenis.off("scroll", updateScroll);
      lenis.destroy();

      ScrollTrigger.refresh();
    };
  }, []);

  return null;
}
