"use client";

import { PhoneTabs, PhoneTop, ExampleMap } from "./phone-demo";

const image = (name: string) => `${import.meta.env.BASE_URL}public/images/${name}.webp`;

export default function Steps() {
  return (
    <section className="steps" aria-labelledby="steps-title">
      <div className="wrap steps-layout">
        <figure className="steps-stage">
          <div className="steps-photo">
            <img src={image("street-afternoon")} alt="People crossing a sunlit street toward a café and a gallery" width={1440} height={960} loading="lazy" decoding="async" />
          </div>

          {/* The three taps, acted out as the visitor scrolls (app/page-motion.tsx). It repeats
              what the list says, so it is hidden from assistive technology, and it is only
              displayed where the scene runs (see the scene queries in globals.css). */}
          <div className="steps-phone" aria-hidden="true">
            <div className="steps-phone-fit">
              <div className="phone">
                <div className="phone-screen">
                  <img className="phone-photo is-current" src={image("phone-jazz")} alt="" width={480} height={960} loading="lazy" decoding="async" />
                  <div className="phone-shade" />
                  <PhoneTop/>
                  <div className="phone-body">
                    <p className="phone-kind"><span>Live music</span><span>Ready now</span></p>
                    <p className="phone-title">Jazz in the basement</p>
                    <ul className="phone-facts"><li>Closes 1:00 AM</li><li>~8 min walk</li></ul>
                    <p className="phone-go">Go Now</p>
                  </div>
                  <i className="scene-tap scene-tap-pick" />
                  <PhoneTabs />

                  <div className="scene-sheet">
                    <div className="sheet-head"><p className="sheet-title">Your outing</p><p className="stamp">Ready now</p></div>
                    <dl className="sheet-facts">
                      <div><dt>Hours</dt><dd>Open until 1:00 AM</dd></div>
                      <div><dt>Price</dt><dd>$15 at the door</dd></div>
                      <div><dt>Getting there</dt><dd>8 min on foot</dd></div>
                      <div><dt>You’d have</dt><dd>1 hr 52 min</dd></div>
                    </dl>
                    <p className="scene-cta">Walking directions<i className="scene-tap scene-tap-go" /></p>
                  </div>

                  <div className="scene-map">
                    <ExampleMap />
                    <p className="scene-map-top">Your maps app</p>
                    <p className="scene-map-card"><b>About 8 min on foot</b><span>Jazz in the basement</span></p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <figcaption>Example screens.</figcaption>
        </figure>

        <div className="steps-copy">
          <h2 id="steps-title">From “maybe” to out the door.</h2>
          <ol className="steps-list">
            <li><h3>Open OutRN</h3><p>Choose your area or share your location. In the mood to move? Pick Active to put those ideas first.</p></li>
            <li><h3>Pick one</h3><p>Tap Next to keep looking or Save for another day. Found one? Tap Go Now to see your outing on the map.</p></li>
            <li><h3>Get directions</h3><p>Check your arrival time, then open directions in your maps app.</p></li>
          </ol>
          <p className="steps-aside">Short on time or keeping costs down? Set your time and budget in Plans &amp; preferences.</p>
        </div>
      </div>
    </section>
  );
}
