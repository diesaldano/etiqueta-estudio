"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollMotion() {
  useEffect(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        const hero = document.querySelector<HTMLElement>("[data-motion-hero]");
        const heroCopy = document.querySelector<HTMLElement>("[data-motion-hero-copy]");
        const heroArt = document.querySelector<HTMLElement>("[data-motion-parallax]");
        const mark = document.querySelector<HTMLElement>("[data-motion-mark]");
        const grid = document.querySelector<HTMLElement>("[data-motion-grid]");

        if (hero && heroCopy && heroArt && mark && grid) {
          gsap.fromTo(
            heroCopy,
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: 0.85, ease: "power2.out", delay: 0.12 }
          );
          gsap.fromTo(
            mark,
            { autoAlpha: 0, scale: 0.94, rotate: -3 },
            { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.15, ease: "power3.out", delay: 0.2 }
          );
          gsap.to(mark, {
            y: -12,
            rotate: 1.5,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
            },
          });
          gsap.to(grid, {
            yPercent: 8,
            xPercent: 2,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: 1.1,
            },
          });
          gsap.to(heroArt, {
            y: 34,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: 1.3,
            },
          });
        }

        gsap.utils.toArray<HTMLElement>("[data-motion-section]").forEach((section) => {
          const targets = section.querySelectorAll<HTMLElement>(
            ".section-kicker, .intro-content, .method-heading, .manifesto > p, .contact-body"
          );
          if (targets.length) {
            gsap.fromTo(
              targets,
              { autoAlpha: 0, y: 22 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.75,
                stagger: 0.1,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: section,
                  start: "top 78%",
                  once: true,
                },
              }
            );
          }
        });

        gsap.utils.toArray<HTMLElement>("[data-motion-card]").forEach((card) => {
          gsap.fromTo(
            card,
            { autoAlpha: 0, y: 24 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.65,
              ease: "power2.out",
              scrollTrigger: { trigger: card, start: "top 88%", once: true },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-motion-step]").forEach((step, index) => {
          gsap.fromTo(
            step,
            { autoAlpha: 0, y: 18 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.6,
              delay: index * 0.035,
              ease: "power2.out",
              scrollTrigger: { trigger: step, start: "top 88%", once: true },
            }
          );
        });
      });

      return () => context.revert();
    });

    return () => media.revert();
  }, []);

  return null;
}
