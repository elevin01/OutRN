"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { motionQuery, sceneNarrowQuery, sceneWideQuery } from "./motion-queries";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
// Phone browsers resize the window as their toolbars slide away. Re-measuring on
// every one of those would make scroll positions jump.
ScrollTrigger.config({ ignoreMobileResize: true });

// The phone acting out the three taps: the pick, its details, the hand-off to maps,
// and then the phone going away. Built once, played two ways (see below).
// `dim` is how far the steps that are not being acted out are faded, and `drop` is
// how far the phone has to fall to leave its frame.
function tapsTimeline({ dim, drop }: { dim: number; drop: () => number }) {
  const steps = gsap.utils.toArray<HTMLElement>(".steps-list li");
  const timeline = gsap.timeline({ paused: true, defaults: { ease: "power2.out" } });
  const activate = (index: number, at: string) => {
    steps.forEach((step, i) => timeline.to(step, { opacity: i === index ? 1 : dim, "--on": i === index ? 1 : 0, duration: 0.3 }, at));
  };

  gsap.set(steps.slice(1), { opacity: dim });
  gsap.set(steps[0], { "--on": 1 });
  gsap.set(".scene-sheet", { autoAlpha: 1, yPercent: 104 });
  gsap.set(".scene-map", { autoAlpha: 0 });
  gsap.set(".scene-tap", { autoAlpha: 0, scale: 0.4 });
  gsap.set(".map-route", { strokeDashoffset: 1 });
  gsap.set(".map-pin", { scale: 0, transformOrigin: "50% 50%" });

  // Tap 2: pick one. The details come up over the photo.
  timeline
    .addLabel("start", 0)
    .to(".scene-tap-pick", { autoAlpha: 1, scale: 1, duration: 0.2 }, 0.45)
    .to(".scene-tap-pick", { autoAlpha: 0, scale: 1.6, duration: 0.25 }, ">")
    .to(".scene-sheet", { yPercent: 0, duration: 0.7 }, "<")
    .addLabel("pick", "<");
  activate(1, "pick");
  timeline.addLabel("picked", ">");

  // Tap 3: get directions. The maps app takes over and the route draws.
  timeline
    .to(".scene-tap-go", { autoAlpha: 1, scale: 1, duration: 0.2 }, "+=0.55")
    .to(".scene-tap-go", { autoAlpha: 0, scale: 1.6, duration: 0.25 }, ">")
    .to(".scene-map", { autoAlpha: 1, duration: 0.35 }, "<")
    .addLabel("go", "<")
    .to(".map-route", { strokeDashoffset: 0, duration: 0.9, ease: "none" }, ">-0.05")
    .to(".map-pin", { scale: 1, duration: 0.3, ease: "back.out(2)" }, ">-0.1");
  activate(2, "go");
  timeline.addLabel("routed", ">");

  // And the phone goes away.
  timeline
    .to(".steps-phone", { y: drop, rotation: -9, duration: 1, ease: "power2.in" }, "+=0.5")
    .to(".steps-stage figcaption", { autoAlpha: 0, duration: 0.3 }, "<")
    .to(".steps-photo", { scale: 1.05, rotation: 0, duration: 1, ease: "power1.inOut" }, "<")
    .addLabel("out", "<0.45")
    .to(steps, { opacity: 1, "--on": 0, duration: 0.4 }, "out")
    .addLabel("end") // with no position a label sits at the very end, after the phone has gone
    .to({}, { duration: 0.25 });

  return timeline;
}

// All of the page's scripted motion. This component renders nothing and is mounted by
// motion-gate.tsx only when motion is allowed. Each block below sits in a media query,
// so it exists only where it should run, and useGSAP reverts everything on unmount.
export default function PageMotion() {
  useGSAP(() => {
    const main = document.querySelector("main");
    if (!main) return;
    const section = main.querySelector<HTMLElement>(".steps");
    const stage = main.querySelector<HTMLElement>(".steps-stage");
    const media = gsap.matchMedia(main);

    // Wide windows: the section pins and scrolling scrubs through the taps.
    media.add(sceneWideQuery, () => {
      if (!section) return;
      ScrollTrigger.create({
        animation: tapsTimeline({ dim: 0.5, drop: () => section.offsetHeight }),
        trigger: section,
        start: "top top",
        end: "+=170%",
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      });
    });

    // Phones: nothing is pinned. The phone sticks to the top of the window (CSS) and
    // each step plays its beat as it scrolls up into view, and rewinds on the way back.
    media.add(sceneNarrowQuery, () => {
      if (!stage) return;
      const timeline = tapsTimeline({ dim: 1, drop: () => stage.offsetHeight });
      const steps = gsap.utils.toArray<HTMLElement>(".steps-list li");
      const play = (label: string) => timeline.tweenTo(label, { duration: 0.9, ease: "power2.out", overwrite: true });
      const beat = (trigger: Element | string, enter: string, back: string, start = "top 82%") =>
        ScrollTrigger.create({ trigger, start, onEnter: () => play(enter), onLeaveBack: () => play(back) });
      beat(steps[1], "picked", "start");
      beat(steps[2], "routed", "picked");
      beat(".steps-aside", "end", "routed", "top 90%");
    });

    media.add(motionQuery, () => {
      // Go now: each detail gets its source attached in turn, and then the
      // verdict is stamped. Scrubbed, so it follows the sheet into view.
      gsap
        .timeline({ scrollTrigger: { trigger: ".honest .sheet", start: "top 80%", end: "top 38%", scrub: 0.4 } })
        .from(".honest .sheet-facts small", { autoAlpha: 0, x: -12, duration: 0.5, stagger: 0.32, ease: "power2.out" })
        .from(".honest .sheet-head .stamp", { autoAlpha: 0, scale: 1.6, rotation: -10, duration: 0.5, ease: "back.out(2.2)" }, ">-0.15");

      // Waitlist: the closing headline rises line by line, the way the opening one does.
      // The split is undone once it has played, so nothing is left wrapped or clipped.
      const split = SplitText.create(".waitlist-copy h2", {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: self =>
          gsap.from(self.lines, {
            yPercent: 108,
            duration: 0.9,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: ".waitlist-copy", start: "top 82%", once: true },
            onComplete: () => { self.kill(); self.revert(); },
          }),
      });

      // Everything above the scenes can change height (the demo grows and shrinks as
      // it is used), which moves the points the triggers were measured from.
      let queued = 0;
      const remeasure = new ResizeObserver(() => {
        window.clearTimeout(queued);
        queued = window.setTimeout(() => ScrollTrigger.refresh(), 150);
      });
      main.querySelectorAll(".field-hero, .try").forEach(el => remeasure.observe(el));
      // A direct #waitlist visit can land before the pinned scene adds its height.
      // Re-align once after layout, unless the visitor has already moved on.
      const signup = main.querySelector<HTMLElement>("#waitlist");
      const atSignup = location.hash === "#waitlist";
      let mounted = true;
      document.fonts?.ready.then(() => {
        if (!mounted) return;
        ScrollTrigger.refresh();
        if (atSignup && location.hash === "#waitlist" &&
            (document.activeElement === document.body || document.activeElement === signup)) {
          signup?.scrollIntoView({ block: "start", behavior: "instant" });
        }
      });

      return () => {
        mounted = false;
        window.clearTimeout(queued);
        remeasure.disconnect();
        split.kill();
        split.revert();
      };
    });
  });

  return null;
}
