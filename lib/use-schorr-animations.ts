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

    document.documentElement.classList.add("js-reveal-ready");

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
        const rise = isMobile ? 28 : 42;
        const easeLuxury = "power3.out";

        const reveal = (
          targets: gsap.DOMTarget,
          options: {
            y?: number;
            duration?: number;
            stagger?: number;
            start?: string;
            delay?: number;
            trigger?: Element | string;
          } = {},
        ): void => {
          const elements = gsap.utils.toArray<HTMLElement>(targets);
          if (!elements.length) {
            return;
          }

          gsap.fromTo(
            elements,
            {
              opacity: 0,
              y: options.y ?? rise,
            },
            {
              opacity: 1,
              y: 0,
              duration: options.duration ?? 1.2,
              ease: easeLuxury,
              stagger: options.stagger ?? 0,
              delay: options.delay ?? 0,
              scrollTrigger: {
                trigger: options.trigger ?? elements[0],
                start: options.start ?? "top 88%",
                toggleActions: "play none none none",
              },
            },
          );
        };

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
          [
            ".hero-meta",
            "#heroLine1",
            "#heroLine2",
            ".hero-sub",
            ".hero-actions",
          ],
          {
            opacity: 0,
            y: isMobile ? 28 : 40,
            duration: 1.2,
            stagger: 0.1,
            ease: easeLuxury,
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

        reveal(".services-label", {
          y: isMobile ? 20 : 32,
          duration: 1.15,
        });

        gsap.utils.toArray<HTMLElement>(".service-row").forEach((row, i) => {
          gsap.fromTo(
            row,
            { opacity: 0, y: rise },
            {
              opacity: 1,
              y: 0,
              duration: 1.15,
              ease: easeLuxury,
              delay: Math.min(i * 0.06, 0.24),
              scrollTrigger: {
                trigger: row,
                start: "top 90%",
                toggleActions: "play none none none",
              },
            },
          );
        });

        reveal(".showcase-intro .eyebrow, .showcase-intro h2, .showcase-intro .showcase-sub", {
          stagger: 0.12,
          trigger: ".showcase-intro",
          start: "top 85%",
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

        reveal(".testimonial-heading .eyebrow, .testimonial-heading h2", {
          stagger: 0.12,
          trigger: ".testimonials",
          start: "top 82%",
        });

        reveal(".google-reviews", {
          y: isMobile ? 32 : 48,
          duration: 1.35,
          trigger: ".google-reviews",
          start: "top 90%",
          delay: 0.12,
        });

        reveal(".conv-copy .eyebrow, .conv-copy h2, .conv-copy p, .conv-label", {
          stagger: 0.1,
          trigger: ".conv-copy",
          start: "top 85%",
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

        gsap.fromTo(
          ".about-photo",
          { scale: 1.12, opacity: 0.35 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".about-media",
              start: "top 80%",
              toggleActions: "play none none none",
            },
          },
        );

        reveal(
          ".about-copy .eyebrow, .about-title, .about-intro, .about-body, .about-quote, .about-signoff",
          {
            stagger: 0.09,
            trigger: ".about-copy",
            start: "top 82%",
            duration: 1.2,
          },
        );

        reveal(".contact > .wrap > h2", {
          y: isMobile ? 24 : 36,
          duration: 1.25,
        });

        gsap.utils.toArray<HTMLElement>(".contact-row").forEach((row, i) => {
          gsap.fromTo(
            row,
            { opacity: 0, y: isMobile ? 20 : 28 },
            {
              opacity: 1,
              y: 0,
              duration: 1.05,
              ease: easeLuxury,
              delay: Math.min(i * 0.05, 0.2),
              scrollTrigger: {
                trigger: row,
                start: "top 92%",
                toggleActions: "play none none none",
              },
            },
          );
        });

        reveal(".contact-map-header", {
          trigger: ".contact-map",
          start: "top 90%",
        });

        gsap.fromTo(
          ".contact-map-frame",
          { opacity: 0, y: rise, clipPath: "inset(8% 0% 0% 0%)" },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            ease: easeLuxury,
            scrollTrigger: {
              trigger: ".contact-map-frame",
              start: "top 90%",
              toggleActions: "play none none none",
            },
          },
        );

        reveal(".cta h2, .cta p, .cta .btn-solid", {
          stagger: 0.12,
          trigger: ".cta",
          start: "top 80%",
          duration: 1.25,
        });

        reveal(".footer-logo, .footer-links, .footer-bottom", {
          stagger: 0.12,
          trigger: "footer",
          start: "top 90%",
          duration: 1.15,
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
      document.documentElement.classList.remove("js-reveal-ready");
      mm.revert();
    };
  }, []);
};
