import { betaUrl } from "./beta";
import WaitlistForm from "./waitlist-form";
import ThemeToggle from "./theme-toggle";
import PhoneDemo from "./phone-demo";
import RightNow from "./right-now";
import Steps from "./steps";
import MotionGate from "./motion-gate";
import BrandWordmark from "./brand-wordmark";

export default function Home() {
  return <main>
    <a href="#main-content" className="skip-link">Skip to content</a>

    <div className="field field-hero">
      <header className="nav wrap">
        <a className="wordmark" href="#" aria-label="OutRN home"><BrandWordmark/></a>
        <div className="nav-actions">
          <ThemeToggle/>
          <a className="button button-small" href={betaUrl}>Open beta</a>
        </div>
      </header>

      <section className="hero wrap" id="main-content">
        <div className="hero-copy">
          <h1 aria-label="Got free time? Try going out Right Now.">
            <span className="line"><span>Got free time?</span></span>
            <span className="line"><span>Try going out</span></span>
            <span className="line"><span>Right Now.</span></span>
          </h1>
          <p className="hero-sub">Find something worth leaving home for. Pick a mood and OutRN shows you what’s nearby, how long it takes to get there and what’s still open when you arrive.</p>
          <div className="hero-actions">
            <a className="button" href={betaUrl}>Try Going Out</a>
            <a className="text-link" href="#try">See how it picks</a>
          </div>
          <p className="hero-note">Free beta in Yonkers, Bronxville, White Plains, Smithtown and the Lower East Side. <a href="#waitlist">Somewhere else?</a></p>
        </div>
        <PhoneDemo/>
      </section>
    </div>

    <RightNow/>

    <Steps/>

    <section className="honest" aria-labelledby="honest-title">
      <div className="wrap honest-layout">
        <div className="honest-copy">
          <h2 id="honest-title">Know before you go.</h2>
          <p>A jazz club can be open until one and still have its last set at ten. OutRN puts the details that matter beside the pick, from published hours to the cover charge when it’s available.</p>
          <p>Tap the bird for an idea, check the source for any last-minute changes, then hit <strong>Go Now</strong> for your map and plan.</p>
        </div>
        <div className="sheet" role="group" aria-label="Example of the details OutRN shows before you go">
          <div className="sheet-head"><p className="sheet-title">Before you go</p><p className="stamp">Ready now</p></div>
          <dl className="sheet-facts">
            <div><dt>Hours</dt><dd>Open until 1:00 AM<small>From the venue’s website</small></dd></div>
            <div><dt>Getting in</dt><dd>Walk in<small>Check for available seats</small></dd></div>
            <div><dt>Price</dt><dd>$15 at the door<small>From the venue’s website</small></dd></div>
            <div><dt>Getting there</dt><dd>~8 min on foot<small>From your starting area</small></dd></div>
            <div><dt>Time there</dt><dd>1 hr 52 min<small>With two hours free</small></dd></div>
          </dl>
          <p className="sheet-foot">Example outing · Jazz in the basement</p>
        </div>
      </div>
    </section>

    <section className="field field-waitlist" id="waitlist" aria-labelledby="waitlist-title">
      <div className="wrap waitlist-layout">
        <div className="waitlist-copy">
          <h2 id="waitlist-title">Want OutRN in your neighborhood?</h2>
          <p>Tell us where you’d like to go out. We’ll email you when the beta reaches your area.</p>
        </div>
        <div className="signup-panel"><WaitlistForm/></div>
      </div>
    </section>

    <footer className="wrap">
      <a className="wordmark" href="#" aria-label="OutRN, back to top"><BrandWordmark/></a>
      <a className="text-link" href={betaUrl}>Open the free beta</a>
      <p>© {new Date().getFullYear()} OutRN</p>
    </footer>

    <MotionGate/>
  </main>;
}
