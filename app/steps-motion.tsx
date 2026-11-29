"use client";

import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// The page's one scroll scene. While the "three taps" section is pinned, the phone
// acts the taps out in step with the list: a pick, its details, the hand-off to maps.
// Then the phone goes away and the street is what is left.
//
// This component renders nothing and is mounted by steps.tsx only where the scene
// runs (see sceneQuery), so phones and reduced-motion visitors never load it.
// useGSAP reverts every tween and the pin when it unmounts.
export default function StepsMotion({ scope }: { scope: RefObject<HTMLElement | null> }) {
  useGSAP(
    () => {
      const section = scope.current;
      if (!section) return;

      // Everything above this section can change height (the demo grows and shrinks
      // as it is used), which moves the point where the pin has to start.
      const above: Element[] = [];
      for (let el = section.previousElementSibling; el; el = el.previousElementSibling) above.push(el);

      const steps = gsap.utils.toArray<HTMLElement>(".steps-list li");
      const dim = 0.5;
      const activate = (index: number, at: string | number) => {
        steps.forEach((step, i) => timeline.to(step, { opacity: i === index ? 1 : dim, "--on": i === index ? 1 : 0, duration: 0.3 }, at));
      };

      gsap.set(steps.slice(1), { opacity: dim });
      gsap.set(steps[0], { "--on": 1 });
      gsap.set(".scene-sheet", { autoAlpha: 1, yPercent: 104 });
      gsap.set(".scene-map", { autoAlpha: 0 });
      gsap.set(".scene-tap", { autoAlpha: 0, scale: 0.4 });
      gsap.set(".map-route", { strokeDashoffset: 1 });
      gsap.set(".map-pin", { scale: 0, transformOrigin: "50% 50%" });

      const timeline = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=170%",
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Tap 2: pick one. The details come up over the photo.
      timeline
        .to(".scene-tap-pick", { autoAlpha: 1, scale: 1, duration: 0.2 }, 0.45)
        .to(".scene-tap-pick", { autoAlpha: 0, scale: 1.6, duration: 0.25 }, ">")
        .to(".scene-sheet", { yPercent: 0, duration: 0.7 }, "<")
        .addLabel("pick", "<");
      activate(1, "pick");

      // Tap 3: get directions. The maps app takes over and the route draws.
      timeline
        .to(".scene-tap-go", { autoAlpha: 1, scale: 1, duration: 0.2 }, "+=0.55")
        .to(".scene-tap-go", { autoAlpha: 0, scale: 1.6, duration: 0.25 }, ">")
        .to(".scene-map", { autoAlpha: 1, duration: 0.35 }, "<")
        .addLabel("go", "<")
        .to(".map-route", { strokeDashoffset: 0, duration: 0.9, ease: "none" }, ">-0.05")
        .to(".map-pin", { scale: 1, duration: 0.3, ease: "back.out(2)" }, ">-0.1");
      activate(2, "go");

      // And the phone goes away.
      timeline
        .to(".steps-phone", { y: () => section.offsetHeight, rotation: -9, duration: 1, ease: "power2.in" }, "+=0.5")
        .to(".steps-stage figcaption", { autoAlpha: 0, duration: 0.3 }, "<")
        .to(".steps-photo", { scale: 1.05, rotation: 0, duration: 1, ease: "power1.inOut" }, "<")
        .addLabel("out", "<0.45")
        .to(steps, { opacity: 1, "--on": 0, duration: 0.4 }, "out")
        .to({}, { duration: 0.25 });

      let queued = 0;
      const remeasure = new ResizeObserver(() => {
        window.clearTimeout(queued);
        queued = window.setTimeout(() => ScrollTrigger.refresh(), 150);
      });
      above.forEach(el => remeasure.observe(el));
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      return () => {
        window.clearTimeout(queued);
        remeasure.disconnect();
      };
    },
    { scope },
  );

  return null;
}
