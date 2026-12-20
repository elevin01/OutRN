"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useForm, ValidationError } from "@formspree/react";
import siteConfig from "../web/site-config.json";
import { areas, findArea, type Area } from "./beta";

const formId = new URL(siteConfig.waitlistEndpoint).pathname.split("/").pop()!;
type AccessComponent = typeof import("./beta-access").default;

// Import the link and instructions only after Formspree accepts a covered signup.
function Receipt({ area, name }: { area?: Area; name: string }) {
  const title = useRef<HTMLHeadingElement>(null);
  const [Access, setAccess] = useState<AccessComponent | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!area) {
      title.current?.focus();
      return;
    }
    let current = true;
    import("./beta-access").then(
      module => { if (current) setAccess(() => module.default); },
      () => { if (current) setFailed(true); }
    );
    return () => { current = false; };
  }, [area, attempt]);

  if (area && Access) return <Access area={area}/>;
  return <div className="waitlist-copy access-ready" role="status">
    <h2 ref={title} id="waitlist-title" tabIndex={-1}>{area ? "You’re in." : "You’re on the list."}</h2>
    {!area ? <p>We’ll email you when OutRN reaches <strong>{name}</strong>.</p>
      : failed ? <>
        <p>We received your signup, but the link didn’t load.</p>
        <button className="text-button" type="button" onClick={() => { setFailed(false); setAttempt(n => n + 1); }}>Load my link again</button>
      </> : <p>Getting your beta link…</p>}
  </div>;
}

export default function WaitlistForm() {
  const [state, handleSubmit] = useForm(formId);
  const [choice, setChoice] = useState("");
  const [custom, setCustom] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [networkError, setNetworkError] = useState("");
  const [sending, setSending] = useState(false);
  const submitLock = useRef(false);
  const busy = state.submitting || sending;
  const elsewhere = choice === "other";
  const name = (elsewhere ? custom : choice).trim();
  const waitlist = elsewhere && !findArea(name);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitLock.current || busy || !name) return;
    if (new FormData(event.currentTarget).get("_gotcha")) return;
    submitLock.current = true;
    setSubmitted(name);
    setSending(true);
    setNetworkError("");
    try { await handleSubmit(event); }
    catch { setNetworkError("That didn’t go through. Your details are still here. Give it another try."); }
    finally { submitLock.current = false; setSending(false); }
  }

  if (state.succeeded && submitted) return <Receipt area={findArea(submitted)} name={submitted}/>;
  return <>
    <div className="waitlist-copy">
      <h2 id="waitlist-title">Is OutRN near you?</h2>
      <p>Choose your area and enter your email. If we’re there, you’ll get your free beta link right here. Otherwise, join the waitlist for your neighborhood.</p>
    </div>
    <div className="signup-panel">
      <form action={siteConfig.waitlistEndpoint} method="POST" onSubmit={submit} aria-busy={busy}>
        <label htmlFor="area">Where do you want to go out?</label>
        <select id="area" name={elsewhere ? "area" : "neighborhood"} value={choice} required disabled={busy}
          onChange={event => setChoice(event.target.value)} aria-describedby={elsewhere ? undefined : "neighborhood-error"}>
          <option value="">Choose your area</option>
          {areas.map(area => <option key={area.id} value={area.name}>{area.name}</option>)}
          <option value="other">Somewhere else</option>
        </select>
        {elsewhere && <>
          <label htmlFor="neighborhood">Your neighborhood or city</label>
          <input id="neighborhood" name="neighborhood" value={custom} onChange={event => setCustom(event.target.value)}
            autoComplete="address-level2" placeholder="e.g. Astoria, Queens" maxLength={120} minLength={2} required pattern=".*\S.*"
            readOnly={busy} aria-invalid={!!state.errors?.getFieldErrors("neighborhood").length} aria-describedby="neighborhood-error"/>
        </>}
        <noscript>
          <p>Enable JavaScript to get the beta link on this page. You can still join the waitlist below.</p>
          <label htmlFor="other-city">If you chose somewhere else, enter your city</label>
          <input id="other-city" name="other_city" maxLength={120}/>
        </noscript>
        <ValidationError id="neighborhood-error" field="neighborhood" prefix="Neighborhood" errors={state.errors} className="form-error"/>
        <label htmlFor="email">Your email</label>
        <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} required readOnly={busy}
          aria-invalid={!!state.errors?.getFieldErrors("email").length} aria-describedby="email-error"/>
        <ValidationError id="email-error" field="email" prefix="Email" errors={state.errors} className="form-error"/>
        <input type="hidden" name="_subject" value={waitlist ? "OutRN area waitlist" : "OutRN beta signup"}/>
        <input type="hidden" name="source" value={waitlist ? "OutRN area waitlist" : "OutRN beta signup"}/>
        <div className="honeypot" aria-hidden="true"><label htmlFor="website">Leave this empty</label><input id="website" name="_gotcha" tabIndex={-1} autoComplete="off"/></div>
        <button className="button" disabled={busy} type="submit">{busy ? "Submitting…" : waitlist ? "Join the waitlist" : "Get my beta link"}</button>
        <div aria-live="polite"><ValidationError errors={state.errors} className="form-error"/>{networkError && <p className="form-error" role="alert">{networkError}</p>}</div>
        <p className="privacy-note">Formspree stores your email and area for OutRN updates. You can unsubscribe anytime.</p>
      </form>
    </div>
  </>;
}
