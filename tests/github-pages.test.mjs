import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { resolve } from "node:path";
test("Pages serves a prerendered landing page with subpath-safe assets", async () => {
  const html = await readFile("index.html", "utf8");
  assert.match(html, /aria-label="Got free time\? Try going out Right Now\."/);
  assert.match(html, /action="https:\/\/formspree.io\/f\/myeybdge"/);
  assert.match(html, /name="_gotcha"/);
  assert.match(html, /Join the waitlist/);
  assert.doesNotMatch(html, /Signups opening soon|disabled=""/);
  assert.match(html, /<input(?=[^>]*name="email")(?=[^>]*required="")[^>]*>/);
  assert.match(html, /<input(?=[^>]*name="neighborhood")(?=[^>]*required="")[^>]*>/);
  assert.doesNotMatch(html, /chatgpt\.site|\/api\/waitlist|<!--app-html-->/);
  for (const match of html.matchAll(/(?:src|href)="(\/[^"#]+)"/g)) {
    assert.ok(match[1].startsWith("/OutRN/"), match[1]);
    await access(resolve(match[1].slice("/OutRN/".length)));
  }
  await access(".nojekyll");
});
test("the prerendered page carries every section and the Saturday example", async () => {
  const html = await readFile("index.html", "utf8");
  for (const id of ["main-content", "try", "waitlist"]) assert.match(html, new RegExp(`id="${id}"`));
  // No clock exists at build time, so the demo is prerendered on its fixed example.
  assert.match(html, /8:00 PM<\/span> on <!-- -->Saturday/);
  assert.match(html, /Three ways to spend it/);
  assert.match(html, /property="og:image" content="https:\/\/elevin01\.github\.io\/OutRN\/public\/og\.png"/);
  await access("public/og.png");
});
test("the hero text column cannot collapse on phones", async () => {
  // The headline is sized from its column's width, which makes the column a size container.
  // A size container has no intrinsic width, so unless it is stretched it collapses to nothing
  // when the hero stacks into one column, taking the headline with it.
  const css = await readFile("app/globals.css", "utf8");
  const rule = css.match(/\.hero-copy\{[^}]*\}/)[0];
  assert.match(rule, /container-type:inline-size/);
  assert.match(rule, /justify-self:stretch/);
  assert.doesNotMatch(css, /\.hero\{[^}]*justify-items:start/);
});
test("the three steps are complete without their scroll scene", async () => {
  const html = await readFile("index.html", "utf8");
  // The list is in the prerendered page; the phone that acts it out only repeats it.
  for (const step of ["Open OutRN", "Pick one", "Get directions"]) assert.match(html, new RegExp(`<h3>${step}</h3>`));
  assert.match(html, /class="steps-phone" aria-hidden="true"/);
  const phone = html.slice(html.indexOf('class="steps-phone"'), html.indexOf("<figcaption>Example screens"));
  assert.doesNotMatch(phone, /<(a|button|input)\b|tabindex/);
  // The scene's script is fetched on demand, never with the page.
  assert.doesNotMatch(html, /steps-motion/);
});
test("the scene is laid out and scripted under one media query", async () => {
  const css = await readFile("app/globals.css", "utf8");
  const source = await readFile("app/steps.tsx", "utf8");
  const query = source.match(/sceneQuery = "([^"]+)"/)[1];
  assert.ok(css.includes(`@media ${query}{`), "globals.css must use sceneQuery from app/steps.tsx");
  assert.match(query, /prefers-reduced-motion:no-preference/);
  // Outside that query the phone is not shown, and reduced motion turns everything else off.
  assert.match(css, /\.steps-phone,\.steps-stage figcaption\{display:none\}/);
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)\{[^@]*animation:none!important;transition:none!important/);
});
