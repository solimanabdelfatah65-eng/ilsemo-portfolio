import { useEffect } from "react";

import Lenis from "@studio-freight/lenis";

import gsap from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function usePortfolioMotion() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.2
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);

    gsap.ticker.lagSmoothing(0);

    const context = gsap.context(() => {

      gsap.from(".hero-animate", {
        y: 35,
        opacity: 0,
        duration: 1,
        stagger: 0.13,
        ease: "power3.out",
        delay: 0.15
      });

      gsap.utils
        .toArray("[data-reveal]")
        .forEach((element) => {

          gsap.fromTo(
            element,

            {
              y: 28,
              opacity: 0
            },

            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power3.out",

              scrollTrigger: {
                trigger: element,
                start: "top 88%",
                once: true
              }
            }
          );
        });

      gsap.utils
        .toArray("[data-parallax]")
        .forEach((element) => {

          gsap.to(element, {
            yPercent: -12,
            ease: "none",

            scrollTrigger: {
              trigger: element,
              start: "top bottom",
              end: "bottom top",
              scrub: true
            }
          });
        });

    });

    return () => {
      context.revert();

      gsap.ticker.remove(tick);

      lenis.destroy();

      ScrollTrigger.getAll().forEach((trigger) => {
        trigger.kill();
      });
    };

  }, []);
}
