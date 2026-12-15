import { useRef } from "react";

import { gsap } from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function useHeroScroll() {
  const heroRef = useRef(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(
        "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
        () => {
          const hero = heroRef.current;

          const header = document.querySelector(".header");

          const content = hero.querySelector(".hero-content");

          const visual = hero.querySelector(".hero-visual");

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: hero,

              start: () =>
                `top top+=${header?.offsetHeight ?? 0}`,

              end: "+=80%",

              scrub: 1,

              pin: true,

              invalidateOnRefresh: true,
            },
          });

          // Animation 1 - Move text away

          timeline.to(content, {
            x: -150,
            opacity: 0,
            duration: 0.4,
            ease: "none",
          });

          // Animation 2 - Move hamper to centre

          timeline.to(
            visual,
            {
              x: () => {
                const container = visual.parentElement;

                return (
                  container.clientWidth / 2 -
                  visual.offsetLeft -
                  visual.offsetWidth / 2
                );
              },

              scale: 0.85,
              rotation: -6,
              duration: 0.6,
              ease: "none",
            },
            0.2
          );

          // Animation 3 - Fade the hamper away

          timeline.to(visual, {
            scale: 0.65,
            opacity: 0,
            y: -60,
            duration: 0.3,
            ease: "none",
          });
        }
      );

      return () => media.revert();
    },

    { scope: heroRef }
  );

  return heroRef;
}

export default useHeroScroll;