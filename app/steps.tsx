"use client";

import { lazy, Suspense, useRef, useSyncExternalStore } from "react";
import { PhoneTabs } from "./phone-demo";

const image = (name: string) => `${import.meta.env.BASE_URL}public/images/${name}.webp`;

// Where the scroll scene runs: a wide and tall enough window, with motion allowed.
// The same query switches the layout in globals.css, so the page is already laid
// out for the scene before the script that drives it has loaded.
export const sceneQuery = "(min-width:921px) and (min-height:600px) and (prefers-reduced-motion:no-preference) and (scripting:enabled)";

// GSAP is only downloaded where the scene runs, and never with the first paint.
const StepsMotion = lazy(() => import("./steps-motion"));

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(sceneQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};
const matches = () => window.matchMedia(sceneQuery).matches;
const never = () => false;

export default function Steps() {
  const root = useRef<HTMLElement>(null);
  const scene = useSyncExternalStore(subscribe, matches, never);

  return (
    <section className="steps" aria-labelledby="steps-title" ref={root}>
      <div className="wrap steps-layout">
        <figure className="steps-stage">
          <div className="steps-photo">
            <img src={image("street-afternoon")} alt="People crossing a sunlit street toward a café and a gallery" width={1440} height={960} loading="lazy" decoding="async" />
          </div>

          {/* The three taps, acted out as the visitor scrolls. It repeats what the list
              says, so it is hidden from assistive technology and from narrow screens. */}
          <div className="steps-phone" aria-hidden="true">
            <div className="steps-phone-fit">
              <div className="phone">
                <div className="phone-screen">
                  <img className="phone-photo is-current" src={image("phone-jazz")} alt="" width={480} height={960} loading="lazy" decoding="async" />
                  <div className="phone-shade" />
                  <div className="phone-top"><span className="phone-brand">OutRN</span><span>Near you</span></div>
                  <div className="phone-body">
                    <p className="phone-kind"><span>Live music</span><span>$15 at the door</span></p>
                    <p className="phone-title">Jazz in the basement</p>
                    <ul className="phone-facts"><li className="is-go">Go now</li><li>Closes 1:00 AM</li><li>~8 min walk</li></ul>
                  </div>
                  <i className="scene-tap scene-tap-pick" />
                  <PhoneTabs />

                  <div className="scene-sheet">
                    <div className="sheet-head"><p className="sheet-title">Jazz in the basement</p><p className="stamp">Go now</p></div>
                    <dl className="sheet-facts">
                      <div><dt>Hours</dt><dd>Open until 1:00 AM</dd></div>
                      <div><dt>Price</dt><dd>$15 at the door</dd></div>
                      <div><dt>Getting there</dt><dd>About 8 min on foot</dd></div>
                      <div><dt>You’d have</dt><dd>Up to 2 hr there</dd></div>
                    </dl>
                    <p className="scene-cta">Get directions<i className="scene-tap scene-tap-go" /></p>
                  </div>

                  <div className="scene-map">
                    <svg viewBox="0 0 318 682" preserveAspectRatio="xMidYMid slice">
                      <rect width="318" height="682" className="map-ground" />
                      <g className="map-blocks">
                        <rect x="-20" y="-10" width="96" height="120" rx="10" /><rect x="100" y="-10" width="120" height="120" rx="10" /><rect x="244" y="-10" width="100" height="120" rx="10" />
                        <rect x="-20" y="134" width="96" height="150" rx="10" /><rect x="244" y="134" width="100" height="150" rx="10" />
                        <rect x="-20" y="308" width="96" height="120" rx="10" /><rect x="100" y="308" width="120" height="120" rx="10" /><rect x="244" y="308" width="100" height="120" rx="10" />
                        <rect x="-20" y="452" width="96" height="130" rx="10" /><rect x="100" y="452" width="120" height="130" rx="10" /><rect x="244" y="452" width="100" height="130" rx="10" />
                      </g>
                      <rect x="100" y="134" width="120" height="150" rx="10" className="map-park" />
                      <path className="map-route" pathLength={1} d="M88 440 V296 H232 V122" />
                      <circle className="map-you" cx="88" cy="440" r="9" />
                      <g className="map-pin"><circle cx="232" cy="122" r="15" /><circle cx="232" cy="122" r="5.5" className="map-pin-dot" /></g>
                    </svg>
                    <p className="scene-map-top">Your maps app</p>
                    <p className="scene-map-card"><b>About 8 min on foot</b><span>Jazz in the basement</span></p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <figcaption>Example screens for an invented place.</figcaption>
        </figure>

        <div className="steps-copy">
          <h2 id="steps-title">Out the door in three taps.</h2>
          <ol className="steps-list">
            <li><h3>Open OutRN</h3><p>Your picks are already there, fitted to where you are and how long you have.</p></li>
            <li><h3>Pick one</h3><p>Each pick shows the cost, the walk and how long you’d get there.</p></li>
            <li><h3>Get directions</h3><p>OutRN hands you to your maps app, and you can put the phone away.</p></li>
          </ol>
          <p className="steps-aside">Have a budget, or need to be back by a certain time? Add it if you want to. You never have to.</p>
        </div>
      </div>

      {scene && <Suspense fallback={null}><StepsMotion scope={root} /></Suspense>}
    </section>
  );
}
