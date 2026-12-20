"use client";

import { useEffect, useRef, useState } from "react";
import type { Area } from "./beta";

function InstallSteps() {
  const [android, setAndroid] = useState(() => typeof navigator !== "undefined" && /Android/i.test(navigator.userAgent));
  return <div className="install">
    <h3>Add OutRN to your home screen</h3>
    <div className="device-choice" role="group" aria-label="Choose your phone">
      <button type="button" aria-pressed={!android} onClick={() => setAndroid(false)}>iPhone or iPad</button>
      <button type="button" aria-pressed={android} onClick={() => setAndroid(true)}>Android</button>
    </div>
    {android ? <ol>
      <li>Open the beta link in <strong>Chrome</strong> on your phone.</li>
      <li>Tap <strong>⋮</strong> and choose <strong>Install and create shortcut</strong> or <strong>Add to Home screen</strong>.</li>
      <li>Choose <strong>Install</strong> or <strong>Create shortcut</strong>, then confirm.</li>
    </ol> : <ol>
      <li>Open the beta link in <strong>Safari</strong> on your iPhone or iPad.</li>
      <li>Tap <strong>Share</strong> in the toolbar or page menu. On iPad, tap <strong>View More</strong> if needed.</li>
      <li>Choose <strong>Add to Home Screen</strong>. If you see <strong>Open as Web App</strong>, turn it on. Tap <strong>Add</strong>.</li>
    </ol>}
  </div>;
}

export default function BetaAccess({ area }: { area: Area }) {
  const link = "https://outrn-beta.netlify.app/?area=" + encodeURIComponent(area.id);
  const [copy, setCopy] = useState<"idle" | "copied" | "manual">("idle");
  const title = useRef<HTMLHeadingElement>(null);
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => { title.current?.focus(); }, []);
  useEffect(() => {
    if (copy === "manual") {
      field.current?.focus();
      field.current?.select();
    }
    if (copy === "copied") {
      const timer = window.setTimeout(() => setCopy("idle"), 3500);
      return () => window.clearTimeout(timer);
    }
  }, [copy]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link);
      setCopy("copied");
    } catch {
      setCopy("manual");
      field.current?.select();
    }
  }

  return <>
    <div className="waitlist-copy access-ready">
      <h2 id="waitlist-title" tabIndex={-1} ref={title}>You’re in.</h2>
      <p>Open OutRN to see what’s happening around <strong>{area.name}</strong>. On another device? Copy the link and send it to your phone.</p>
      <div className="access-actions">
        <a className="button" href={link} target="_blank" rel="noopener noreferrer">Open OutRN <span aria-hidden="true">↗</span></a>
        <button type="button" className="button copy-link" onClick={copyLink}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/></svg>
          {copy === "copied" ? "Copied!" : "Copy link"}
        </button>
      </div>
      <div role="status" className="copy-feedback">
        {copy === "copied" && <span className="visually-hidden">Beta link copied.</span>}
        {copy === "manual" && <label>Copy this link manually
          <input type="text" ref={field} readOnly value={link} onFocus={event => event.currentTarget.select()} />
        </label>}
      </div>
    </div>
    <InstallSteps/>
  </>;
}
