"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MOBILE_MQ = "(max-width: 640px)";

export const useSchorrAnimations = (): void => {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add(
      {
        isMobile: MOBILE_MQ,
        isDesktop: `(min-width: 641px)`,
      },
      (context) => {
        const { isMobile } = context.conditions as {
          isMobile: boolean;
          isDesktop: boolean;
        };

        const mediaCleanups: Array<() => void> = [];

        const nav = document.getElementById("nav");
        if (nav) {
          ScrollTrigger.create({
            start: 40,
            end: 99999,
            onUpdate: (self) => {
              nav.classList.toggle("solid", self.scroll() > 40);
            },
          });
        }

        const heroShift = isMobile ? "2vw" : "5vw";

        gsap.fromTo(
          ".hero-video",
          { scale: 1.14 },
          {
            scale: 1.05,
            duration: 2.4,
            ease: "power2.out",
          },
        );

        gsap.from(
          [".hero-meta", "#heroLine1", "#heroLine2", ".hero-sub", ".hero-actions"],
          {
            opacity: 0,
            y: isMobile ? 28 : 40,
            duration: 1.1,
            stagger: 0.1,
            ease: "power3.out",
            delay: 0.15,
          },
        );

        gsap.to("#heroLine1", {
          x: `-${heroShift}`,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to("#heroLine2", {
          x: heroShift,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.fromTo(
          "#heroMedia",
          { scale: 1 },
          {
            scale: isMobile ? 1.08 : 1.14,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          },
        );

        gsap.fromTo(
          ".hero-content",
          { opacity: 1 },
          {
            opacity: 0,
            y: isMobile ? -24 : -40,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero",
              start: "20% top",
              end: "bottom top",
              scrub: true,
            },
          },
        );

        gsap.utils.toArray<HTMLElement>(".service-row").forEach((row) => {
          gsap.from(row, {
            opacity: 0,
            y: isMobile ? 24 : 36,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: row, start: "top 90%" },
          });
        });

        const track = document.getElementById("showcaseTrack");
        const pin = document.querySelector<HTMLElement>(".showcase-pin");
        if (track && pin) {
          const getDistance = (): number =>
            Math.max(0, track.scrollWidth - pin.clientWidth);

          gsap.to(track, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: pin,
              start: "top top",
              end: () => `+=${getDistance()}`,
              scrub: true,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          const refreshShowcase = (): void => {
            ScrollTrigger.refresh();
          };

          const mediaEls = Array.from(
            track.querySelectorAll<HTMLElement>("img, video"),
          );
          mediaEls.forEach((media) => {
            media.addEventListener("load", refreshShowcase);
            media.addEventListener("loadeddata", refreshShowcase);
          });

          mediaCleanups.push(() => {
            mediaEls.forEach((media) => {
              media.removeEventListener("load", refreshShowcase);
              media.removeEventListener("loadeddata", refreshShowcase);
            });
          });
        }

        const quotes = gsap.utils.toArray<HTMLElement>(".quote-item");
        ScrollTrigger.create({
          trigger: "#testimonialPin",
          start: "top top",
          end: isMobile ? "+=160%" : "+=200%",
          pin: true,
          scrub: true,
          onUpdate: (self) => {
            const idx = Math.min(
              quotes.length - 1,
              Math.floor(self.progress * quotes.length),
            );
            quotes.forEach((q, i) => q.classList.toggle("active", i === idx));
          },
        });

        gsap.utils.toArray<SVGCircleElement>(".ring").forEach((ring, i) => {
          gsap.fromTo(
            ring,
            { scale: 0.6, opacity: 0.9, transformOrigin: "300px 300px" },
            {
              scale: 1,
              opacity: 0,
              duration: 3.2,
              ease: "power1.out",
              repeat: -1,
              delay: i * 0.6,
            },
          );
        });

        gsap.utils.toArray<HTMLElement>(".contact-row").forEach((row) => {
          gsap.from(row, {
            opacity: 0,
            y: 24,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: row, start: "top 92%" },
          });
        });

        gsap.utils
          .toArray<HTMLElement>(".cta h2, .cta p, .footer-logo")
          .forEach((el) => {
            gsap.from(el, {
              opacity: 0,
              y: 30,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 92%" },
            });
          });

        return () => {
          mediaCleanups.forEach((cleanup) => cleanup());
        };
      },
    );

    const onResize = (): void => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      mm.revert();
    };
  }, []);
};
