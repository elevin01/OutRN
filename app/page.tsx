import WaitlistForm from "./waitlist-form";
import ThemeToggle from "./theme-toggle";
import PhoneDemo from "./phone-demo";
import RightNow from "./right-now";
import Steps from "./steps";
import MotionGate from "./motion-gate";

function Wordmark() {
  return <><span className="brand-out">out</span><span className="brand-rn">RN</span></>;
}

export default function Home() {
  return <main>
    <a href="#main-content" className="skip-link">Skip to content</a>

    <div className="field field-hero">
      <header className="nav wrap">
        <a className="wordmark" href="#" aria-label="OutRN home"><Wordmark/></a>
        <div className="nav-actions">
          <ThemeToggle/>
          <a className="button button-small" href="#waitlist">Join the waitlist</a>
        </div>
      </header>

      <section className="hero wrap" id="main-content">
        <div className="hero-copy">
          <h1 aria-label="Got free time? Try going out Right Now.">
            <span className="line"><span>Got free time?</span></span>
            <span className="line"><span>Try going out</span></span>
            <span className="line"><span>Right Now.</span></span>
          </h1>
          <p className="hero-sub">OutRN is an app that finds at least three things worth doing near you, each one checked against the time you have.</p>
          <div className="hero-actions">
            <a className="button" href="#waitlist">Join the waitlist</a>
            <a className="text-link" href="#try">See how it picks</a>
          </div>
          <p className="hero-note">Free to use. Launching one neighborhood at a time.</p>
        </div>
        <PhoneDemo/>
      </section>
    </div>

    <RightNow/>

    <Steps/>

    <section className="honest" aria-labelledby="honest-title">
      <div className="wrap honest-layout">
        <div className="honest-copy">
          <h2 id="honest-title">It tells you what it knows and what it’s guessing.</h2>
          <p>Every detail in OutRN says where it came from. Hours a venue published are shown differently from an estimate, and a pick with something unconfirmed is marked Check first instead of Go now.</p>
          <p>When only two things fit your evening, you see two. OutRN won’t stretch your budget or your walk to fill a third slot.</p>
        </div>
        <div className="sheet" role="group" aria-label="Example of the details OutRN shows before you go">
          <div className="sheet-head"><p className="sheet-title">Before you go</p><p className="stamp">Go now</p></div>
          <dl className="sheet-facts">
            <div><dt>Hours</dt><dd>Open until 1:00 AM<small className="is-known">From the venue’s website</small></dd></div>
            <div><dt>Getting in</dt><dd>Walk in<small className="is-known">From the venue’s website</small></dd></div>
            <div><dt>Price</dt><dd>$15 at the door<small className="is-known">From the venue’s website</small></dd></div>
            <div><dt>Getting there</dt><dd>About 8 min on foot<small className="is-guess">Estimate</small></dd></div>
            <div><dt>Wait</dt><dd>Not reported<small className="is-guess">Nobody has reported one yet</small></dd></div>
          </dl>
          <p className="sheet-foot">An example for an invented place.</p>
        </div>
      </div>
    </section>

    <section className="field field-waitlist" id="waitlist" aria-labelledby="waitlist-title">
      <div className="wrap waitlist-layout">
        <div className="waitlist-copy">
          <h2 id="waitlist-title">Be first to try it where you live.</h2>
          <p>Tell us your neighborhood and we’ll email you when OutRN opens there. It’s free to use, and it will stay that way.</p>
        </div>
        <div className="signup-panel"><WaitlistForm/></div>
      </div>
    </section>

    <footer className="wrap">
      <a className="wordmark" href="#" aria-label="OutRN, back to top"><Wordmark/></a>
      <p>Got free time? Try going out Right Now.</p>
      <p>© {new Date().getFullYear()} OutRN</p>
    </footer>

    <MotionGate/>
  </main>;
}
