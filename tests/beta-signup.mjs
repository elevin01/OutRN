import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { areas, findArea } from "../app/beta.ts";

const supported = [
  ["Yonkers", "yonkers"], ["Bronxville", "bronxville"], ["White Plains", "white_plains"],
  ["Smithtown", "smithtown"], ["Lower East Side", "les"],
];

export function checkSignup(path) {
  test("the initial page routes visitors to a required area and email form", async () => {
    const html = await readFile(path, "utf8");
    assert.doesNotMatch(html, /outrn-beta\.netlify\.app|Copy link|Open the free beta/);
    for (const label of ["Get access", "Try Going Out", "Check your area", "Get beta access"]) {
      assert.ok(html.includes('href="#waitlist">' + label + '</a>'), label);
    }
    assert.match(html, /<select(?=[^>]*name="neighborhood")(?=[^>]*required="")[^>]*>/);
    for (const [name] of supported) assert.ok(html.includes('<option value="' + name + '">' + name + '</option>'));
    assert.match(html, /<option value="other">Somewhere else<\/option>/);
    assert.match(html, /<input(?=[^>]*name="email")(?=[^>]*required="")[^>]*>/);
    assert.match(html, /Get my beta link/);
    assert.match(html, /class="phone-go">Go Now/);
    assert.match(html, /class="phone-bird"/);
    assert.match(html, /Ready now/);
  });

  test("the five choices match the app's starting points and never accept partial names", () => {
    assert.deepEqual(areas.map(({ name, id }) => [name, id]), supported);
    for (const [name, id] of supported) assert.equal(findArea(name)?.id, id);
    assert.equal(findArea(" white   PLAINS ")?.id, "white_plains");
    for (const name of ["", "Other", "York", "Yonkersville", "Astoria", "White Plains Road", "yonkers&area=les"]) {
      assert.equal(findArea(name), undefined);
    }
  });
}
