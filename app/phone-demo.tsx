"use client";

import { useRef, useState } from "react";
import { betaUrl } from "./beta";
import BrandWordmark from "./brand-wordmark";

const image = (name: string) => `${import.meta.env.BASE_URL}public/images/${name}.webp`;

// Example outings from the same 8 PM start. No location or real venue is implied.
const screens = [
  { id: "jazz", kind: "Live music", price: "$15 at the door", title: "Jazz in the basement", closes: "Closes 1:00 AM", walk: 8,
    idea: "Ask when the next set starts before you pay the cover." },
  { id: "dinner", kind: "Late dinner", price: "Plates from $12", title: "Chili noodles at the counter", closes: "Kitchen until 11 PM", walk: 5,
    idea: "Ask for the chili oil on the side so you can pick your heat." },
  { id: "waterfront", kind: "Outdoors", price: "Free", title: "The waterfront path", closes: "Closes 10:00 PM", walk: 10,
    idea: "Got an hour? Turn around at 8:30 to make it back by nine." },
  { id: "gallery", kind: "Gallery", price: "Free", title: "Prints at the corner gallery", closes: "Closes 10:00 PM", walk: 12,
    idea: "Ask about the print drawers. There’s often more to see off the walls." },
];

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

// The app's tab bar. The steps scene shows the same phone, so it is shared.
export function PhoneTabs() {
  return (
    <div className="phone-tabs" aria-hidden="true">
      <span className="is-current"><svg viewBox="0 0 24 24" {...stroke}><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" /></svg>Now</span>
      <span><svg viewBox="0 0 24 24" {...stroke}><path d="M6 4h12v17l-6-4.5L6 21Z" /></svg>Saved</span>
      <span><svg viewBox="0 0 24 24" {...stroke}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.5-6.5 8-6.5s8 2.5 8 6.5" /></svg>You</span>
    </div>
  );
}

export function PhoneTop() {
  return (
    <div className="phone-top" aria-hidden="true">
      <BrandWordmark />
      <span>Near you</span>
    </div>
  );
}

// Only the steps scene uses the animated route and pin classes (page-motion.tsx).
export function ExampleMap({ preview = false }: { preview?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox={preview ? "0 72 318 440" : "0 0 318 682"} preserveAspectRatio="xMidYMid slice">
      <rect width="318" height="682" className="map-ground" />
      <g className="map-blocks">
        <rect x="-20" y="-10" width="96" height="120" rx="10" /><rect x="100" y="-10" width="120" height="120" rx="10" /><rect x="244" y="-10" width="100" height="120" rx="10" />
        <rect x="-20" y="134" width="96" height="150" rx="10" /><rect x="244" y="134" width="100" height="150" rx="10" />
        <rect x="-20" y="308" width="96" height="120" rx="10" /><rect x="100" y="308" width="120" height="120" rx="10" /><rect x="244" y="308" width="100" height="120" rx="10" />
        <rect x="-20" y="452" width="96" height="130" rx="10" /><rect x="100" y="452" width="120" height="130" rx="10" /><rect x="244" y="452" width="100" height="130" rx="10" />
      </g>
      <rect x="100" y="134" width="120" height="150" rx="10" className="map-park" />
      <path className={preview ? "preview-route" : "map-route"} pathLength={1} d="M88 440 V296 H232 V122" />
      <circle className="map-you" cx="88" cy="440" r="9" />
      <g className={preview ? "preview-pin" : "map-pin"}><circle cx="232" cy="122" r="15" /><circle cx="232" cy="122" r="5.5" className="map-pin-dot" /></g>
    </svg>
  );
}

export default function PhoneDemo() {
  const [index, setIndex] = useState(0);
  const [saved, setSaved] = useState<string[]>([]);
  const [panel, setPanel] = useState<"idea" | "maps" | "plan" | null>(null);
  const goButton = useRef<HTMLButtonElement>(null);
  const current = screens[index];
  const isSaved = saved.includes(current.id);

  function back() {
    setPanel(null);
    requestAnimationFrame(() => goButton.current?.focus({ preventScroll: true }));
  }

  return (
    <figure className="phone-figure">
      <div className="phone" role="group" aria-label="Example of a pick in the OutRN app"
        onKeyDown={event => {
          if (event.key === "Escape") {
            if (panel === "plan") back();
            else setPanel(null);
          }
        }}>
        <div className="phone-screen">
          {screens.map((screen, i) => (
            <img key={screen.id} className={i === index ? "phone-photo is-current" : "phone-photo"} src={image(`phone-${screen.id}`)} alt="" width={480} height={960}
              loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "low"} decoding="async" />
          ))}
          <div className="phone-shade" aria-hidden="true" />
          {panel === "plan" ? (
            <div className="phone-plan">
              <ExampleMap preview />
              <button type="button" className="plan-back" autoFocus onClick={back}>← Back</button>
              <div className="plan-details">
                <p className="plan-caption">Your outing · Example</p>
                <p className="phone-title">{current.title}</p>
                <p>{current.price} · {current.closes}</p>
                <dl>
                  <div><dt>Leave</dt><dd>8:00 PM</dd></div>
                  <div><dt>Walk</dt><dd>~{current.walk} min</dd></div>
                  <div><dt>Arrive</dt><dd>8:{String(current.walk).padStart(2, "0")} PM</dd></div>
                </dl>
                <p>{current.idea}</p>
                <a className="phone-go" href={betaUrl}>Open OutRN for local picks</a>
              </div>
            </div>
          ) : (
            <>
              <PhoneTop />
              <div className="phone-body">
                <div className="phone-pick" aria-live="polite" aria-atomic="true">
                  <p className="phone-kind"><span>{current.kind}</span><span>Ready now</span></p>
                  <p className="phone-title">{current.title}</p>
                  <ul className="phone-facts">
                    <li>{current.closes}</li>
                    <li>~{current.walk} min walk</li>
                  </ul>
                </div>
                <button ref={goButton} type="button" className="phone-go" onClick={() => setPanel("plan")}>Go Now</button>
              </div>
              <div className="phone-rail">
                <button type="button" className="phone-bird" aria-expanded={panel === "idea"} onClick={() => setPanel(panel === "idea" ? null : "idea")}>
                  <BrandWordmark birdOnly />
                  Idea
                </button>
                <button type="button" aria-pressed={isSaved} onClick={() => setSaved(list => isSaved ? list.filter(id => id !== current.id) : [...list, current.id])}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke} fill={isSaved ? "currentColor" : "none"}><path d="M6 4h12v17l-6-4.5L6 21Z" /></svg>
                  {isSaved ? "Saved" : "Save"}
                </button>
                <button type="button" aria-expanded={panel === "maps"} onClick={() => setPanel(panel === "maps" ? null : "maps")}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}><path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5Z" /></svg>
                  Maps
                </button>
                <button type="button" onClick={() => { setIndex(n => (n + 1) % screens.length); setPanel(null); }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
                  Next
                </button>
              </div>
              {panel === "idea" && <p className="phone-note" role="status">{current.idea}</p>}
              {panel === "maps" && <p className="phone-note" role="status">In OutRN, Maps opens directions. Try Go Now to preview this outing.</p>}
              <PhoneTabs />
            </>
          )}
        </div>
      </div>
      <figcaption>Example picks with illustrative photos. Tap Next, ask the bird for an idea or try Go Now.</figcaption>
    </figure>
  );
}
