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
  assert.match(html, /<span class="visually-hidden">8:00 PM<\/span>/);
  assert.match(html, /<span class="try-day">Saturday<\/span>/);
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
});
test("the scenes are laid out and scripted under the same media queries", async () => {
  const css = await readFile("app/globals.css", "utf8");
  const source = await readFile("app/motion-queries.ts", "utf8");
  const queries = Object.fromEntries([...source.matchAll(/export const (\w+) = "([^"]+)"/g)].map(match => [match[1], match[2]]));
  assert.deepEqual(Object.keys(queries).sort(), ["motionQuery", "sceneNarrowQuery", "sceneWideQuery"]);
  for (const name of ["sceneWideQuery", "sceneNarrowQuery"]) {
    assert.ok(css.includes(`@media ${queries[name]}{`), `globals.css must use ${name} from app/motion-queries.ts`);
  }
  // Every scripted motion is off for reduced motion, and so is every CSS one.
  for (const query of Object.values(queries)) assert.match(query, /prefers-reduced-motion:no-preference/);
  assert.match(css, /\.steps-phone,\.steps-stage figcaption\{display:none\}/);
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)\{[^@]*animation:none!important;transition:none!important/);
});
test("the scripted motion is fetched on demand and the page reads without it", async () => {
  const html = await readFile("index.html", "utf8");
  assert.doesNotMatch(html, /page-motion/);
  // The sheet's sources and the closing headline are plain markup until the script arrives.
  assert.match(html, /<small>From the venue’s website<\/small>/);
  assert.match(html, /<small>From your starting area<\/small>/);
  assert.match(html, /<h2 id="waitlist-title">Want OutRN in your neighborhood\?<\/h2>/);
});
test("the page leads with what OutRN does, not with its limits", async () => {
  const html = await readFile("index.html", "utf8");
  const text = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");
  // Wording the page must not fall back into: see the Copy section of docs/DESIGN.md.
  for (const word of [/guess/i, /\binvented\b/i, /not reported/i, /\bestimate\b/i, /a little short/i, /doesn’t pad/i]) assert.doesNotMatch(text, word);
  assert.match(html, /<h2 id="honest-title">Know before you go\.<\/h2>/);
});
test("the header and footer carry the bird lockup, and the old badge is gone", async () => {
  const html = await readFile("index.html", "utf8");
  assert.equal(html.match(/class="brand-lockup"/g).length, 4);
  assert.doesNotMatch(html, /brand-rn|brand-out/);
  // The drawing is hidden from assistive technology; the links that hold it carry the name.
  assert.match(html, /<a class="wordmark" href="#" aria-label="OutRN home"><svg class="brand-lockup"[^>]*aria-hidden="true"/);
  assert.match(html, /aria-label="OutRN, back to top"/);
  const favicon = await readFile("public/favicon.svg", "utf8");
  assert.match(favicon, /#15575a/);
});

test("beta entry points work without scripts and the waitlist is for new areas", async () => {
  const page = await readFile("index.html", "utf8");
  const hero = page.slice(0, page.indexOf('id="try"'));
  assert.match(hero, /href="https:\/\/outrn-beta\.netlify\.app\/">Open beta<\/a>/);
  assert.match(hero, /href="https:\/\/outrn-beta\.netlify\.app\/">Try Going Out<\/a>/);
  assert.match(hero, /Yonkers, Bronxville, White Plains, Smithtown and the Lower East Side/);
  assert.match(hero, /href="#waitlist">Somewhere else\?/);
  assert.doesNotMatch(hero, /Join the waitlist|at least three|Launching one neighborhood/);
  assert.match(hero, /class="phone-go">Go Now/);
  assert.match(hero, /class="phone-bird"/);
  assert.match(hero, /Ready now/);
  assert.match(page, /Want OutRN in your neighborhood\?/);
  assert.doesNotMatch(page, /Be first to try it|strings stops together/);
});
